"""Map of every file under Alba's data folder to a trust zone (Requirements 12.1 to 12.4, task 4.1).

Purpose: one reviewable table of what Alba reads and writes today, and which of the three target stores
(quarantine.db, trusted.db, ledger.db) each file will move into. tests/test_datamap.py fails on a file with no row.
Constraints: standard library only, no I/O at import. Paths are relative to the data folder, with "/" separators.

Zones
  quarantine  raw collector output and agent drafts. Written by an agent, read only by the backend (promote).
  trusted     what Alba acts on. Written only by backend code (and the pipeline scripts it runs), never by an agent.
  ledger      append-only record of what Alba did. Written only by backend code.

Writers and readers use these names: backend, pipeline (crons/pipeline.py), cron (other crons/*.py), mcp (mcp/server.py),
brief-agent, collector (LinkedIn and Slackbot browser steps), chat-agent, page (UI through the backend), crew (Kiro Crew itself).
"""
from __future__ import annotations

import fnmatch

QUARANTINE, TRUSTED, LEDGER = "quarantine", "trusted", "ledger"
ZONES = (QUARANTINE, TRUSTED, LEDGER)

# (pattern, zone, writers, readers, note). First match wins, so specific rows come before general ones.
ROWS: list[tuple[str, str, tuple[str, ...], tuple[str, ...], str]] = [
    # --- quarantine: written by an agent ---
    ("out/brief-out.json", QUARANTINE, ("brief-agent",), ("backend",),
     "Brief draft. cfgstore.apply_brief_out merges it into config.json after check_brief_format. Target: brief_submit"),
    ("out/linkedin-history.json", QUARANTINE, ("collector",), ("backend", "pipeline"),
     "LinkedIn stats history written by the collector step"),
    ("sources/*/linkedin-*.json", QUARANTINE, ("collector",), ("backend", "brief-agent"),
     "Raw LinkedIn snapshot from the browser step. Redacted afterwards by safety.redact_sources. Target: snapshot_put"),
    ("sources/*/slackbot-*.json", QUARANTINE, ("collector",), ("backend", "brief-agent"),
     "Raw Slackbot recap snapshot from the browser step. Target: snapshot_put"),
    # --- trusted: written by backend code only ---
    ("config.json", TRUSTED, ("backend", "pipeline", "cron"), ("backend", "pipeline", "cron", "mcp", "brief-agent", "chat-agent", "page"),
     "Spaces, accounts, lang, about, focus, frequency, health, tasks, reminders, brief. Agents read it, never write it"),
    ("config.backup-*.json", TRUSTED, ("backend",), (), "Copies of config.json made before a manual change. Old, not read by code"),
    ("history.json", TRUSTED, ("backend",), ("backend", "brief-agent", "page"), "One brief per date, replaced briefs archived"),
    ("task-state.json", TRUSTED, ("backend",), ("backend", "page"), "The user's ticks on tasks: the source of truth for task status"),
    ("feedback.json", TRUSTED, ("backend",), ("backend", "brief-agent"), "Votes (thumbs up and down) on updates"),
    ("connections.json", TRUSTED, ("backend",), ("backend", "cron", "mcp"), "accountId to app and url. No secrets"),
    ("slackbot.json", TRUSTED, ("backend",), ("backend", "cron"), "Saved Slackbot chat address per account"),
    ("chat-slot.json", TRUSTED, ("backend",), ("backend", "page"), "Name of the hen's current chat"),
    ("pipeline.json", TRUSTED, ("pipeline",), ("backend", "pipeline"), "Pipeline step state: last start, status, counters"),
    ("run-request.json", TRUSTED, ("backend",), ("pipeline",), "Manual run request written by the page"),
    ("refresh-request.json", TRUSTED, ("pipeline",), ("backend",), "The pipeline asks for fresh snapshots before the brief"),
    ("refresh-done.json", TRUSTED, ("backend",), ("pipeline",), "The backend confirms the refresh"),
    ("catchup.json", TRUSTED, ("backend",), ("backend",), "Old catch-up marker. No current writer in the code"),
    ("sources/_index.json", TRUSTED, ("backend",), ("backend", "brief-agent", "mcp"), "List of snapshots"),
    ("sources/*.json", TRUSTED, ("backend",), ("backend", "brief-agent", "mcp"),
     "Snapshot of a connected account, redacted and marked readOnly. Target: promoted snapshots"),
    ("out/.brief-out.done", TRUSTED, ("backend",), ("backend",), "Marker: the draft in brief-out.json was merged"),
    ("knowledge/*.md", TRUSTED, ("cron",), ("crew",),
     "Knowledge export (crons/knowledge.py): brief, tasks, reminders. tasks-done.md is open decision D9"),
    ("skill-effective.md", TRUSTED, ("cron",), ("brief-agent",), "Brief skill assembled for the connected apps (crons/skill_build.py)"),
    (".mcp-token", TRUSTED, ("backend",), ("backend", "mcp"), "Token the tool server sends to /mcp/call. Target: run token, see D7"),
    (".notified", TRUSTED, ("backend",), ("backend",), "Last brief the desktop notice was shown for"),
    (".toast/*", TRUSTED, ("backend",), ("backend",), "Cached notification helper and artwork"),
    (".kirocrew-deps.lock", TRUSTED, ("crew",), ("crew",), "Kiro Crew's dependency lock"),
    ("*.json.lock", TRUSTED, ("backend",), ("backend",), "Lock file next to a JSON file (cfgstore)"),
    ("*.tmp", TRUSTED, ("backend", "cron"), ("backend", "cron"), "Temporary file of an atomic write, replaced at once"),
    # --- ledger ---
    ("logs/backend.log", LEDGER, ("backend", "pipeline"), ("page",), "Text log of what the backend did. Target: audit lines in ledger.db"),
    ("logs/backend.log.lock", LEDGER, ("backend",), ("backend",), "Lock file of the log"),
]

# Sub-agents never get any of these rows as a reader or writer of the ledger.
AGENT_NAMES = ("brief-agent", "chat-agent", "collector")


def lookup(rel_path: str) -> tuple[str, str, tuple[str, ...], tuple[str, ...], str] | None:
    """The row for a path relative to the data folder, or None when it has no mapping."""
    p = rel_path.replace("\\", "/")
    if p.startswith("./"):
        p = p[2:]
    for row in ROWS:
        if fnmatch.fnmatchcase(p, row[0]):
            return row
    return None


def zone_of(rel_path: str) -> str | None:
    row = lookup(rel_path)
    return row[1] if row else None
