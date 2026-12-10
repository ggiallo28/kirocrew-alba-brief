"""Group A fixes of release 1.52.2 in the backend: refresh without the shared lock, parallel refresh, paused accounts,
the Google token cache, the result page, the pipeline job lookup, the app folder helper, Outlook's local day."""
import datetime as dt
import json
import os
import threading
import time

import pytest

from conftest import ROOT, load


@pytest.fixture(scope="module")
def srv(tmp_path_factory):
    os.environ["ALBA_DATA_DIR"] = str(tmp_path_factory.mktemp("data"))
    return load("alba_server_features", "backend/server.py")


@pytest.fixture
def data(srv, tmp_path, monkeypatch):
    """A data folder with two connected Slack accounts (one paused) and the backend pointed at it."""
    monkeypatch.setattr(srv, "DATA", str(tmp_path))
    monkeypatch.setattr(srv, "CONN", str(tmp_path / "connections.json"))
    monkeypatch.setattr(srv, "TASK_STATE", str(tmp_path / "task-state.json"))
    monkeypatch.setattr(srv, "FEEDBACK", str(tmp_path / "feedback.json"))
    cfg = {"accounts": {"slack": [{"id": "s1", "label": "acme", "space": "Work", "enabled": True},
                                  {"id": "s2", "label": "home", "space": "Personal", "enabled": False}]}}
    (tmp_path / "config.json").write_text(json.dumps(cfg))
    (tmp_path / "connections.json").write_text(json.dumps({"s1": {"app": "slack", "url": "slack"}, "s2": {"app": "slack", "url": "slack"}}))
    monkeypatch.setattr(srv, "secret_get", lambda app, acc: "tok")
    return tmp_path


# ---------------------------------------------------------------- 8.6 refresh without the shared lock
def test_a_slow_account_does_not_block_votes_or_task_decisions(srv, data, monkeypatch):
    gate = threading.Event()
    monkeypatch.setattr(srv, "slack_snapshot", lambda acc: gate.wait(5) and [])
    t = threading.Thread(target=srv.refresh, args=("s1",))
    t.start()
    time.sleep(0.2)   # the refresh is now inside the network call
    t0 = time.time()
    srv.feedback_set({"key": "k1", "vote": 1})
    srv.task_state_set({"id": "t1", "status": "done"})
    assert time.time() - t0 < 1.0
    gate.set()
    t.join(5)
    assert json.loads((data / "connections.json").read_text())["s1"]["count"] == 0


def test_a_failed_fetch_is_recorded_on_the_account(srv, data, monkeypatch):
    def boom(acc):
        raise RuntimeError("slack:token_revoked")
    monkeypatch.setattr(srv, "slack_snapshot", boom)
    r = srv.refresh("s1")
    assert r == {"ok": False, "error": "token Slack revocato"}
    assert json.loads((data / "connections.json").read_text())["s1"]["lastError"] == "token Slack revocato"


def test_an_account_disconnected_during_the_fetch_leaves_no_snapshot(srv, data, monkeypatch):
    def fetch(acc):
        (data / "connections.json").write_text(json.dumps({}))
        return [{"x": 1}]
    monkeypatch.setattr(srv, "slack_snapshot", fetch)
    assert srv.refresh("s1")["ok"] is False
    assert not list(data.glob("sources/*/*.json"))


# ---------------------------------------------------------------- 8.7 parallel refresh
def test_slow_accounts_are_refreshed_in_parallel(srv, data, monkeypatch):
    cfg = json.loads((data / "config.json").read_text())
    cfg["accounts"]["slack"] = [{"id": f"s{i}", "label": f"a{i}", "space": "Work", "enabled": True} for i in range(4)]
    (data / "config.json").write_text(json.dumps(cfg))
    (data / "connections.json").write_text(json.dumps({f"s{i}": {"app": "slack", "url": "slack"} for i in range(4)}))
    monkeypatch.setattr(srv, "slack_snapshot", lambda acc: time.sleep(0.5) or [])
    t0 = time.time()
    out = srv.refresh_all(workers=4)
    assert time.time() - t0 < 1.5   # four accounts of 0.5 s each, not 2 s in a row
    assert all(v["ok"] for v in out.values()) and len(out) == 4


def test_an_account_over_its_time_limit_is_left_behind(srv, data, monkeypatch):
    monkeypatch.setattr(srv, "slack_snapshot", lambda acc: time.sleep(3) or [])
    t0 = time.time()
    out = srv.refresh_all(["s1"], limit=0.5)
    assert out["s1"] == {"ok": False, "error": "slow"}
    assert time.time() - t0 < 2.5


# ---------------------------------------------------------------- 9.4 paused accounts
def test_a_paused_account_is_not_refreshed(srv, data, monkeypatch):
    called = []
    monkeypatch.setattr(srv, "slack_snapshot", lambda acc: called.append(acc) or [])
    assert srv.refresh("s2") == {"ok": False, "skipped": "disabled"}
    assert called == []


def test_a_paused_account_is_not_queried(srv, data, monkeypatch):
    assert [acc for acc, _ in srv._slack_accounts()] == ["s1"]
    conns = {"g1": {"app": "gmail", "mode": "oauth"}, "g2": {"app": "gmail", "mode": "oauth"}}
    (data / "connections.json").write_text(json.dumps(conns))
    (data / "config.json").write_text(json.dumps({"accounts": {"gmail": [{"id": "g1", "label": "a@x.com", "enabled": True},
                                                                         {"id": "g2", "label": "b@x.com", "enabled": False}]}}))
    assert [acc for acc, _ in srv._g_accounts("gmail")] == ["g1"]
    assert [a["account"] for a in srv.mcp_call("accounts", {})["accounts"]] == ["a@x.com"]


# ---------------------------------------------------------------- 8.15 Google token cache
def test_the_google_access_token_is_reused_until_it_expires(srv, data, monkeypatch):
    srv._ACCESS.clear()
    monkeypatch.setattr(srv, "google_client", lambda space: {"id": "i", "secret": "s"})
    calls = []
    monkeypatch.setattr(srv, "_post_form", lambda url, d: calls.append(1) or {"access_token": f"at{len(calls)}", "expires_in": 3600})
    assert srv._access("g1", "gmail") == "at1"
    assert srv._access("g1", "gmail") == "at1"
    assert len(calls) == 1
    now = time.time()
    monkeypatch.setattr(srv.time, "time", lambda: now + 3600)   # past expiry
    assert srv._access("g1", "gmail") == "at2"
    assert len(calls) == 2


# ---------------------------------------------------------------- 8.16 result page in six languages
@pytest.mark.parametrize("lang", ["it", "en", "es", "fr", "de", "pt"])
def test_the_result_page_speaks_the_language(srv, lang):
    html = srv.result_page(True, "me@example.com", "", "gmail", lang)
    T = srv._RESULT_T[lang]
    assert T[0] in html and T[6] in html and f'lang="{lang}"' in html
    if lang != "it":
        assert "Puoi chiudere" not in html


def test_the_result_page_falls_back_to_english(srv):
    assert srv._RESULT_T["en"][6] in srv.result_page(False, "x", "", "", "xx")


# ---------------------------------------------------------------- 8.18 version, job lookup, ports
def test_the_pipeline_job_is_found_in_crews_job_list(srv, tmp_path, monkeypatch):
    f = tmp_path / "crons.json"
    f.write_text(json.dumps({"version": 1, "jobs": [{"id": "aaaa1111", "name": "other/x"}, {"id": "9d67cdd9", "name": "alba/alba-run"}]}))
    monkeypatch.setattr(srv, "CREW_CRONS", str(f))
    assert srv.pipeline_job_id("") == "9d67cdd9"
    f.write_text(json.dumps({"jobs": []}))
    assert srv.pipeline_job_id("") == ""


def test_the_job_lookup_falls_back_to_the_cli_text(srv, tmp_path, monkeypatch):
    import types
    monkeypatch.setattr(srv, "CREW_CRONS", str(tmp_path / "missing.json"))
    monkeypatch.setattr(srv.subprocess, "run", lambda *a, **k: types.SimpleNamespace(stdout="1234abcd  alba/alba-run  */5 * * * *\n", returncode=0))
    assert srv.pipeline_job_id("kirocrew") == "1234abcd"


def test_the_mcp_server_reports_the_app_version():
    mcp = load("alba_mcp_v", "mcp/server.py")
    with open(os.path.join(ROOT, "app.json"), encoding="utf-8") as f:
        assert mcp.PATHS.version() == json.load(f)["version"]


def test_one_default_port_everywhere(srv):
    with open(os.path.join(ROOT, "app.json"), encoding="utf-8") as f:
        port = json.load(f)["backend"]["port"]
    src = open(os.path.join(ROOT, "backend", "server.py"), encoding="utf-8").read()
    mcp = open(os.path.join(ROOT, "mcp", "server.py"), encoding="utf-8").read()
    assert f'os.environ.get("PORT", {port})' in src and f'"ALBA_BACKEND_PORT", "{port}"' in mcp


# ---------------------------------------------------------------- 8.17 one helper for the app folder
def test_alba_data_dir_moves_the_data_but_not_the_code(srv, tmp_path, monkeypatch):
    monkeypatch.setenv("ALBA_DATA_DIR", str(tmp_path / "elsewhere"))
    p = load("alba_apppaths_t", "backend/apppaths.py")
    assert p.data_dir() == str(tmp_path / "elsewhere")
    assert os.path.exists(p.app_file("skills", "alba", "scripts", "check_format.py"))
    assert os.path.exists(p.app_file("tools", "alba_toast.swift"))
    assert os.path.exists(p.app_file("assets", "hero-images.json"))
    chk = load("alba_check_format_t", "skills/alba/scripts/check_format.py")
    assert chk.DATA == str(tmp_path / "elsewhere") and os.path.samefile(chk.APP, ROOT)
    for rel in ("crons/pipeline.py", "crons/knowledge.py", "crons/health.py", "crons/skill_build.py"):
        m = load("alba_paths_" + os.path.basename(rel)[:-3], rel)
        base = getattr(m, "BASE", None) or getattr(m, "DATA", None) or os.path.dirname(m.CFG)
        assert base == str(tmp_path / "elsewhere"), rel


def test_no_code_derives_the_app_folder_from_the_data_folder():
    for rel in ("backend/server.py", "crons/pipeline.py", "crons/health.py", "crons/knowledge.py", "crons/skill_build.py", "mcp/server.py", "skills/alba/scripts/check_format.py"):
        src = open(os.path.join(ROOT, rel), encoding="utf-8").read()
        assert "os.path.dirname(DATA)" not in src and "os.path.dirname(BASE)" not in src, rel
        assert '"~/.kiro/crew/apps/alba' not in src, rel


def test_server_imports_are_all_at_the_top():
    import ast
    tree = ast.parse(open(os.path.join(ROOT, "backend", "server.py"), encoding="utf-8").read())
    seen_code = False
    for node in tree.body:
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            assert not seen_code, f"import on line {node.lineno} after code"
        elif not (isinstance(node, ast.Expr) and isinstance(getattr(node, "value", None), ast.Constant)):
            seen_code = True
    nested = [n.lineno for n in ast.walk(tree) if isinstance(n, (ast.Import, ast.ImportFrom)) and n not in tree.body]
    assert nested == []


# ---------------------------------------------------------------- 8.22 Outlook's day starts at local midnight
def test_outlook_today_starts_at_local_midnight(monkeypatch):
    if not hasattr(time, "tzset"):
        pytest.skip("needs time.tzset")
    C = load("alba_connectors_tz", "backend/connectors.py")
    monkeypatch.setenv("TZ", "America/Los_Angeles")
    time.tzset()
    try:
        # 03:00 UTC on 31 October is 20:00 of 30 October in Los Angeles: today is the 30th, not the 31st
        start, end = C._local_days_utc(2, dt.datetime(2026, 10, 31, 3, 0, tzinfo=dt.timezone.utc))
        assert start == dt.datetime(2026, 10, 30, 7, 0, tzinfo=dt.timezone.utc)   # midnight PDT (UTC-7)
        assert end == dt.datetime(2026, 11, 1, 7, 0, tzinfo=dt.timezone.utc)
        # summer time ends on 1 November 2026: the end of the range is midnight PST (UTC-8), not 24 h after a PDT midnight
        start, end = C._local_days_utc(2, dt.datetime(2026, 10, 31, 18, 0, tzinfo=dt.timezone.utc))
        assert start == dt.datetime(2026, 10, 31, 7, 0, tzinfo=dt.timezone.utc)
        assert end == dt.datetime(2026, 11, 2, 8, 0, tzinfo=dt.timezone.utc)
    finally:
        monkeypatch.delenv("TZ")
        time.tzset()


def test_outlook_asks_the_calendar_for_the_local_day(monkeypatch):
    C = load("alba_connectors_tz2", "backend/connectors.py")
    seen = []
    monkeypatch.setattr(C, "_ms_token", lambda *a, **k: {"access_token": "x"})
    monkeypatch.setattr(C, "_http", lambda url, h: seen.append(url) or ({"value": []}, None))
    fixed = (dt.datetime(2026, 1, 1, 23, 0, tzinfo=dt.timezone.utc), dt.datetime(2026, 1, 3, 23, 0, tzinfo=dt.timezone.utc))
    monkeypatch.setattr(C, "_local_days_utc", lambda days, now=None: fixed)
    C.outlook_snapshot("rt", "cid", None)
    cal = [u for u in seen if "calendarView" in u][0]
    assert "startDateTime=2026-01-01T23%3A00%3A00Z" in cal and "endDateTime=2026-01-03T23%3A00%3A00Z" in cal


def test_an_app_installed_under_another_name_gets_its_own_data_folder(tmp_path, monkeypatch):
    p = load("alba_apppaths_inst", "backend/apppaths.py")
    apps = tmp_path / "apps"
    (apps / "alba-probe").mkdir(parents=True)
    monkeypatch.setattr(p, "CREW_APPS", str(apps))
    monkeypatch.delenv("ALBA_DATA_DIR", raising=False)
    assert p._installed_data(str(apps / "alba-probe")) == str(apps / "alba-probe" / "data")
    assert p._installed_data(str(tmp_path / "checkout")) is None   # a checkout outside Crew keeps the usual folder
    monkeypatch.setattr(p, "APP", str(apps / "alba-probe"))
    assert p.data_dir() == str(apps / "alba-probe" / "data")
    monkeypatch.setenv("ALBA_DATA_DIR", str(tmp_path / "x"))
    assert p.data_dir() == str(tmp_path / "x")
