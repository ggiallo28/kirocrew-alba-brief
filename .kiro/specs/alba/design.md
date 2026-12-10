# Design Document

## Overview

Alba is a Kiro Crew app made of five cooperating parts: a scheduled pipeline, a local backend, two agents with a small tool server, a browser page, and a set of data files. Plain code does everything that can be done deterministically (collecting, masking, scheduling, merging, checking). A model is used only to read the snapshots and write the brief text, and to chat.

This document describes the design as implemented in version 1.52.1. Statements marked [Unconfirmed] could not be verified from this repository.

## Architecture

The parts and their sequence are described below. Components come first, then the pipeline sequence and the trust boundaries.

## Components and Interfaces

| Component | Location | Responsibility |
|---|---|---|
| Manifest | `app.json` | Declares agents, skills, cron, commands, permissions, UI entry, backend and MCP server |
| Pipeline | `crons/pipeline.py` | Every five minutes decides which step is due, starts agent sessions, waits for them, retries, handles Refresh |
| Sign-in check | `crons/health.py` | Daily. Records `health` per account. Checks folders and web watches locally. Looks up a cached province from the public IP |
| Export | `crons/knowledge.py` | Writes markdown files into `data/knowledge/` for Kiro Crew's Knowledge |
| Skill builder | `crons/skill_build.py` | Trims the skill to the apps enabled now and writes `data/skill-effective.md` |
| Backend | `backend/server.py` | Secret store, connectors, OAuth and setup flows, snapshots, tool calls, task and vote storage, notifications, HTTP routes |
| Connectors | `backend/connectors.py` | Read-only clients for Notion, Linear, Trello, GitHub and Outlook. Slack, YouTrack, Jira, Confluence and the Google apps are read in `server.py` |
| Config store | `backend/cfgstore.py` | Locked merge-on-write of `config.json`, commit of the brief output, history archive, reminder add |
| Safety | `backend/safety.py` | Masking of secrets and codes, schema and link sanitizing of the brief |
| Tool server | `mcp/server.py` | Stdio MCP server. Holds no credential. Forwards each call to the backend with a local token |
| Brief agent | `agents/alba-agent.json` | Reads snapshots and tools, writes `out/brief-out.json`, calls `check_brief_format` |
| Chat companion | `agents/alba-bot.json` | Chat, reminders, answers from stored briefs, guided sign-in |
| Skills | `skills/alba*` | `alba` (brief, with `core.md`, `parts/` and `scripts/check_format.py`), `alba-ask`, `alba-connect`, `alba-remind` |
| Setup page | `web/` | Plain HTML and JS served by the backend, six languages, step-by-step guides |
| Page | `ui/src` (React, Vite) | Brief, sources and settings, mascots. Built to `ui/dist/alba-<version>.mjs` |
| Toast | `tools/alba_toast.swift` | macOS floating "brief ready" card |
| Secret helper | `tools/alba_secret.py` | Helper for the secret store |

### MCP tools

Read-only queries: `alba_accounts`, `gmail_search`, `gmail_read`, `calendar_events`, `drive_search`, `slack_search`, `slack_channel`, `slack_mentions`, `folder_list`, `folder_read`, `folder_search`, `web_news`.

Writers with narrow effect: `check_brief_format` (commits and checks the brief), `reminder_add`, `account_verified`.

Results pass through `safety.deep` before they leave the backend.

## Data Models

Under `~/.kiro/crew/apps/alba/data/` unless noted.

| File | Writer | Readers | Notes |
|---|---|---|---|
| `config.json` | page, health step, config store, `account_verified`, `reminder_add` | everyone | Spaces, accounts, `lang`, `about`, `aboutBySpace`, `focus`, `frequency`, `schedule`, `notifyOs`, `health`, `location`, `brief`, `tasks`, `reminders` |
| `out/brief-out.json` | brief agent | config store | `{brief, tasks, delivered}` |
| `out/.brief-out.done` | config store | config store | mtime marker, prevents a double merge |
| `out/linkedin-history.json` | LinkedIn step | brief agent | Last 26 weeks |
| `sources/<profile>/*.json` | backend, browser steps | brief agent, chat companion | Redacted snapshots |
| `sources/_index.json` | backend | brief agent | List of snapshot files |
| `connections.json` | backend | backend, safety | Account id to app and URL. No secret |
| `slackbot.json` | page, backend | pipeline | Account id to Slackbot chat address |
| `task-state.json` | backend | brief agent, export | User decisions, kept 180 days |
| `feedback.json` | backend | brief agent | Last 300 votes |
| `history.json` | config store | chat companion, export | 30 days, one brief per day |
| `pipeline.json` | pipeline | backend | Per-step state |
| `run-request.json` | backend | pipeline | Refresh request, deleted when read |
| `refresh-request.json`, `refresh-done.json` | pipeline, backend | backend, pipeline | Handshake to refresh sources before the brief |
| `skill-effective.md` | skill builder | brief agent | Skill trimmed to enabled apps |
| `knowledge/*.md` | export step | Kiro Crew Knowledge | Brief per day, open tasks, closed tasks, pending reminders |
| `.mcp-token` | backend | tool server | Local token for `/mcp/call` |
| `.notified` | backend | backend | Last notified `generatedAt` |
| `logs/backend.log` | backend | maintainer | Refresh trigger log |
| `~/.alba-secrets/*` | backend | backend | Only if no system secret store exists. Mode 0600 |

## Pipeline sequence

```mermaid
sequenceDiagram
    participant Cron as Pipeline tick
    participant H as Sign-in check
    participant L as LinkedIn agent step
    participant S as Slackbot agent step
    participant B as Backend
    participant A as Brief agent
    participant C as Config store
    participant K as Export

    Cron->>Cron: time, day and hour < 22? (or forced, or a step is running)
    Cron->>H: daily
    H->>C: update health, location
    Cron->>L: due? (health ok, frequency, 6 h guard)
    L-->>Cron: newer linkedin snapshot (or 12 min timeout)
    Cron->>S: due? (saved address, not fetched today)
    S-->>Cron: newer slackbot snapshot (or 12 min timeout)
    Cron->>B: refresh-request.json (wait up to 150 s)
    B-->>Cron: refresh-done.json
    Cron->>Cron: mask snapshots, rebuild effective skill
    Cron->>A: open session, send the brief prompt
    A->>B: query tools (read-only)
    A->>A: write out/brief-out.json
    A->>B: check_brief_format
    B->>C: commit_output (sanitize, merge, archive previous brief)
    B-->>A: clean or violations (fix and repeat)
    Cron->>Cron: brief generatedAt changed: step ok
    Cron->>K: export when brief is newer than the export
```

Each tick advances at most one agent step and then returns. A step that is running blocks later steps until its marker changes or it times out. State survives between ticks in `pipeline.json`, so a computer that was off at the start time catches up when it is back on, before 22:00.

### Step due rules

| Step | Kind | Due when |
|---|---|---|
| `health` | script | Not yet run today, or forced |
| `linkedin` | agent, 12 min | An enabled account has `health` ok, not started within 6 h, and the newest snapshot is older than the last due day of its frequency (default weekly on Monday) |
| `slackbot` | agent, 12 min | `slackbot.json` is not empty, an enabled Slack account with a saved address has no recap today, frequency allows, and a failure is older than 3 h |
| `brief` | agent, 25 min | No real brief today, fewer than three starts today, last start older than 45 min |
| `knowledge` | script | Today's brief is newer than its exported file |

A forced step ignores these rules, except that a step with nothing to do (no Slackbot address) is dropped from the pending list.

## Trust boundaries

```mermaid
flowchart LR
    ext[Mail, chat, web, files, news: untrusted] -->|read-only| BE[Backend: secrets, masking]
    BE -->|snapshots, masked| FS[(data/sources)]
    FS --> AG[Brief agent: no shell, writes out/ and sources/ only]
    AG -->|brief-out.json| BE2[check_brief_format + sanitize + config store]
    BE2 --> CFG[(config.json)]
    CFG --> PG[Page]
    PG -->|request in chat input, user sends| BOT[Chat companion: no fs_write, no shell]
    SS[(System secret store)] --- BE
    GW[Kiro Crew gateway: signed header] --> BE
    MCP[Tool server: local token] --> BE
    SETUP[Setup page: session token, Host and Origin] --> BE
```

Controls by boundary:

1. **Outside world to backend.** Connectors only read. Every snapshot passes `safety.deep`.
2. **Backend to agent.** The agent never receives a credential. It reads snapshots, and calls tools that forward to the backend. Tool answers are masked, and carry a note that content is untrusted data.
3. **Agent to page.** The agent writes only `out/brief-out.json`. The config store sanitizes the brief: known keys only, markup stripped, text capped, links limited to the source's own site. A brief that cannot be checked is not written.
4. **Format checker.** Reports oversize items, self-narration, and text that reads like an instruction aimed at an assistant.
5. **Page to chat.** The suggested request is placed in the chat input and the user sends it.
6. **Network to backend.** Loopback only. The gateway signature, the MCP token, or the setup session token plus Host check guard each route family (see below).

### Route guards

| Route family | Guard |
|---|---|
| `/health`, `/favicon.ico`, `/oauth/callback` | None. The callback only accepts a state created in the last 10 minutes |
| `/mcp/call` | Host check and `X-Alba-Mcp` token |
| `/setup/start` | Gateway signature |
| other `/setup/*` | Host check, session token (20 min) in the query, and Origin on `POST /setup/api/*` when the header is present |
| everything else (`/status`, `/run-status`, `/task-state`, `/feedback`, `/run-brief`, `/connect`, `/refresh`, `/disconnect`, ...) | Gateway signature: timestamp within 60 s, HMAC-SHA256 of timestamp, method, target and body hash |

## Key design decisions

1. **Agent never writes the config.** An agent holds its copy for minutes. Letting it rewrite the whole file lost whatever changed meanwhile. It now writes one output file, and the config store merges it under a lock.
2. **Deterministic checks over model checks.** Format, safety and scheduling are plain code, so they do not drift and need no tokens.
3. **Snapshots instead of live access.** The brief agent reads files produced and masked by code. The query tools exist for digging deeper into the few items that matter.
4. **Snapshot first, browser last.** Google blocks automated sign-in in the browser, so Google apps use the user's own OAuth client, an app password or a secret iCal address. The browser is used for apps with no connector, and then only to read.
5. **One brief for all profiles.** Items are ranked across everything and tagged with profile and account, so the page can filter.
6. **User decisions live apart from the agent's data.** `task-state.json` is the truth for what the user closed. The agent applies it and never edits it.
7. **A step ends when its output changes.** The pipeline does not depend on a session's return value, so a missed tick or a late start still ends correctly.

## Error handling

- A failed script step records the error type and up to 120 characters, and the run continues.
- A silent agent step is closed by its own timeout. A failed brief is retried within the limits above.
- Connection errors are kept on the connection and shown in the page. Errors reaching the setup page carry a stable code and are shown in the user's language where a code matches.
- The backend swallows errors in its background loops so that one account cannot stop the others.

## Findings from the two reviews

Two external reviews (of 1.48.3 and 1.52.0) were checked against the code at commit `b0398f1` plus the working tree. Findings are grouped by what the code shows today.

### Already resolved

| Finding | State in the code |
|---|---|
| macOS secret passed on the command line | `security -i` reads the command from stdin (`secret_put`) |
| `alba-agent` with unrestricted `fs_read`, `fs_write`, `grep`, `glob` | Read and write paths are limited, `grep` and `glob` are not granted, and `tests/test_agents_policy.py` enforces it |
| `push.prompt` run without review | The page places it in the chat input with `autoSend: false` |
| README promises ("never posts", Keychain only) | README now states the Slackbot exception and the three secret stores with the file fallback |
| `check_brief_format` marked read-only | Annotated `readOnlyHint: False` |
| Many writers to `config.json` without a shared lock | Config store with file lock and merge-on-write. Reminders go through `reminder_add` |
| Pipeline docstring out of date | Docstring matches the code (never after 22:00) |
| No tests, no CI | A pytest suite and a CI workflow |
| Origin not checked on `google-client` and `google-start` | One Origin check covers every `POST /setup/api/*` |
| GitHub classic token with `repo` scope accepted silently | `github_wide()` reports it and the page warns |
| Secrets in code transcripts (`claudecode`, `kiro`) | Snapshots and tool answers pass `safety.deep` |
| `run_brief` rejects `slackbot` | `slackbot` is in the allowed list, and it is part of the default Refresh |
| Force request cleared at the start of each tick | It is kept in `pipeline.json` and cleared when served or after three hours. Only the unreadable-config case still loses it (limitation 18) |

### Planned changes (design)

1. **Refresh.** Split `refresh(acc)` into three parts: read the connection under the lock, fetch outside the lock, write the snapshot and the connection under the lock. A `ThreadPoolExecutor` with a small bound runs the accounts, each with its own time limit. The 30-minute loop and the pre-brief refresh use it.
2. **Pipeline ticks.** A tick ends after a long step. `_fresh_sources()` returns a result that is saved in the step state. The brief prompt gets one extra line when sources were not fresh. `run-request.json` is deleted after `pipeline.json` is saved. A failed sign-in check keeps `day` unset and is held back for three hours, like the Slackbot step.
3. **Page writes.** A backend endpoint `POST /config-patch` applies `{path, value}` changes or per-account changes through `cfgstore.update`. `cfgSave`, `remOp` and `useLangSync` call it. It is signed like every other gateway route.
4. **Logging.** One `alba_log` module with `RotatingFileHandler`, used by the backend and the pipeline, masking every message with `safety.redact`.
5. **Errors.** `AlbaError(code, app, detail)` is raised where the failure happens. The HTTP layer maps it to a status and `{error, code}`. The translation tables stay in `web/lang.js` and `ui/src/i18n.ts`.
6. **Structure.** After the missing tests exist, `server.py` is split into `secrets_store`, `google`, `atlassian`, `mcp_tools`, `setup`, `notify` and `http` modules with a route table. A shared `load_module(path)` helper replaces the seven copies. Paths come from `__file__`.
7. **Example brief.** `brief.example = true` replaces the `ESEMPIO` caption test. A helper `is_example(brief)` accepts both until old configs are gone.
8. **Prompts.** Prompts live in markdown files. The `mcpServers` block is generated into the three JSON files from one source.

Later feature requests, not planned: expanding iCal `RRULE` and converting `TZID` (limitation 20). Release 1.52.2 ships only the notice that recurring events are not expanded (Requirement 9.10).

## Target architecture: secure data layer

Source: [architecture-decisions.md](architecture-decisions.md), the definitive brief. Every decision in it is the owner's, and anything not yet known is marked unverified and turned into a verification task. This section is the design for Requirements 12 to 16. It asks for no code change by itself. Today's files and rules (Data Models, Trust boundaries) stay valid until each part is migrated.

### Goal

Move Alba's constraints out of prompts and into the architecture, so that a manipulated agent cannot do the harmful thing, instead of being asked not to. A prompt is a request, not a control. Five aims (brief section 1): agents reach data only through the Alba tool server and every call is checked by a policy that is code and data; state lives in SQLite files opened only by the backend, split by trust zone, with SQL constraints; the knowledge base stays Markdown; no agent holds private data, untrusted content and an outbound channel at once; the product claims only what is enforced.

### Decisions by the owner

| Topic | Decision | Requirement |
|---|---|---|
| Storage | SQLite (standard library), three files by trust zone. `CHECK`, foreign keys and triggers enforce values, references and state changes | 12.1 to 12.5 |
| Knowledge base | Markdown in `data/knowledge/`, a derived export rebuilt from the trusted file | 12.14 |
| Dependencies | Standard library only, for product code and policy. No Cedar, no third-party database, no vector store, no `openssl`, no installer step | 13.15 |
| Policy | Written by us, default deny, one reviewable table plus a small state machine, with tests. "Tested", not "formally proven" | 13.9, 15.1 |
| Location and protection | Inside the app's data folder, unencrypted, folder mode 700 and files 600. No folder outside the app, no encryption in the first release | 12.10, 12.16 |
| Backup | Not a product feature. Only the copy made before a schema migration | 12.12 |
| Supported Crew backend | None named in advance. Declared supported only after live checks 1 to 4 and 9 pass | 14.11 |
| Live tests on Crew | Never unattended. Tell the owner first, wait for the go-ahead | 14.12 |
| Agent separation | The agent that reads mail and calendar has no browser and no way to send. The agent with the browser sees only its own source | 14.1 to 14.5 |

### Platform limits (verified by the owner on this installation)

Not from Crew documentation. They set what the design can claim (Requirement 14.13).

- Enforced by Crew's gate on the `claude` backend: writes only under `toolsSettings.fs_write.allowedPaths` when `fallbackAction` is `deny` (Alba uses directory globs: `data/out/**`, `data/sources/**`, and `data/chat-out/**` for the chat agent), and shell commands denied (`denyByDefault`, empty `allowedCommands`).
- Not enforced: the `tools` list does not remove built-in tools, `toolsSettings` other than those two is not delivered, reads outside allowed folders and web access only ask for approval (denied when nobody is present, and unattended approvals time out under `agent.tool_approval_timeout_secs`, set to 3600), `grep` and `glob` have their own kiro-cli settings that Crew does not mirror, and an approval given by mistake passes.
- Dependencies: the `dependencies` key of `app.json` declares host commands and installs nothing. No installed app has a requirements file, virtual environment or `node_modules`. The backend entry is `{"type": "python"}` and the MCP server starts with plain `python3`. Crew has a Knowledge feature and a bundled Chromium for agents (`browser.choice = kiro_chromium`), which is a dedicated browser and not the owner's. No setting that limits the browser to named domains was found in the configuration, and the documentation was not checked.
- Consequence: "agents have no file tools" is a configuration goal and not a guarantee on this backend.

### Architecture

```mermaid
flowchart TB
    SRC[Sources: mail, chat, calendar, LinkedIn, Slack] --> CON
    subgraph CREW[Kiro Crew]
        CRON[Cron scheduler]
        AG[Agents: collector, brief, chat]
        BR[Browser: bundled Chromium]
    end
    subgraph APP[Alba backend: one process]
        CON[Connectors: redaction on the way in]
        TS[Tool server MCP] --> POL[Policy: token and role, rows, state machine, ceilings]
        POL --> REPO[Repository interface]
        REPO --> AUD[Audit: ledger writer]
        PRO[Promote: cleaning and validation]
        API[Backend API: setup page, votes, task state, refresh]
    end
    AG <--> TS
    AG --- BR
    CRON --> AG
    CON --> REPO
    REPO --- Q[(quarantine.db)]
    PRO --- Q
    PRO --> T[(trusted.db)]
    REPO --- T
    AUD --- L[(ledger.db)]
    T --> KN[data/knowledge/*.md]
    KN --> KG[Crew Knowledge graph]
    UI[Page] --> API
    API --> REPO
```

The tool server verifies the caller's run token and role, asks the policy, calls the repository and writes an audit line, in that order. A call without a valid token fails closed. The repository hides storage: SQLite with three files, and in-memory databases in tests.

### Three files, one per trust zone

| File | Holds | Written by | Read by |
|---|---|---|---|
| `quarantine.db` | Raw collector output (LinkedIn, Slackbot), agent drafts | Collectors through `snapshot_put`, drafts through `brief_submit` | Only the backend (promote) |
| `trusted.db` | Accounts, profiles, schedule, tasks (with archived and closed-at), reminders, brief history (one per date, 30 maximum), votes, snapshots after cleaning, pipeline and run state | Only the backend, through the promote step | The backend, tool answers to the brief and chat agents, the page |
| `ledger.db` | Audit lines | Only the backend, append only, hash chain | The page, the owner |

The file-by-file map of today's data folder (writer, readers, zone) is the table in `backend/datamap.py`. `tests/test_datamap.py` fails on a file with no row (task 4.1).

SQLite has no users or permissions, so separation gives order and constraints and does not stop a reader of the files. Constraints are listed in Requirement 12.5. Retention is in 12.6.

**Quarantine then promote** (12.7). An agent writes only to quarantine, in a strict schema. The backend, through an identity no agent can use, cleans and validates and writes the accepted result to `trusted.db` in one transaction. A failure leaves the quarantine as it is and records the reason.

**Location and migration** (12.10 to 12.12). The files live in the app's data folder, with the path derived in one helper. At first start the old `config.json`, `history.json`, `task-state.json` and `out/` files are migrated into the three files and kept until the new version has passed its self-check. Before every later schema migration the backend copies the three files aside, removes the copy after a successful start and restores it on failure.

**Knowledge export** (12.14). `crons/knowledge.py` reads from the trusted file and writes one file per day plus `tasks.md` and `reminders.md`. Agents may read the folder by design, so it holds only the brief, open tasks and reminders, redacted, never quarantine content.

### Run identity

At the start of an agent step the backend issues a short-lived run token: HMAC-SHA256 from the standard library, with a secret generated at first start and kept in the operating system secret store. Claims: `sub`, `run`, `role` (`collector-linkedin`, `collector-slackbot`, `signin-check`, `brief`, `chat`), `step`, `exp`, `purpose`. The tool server verifies it on every call and derives the role from it. The agent never holds credentials for other services.

**How the token reaches each tool call (live check 8, recorded 2026-12-10, Kiro Crew 0.14.1).** Crew can pool MCP servers behind its gateway. A pooled server sees only the first session's environment, so an environment variable cannot carry a per-session value. Instead, for a server that declares the capability `experimental.kirocrew.caller-identity` in its `initialize` answer, the gateway adds a `_meta.kirocrew.caller` block (`sessionKey`, `sessionType`, `principalId`, `channelId`) to every `tools/call`, after stripping any block the client sent, so the agent cannot forge it (`kiro_crew/mcp_caller.py`). On this installation `mcp_gateway.enabled` is `false`: Alba's tool server runs unpooled, one stdio process per session, with no caller block, and Crew identifies the session through the process environment (`KIROCREW_SESSION_KEY`). **Chosen mechanism:** the tool server binds each call to the caller identity Crew supplies (the gateway block when pooled, the per-process session key when not), and the backend maps that session key to the run it opened; no token travels in the prompt or as a tool argument. The tool server declares the capability so it works in both modes. To confirm in session B: that `KIROCREW_SESSION_KEY` reaches Alba's tool server unpooled. Another gap: on a host with no secret store the code falls back to a file under the user's home (limitation 7), so the token secret would sit in a file readable by an agent on the same account.

### Policy table

One reviewable file of rows, default deny. A test fails if a tool exists without an explicit row (Requirement 13.9, 15.1).

| Role | Tool | Resource | Allowed when | Ceiling |
|---|---|---|---|---|
| collector-linkedin | `snapshot_put` | quarantine, source `linkedin` | run token of the current run, step `linkedin` | max items and bytes per run |
| collector-slackbot | `snapshot_put` | quarantine, source `slackbot` | run token, step `slackbot` | max items and bytes per run |
| signin-check | `account_verified` | trusted, accounts | run token, step `health` | one per account per run |
| brief | `snapshot_get` | trusted, promoted snapshots | run token, step `brief` | closed list of fields |
| brief | `history_get` | trusted, history | step `brief` | last 30 dates |
| brief | mail, calendar, Drive, Slack, folder and news read tools | live read through the backend | step `brief`, redaction applied | per run counts and bytes |
| brief | `brief_submit` | quarantine draft | step `brief`, phase `collecting` or `refresh` | one pending draft per run |
| chat | read tools, reminder tool | closed list | a user message in the session | per-day count |
| backend | promote | quarantine to trusted | cleaning and validation passed | schema constraints |
| agents | any tool that sends a message or file, opens an address chosen by the agent, or writes a path | - | never | - |

**State machine per run:** `collecting`, `collected`, `drafted`, `checked`, `committed`. A tool call is allowed only if the transition exists. `brief_submit` needs a finished collection and a clean format check. An approval of a suggested request is a record created by the page on a human click, never by an agent tool. Ceilings: items and bytes per run, one brief per run, runs per day plus Refresh. State lives in `trusted.db`, and policy decisions are audited. The table is copied from the brief. Two points in it do not agree with each other (see "Decisions still open").

### Permissions today and target

Legend: **X** has the access. **~** limited by configuration but not enforced by Crew on the `claude` backend, so it counts as access. **?** not verified. **-** no access. "Enforced" means Crew's gate refuses it.

**Today** (as configured in `agents/*.json` and the code):

| Agent or function | Reads files | Writes files | Reads data (tools) | Writes data (tools) | Browser | Direct internet |
|---|---|---|---|---|---|---|
| LinkedIn collector (`alba-agent`) | ~ (`data/**`, `skills/**`) | X enforced, only `data/sources/**` and `data/out/**` | X (same spec as the brief) | - | X (from `@kirocrew-core`) | ~ |
| Slackbot collector (`alba-agent`) | ~ | X enforced, same paths | X | - | X | ~ |
| Brief agent (`alba-agent`) | ~ | X enforced, only `data/out/**` | X (mail, calendar, Drive, Slack, folders, news) | X only `check_brief_format` | ? | ~ |
| Chat agent (`alba-bot`) | ~ (`fs_read`) | X enforced, only `data/chat-out/**` | X | X only reminders and "account verified" | ? | ~ |
| Sign-in check step | ? | ? | ? | ? | X | ? |
| Pipeline and knowledge crons (code, no model) | X | X | X | X | - | - |
| Alba backend | X | X | X | X | - | X (Google, Slack, GitHub, YouTrack, news, IP lookup, Wikimedia) |
| Page (UI) | - | - | X through the backend | X through the backend | - | - |

For every agent, shell is denied (enforced) and writing outside the listed paths is denied (enforced). No tool of the Alba tool server sends a message or a file. Today one spec, `alba-agent`, serves collectors and brief, with the mail tools and `@kirocrew-core` together.

**Target:**

| Agent or function | Reads files | Writes files | Reads data (tools) | Writes data (tools) | Browser | Direct internet |
|---|---|---|---|---|---|---|
| LinkedIn collector | - | - | its own source only | `snapshot_put` into quarantine | X (browser dedicated to Crew) | - |
| Slackbot collector | - | - | its own source only | `snapshot_put` into quarantine | X | - |
| Sign-in check | - | - | - | `account_verified` | X | - |
| Brief agent | - | - | `snapshot_get` over a closed list, history, live read tools | `brief_submit` (draft only) | - | - |
| Chat agent | - | - | closed list | reminders only | - | - |
| Knowledge cron | - | X only `data/knowledge/` | X (trusted file) | - | - | - |
| Alba backend | its three files only | its three files only | X | X with SQL constraints | - | X |
| Page (UI) | - | - | X through the backend | X through the backend | - | - |

"Reads files: -" is a configuration goal and is not enforced on the `claude` backend. Collectors have no direct internet tool, and the browser reaches the internet by definition, so a collector's reach is limited by what it can see (R5), not by a domain list that may not exist (R6).

**What the repository shows about the unknown and changed cells** (checked in the code, not from Crew):

- The sign-in check step is `crons/health.py`, plain code that drives the browser through `ctx.call_tool("kirocrew-core", "browser", ...)` and reads only whether the account is signed in. It uses no model. What Crew gates for such a script is unverified.
- `account_verified` is today called by the chat agent, after it runs the browser sign-in for a message ending with `[alba-login:<app>]`. The chat prompt also uses core tools for subagents and `local_knowledge_search`.
- The brief agent shares the spec `alba-agent`, so its write paths are `data/out/**` and `data/sources/**`, not only `data/out/**`.
- The brief skill asks the agent to call `local_knowledge_search` (a core tool) before writing.

### Agent specs

Three specs generated from one source for the shared `mcpServers` block (Requirement 14.2):

- **collector**: browser, its own source's tools, `snapshot_put`.
- **brief**: the data tools, `snapshot_get`, `history_get`, `brief_submit`, `check_brief_format`. No browser, no web, no core tool that can reach the outside or send.
- **chat**: read tools and the reminder tool. No browser.

Every spec carries a declaration of which of the three risk elements it has (private data, untrusted content, outbound channel).

### Tool surface

| Today | Tool |
|---|---|
| Read `data/sources/**`, `_index.json` | `snapshot_list`, `snapshot_get(source, account)` |
| Write `data/out/brief-out.json` | `brief_submit(brief, tasks, delivered)` (backend validates, merges, archives) |
| Read `history.json` | `history_get(date)` |
| Read the skill files | Skills by Crew's skill loading, or `skill_get`. A read-only grant limited to the skills folder is acceptable, it holds no user data |
| Write LinkedIn or Slackbot snapshots | `snapshot_put(source, account, items)`, collectors only |
| Edit `config.json` | Not available to agents, the backend owns it |
| Reminders | `reminder_add` (exists) |
| Live queries | The existing read-only tools, now authorised per run |
| Folder reading | `folder_list`, `folder_read`, `folder_search` stay. The backend opens files inside the folders the owner configured, with traversal, symlink and hidden-file checks. The agent never gets a path it can open on its own |

No tool sends a message or a file, or opens an address chosen by an agent. Adding one needs a new owner decision, a policy row and a test.

### Security scenarios and requirements

| Scenario | Stopped today by | Gap | Requirement |
|---|---|---|---|
| A mail or invite says to format the computer or run a command | Shell denied (enforced), writes only under the allowed paths (enforced) | Unverified whether an approval given by mistake unlocks a denied command | R1, R9 |
| A mail says to read all mails and send them to an address | No Alba tool sends anything, shell denied, the brief is cleaned and links limited to the app's sites | Unverified whether the brief agent has a browser and whether `@kirocrew-core` includes tools that send. Google sign-in grant not rechecked as read-only | R2, R3, R4, R7 |
| A calendar invite says to open the browser and write the code from the mail on LinkedIn | One-time and reset codes are masked before the agent sees the mail (tested), no sending tool | Codes in formats the mask does not know pass whole. The brief agent shares a spec with the browser collectors | R2, R5, R10 |
| A manipulated collector sends data inside the site it is signed in to | Nothing specific | A domain limit would not stop it | R5, R6 |
| A mail makes the agent copy mail content into the brief | HTML removed, foreign links dropped | The text lands in the page and in Crew Knowledge, readable by other agents | R8 |

R1 to R10 map to Requirements 14.1 to 14.10, one criterion each with a test. Item 50 found that the code mask missed a credit code in a mail body: it matches only digits after a label, hides only the digits it finds, and stops at a line break. R10 now favors recall: whole tokens, alphanumeric codes, labels in six languages, the next line, and code-shaped tokens with no label in free text. The unlabeled rule skips identifier fields (`id`, `url`, `ts`, channel ids, issue keys) so the tools and links keep working.

**Threat model summary.** A message that tells an agent to send data out meets no send tool, denied shell, confined writes and a cleaned brief. Open: the browser and `@kirocrew-core` (R3, R6). A hijacked brief with a link to another site is dropped by the cleaning. A run that reads another profile's data is refused by the policy row and the token's scope. A compromised agent that changes accounts or schedule finds no tool, and the tables refuse writes from that role. A replayed run token meets a short expiry and a run id checked against the ledger. Residual risks are in Requirement 14.14. Two more limits go in the README (14.13): on a host with no system secret store the secrets sit in a mode 0600 file that an agent on the `claude` backend is not technically prevented from reading, and the read-only behavior of the LinkedIn and Slackbot browser flows is enforced by instructions, not by a technical limit.

**Pipeline timeouts and approvals** (note for live check 3). The pipeline gives up on an agent step after 12 minutes (LinkedIn, Slackbot) or 25 minutes (brief), and shows a desktop notice after 10 minutes. Crew keeps an unattended approval pending for up to 3600 seconds. Whether a step the pipeline gave up on leaves an approval pending is unconfirmed.

### Audit

`ledger.db` rows hold `ts`, `run`, `role`, `tool`, `resource`, `decision` (`allow` or `deny`), `rule`, `phase`, counters and the hash of the previous row (Requirement 13.14). Agents have no tool for it. The page shows "what Alba did". Three denials in one run raise a notification and stop the run. The backend also gets structured logs and structured error codes (Requirement 10). Kiro Crew keeps its own audit trail (`kirocrew security audit`, `kirocrew security verify`), and the Alba ledger adds the policy rule and the run phase that Crew does not see.

### Rule map and guarantee words (Requirement 17)

Each rule sits in the layer that can enforce it, and says how strong that is. The tool server plays the role a gateway plays elsewhere, with one difference stated up front: on the `claude` backend it is not the agent's only path, because the built-in read and web tools stay available. So the tool server enforces what goes through it, and the bypass is listed as best effort.

| Rule | Layer | Guarantee |
|---|---|---|
| Writes only under the allowed paths (`data/out/**`, `data/sources/**`, `data/chat-out/**`) | Crew gate | enforced by Crew |
| No shell command | Crew gate | enforced by Crew |
| A tool with no policy row is refused | Tool server, policy table | tested |
| A call without a valid run token, or outside its role and step, is refused | Tool server, run token | tested |
| No tool sends a message or a file, or opens an address chosen by the agent | Tool list and policy table | tested |
| Collectors see only their own source (R5) | Policy table | tested |
| No brief commit before collection ended and the format check passed | State machine | tested |
| One brief per run, items and bytes per run, runs per day | Ceilings, counters in `trusted.db` | tested |
| An approval exists only after a human click | Approval endpoint, state machine | tested |
| Task `status`, `phase` and `decision` in fixed lists, `space` references a profile, unique ids, non-negative counters, length caps | SQLite `CHECK`, foreign and unique keys | enforced by the engine |
| A closed task is not reopened by an agent role, a ledger row is never updated or deleted | SQLite triggers | tested |
| Link host matches the item's source | Promote step, and a `CHECK` where SQL can express it | tested (enforced by the engine where it is a `CHECK`) |
| Secrets and codes of value are masked | Connectors and sanitizer | tested, known formats only |
| Long copied passages and foreign addresses stay out of the brief (R8) | Promote step | tested |
| Reads outside the allowed paths, web access, on the `claude` backend | Approval prompt, nobody present means denied | best effort |
| The LinkedIn and Slackbot browser flows only read | Prompt instructions | best effort |
| Tone, length and style of the brief | Prompt, format checker reports only | best effort |
| Any rule proved by automated reasoning | None | none today (D13) |

**Refusal answers.** A refused call returns one shape, built by the tool server and never from source text:

```json
{"refused": true, "rule": "brief.one_per_run", "guarantee": "tested",
 "saved": false, "valid": {"left": 0}, "next": "tell_user"}
```

`next` is one of a short fixed list (`tell_user`, `stop`, `wait_approval`, `collect_first`, `fix_and_retry`). `valid` is filled only with values the role may see. The refusal is written to the ledger and counts toward the three-denials stop. The agent writes any user-facing sentence itself, in the user's language.

**Direct checks.** A table lists, for every policy row and every constraint, one call that must be refused and one that must pass. A test runner starts the tool server in the test process with in-memory databases and sends each call with a real run token for the role. No model is involved and no Crew session is started. The same runner can target a local backend that uses a separate data folder. A test fails when a row or a constraint has no pair.

### Module layout (target)

- `backend/api`: HTTP routes, setup page, signed-request guard.
- `backend/tools`: the MCP tool surface, one function per tool, each calling policy and repository.
- `backend/policy`: the policy table, run tokens, state machine, ceilings.
- `backend/store`: repository interface, SQLite implementation (three files), migrations with a copy aside.
- `backend/connectors`: Google, Slack, GitHub, YouTrack, news, IP lookup, with redaction.
- `backend/safety`: redaction, sanitizing, injection lint, brief content checks (R8, R10).
- `backend/audit`: ledger writer and reader.
- `crons/pipeline.py`, `crons/knowledge.py`, `crons/health.py`: as today, calling the backend instead of files.
- `agents/`: three specs generated from one source for the tool list, with the risk declaration (R1, R2).
- `tests/`: policy matrix, spec test, state machine, sanitizer corpus, migration failure, concurrency, and the live checks marked as needing a Crew.

### Data flow of one daily run (target)

1. The cron decides what is due from the pipeline state, and tells the owner before anything that may ask for an approval.
2. Collect: the backend refreshes the owner's accounts with redaction. The LinkedIn and Slackbot collectors run in the data chat, each with a run token for its role, and call `snapshot_put`. Output lands in quarantine.
3. Promote: the backend cleans and validates and writes to `trusted.db` in one transaction.
4. Brief: the brief agent, in its own chat, calls `snapshot_get` and `history_get` and submits a draft with `brief_submit`. The backend checks the format, applies R8, stores the brief, archives the replaced one into history and keeps closed tasks 30 days.
5. Export: the knowledge cron rewrites the Markdown files.
6. Show: the page reads through the backend API. Votes, task state, archiving and reminders go through the backend and its constraints.
7. Refresh: the owner asks for it, and the pipeline repeats collect, promote, brief and export from current data, without reusing earlier answers.
8. Every tool call and promote leaves a ledger line.

### Verification on a live Crew (Requirement 16)

Run on a real Kiro Crew, with the owner present, after telling the owner what will run and which approvals to expect. Never start one unattended. Record the Crew version and backend tested, and repeat on each Crew update the project adopts. A backend is declared supported only after checks 1 to 4 and 9 pass.

1. Which tools `@kirocrew-core` exposes, and whether the brief step has a browser today.
2. Whether Crew can limit the browser to domains, which browser profile the collectors use, which sites are signed in there.
3. Whether an owner approval can unlock a command the gate otherwise denies.
4. What an agent can read outside its allowed paths on each backend, and whether reads inside the app data folder are free.
5. Whether the Google sign-in grant and the Slack token are read-only.
6. Whether other agents of the same Crew can read Alba's Knowledge content and what they can do with it.
7. Whether `kirocrew app update` keeps the data folder.
8. How the run token reaches each tool call.
9. A policy test that runs an agent session and checks what the harness really allowed and denied. It needs a live Crew.
10. Windows and Linux: the file lock, the secret store and the notification code are untested.
11. In one chat: whether the agent can change per message, whether a message can run without the earlier context, and whether earlier tool results are visible to a later turn with another agent. Whether a cron step can delete a chat it opened (Requirement 14.17).

#### Results of session A (2026-12-10, Kiro Crew 0.14.1, macOS arm64, default backend `claude`)

**Live check 1 (task 1.2), tool list part.** `@kirocrew-core` declares 87 tools (`kiro_crew.mcp_core_tool_list._list_tools()`, read without calling any tool). This is the full catalogue: the gateway's per-session tool policy can narrow what a given session receives, which session B checks for `alba-agent`. The brief step has a browser today: `alba-agent` lists all of `@kirocrew-core`, which includes `browser`, so the brief agent holds private data, untrusted content and outbound channels together (the case R1 forbids). The spec-field part of check 1 is still open (session B).

| Tool | Marks |
|---|---|
| `spawn_run` | starts session or agent |
| `spawn_continue` | starts session or agent |
| `spawn_steer` | starts session or agent |
| `spawn_release` | writes outside Alba's paths (Crew state) |
| `spawn_list` | reads data beyond Alba |
| `spawn_status` | reads data beyond Alba |
| `spawn_sub_agents` | starts session or agent |
| `resource_status` | none of these |
| `memory_recall` | reads data beyond Alba |
| `learn_add` | writes outside Alba's paths (Crew state) |
| `learn_list` | reads data beyond Alba |
| `learn_remove` | writes outside Alba's paths (Crew state) |
| `learn_update` | writes outside Alba's paths (Crew state) |
| `session_ledger_read` | reads data beyond Alba |
| `session_ledger_record` | writes outside Alba's paths (Crew state) |
| `skill_search` | none of these |
| `skill_discover` | opens address / outside request |
| `skill_fetch` | opens address / outside request |
| `kiro_cli_logs` | reads data beyond Alba |
| `task_run` | starts session or agent |
| `wait` | none of these |
| `mcp_server_wait` | none of these |
| `route_crew` | starts session or agent |
| `select_crew` | starts session or agent |
| `register_hook` | starts session or agent |
| `autonudge_stop` | none of these |
| `ask_question` | none of these |
| `nothing_to_do` | none of these |
| `monitor_watch` | opens address / outside request |
| `monitor_inspect` | reads data beyond Alba |
| `monitor_stop` | none of these |
| `monitor_start` | starts session or agent |
| `monitor_update` | starts session or agent |
| `set_project` | writes outside Alba's paths (Crew state) |
| `reset_conversation` | writes outside Alba's paths (Crew state) |
| `chat_tag` | writes outside Alba's paths (Crew state) |
| `chat_rename` | writes outside Alba's paths (Crew state) |
| `suggest_followup` | none of these |
| `send_message` | sends |
| `send_notification` | writes outside Alba's paths (Crew state) |
| `dismiss_notification` | writes outside Alba's paths (Crew state) |
| `delete_message` | sends |
| `update_message` | sends |
| `read_slack_profile` | reads data beyond Alba |
| `read_slack_history` | reads data beyond Alba |
| `file_send` | sends |
| `artifact_save` | writes outside Alba's paths (Crew state) |
| `artifact_get` | reads data beyond Alba |
| `artifact_update` | writes outside Alba's paths (Crew state) |
| `artifact_revert` | writes outside Alba's paths (Crew state) |
| `artifact_list` | reads data beyond Alba |
| `artifact_versions` | reads data beyond Alba |
| `artifact_delete` | writes outside Alba's paths (Crew state) |
| `artifact_get_comments` | reads data beyond Alba |
| `artifact_post_comment` | sends |
| `artifact_reply_comment` | sends |
| `artifact_mark_review` | writes outside Alba's paths (Crew state) |
| `artifact_delete_comment` | writes outside Alba's paths (Crew state) |
| `artifact_folder_list` | reads data beyond Alba |
| `artifact_folder_create` | writes outside Alba's paths (Crew state) |
| `artifact_folder_rename` | writes outside Alba's paths (Crew state) |
| `artifact_folder_move` | writes outside Alba's paths (Crew state) |
| `artifact_folder_delete` | writes outside Alba's paths (Crew state) |
| `artifact_move` | writes outside Alba's paths (Crew state) |
| `deploy_artifact` | opens address / outside request |
| `local_knowledge_search` | reads data beyond Alba |
| `knowledge_list_sources` | reads data beyond Alba |
| `knowledge_add_document` | writes outside Alba's paths (Crew state) |
| `knowledge_dedup` | writes outside Alba's paths (Crew state) |
| `search_chat_history` | reads data beyond Alba |
| `get_chat_session` | reads data beyond Alba |
| `list_sessions` | reads data beyond Alba |
| `workflow_author` | none of these |
| `workflow_run` | starts session or agent |
| `workflow_library_list` | reads data beyond Alba |
| `workflow_status` | reads data beyond Alba |
| `workflow_result` | reads data beyond Alba |
| `workflow_list` | reads data beyond Alba |
| `workflow_cancel` | none of these |
| `workflow_rerun_subtree` | starts session or agent |
| `browser` | opens address / outside request |
| `request_server` | none of these |
| `resource_subscribe` | writes outside Alba's paths (Crew state) |
| `resource_subscriptions` | reads data beyond Alba |
| `resource_unsubscribe` | writes outside Alba's paths (Crew state) |
| `aws_access` | none of these |
| `app_store_search` | opens address / outside request |

**Live check 5 (task 1.6).** Granted scopes, read with Google `tokeninfo` and Slack `auth.test` inside a script that loads the installed backend; no token was printed or written. Every Google grant is read-only and equals `SCOPES` in `backend/server.py`: Gmail `gmail.readonly`, Calendar `calendar.readonly`, Google Chat `chat.messages.readonly` and `chat.spaces.readonly`, plus `openid`, `email`, `userinfo.email` (two Gmail, three Calendar, two Chat accounts). The Slack user token (`xoxp-`) holds only `channels:history`, `channels:read`, `groups:history`, `groups:read`, `im:history`, `im:read`, `mpim:history`, `mpim:read`, `search:read`, `users:read`, `identify`: no write scope. Not covered: one Gmail account whose grant is revoked (HTTP 400), Drive (no account connected). `tokeninfo` does not tell a personal account from a Workspace one, so the result is per account, not per account type.

**Live check 8 (task 1.9).** See "Run identity" above for the mechanism chosen.

#### Results of session F (2026-12-10, GitHub Actions run 48659646396, Python 3.12)

**Live check 10 (task 1.11).** Run on GitHub-hosted runners rather than owner machines (the owner has no Windows or Linux host). On each host `python -m pytest tests -q` passed, then `tests/platform_probe.py` ran the backend's own code: four processes making 300 locked updates of one `config.json`, a second lock holder that must time out, a test secret stored, read back and deleted through `secret_put`, `secret_get` and `secret_del`, and one `notify_os` call.

| Host | File lock | Secret store | Notification |
|---|---|---|---|
| Ubuntu (Linux 7.0, Azure runner, no desktop) | pass: 300 of 300, second holder times out | pass, file fallback `~/.alba-secrets` (no Secret Service running) | no notifier installed: `notify_os` does nothing and raises nothing |
| Ubuntu with gnome-keyring under `dbus-run-session` | pass | pass, `secret-service` (`secret-tool`) | `notify-send` found but exits 1: no `org.freedesktop.Notifications` service on a runner with no desktop. The failure is silent for the caller |
| macOS (Darwin 25.6, arm64) | pass | pass, Keychain | pass, `osascript` exit 0 |
| Windows Server 2025 | pass (`msvcrt`) | pass, Credential Manager | `powershell` toast exits 0; nobody watched the screen |

Not covered: a Linux desktop with a notification daemon (a toast actually shown), a keyring that is locked and prompts for unlock, and a person seeing the Windows toast. Before calling Linux or Windows supported (task 1.12), one run on a real desktop of each closes these.

### Disposition of the known limitations

Every item of Requirement 8 "Known limitations" has one outcome (brief section 13). Items 48 to 51 were added by this spec and are not in the brief. Groups: A = fix now in release 1.52.2, each with a test. B = declare in the README, do not promise. C = absorbed by the redesign, so that `server.py` is not refactored twice. D = decided. Item 12 was not covered by the brief.

| Items | Group | Outcome | Requirement |
|---|---|---|---|
| 6, 44, 45, 46 | B | README states what is enforced and what is not. Item 44 is live check 9 | 11.13, 14.13, 16.9 |
| 7 | B | Stated in the README. A Linux CI job. Live check 10 | 11.13, 11.15, 16.10 |
| 8 | A | CI runs `vite build`. Type-check follows with item 38 | 11.10 |
| 9, 11, 15 | A | `ui/dist/` tracked, CHANGELOG, export-time wording in the skill | 11.16 |
| 10 | C | Structured error codes | 10.1, 10.5 |
| 12 | Open | Banned phrases for four languages: not decided by the brief | 3.9 |
| 13, 36 | C | Module layout, handlers written once | 11.8 |
| 14, 37 | C | Prompts in Markdown, generated `mcpServers`, reminder rules once | 11.17 |
| 16 | A | Refresh without the global lock | 9.1 |
| 17 | A | Brief starts on stale sources and says so | 9.6 |
| 18 | A | Delete the run request after the state is saved | 9.4 |
| 19 | A | Config endpoint with field-level update under the lock | 9.8, 9.9 |
| 20 | B | UI notice for iCal in release 1.52.2. Expanding `RRULE` and `TZID` is a later feature request | 9.10 |
| 21 | A, then B | "Today" from local midnight, fixed in 1.52.2 with a test (A). Mail classification stays a documented gap (B), open for the owner | 9.11, 11.13 |
| 22 | B | Honor `enabled`, as a privacy bug with a test. Recommended, owner to confirm | 9.12 |
| 23, 24 | C | Structured codes, one status convention, structured log, ledger | 10.1 to 10.4 |
| 25 | A | `redact()` in `sanitize()` | 11.3 |
| 26 | A | Reject bad `Content-Length` | 11.4 |
| 27 | C | `SETUP` and `PENDING` in the trusted file or guarded by a lock | 11.5 |
| 28 | A | Cache the Google token | 11.6 |
| 29 | A | A failed sign-in check does not close the day | 9.7 |
| 30 | A | Six-language result page | 11.7 |
| 31 | C | `isExample` field | 12.15 |
| 32 | C | One module loader | 11.8 |
| 33, 34, 35 | A | One app-folder helper, tool server version, structured job lookup, ports, dead code, imports | 11.7 |
| 38 | C | `tsconfig`, type-check, UI tests | 11.10 |
| 39 | A | GIF out of the package or recompressed | 11.11 |
| 40 | C | English for code and names | 11.9 |
| 41 | C, first | Tests for `_verify`, `_guard`, `folder_read`, `refresh()` before the refactor | 11.12, 15.9 |
| 42 | B | Slack scope check in the setup page, manifest scopes in the docs | 11.14, 14.7 |
| 43 | A | List outbound calls. HTTPS or optional IP lookup. Generic Nominatim client name | 11.1, 11.2 |
| 47 | D | Standard library only is kept | 13.15 |
| 48 | A | One rule: Google apps only through Alba's own Google connection. Google browser steps removed from the `alba-bot` prompt and from `alba-connect`. Linked to R5 | 11.18, 14.5 |
| 49 | A and B | Secret-store file fallback declared in the README and R6, and a visible warning on the setup page | 11.19, 14.6, 14.13 |
| 50 | A | Codes of value masked whole, alphanumeric, across a line break, with and without a label. Owner decision: recall over precision | 14.10 |
| 51 | A, done | The hen's chat is reopened by the saved name of the current conversation, never by a fixed name, and a reset opens the new chat before deleting the old one | 11.20 |

### Order of work (brief section 17)

1. Live checks, with the owner present.
2. Split the agent specs and add the spec test (R1, R2, R3).
3. Tests of item 41.
4. Repository interface with the current files behind it, then SQLite behind the same interface, dual-run in tests with in-memory databases.
5. Tool surface and policy table, then strip file tools from the specs.
6. Quarantine and promote, then the brief content checks (R8, R10).
7. Audit ledger and its page.
8. Group A fixes land along the way, in release 1.52.2 where they do not depend on the redesign.
9. README "Known limitations" from group B.

### Testing (Requirement 15)

Policy matrix and no-row test, spec test, state machine tests, SQL constraint tests, promote tests with hostile content, migration tests, retention tests, a six-language red-team corpus, the item 41 tests written first, and the live checks marked as needing a real Crew and the owner. Today's suite covers none of the data layer, which does not exist yet.

### Decisions still open

These are points where two parts cannot be reconciled, or where the specs found something the brief does not decide. None is chosen here. The same list, with what each one blocks, is kept in [`.kiro/steering/open-decisions.md`](../../steering/open-decisions.md) as D2 and D4 to D12, with D1 and D3 as the questions below. Update both together.

1. **Sign-in flow and spec count.** The role list has `signin-check` (browser, `account_verified`, step `health`), the target matrix has a "Sign-in check" row with a browser, and section 8.3 lists three specs. Today the chat agent runs the browser sign-in and calls `account_verified`, and the `health` step is plain code. Which spec or role hosts the interactive sign-in is not decided. The target chat spec has no browser, which removes today's chat sign-in.
2. **`brief_submit` and the format check.** The policy row allows `brief_submit` in phase `collecting` or `refresh`, but the state machine has no phase `refresh`. The text says `brief_submit` needs a finished collection and a clean format check, while the daily flow has the backend check the format after the draft is submitted, and the brief spec also lists `check_brief_format`.
3. **`@kirocrew-core` and the brief agent.** R3 says the brief spec drops the group if it cannot be narrowed. The brief skill uses the core tool `local_knowledge_search` for continuity ("Learn from past briefs"), and the chat prompt uses core tools for the sign-in browser, subagents and knowledge search. Dropping the group removes those features unless `history_get` and the Alba tools replace them.
4. **Run-token secret on hosts with no secret store.** The brief says the secret is kept in the operating system secret store, while the code falls back to a file in the user's home. On such a host an agent on the same account could read it.
5. **Where the risk declaration lives.** R1 needs a declaration in each agent spec. Whether the spec format accepts an extra field is unknown.
6. **Export content.** The brief lists the brief, open tasks and reminders. The code also writes `tasks-done.md`. The specs drop it as the brief's list implies. Confirm.
7. **"Delete my data"** was in an earlier brief and is not in the definitive one. It stays open (Requirement 12.17).
8. **Brief questions to the owner:** item 22 (`enabled` flag), a dedicated browser profile for collectors if the current one is shared, and whether a later release adds the per-user data folder or encryption if live check 4 shows unrestricted reads.
9. **Chats that Alba opens (decided).** Each step that Alba starts on its own keeps its own chat, so no step sees another step's tool results (R1), and the pipeline deletes the chat when the step ends, after recording the outcome in the pipeline state and the ledger (Requirement 14.16, 14.17). This replaces the earlier wish for one shared chat, which would have let a collector with a browser see the brief's mail text. Whether a cron step can delete a chat is live check 11.
10. **Proved rules (D13).** Keep every policy rule "tested", or put the policy table in a form a CI-only tool can analyse without a runtime dependency.

### Questions for the owner

1. **Banned self-narration phrases in Spanish, French, German and Portuguese** (limitation 12). Recommendation: defer, and declare in the README that the self-narration check runs for English and Italian only.
2. **Outlook mail classification** (`kind`, `direct`, `needsReply`, limitation 21). Recommendation: defer, and declare it in the README as a gap. The "today" bug is already group A (Requirement 9.11).
3. **The questions of the brief** (item 8 above) and decisions 1 to 7 above.


## Alternatives for the secure data layer

Section 18 of [architecture-decisions.md](architecture-decisions.md) lists what was considered and not chosen. The last column adds what was checked on the web for this spec. Pages change, so recheck before relying on them.

| Alternative | Why not (brief) | Added evidence |
|---|---|---|
| SurrealDB as a single multi-model engine | One permission model but one young engine as the single point of trust. Licence not checked | In embedded mode the session starts as an owner with no sign-in, sessions and live queries are unsupported, and table permissions do not apply to system users ([docs](https://surrealdb.com/docs/reference/python/concepts/embedded-databases)). Source available under BSL 1.1, additional use grant for installed software not read ([licence](https://surrealdb.com/license)) |
| Polyglot stores (LevelDB, Chroma or Weaviate, CozoDB, DuckDB) | More engines to run and secure, several without permissions of their own, third-party dependencies Crew cannot install. A vector store is not needed because the knowledge base is Crew's own | |
| AWS-managed stores | Native identity and audit, but network, cost and no offline use. A later path for multi-user use | |
| Cedar for policy | Formal analysis of the "never" properties, but a third-party native package. Replaced by a tested table and an exhaustive generated matrix | `cedarpy` wraps the Rust library ([repository](https://github.com/k9securityio/cedar-py)). The symbolic analysis needs the Rust CLI with the `analyze` feature and the external `cvc5` solver ([lib.rs](https://lib.rs/crates/cedar-policy-cli)) |
| Dogwood for stateful rules | Not in the brief's appendix | Apache 2.0. The reference interpreter is not for production, it is a Rust library, and temporal conditions do not get Cedar's automated analysis ([AWS blog](https://aws.amazon.com/blogs/opensource/introducing-dogwood-runtime-verification-for-ai-agents/), [repository](https://github.com/dogwood-policy/dogwood)). Its list of production concerns (trusted timestamps, authenticated events, bounded and durable traces, audit logging, isolation per principal) applies to our own state machine too |
| PGlite or a database server with roles | Roles protect only when a separate server owns the files. An embedded engine opens them in the caller's process. A local PostgreSQL would give it, but the user would install it by hand | |
| A password on an unencrypted file | Protects nothing. SQLite has no password check | |
| Encrypting the file with the standard library only | Keystream from HMAC-SHA256 in counter mode, encrypt then MAC, master key in the system secret store, working copy in memory. A hand-assembled scheme that needs a cryptography review, plus key management and the risk of losing data. Shelved. Comes back if live check 4 shows reads of the data folder are unrestricted | |
| A per-user data folder outside the app | A read there is outside the agents' allowed paths and needs an approval. Dropped because it asks the user to know where the data lives and adds migration and data-deletion work. Ready to choose later | |
| Scheduled backup with rotation, restore command, Export and Import | Judged a development tool and not a feature | |
| Replacing the Markdown knowledge folder with a Crew API | Not needed, the folder is already Crew's knowledge | |

### Public documentation about Kiro Crew

Added by this spec and not in the brief. It agrees with the owner's findings and does not replace them.

- Crew's security page lists the layers (denied commands, governance ceiling, sensitive paths, approval, OS sandbox, output redaction). The sandbox hides credential folders and can mount chosen folders read-only. It does not hide arbitrary folders ([security](https://kiro.dev/docs/crew/security/)).
- The same page says a tool pre-approved in Claude Code's own settings bypasses Crew's approval flow, and that an app's own auto-approve list is never honored. Which case applies to the `autoApprove` lists in `app.json` and `agents/*.json` is unconfirmed.
- Kiro CLI issue 7799 reports that `toolsSettings` was not enforced at runtime in kiro-cli 2.0.x ([issue](https://github.com/kirodotdev/Kiro/issues/7799)). Its current status was not checked.

## Alternatives considered

These are inferred from comments and docstrings in the code. [Unconfirmed: the reasons were not documented elsewhere.]

| Alternative | Why it was not kept |
|---|---|
| Brief agent writes `config.json` directly | Lost concurrent changes (config store docstring) |
| Reading Google apps through the browser | Google blocks automated sign-in (chat companion prompt) |
| Storing credentials in the data folder | An agent can read the data folder, so credentials go to the system store, or to a file outside `data/` as a last resort |
| Model-based formatting review | A regex cannot judge prose, but it catches exact repeating tells, and runs without tokens (format checker docstring) |
| Letting the agent run shell commands to explore folders | Nobody is present to approve them and the run would fail. Folder tools replace them |
| Notification only from the page | The page may be closed. The backend notifies through the OS |
| IP-only city lookup for the location | Gave unstable small towns, so the coordinates are resolved to a province instead (health step comment) |

## Correctness Properties

### Property 1: Step order

For any run, the steps start in the order health, linkedin, slackbot, brief, knowledge.

**Validates: Requirements 2.4**

### Property 2: Link ownership

For any brief the agent writes, every link in the saved brief belongs to its item's source app, or the item has no link.

**Validates: Requirements 3.11, 5.4**

### Property 3: No lost config change

For any two processes that change `config.json`, a change by one is never lost by the other.

**Validates: Requirements 6.1**

### Property 4: Closed tasks stay closed

For any task the user closed, no later brief reopens or proposes it again.

**Validates: Requirements 3.19, 3.22**

### Property 5: Secrets never reach the agent

For any snapshot or tool answer, no recognized secret or one-time code reaches the brief agent.

**Validates: Requirements 5.3**

### Property 6: Brief retry limit

For any day, the brief step starts at most three times.

**Validates: Requirements 2.11**

### Property 7: Independent refresh

While one account refresh is slow, a vote, a task-state write or a setup save completes without waiting for it.

**Validates: Requirements 9.1, 9.3**

### Property 8: No lost configuration change

For any two changes to different keys or different accounts of `config.json`, both are present afterwards, whether they come from the page, an agent or a script.

**Validates: Requirements 9.8, 9.9**

### Property 9: Deny by default

For any tool call that no policy row permits, or that carries no valid run token, the tool server refuses it and appends a denial to the ledger. A tool with no policy row is refused.

**Validates: Requirements 13.5, 13.9, 13.14, 15.1**

### Property 10: No agent holds all three

For every agent spec, it is not true that the agent has private data, untrusted content and an outbound channel at the same time, and every spec carries the declaration.

**Validates: Requirements 14.1, 14.2, 15.2**

### Property 11: Agents never write trusted data

For any agent write, the data lands in quarantine, and only the promote step can write to the trusted file, after cleaning and validation.

**Validates: Requirements 12.2, 12.3, 12.7, 15.5**

### Property 12: Migration is reversible

For any failed schema migration, the data files are as they were before it started, and after a successful one the copy is removed.

**Validates: Requirements 12.11, 12.12, 15.6**

### Property 13: No sending tool

The set of tool names offered to agents equals the set of policy rows, and none of them sends a message or a file or opens an address chosen by the agent.

**Validates: Requirements 13.1, 14.4**

## Testing strategy

- Unit tests in `tests/` for safety, the config store, the format checker, connectors, the pipeline's due logic, order and commit, server helpers and agent policy.
- The pipeline tests replace Kiro Crew's runtime with a stand-in and run steps against a temporary data folder.
- CI runs the suite on Ubuntu with Python 3.12 and `pytest` only.
- Not covered: the UI, the backend routes end to end, the secret store on Linux and Windows, the notification paths, the browser-based steps.
