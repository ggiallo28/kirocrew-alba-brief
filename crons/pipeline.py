"""Alba pipeline: the only scheduled job of the app. Plain code, no LLM of its own.

Every five minutes (cron in app.json) it looks at what is due. The daily run happens once: from the time, on the days, chosen on the page (never after 22:00),
the whole sequence below runs in order. Pressing Refresh runs the same sequence again, whatever the time. A failed brief is retried after 45 minutes, three times a day at most.

    collect: health (sign-in check), linkedin (weekly stats, browser agent), slackbot (channel recap asked to Slackbot)
    main   : brief (agent), which reads everything collected above
    post   : knowledge (export to Crew's Knowledge)

A step that needs an agent is started in its own session and the next tick waits for it to finish
(it is finished when its output changed), so the order holds even if the computer was off at 08:00.

To add a step: write its `due_<id>` (and, for a script step, a module with `run(ctx)`), then add one line to STEPS.
Never raise Done here: in Crew it REMOVES the job from the schedule. A tick ends with a plain return (or Skip when idle).
Manual runs: the page writes data/run-request.json {"force": ["brief"]} and triggers this job.
"""
from __future__ import annotations

import datetime as dt
import glob
import importlib.util
import json
import os
import time

from kiro_crew.cron_script import Done, Skip


def _apppaths(up: int):
    """The app's one helper for its folders (backend/apppaths.py), found from this file's own place."""
    import importlib.util
    root = os.path.abspath(__file__)
    for _ in range(up):
        root = os.path.dirname(root)
    spec = importlib.util.spec_from_file_location("alba_apppaths", os.path.join(root, "backend", "apppaths.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


PATHS = _apppaths(2)
APP = PATHS.app_dir()
BASE = PATHS.data_dir()
STATE = os.path.join(BASE, "pipeline.json")
REQ = os.path.join(BASE, "run-request.json")
TIMEOUT = 25 * 60   # an agent step that has not produced anything after this long is given up
RETRY = 45 * 60     # a failed brief is retried after this long, at most 3 times a day
HEALTH_RETRIES = 3  # a sign-in check that fails is tried again on the next ticks, this many times a day at most
LONG_STEP = 45      # seconds: a script step that took longer ends the tick, the next tick goes on (a tick must stay far from the job timeout)
FRESH_WAIT = 60     # seconds a tick waits for the backend to re-read the sources before the brief
FRESH_LIMIT = 15 * 60   # a refresh asked this long ago is not waited for again: the brief starts with what is there

# phase order is the list order. kind: "script" runs now; "agent" starts a session and is awaited.
# One daily run, in this order: everything that collects data first (sign-in check, LinkedIn, Slackbot recap), then the brief that
# reads it all, then the export. A collecting step that stays silent is given up after its own timeout so it never holds the brief back.
STEPS = [
    {"id": "health", "kind": "script", "module": "health.py"},
    {"id": "linkedin", "kind": "agent", "prompt": "alba-linkedin", "session": "Alba · LinkedIn", "chat": "data", "timeout": 12 * 60},
    {"id": "slackbot", "kind": "agent", "prompt": "alba-slackbot", "session": "Alba · Slackbot", "chat": "data", "timeout": 12 * 60},
    {"id": "brief", "kind": "agent", "prompt": "alba-now", "session": "Alba · brief"},
    {"id": "knowledge", "kind": "script", "module": "knowledge.py"},
]


# ---------------------------------------------------------------- small helpers
def _json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def _save(st: dict) -> None:
    tmp = STATE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(st, f, ensure_ascii=False, indent=1)
    os.replace(tmp, STATE)


def _prompt(cmd_id: str) -> str:
    for c in (_json(os.path.join(APP, "app.json"), {}).get("contributes", {}).get("commands") or []):
        if c.get("id") == cmd_id:
            return c.get("prompt", "")
    return ""


def _module(fname: str):
    sp = importlib.util.spec_from_file_location("alba_" + fname[:-3], os.path.join(os.path.dirname(__file__), fname))
    m = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(m)
    return m


def _is_example(b: dict) -> bool:
    return str(b.get("caption", "")).upper().startswith("ESEMPIO")


def _brief_today(cfg: dict, now: dt.datetime) -> bool:
    b = cfg.get("brief") or {}
    gen = str(b.get("generatedAt") or "")
    if not gen or _is_example(b):
        return False
    try:
        return dt.datetime.fromisoformat(gen.replace("Z", "+00:00")).astimezone().date() == now.date()
    except ValueError:
        return False


def _linkedin_ready(cfg: dict) -> bool:
    accs = [a for a in ((cfg.get("accounts") or {}).get("linkedin") or []) if a.get("enabled")]
    return any(((cfg.get("health") or {}).get(a.get("id")) or {}).get("status") == "ok" for a in accs)


def _linkedin_files() -> list[str]:
    return glob.glob(os.path.join(BASE, "sources", "*", "linkedin-*.json"))


def _linkedin_newest_day() -> str:
    best = ""
    for fp in _linkedin_files():
        best = max(best, str(_json(fp, {}).get("fetchedAt") or "")[:10])
    return best


def _store():
    return PATHS.load_module("alba_cfgstore", "backend", "cfgstore.py")


_NUDGE = {
    "en": ("Alba is waiting", "A step of the daily brief has been running for a while. A tool may be waiting for your approval in Kiro Crew."),
    "it": ("Alba è in attesa", "Un passo del brief è in corso da un po'. Uno strumento potrebbe aspettare la tua approvazione in Kiro Crew."),
    "es": ("Alba está esperando", "Un paso del resumen lleva un rato en marcha. Puede que una herramienta espere tu aprobación en Kiro Crew."),
    "fr": ("Alba attend", "Une étape du résumé est en cours depuis un moment. Un outil attend peut-être votre approbation dans Kiro Crew."),
    "de": ("Alba wartet", "Ein Schritt der Zusammenfassung läuft schon länger. Vielleicht wartet ein Werkzeug in Kiro Crew auf deine Freigabe."),
    "pt": ("Alba está à espera", "Um passo do resumo está em curso há algum tempo. Uma ferramenta pode estar à espera da tua aprovação no Kiro Crew."),
}
NUDGE_AFTER = 10 * 60   # seconds a step may run before the user is told; a normal step takes 4 to 8 minutes


def _nudge(cfg: dict) -> None:
    """A desktop notification (macOS or Linux): a run that stays quiet is often a tool asking for approval nobody sees."""
    import shutil
    import subprocess
    title, text = _NUDGE.get(str(cfg.get("lang") or "en").split("-")[0], _NUDGE["en"])
    try:
        if shutil.which("osascript"):
            esc = lambda s: s.replace("\\", "\\\\").replace('"', '\\"')
            subprocess.run(["osascript", "-e", f'display notification "{esc(text)}" with title "{esc(title)}"'], timeout=10, capture_output=True)
        elif shutil.which("notify-send"):
            subprocess.run(["notify-send", title, text], timeout=10, capture_output=True)
    except Exception:
        pass


def _safety():
    return PATHS.load_module("alba_safety", "backend", "safety.py")


def _marker(step_id: str, cfg: dict) -> str:
    """Value that changes when the step's agent has produced its output."""
    if step_id == "brief":
        return str((cfg.get("brief") or {}).get("generatedAt") or "")
    if step_id == "linkedin":
        return str(max([os.path.getmtime(f) for f in _linkedin_files()] or [0]))
    if step_id == "slackbot":
        return str(max([os.path.getmtime(f) for f in glob.glob(os.path.join(BASE, "sources", "*", "slackbot-*.json"))] or [0]))
    return ""



def _fresh_sources(wait: float = FRESH_WAIT, ts: float | None = None, ask: bool = True) -> bool:
    """Ask the backend to re-read every connected source (request `ts`) and wait up to `wait` seconds for it.
    With ask=False it only looks again for a request made on an earlier tick."""
    rq = os.path.join(BASE, "refresh-request.json")
    dn = os.path.join(BASE, "refresh-done.json")
    t0 = time.time() if ts is None else float(ts)
    if ask:
        try:
            with open(rq, "w", encoding="utf-8") as f:
                json.dump({"ts": t0}, f)
        except OSError:
            return False
    t1 = time.time()
    while True:
        done = _json(dn, {})
        if float(done.get("for") or 0) >= t0 - 0.001 and done.get("ts"):
            return True
        if time.time() - t1 >= wait:
            return False
        time.sleep(2)


STALE_NOTE = ("\n[The sources could not all be refreshed in time: some snapshots may be older than today. "
              "Write the brief from what is there and add exactly one line to `unread` saying that some sources may not be up to date.]")


# ---------------------------------------------------------------- when is a step due
def _recent(s: dict, secs: float) -> bool:
    return bool(s.get("startedAt")) and time.time() - float(s["startedAt"]) < secs


def due_health(s, cfg, now, force):
    """Once a day. A check that failed does not close the day: it is tried again on the next ticks, HEALTH_RETRIES times at most."""
    if force:
        return True
    if s.get("day") != now.date().isoformat():
        return True
    return s.get("status") == "failed" and int(s.get("failures", 0)) < HEALTH_RETRIES


def _last_due_day(days: list[int], now: dt.datetime) -> str:
    """Most recent date (today included) whose weekday is in `days` (1 = Monday ... 7 = Sunday)."""
    for back in range(7):
        d = now - dt.timedelta(days=back)
        if d.isoweekday() in days:
            return d.date().isoformat()
    return now.date().isoformat()


def due_linkedin(s, cfg, now, force):
    if force:
        return True
    if not _linkedin_ready(cfg) or _recent(s, 6 * 3600):
        return False
    # frequency set on the account (avatar panel); default: once a week, on Monday
    accs = [a for a in ((cfg.get("accounts") or {}).get("linkedin") or []) if a.get("enabled")]
    modes = [(cfg.get("frequency") or {}).get(a.get("id")) or {"mode": "weekly", "days": [1]} for a in accs]
    modes = [m for m in modes if m.get("mode") != "off"]
    if not modes:
        return False
    newest = _linkedin_newest_day()
    for m in modes:
        if m.get("mode") == "every":
            target = now.date().isoformat()
        else:
            target = _last_due_day(m.get("days") or [1], now)
        if newest < target:
            return True
    return False


def due_slackbot(s, cfg, now, force):
    """Slackbot recap: once a day (or as set on the account) for every account with a saved Slackbot chat address."""
    sb = _json(os.path.join(BASE, "slackbot.json"), {})
    if not sb:
        return False
    if force:
        return True
    if _recent(s, 3 * 3600) and s.get("status") == "failed":
        return False
    today = now.date().isoformat()
    for acc in (((cfg.get("accounts") or {}).get("slack")) or []):
        if not acc.get("enabled") or acc.get("id") not in sb:
            continue
        m = (cfg.get("frequency") or {}).get(acc["id"]) or {"mode": "every"}
        if m.get("mode") == "off":
            continue
        if m.get("mode") == "weekly" and now.isoweekday() not in (m.get("days") or [1]):
            continue
        done = [str(_json(f, {}).get("fetchedAt") or "")[:10] for f in glob.glob(os.path.join(BASE, "sources", "*", f"slackbot-{acc['id']}.json"))]
        if not done or max(done) < today:
            return True
    return False


def due_brief(s, cfg, now, force):
    if force:
        return True
    if _brief_today(cfg, now):
        return False
    if s.get("day") == now.date().isoformat() and int(s.get("attempts", 0)) >= 3:
        return False
    return not _recent(s, RETRY)


def due_knowledge(s, cfg, now, force):
    if force:
        return True
    if not _brief_today(cfg, now):
        return False
    day = str((cfg.get("brief") or {}).get("generatedAt") or "")[:10]
    fp = os.path.join(BASE, "knowledge", f"brief-{day}.md")
    try:
        gen = dt.datetime.fromisoformat(str(cfg["brief"]["generatedAt"]).replace("Z", "+00:00")).timestamp()
        return not os.path.exists(fp) or os.path.getmtime(fp) < gen
    except Exception:
        return False


DUE = {"health": due_health, "linkedin": due_linkedin, "slackbot": due_slackbot, "brief": due_brief, "knowledge": due_knowledge}


# ---------------------------------------------------------------- the tick
def run(ctx):
    dry = (getattr(ctx, "message", "") or "").strip() == "dry"
    now = dt.datetime.now()
    st = _json(STATE, {})
    steps = st.setdefault("steps", {})
    cfg = _json(os.path.join(BASE, "config.json"), None)
    if cfg is None:
        raise Skip("config non leggibile")   # a Refresh request stays on disk for the next tick
    req = _json(REQ, None)
    if req:
        st["force"] = sorted(set(st.get("force") or []) | set(req.get("force") or []))
        st["forceAt"] = time.time()
        if not dry:
            _save(st)   # the request is in pipeline.json before its file goes: a crash in between cannot lose it
            try:
                os.remove(REQ)
            except OSError:
                pass
    # A forced run (Refresh) spans several ticks, one step after the other, so what is still pending stays in st["force"]; each step leaves
    # the list when it finishes or turns out not to apply, and a request nobody finished in 3 hours is forgotten.
    if st.get("force") and time.time() - float(st.get("forceAt") or 0) > 3 * 3600:
        st["force"] = []
    force_all = set(st.get("force") or [])
    sch = cfg.get("schedule") or {}
    days = sch.get("days") or [1, 2, 3, 4, 5]   # 1 = Monday ... 7 = Sunday, set from the Alba page
    try:
        hh, mm = (int(x) for x in str(sch.get("time") or "08:00").split(":")[:2])
    except ValueError:
        hh, mm = 8, 0
    busy = any((s or {}).get("status") == "running" for s in steps.values())   # a step in flight is always followed to its end
    if not force_all and not busy and ((now.isoweekday() not in days) or (now.hour, now.minute) < (hh, mm) or now.hour >= 22):
        raise Skip("fuori orario")
    today = now.date().isoformat()
    notes: list[str] = []

    for step in STEPS:
        sid = step["id"]
        s = steps.setdefault(sid, {})
        if s.get("status") == "running":
            if sid == "brief":
                try:   # the agent normally has it merged through check_brief_format; if it did not call it, merge here
                    _store().commit_output(BASE)
                    cfg = _json(os.path.join(BASE, "config.json"), cfg)
                except Exception:
                    pass
            if _marker(sid, cfg) != s.get("before"):
                s.update(status="ok", endedAt=time.time(), day=today)
                notes.append(f"{sid}: finito")
            elif time.time() - float(s.get("startedAt", 0)) > NUDGE_AFTER and not s.get("nudged") and not dry:
                s["nudged"] = True   # once per run
                _nudge(cfg)
                _save(st)
                return
            elif time.time() - float(s.get("startedAt", 0)) > step.get("timeout", TIMEOUT):
                s.update(status="failed", endedAt=time.time(), error="timeout")
                notes.append(f"{sid}: timeout")
                # a step that never answered may still be busy in its chat, and anything sent there would wait behind it: the next step opens a fresh one
                sess = st.get("sess") if (st.get("sess") or {}).get("day") == today else {"day": today, "n": 1}
                st["sess"] = {"day": today, "n": int(sess.get("n", 1)) + 1}
            else:
                if not dry:
                    _save(st)
                return
            st["force"] = [f for f in (st.get("force") or []) if f != sid]
            continue
        forced = sid in force_all
        if not DUE[sid](s, cfg, now, forced):
            if forced:   # asked for, but there is nothing to do for it (no Slackbot chat saved, say)
                st["force"] = [f for f in (st.get("force") or []) if f != sid]
            continue
        if dry:
            notes.append(f"dry: {sid} sarebbe avviato")
            continue
        if step["kind"] == "script":
            t0 = time.time()
            fails = int(s.get("failures", 0)) if s.get("day") == today else 0
            try:
                try:
                    _module(step["module"]).run(ctx)
                except (Done, Skip):
                    pass
                s.update(status="ok", day=today, startedAt=t0, endedAt=time.time(), error="", failures=0)
                s.pop("gaveUp", None)
                notes.append(f"{sid}: fatto")
            except Exception as e:  # a failing script step must not block the others
                fails += 1
                s.update(status="failed", day=today, startedAt=t0, endedAt=time.time(), error=f"{type(e).__name__}: {str(e)[:120]}", failures=fails)
                if sid == "health" and fails >= HEALTH_RETRIES:
                    s["gaveUp"] = True   # stays visible on the page until a later check passes
                notes.append(f"{sid}: errore")
            st["force"] = [f for f in (st.get("force") or []) if f != sid]
            # a script step can change the config (health): reread it for the next steps
            cfg = _json(os.path.join(BASE, "config.json"), cfg)
            if time.time() - t0 > LONG_STEP:   # a long step (the browser sign-in check) ends the tick; the next tick goes on
                _save(st)
                return
            continue
        # agent step: own session, then wait for it
        stale = False
        if sid == "brief":
            # collect from the sources first, then let the agent read the snapshots. The wait is short and spans two ticks at most:
            # when the backend is not done in this tick, the next tick looks again and then starts the brief either way.
            asked = float(st.get("freshFor") or 0)
            if asked and time.time() - asked < FRESH_LIMIT:
                st.pop("freshFor", None)
                stale = not _fresh_sources(FRESH_WAIT, ts=asked, ask=False)
            else:
                t_ask = time.time()
                if not _fresh_sources(FRESH_WAIT, ts=t_ask):
                    st["freshFor"] = t_ask
                    _save(st)
                    return
            try:   # the one folder the brief agent may write to; the LinkedIn history moved in there
                out = _store().ensure_out(BASE)
                old = os.path.join(BASE, "linkedin-history.json")
                if os.path.exists(old) and not os.path.exists(os.path.join(out, "linkedin-history.json")):
                    import shutil
                    shutil.copyfile(old, os.path.join(out, "linkedin-history.json"))
            except Exception:
                pass
            try:   # snapshots written by the browser steps are cleaned too: secrets and one-time codes never reach the brief agent
                _safety().redact_sources(BASE)
            except Exception:
                pass
            try:
                _module("skill_build.py").run(ctx)   # keep the skill trimmed to the apps actually enabled right now
            except Exception:
                pass   # the prompt falls back to the full static SKILL.md if this file is missing
        try:
            # opening a name again reopens that chat, so the same day's steps of one kind keep talking in it
            n = int((st.get("sess") or {}).get("n", 1)) if (st.get("sess") or {}).get("day") == today else 1
            # two chats a day: the browser steps that collect data share one, the brief and every Refresh share the other, so a collecting turn
            # that gets stuck in its chat can never hold the brief's message behind it
            chat = "Alba · " + now.strftime("%d/%m") + (" · data" if step.get("chat") == "data" else "") + (f" · {n}" if n > 1 else "")
            slot = ctx.open_session(chat, agent="alba-agent")
            note = f"\n\n[Run at {now.strftime('%H:%M')}. This chat may hold earlier steps of today: do this step again from the current data, and do not reuse earlier answers.]"
            if stale:
                note += STALE_NOTE
            ctx.send_to_session(slot, _prompt(step["prompt"]) + note)
        except Exception as e:
            s.update(status="failed", startedAt=time.time(), day=today, error=f"{type(e).__name__}: {str(e)[:120]}")
            notes.append(f"{sid}: non avviato")
            continue
        s.pop("nudged", None)
        if sid == "brief":
            s["staleSources"] = stale   # shown on the page while this brief is the current one
        s.update(status="running", startedAt=time.time(), before=_marker(sid, cfg), error="",
                 attempts=(int(s.get("attempts", 0)) + 1) if s.get("day") == today else 1, day=today)
        _save(st)
        return

    if not dry:
        _save(st)
    if not notes:
        raise Skip("niente da fare")
