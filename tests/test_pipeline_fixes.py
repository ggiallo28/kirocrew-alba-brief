"""Group A fixes of the pipeline (release 1.52.2): the Refresh request is never lost, a failed sign-in check does not close
the day, a long step ends the tick, and a brief whose sources could not be refreshed still starts and says so."""
import datetime as dt
import json
import time
import types

import pytest

from conftest import load

pl = load("alba_pipeline_fixes", "crons/pipeline.py")
REAL_FRESH = pl._fresh_sources


@pytest.fixture
def env(tmp_path, monkeypatch):
    base = tmp_path / "data"
    (base / "sources" / "Work").mkdir(parents=True)
    (base / "config.json").write_text(json.dumps({"schedule": {"time": "00:00", "days": [1, 2, 3, 4, 5, 6, 7]}}))
    monkeypatch.setattr(pl, "BASE", str(base))
    monkeypatch.setattr(pl, "STATE", str(base / "pipeline.json"))
    monkeypatch.setattr(pl, "REQ", str(base / "run-request.json"))
    monkeypatch.setattr(pl, "_store", lambda: types.SimpleNamespace(ensure_out=lambda d: str(base / "out"), commit_output=lambda d: False))
    monkeypatch.setattr(pl, "_safety", lambda: types.SimpleNamespace(redact_sources=lambda d: 0))
    monkeypatch.setattr(pl, "_prompt", lambda c: c)
    monkeypatch.setattr(pl, "_nudge", lambda cfg: None)
    monkeypatch.setattr(pl, "_fresh_sources", lambda *a, **k: True)
    # the pipeline never starts a step after 22:00: pin the clock to the morning so the result does not depend on when the suite runs
    class Morning(dt.datetime):
        @classmethod
        def now(cls, tz=None):
            return dt.datetime.now(tz).replace(hour=10, minute=0)
    monkeypatch.setattr(pl, "dt", types.SimpleNamespace(datetime=Morning, date=dt.date, timedelta=dt.timedelta))
    sent = []
    ctx = types.SimpleNamespace(open_session=lambda name, agent=None: name, send_to_session=lambda slot, p: sent.append(p), message="")
    return types.SimpleNamespace(base=base, ctx=ctx, sent=sent)


def tick(env):
    try:
        pl.run(env.ctx)
    except Exception:
        pass
    return json.loads((env.base / "pipeline.json").read_text()) if (env.base / "pipeline.json").exists() else {}


# ---------------------------------------------------------------- 8.9
def test_a_refresh_request_survives_an_unreadable_config(env, monkeypatch):
    (env.base / "config.json").write_text("{ broken")
    (env.base / "run-request.json").write_text(json.dumps({"force": ["brief"]}))
    tick(env)
    assert (env.base / "run-request.json").exists()


def test_the_request_is_in_pipeline_json_before_its_file_is_deleted(env, monkeypatch):
    (env.base / "run-request.json").write_text(json.dumps({"force": ["knowledge"]}))
    order = []
    real_save, real_remove = pl._save, pl.os.remove
    monkeypatch.setattr(pl, "_save", lambda st: order.append(("save", list(st.get("force") or []))) or real_save(st))
    monkeypatch.setattr(pl.os, "remove", lambda p: order.append(("remove", p)) or real_remove(p))
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: None))
    tick(env)
    first_remove = next(i for i, x in enumerate(order) if x[0] == "remove")
    assert any(x[0] == "save" and "knowledge" in x[1] for x in order[:first_remove])


# ---------------------------------------------------------------- 8.10
def test_a_failed_sign_in_check_is_retried_up_to_the_ceiling(env, monkeypatch):
    runs = []

    def health(ctx):
        runs.append(1)
        raise RuntimeError("browser not available")
    monkeypatch.setattr(pl, "STEPS", [{"id": "health", "kind": "script", "module": "health.py"}])
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=health))
    for _ in range(pl.HEALTH_RETRIES + 2):
        st = tick(env)
    assert len(runs) == pl.HEALTH_RETRIES
    h = st["steps"]["health"]
    assert h["status"] == "failed" and h["gaveUp"] is True and h["failures"] == pl.HEALTH_RETRIES


def test_a_failed_check_does_not_close_the_day():
    today = dt.datetime.now()
    assert pl.due_health({"day": today.date().isoformat(), "status": "failed", "failures": 1}, {}, today, False)
    assert not pl.due_health({"day": today.date().isoformat(), "status": "ok"}, {}, today, False)


def test_a_check_that_passes_later_clears_the_failure(env, monkeypatch):
    calls = []

    def health(ctx):
        calls.append(1)
        if len(calls) == 1:
            raise RuntimeError("x")
    monkeypatch.setattr(pl, "STEPS", [{"id": "health", "kind": "script", "module": "health.py"}])
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=health))
    tick(env)
    st = tick(env)
    assert st["steps"]["health"]["status"] == "ok" and "gaveUp" not in st["steps"]["health"]


# ---------------------------------------------------------------- 9.5 a long step ends the tick
def test_a_long_script_step_ends_the_tick(env, monkeypatch):
    ran = []
    monkeypatch.setattr(pl, "LONG_STEP", 0)
    monkeypatch.setattr(pl, "STEPS", [{"id": "health", "kind": "script", "module": "health.py"},
                                      {"id": "knowledge", "kind": "script", "module": "knowledge.py"}])
    monkeypatch.setattr(pl, "DUE", {"health": lambda *a: True, "knowledge": lambda *a: True})
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: ran.append(f) or time.sleep(0.01)))
    tick(env)
    assert ran == ["health.py"]


# ---------------------------------------------------------------- 8.8 sources that could not be refreshed in time
def test_a_timed_out_refresh_still_starts_the_brief_and_says_so(env, monkeypatch):
    monkeypatch.setattr(pl, "STEPS", [{"id": "brief", "kind": "agent", "prompt": "alba-now", "session": "Alba · brief"}])
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: None))
    asks = []
    monkeypatch.setattr(pl, "_fresh_sources", lambda wait=0, ts=None, ask=True: asks.append(ask) or False)
    st = tick(env)   # first tick: asks for fresh data, does not get it, ends the tick
    assert env.sent == [] and st.get("freshFor")
    st = tick(env)   # next tick: looks again without a new request, then starts the brief anyway
    assert asks == [True, False]
    assert len(env.sent) == 1 and "unread" in env.sent[0] and "not be up to date" in env.sent[0]
    assert st["steps"]["brief"]["staleSources"] is True and "freshFor" not in st


def test_fresh_sources_start_the_brief_in_the_same_tick(env, monkeypatch):
    monkeypatch.setattr(pl, "STEPS", [{"id": "brief", "kind": "agent", "prompt": "alba-now", "session": "Alba · brief"}])
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: None))
    monkeypatch.setattr(pl, "_fresh_sources", lambda *a, **k: True)
    st = tick(env)
    assert len(env.sent) == 1 and "unread" not in env.sent[0]
    assert st["steps"]["brief"]["staleSources"] is False


def test_the_wait_for_fresh_sources_is_bounded(env, monkeypatch):
    monkeypatch.setattr(pl.time, "sleep", lambda s: None)
    t = [1000.0]

    def clock():
        t[0] += 5
        return t[0]
    monkeypatch.setattr(pl.time, "time", clock)
    assert REAL_FRESH(wait=30) is False
    assert json.loads((env.base / "refresh-request.json").read_text())["ts"] > 0


def test_the_page_is_told_about_stale_sources_and_a_failed_check(tmp_path, monkeypatch):
    import os
    os.environ["ALBA_DATA_DIR"] = str(tmp_path)
    srv = load("alba_server_runflags", "backend/server.py")
    today = time.strftime("%Y-%m-%d")
    (tmp_path / "pipeline.json").write_text(json.dumps({"steps": {"brief": {"status": "ok", "staleSources": True},
                                                                  "health": {"status": "failed", "gaveUp": True, "day": today}}}))
    monkeypatch.setattr(srv, "DATA", str(tmp_path))
    r = srv.run_status()
    assert r["staleSources"] is True and r["healthFailed"] is True
