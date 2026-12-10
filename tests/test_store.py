"""Task 4.2: the repository interface (backend/store.py) with the current files behind it."""
import json
import os
import re
import stat

import pytest

from conftest import ROOT, load

store = load("alba_store_t", "backend/store.py")
datamap = load("alba_datamap_store_t", "backend/datamap.py")


@pytest.fixture
def repo(tmp_path):
    return store.FileRepository(str(tmp_path))


def test_every_document_has_a_datamap_row():
    for name, (rel, _indent) in store.DOCS.items():
        assert datamap.lookup(rel), name
    for name, rel in store.TEXTS.items():
        assert datamap.lookup(rel), name
    assert datamap.lookup(store.LOG)
    assert datamap.lookup(store.CACHE + "/x")
    assert datamap.lookup(store.KNOWLEDGE + "/brief-2026-12-10.md")
    assert datamap.lookup(store.SOURCES + "/Work/gmail-me.json")


def test_documents_round_trip_and_reads_are_lenient(repo, tmp_path):
    assert repo.get("connections", {}) == {}
    assert not repo.exists("connections") and repo.age("connections") is None
    repo.put("connections", {"a": {"app": "gmail", "url": "x"}})
    assert repo.get("connections") == {"a": {"app": "gmail", "url": "x"}}
    assert repo.exists("connections") and repo.age("connections")
    (tmp_path / "feedback.json").write_text("{not json")
    assert repo.get("feedback", {"votes": []}) == {"votes": []}
    assert repo.delete("connections") is True and repo.delete("connections") is False
    assert not list(tmp_path.glob("*.tmp"))


def test_unknown_names_are_refused(repo):
    with pytest.raises(KeyError):
        repo.get("../secrets")
    with pytest.raises(KeyError):
        repo.text_get("anything")


def test_the_config_changes_only_under_its_lock(repo, tmp_path):
    (tmp_path / "config.json").write_text(json.dumps({"lang": "en"}))
    with pytest.raises(ValueError):
        repo.put("config", {})
    repo.config_update(lambda c: c.update(lang="it"))
    assert repo.config() == {"lang": "it"} and repo.get("config") == {"lang": "it"}
    repo.config_patch([{"op": "set", "fields": {"focus": "x"}}])
    assert repo.config() == {"lang": "it", "focus": "x"}
    r = repo.reminder_add("call back", "2026-12-11")
    assert any(x.get("id") == r["id"] for x in repo.config()["reminders"])


def test_snapshots_stay_inside_sources(repo, tmp_path):
    key = repo.snapshot_key("Work", "gmail-me.json")
    repo.snapshot_put(key, {"items": [1]})
    assert repo.snapshots() == [key] and repo.snapshots("gmail-*.json") == [key] and repo.snapshots("slack-*.json") == []
    assert repo.snapshot_get(key) == {"items": [1]} and repo.snapshot_age(key) > 0
    repo.snapshot_index()
    idx = json.loads((tmp_path / "sources" / "_index.json").read_text())
    assert idx["files"] == [key]
    for bad in (str(tmp_path / "config.json"), str(tmp_path / "sources" / ".." / "config.json")):
        with pytest.raises(ValueError):
            repo.snapshot_get(bad)


def test_texts_knowledge_cache_and_log(repo, tmp_path):
    assert repo.text_get("mcp_token") is None
    repo.text_put("mcp_token", "t" * 40, private=True)
    assert repo.text_get("mcp_token") == "t" * 40
    if os.name == "posix":
        assert stat.S_IMODE(os.stat(tmp_path / ".mcp-token").st_mode) == 0o600
    repo.knowledge_put("tasks.md", "# x\n")
    assert (tmp_path / "knowledge" / "tasks.md").read_text() == "# x\n" and repo.knowledge_age("tasks.md")
    for bad in ("../config.md", "tasks.txt"):
        with pytest.raises(ValueError):
            repo.knowledge_put(bad, "x")
    assert os.path.isdir(repo.cache_dir())
    repo.log("run-brief: hello")
    assert re.fullmatch(r"\d{4}-\d\d-\d\d \d\d:\d\d:\d\d run-brief: hello\n", (tmp_path / "logs" / "backend.log").read_text())


def test_the_data_folder_and_paths_are_read_on_every_call(tmp_path):
    where = {"d": str(tmp_path / "a")}
    fixed = {}
    r = store.FileRepository(lambda: where["d"], lambda: dict(fixed))
    r.put("feedback", {"votes": []})
    where["d"] = str(tmp_path / "b")
    assert r.get("feedback") is None
    fixed["feedback"] = str(tmp_path / "a" / "feedback.json")
    assert r.get("feedback") == {"votes": []}


def test_the_old_linkedin_history_is_copied_into_out(repo, tmp_path):
    (tmp_path / "linkedin-history.json").write_text('{"n": 1}')
    repo.migrate_legacy()
    assert repo.get("linkedin_history") == {"n": 1} and (tmp_path / "linkedin-history.json").exists()


# The callers never build a path into the data folder: they name what they want and the repository finds it.
CALLERS = ("backend/server.py", "crons/pipeline.py", "crons/health.py", "crons/knowledge.py", "crons/skill_build.py", "mcp/server.py")
# the module attributes kept for the tests and for the paths a caller names itself (see FileRepository's `paths`)
ALLOWED = re.compile(r'^(CONN|TASK_STATE|CHAT_SLOT|FEEDBACK|STATE|REQ|OUT) = os\.path\.join\((DATA|BASE), "[a-z.-]+"\)')


@pytest.mark.parametrize("rel", CALLERS)
def test_callers_reach_the_data_folder_only_through_the_repository(rel):
    src = open(os.path.join(ROOT, rel), encoding="utf-8").read()
    for line in src.splitlines():
        s = line.strip()
        if ALLOWED.match(s):
            continue
        assert not re.search(r"os\.path\.join\((DATA|BASE)\b", s), (rel, s)
        assert not re.search(r"open\((CFG|STATE|REQ|CONN|NOTIFIED|MCP_TOKEN_FILE)\b", s), (rel, s)
    assert "FileRepository(" in src, rel
