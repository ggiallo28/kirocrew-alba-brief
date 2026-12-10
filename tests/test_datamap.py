"""Every file in Alba's data folder maps to quarantine, trusted or ledger (Requirements 12.1 to 12.4, task 4.1)."""
import os
import re

from conftest import ROOT, load

dm = load("datamap", "backend/datamap.py")

SAMPLE = [
    "config.json", "config.backup-before-x.json", "config.json.lock", "history.json", "history.json.lock", "task-state.json",
    "feedback.json", "connections.json", "slackbot.json", "chat-slot.json", "pipeline.json", "run-request.json",
    "refresh-request.json", "refresh-done.json", "catchup.json", "skill-effective.md", "skill-effective.md.tmp",
    ".mcp-token", ".notified", ".toast/alba-toast-1", ".kirocrew-deps.lock", "logs/backend.log", "logs/backend.log.lock",
    "knowledge/brief-2026-01-01.md", "knowledge/tasks.md", "knowledge/README.md", "out/brief-out.json", "out/.brief-out.done",
    "out/linkedin-history.json", "sources/_index.json", "sources/work/gmail-a.json", "sources/work/linkedin-a.json",
    "sources/work/slackbot-s1.json",
]


def _walk(base):
    for root, dirs, files in os.walk(base):
        for f in files:
            yield os.path.relpath(os.path.join(root, f), base).replace(os.sep, "/")


def test_every_row_is_well_formed():
    for pat, zone, writers, readers, note in dm.ROWS:
        assert zone in dm.ZONES, pat
        assert note and writers is not None and readers is not None, pat


def test_sample_files_are_mapped():
    missing = [p for p in SAMPLE if dm.lookup(p) is None]
    assert not missing, missing


def test_unmapped_file_has_no_zone():
    assert dm.lookup("surprise.json") is None
    assert dm.lookup("sources/work/notes.txt") is None


def test_agent_outputs_are_quarantine_and_never_trusted_or_ledger():
    for p in ("out/brief-out.json", "sources/w/linkedin-a.json", "sources/w/slackbot-a.json"):
        assert dm.zone_of(p) == "quarantine"
    for pat, zone, writers, _, _ in dm.ROWS:
        if zone in ("trusted", "ledger"):
            assert not set(writers) & set(dm.AGENT_NAMES), pat


def test_ledger_is_not_read_or_written_by_agents():
    for pat, zone, writers, readers, _ in dm.ROWS:
        if zone == "ledger":
            assert not (set(writers) | set(readers)) & set(dm.AGENT_NAMES), pat


def test_data_folder_on_disk_has_no_unmapped_file():
    """Lists the real data folder (ALBA_DATA_DIR or the Crew default) and fails on a file with no mapping."""
    base = os.environ.get("ALBA_DATA_DIR") or os.path.expanduser("~/.kiro/crew/apps/alba/data")
    if not os.path.isdir(base):
        return  # CI has no data folder
    unmapped = [p for p in _walk(base) if "/node_modules/" not in p and dm.lookup(p) is None]
    assert not unmapped, unmapped


def test_data_file_names_used_in_code_are_mapped():
    """Every data file name written as a literal in backend, crons and mcp code has a mapping."""
    names = set()
    for sub in ("backend", "crons", "mcp"):
        for f in os.listdir(os.path.join(ROOT, sub)):
            if not f.endswith(".py") or f == "datamap.py":
                continue
            with open(os.path.join(ROOT, sub, f), encoding="utf-8") as fh:
                names |= set(re.findall(r"""["']([A-Za-z0-9_.-]+\.(?:json|md))["']""", fh.read()))
    # files of the code folder (app.json, skills, assets), not of the data folder
    not_data = {"app.json", "hero-images.json", "SKILL.md", "core.md", "folders.md", "discord.md", "googlechat.md", "linkedin.md",
                "web.md", "slackbot.md"}
    unmapped = sorted(n for n in names - not_data if dm.lookup(n) is None
                      and all(dm.lookup(d + n) is None for d in ("out/", "knowledge/", "sources/x/")))
    assert not unmapped, unmapped
