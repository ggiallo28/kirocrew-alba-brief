import datetime as dt
import json
import os

from conftest import load

pl = load("alba_pipeline3", "crons/pipeline.py")
srv_src = open(os.path.join(os.path.dirname(__file__), "..", "backend", "server.py"), encoding="utf-8").read()


def test_everything_that_collects_data_runs_before_the_brief():
    ids = [s["id"] for s in pl.STEPS]
    assert ids == ["health", "linkedin", "slackbot", "brief", "knowledge"]


def test_a_silent_collecting_step_is_given_up_before_the_default_timeout():
    for s in pl.STEPS:
        if s["id"] in ("linkedin", "slackbot"):
            assert s["timeout"] < pl.TIMEOUT


def test_refresh_runs_the_whole_daily_pass():
    assert 'steps or ["slackbot", "brief", "knowledge"]' in srv_src


def test_the_brief_is_not_due_again_once_written_today():
    now = dt.datetime(2026, 1, 5, 21, 0).astimezone()
    cfg = {"brief": {"generatedAt": now.isoformat()}}
    assert not pl.due_brief({}, cfg, now, False)
    assert pl.due_brief({}, cfg, now, True)   # Refresh


def test_a_forced_refresh_runs_slackbot_then_the_brief_across_ticks(tmp_path, monkeypatch):
    import time
    import types
    base = tmp_path / "data"
    (base / "sources" / "Work").mkdir(parents=True)
    json.dump({"slackbot.json": 1} and {"s1": "https://example.slack.com/x"}, open(base / "slackbot.json", "w"))
    json.dump({"accounts": {"slack": [{"id": "s1", "enabled": True, "space": "Work"}]}, "schedule": {"time": "08:00", "days": [1]},
               "brief": {"generatedAt": dt.datetime.now().astimezone().isoformat()}}, open(base / "config.json", "w"))
    monkeypatch.setattr(pl, "BASE", str(base))
    monkeypatch.setattr(pl, "STATE", str(base / "pipeline.json"))
    monkeypatch.setattr(pl, "REQ", str(base / "run-request.json"))
    monkeypatch.setattr(pl, "_fresh_sources", lambda *a, **k: True)
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: None))
    monkeypatch.setattr(pl, "_store", lambda: types.SimpleNamespace(ensure_out=lambda d: str(base / "out"), commit_output=lambda d: False))
    monkeypatch.setattr(pl, "_safety", lambda: types.SimpleNamespace(redact_sources=lambda d: 0))
    monkeypatch.setattr(pl, "_prompt", lambda c: c)
    started = []
    sessions = []
    ctx = types.SimpleNamespace(open_session=lambda name, agent=None: sessions.append(name) or name,
                                send_to_session=lambda slot, p: started.append(p.split("\n")[0]), message="")
    json.dump({"force": ["slackbot", "brief"]}, open(base / "run-request.json", "w"))   # Refresh, on a Sunday night: outside the schedule
    for _ in range(4):
        try:
            pl.run(ctx)
        except Exception:
            pass
        if started == ["alba-slackbot"]:   # the recap is written: the next tick must go on to the brief
            (base / "sources" / "Work" / "slackbot-s1.json").write_text("{}")
            os.utime(base / "sources" / "Work" / "slackbot-s1.json", (time.time() + 5, time.time() + 5))
    assert started[:2] == ["alba-slackbot", "alba-now"]
    assert len(set(sessions)) == 2 and sessions[0].endswith("· data") and any(not x.endswith("· data") for x in sessions)   # the collectors' chat and the brief's chat, not one chat per step


def test_a_timed_out_step_does_not_block_the_next_one_in_the_same_chat(tmp_path, monkeypatch):
    import time
    import types
    base = tmp_path / "data"
    (base / "sources" / "Work").mkdir(parents=True)
    json.dump({"s1": "https://example.slack.com/x"}, open(base / "slackbot.json", "w"))
    json.dump({"accounts": {"slack": [{"id": "s1", "enabled": True, "space": "Work"}]}, "schedule": {"time": "00:00", "days": [1, 2, 3, 4, 5, 6, 7]}}, open(base / "config.json", "w"))
    monkeypatch.setattr(pl, "BASE", str(base))
    monkeypatch.setattr(pl, "STATE", str(base / "pipeline.json"))
    monkeypatch.setattr(pl, "REQ", str(base / "run-request.json"))
    monkeypatch.setattr(pl, "_fresh_sources", lambda *a, **k: True)
    monkeypatch.setattr(pl, "_module", lambda f: types.SimpleNamespace(run=lambda ctx: None))
    monkeypatch.setattr(pl, "_store", lambda: types.SimpleNamespace(ensure_out=lambda d: str(base / "out"), commit_output=lambda d: False))
    monkeypatch.setattr(pl, "_safety", lambda: types.SimpleNamespace(redact_sources=lambda d: 0))
    monkeypatch.setattr(pl, "_prompt", lambda c: c)
    sessions = []
    ctx = types.SimpleNamespace(open_session=lambda name, agent=None: sessions.append(name) or name, send_to_session=lambda slot, p: None, message="")
    json.dump({"force": ["slackbot", "brief"]}, open(base / "run-request.json", "w"))
    pl.run(ctx)   # the Slackbot step starts, in the day's chat
    st = json.load(open(base / "pipeline.json"))
    st["steps"]["slackbot"]["startedAt"] = time.time() - 3600   # it never answered
    json.dump(st, open(base / "pipeline.json", "w"))
    for _ in range(2):
        try:
            pl.run(ctx)
        except Exception:
            pass
    assert len(sessions) >= 2 and sessions[0] != sessions[1] and sessions[1].endswith("· 2")
