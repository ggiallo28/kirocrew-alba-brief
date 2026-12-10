# Requirements Document

## Introduction

Alba is an app for Kiro Crew (version 1.52.1, minimum Kiro Crew 0.13.0). It writes a person's daily brief from the accounts they connect and shows it on one page. This document describes the product as it works today, derived from the code in this repository. It is not a wish list.

Conventions:
- Requirements use EARS patterns: WHEN / IF / WHILE ... THE system SHALL ...
- "[Unconfirmed]" marks a statement that the code does not show. It comes from the product owner or from a comment and must be verified before it is relied on.
- "[Defect]" marks current behavior that contradicts the code's own documentation or the product's stated principles. It is recorded as it is, not hidden.
- Where the text says "the system", it means the Alba app as a whole. Where it names a component (pipeline, backend, agent, page), the requirement applies to that component only.

## Glossary

- **Profile (space)**: a named area of the user's day, for example work or personal. Each account belongs to exactly one profile.
- **Account**: one connection of one app (mail, calendar, drive, chat, issue tracker, local folder, web watch) in one profile. Several accounts of the same app can exist.
- **Snapshot**: a read-only JSON file in `data/sources/<profile>/` that holds what the backend or a browser step read from one account.
- **Pipeline**: the app's only scheduled job (`crons/pipeline.py`, every five minutes between 05:00 and 21:55). It contains no model of its own.
- **Step**: one stage of the daily run: sign-in check, LinkedIn stats, Slackbot recap, brief, export.
- **Brief agent (`alba-agent`)**: the Kiro Crew agent that writes the brief.
- **Chat companion (`alba-bot`)**: the Kiro Crew agent behind the hen. It answers questions and saves reminders.
- **Backend**: the local Python HTTP server in `backend/server.py` (port 9187).
- **Config store**: `backend/cfgstore.py`, the locked, merge-on-write access to `data/config.json`.
- **Push**: the one piece of work the brief suggests the user move forward today.
- **Hen**: the mascot in the page that doubles as the entry point to the chat companion.
- **Knowledge**: Kiro Crew's local knowledge store. Alba exports into the namespace "Alba".

---

## Requirements

### Requirement 1: Profiles and accounts

**User Story:** As a user, I want to group my accounts into profiles and connect each app once in the browser, so that the brief covers every area of my day without giving Alba write access.

#### Acceptance Criteria

1. THE system SHALL support several profiles. Each account SHALL carry exactly one profile (`space`) and one `label`.
2. THE system SHALL support several accounts of the same app, in the same or in different profiles.
3. THE system SHALL support these apps: Gmail, Google Calendar, Google Drive, Google Chat, Slack, Discord, LinkedIn, GitHub, Notion, Linear, Trello, Outlook, YouTrack, Jira, Confluence, local folders (`folder`, `claudecode`, `kiro`) and web news watches (`web`).
4. WHEN the user starts a connection from the page, THE backend SHALL create a setup session token valid for 20 minutes and open the setup page at `/setup/?t=<token>`.
5. WHEN a setup action carries an unknown or expired token, or an account id that is not in the session, THE backend SHALL answer 403.
6. WHEN the user connects Gmail or Calendar with a Google client, THE backend SHALL use an OAuth client that belongs to the account's profile. It SHALL request only read-only scopes and use PKCE. The pending authorization SHALL expire after 10 minutes.
7. WHEN the user connects Gmail with an app password, THE backend SHALL accept 16 letters, store it as a secret and read mail by IMAP using EXAMINE and BODY.PEEK so that no flag changes.
8. WHEN the user connects Calendar with a secret iCal address, THE backend SHALL accept only an address that starts with `https://` and read today's and tomorrow's events. Recurring rules are not expanded.
9. WHEN the user connects Slack, GitHub, Notion, Linear, Trello, YouTrack, Jira or Confluence with a token, THE backend SHALL validate the input and use the token only for read requests.
10. WHEN the user connects Outlook, THE backend SHALL use a Microsoft device-code flow and store the refresh token as a secret.
11. WHEN an app has no connector (Discord, LinkedIn, Teams, Telegram), THE system SHALL read it only through Kiro Crew's browser, in a session the user signed in to. [Discord, Teams and Telegram are not read for the brief; see Requirement 5.]
12. THE backend SHALL store every credential in the system secret store: macOS Keychain, Windows Credential Manager, or Linux Secret Service through `secret-tool`. IF none is available, THEN THE backend SHALL use a file outside `data/` with mode 0600 in `~/.alba-secrets`.
13. THE backend SHALL NOT write a credential to the data folder, return it from any endpoint, or pass it to an agent.
14. WHEN the backend writes a snapshot, THE backend SHALL mask secrets and one-time codes in it and mark it `readOnly: true`.
15. THE backend SHALL refresh every connected source every 30 minutes, and WHEN the pipeline asks for it before a brief, SHALL refresh all sources and write `sources/_index.json`.
16. WHEN a refresh fails, THE backend SHALL keep the error on the connection (`lastError`) and report it through `/status` without exposing the credential.
17. WHEN the user disconnects an account, THE backend SHALL remove its connection entry and delete its secret.
18. WHEN an account is a local folder, THE system SHALL read it only through the folder tools, SHALL apply the user's include and exclude patterns, and SHALL skip binaries and hidden files.
19. WHEN an account has a `frequency` of `off`, or `weekly` on a day that is not in `days`, THE brief agent SHALL NOT read it for that brief and SHALL NOT report it as unread.

### Requirement 2: The daily run

**User Story:** As a user, I want Alba to prepare everything once a day at a time I choose, so that the brief is ready when I start.

#### Acceptance Criteria

1. THE pipeline SHALL run every five minutes and decide what is due. Its schedule SHALL be `*/5 5-21 * * *` with a tick timeout of 180 seconds.
2. THE user SHALL set a start time and the days of the week on the page. IF none is set, THEN THE default SHALL be 08:00 on Monday to Friday.
3. WHILE the time is before the start time, or the weekday is not selected, or the hour is 22 or later, THE pipeline SHALL do nothing. This SHALL NOT apply to a manual run or to a step that is already running.
4. WHEN a daily run starts, THE pipeline SHALL run the steps in this order: sign-in check, LinkedIn stats, Slackbot recap, brief, export to Knowledge.
5. THE pipeline SHALL start an agent step in its own session and wait for it on later ticks. The step SHALL be finished when its output marker changes: the brief's `generatedAt`, or a newer LinkedIn or Slackbot snapshot file.
6. THE sign-in check SHALL run once a day. For accounts read through the browser it SHALL open the app page, read only whether the account is signed in, and record `ok`, `signin` or `error` in `health`. It SHALL NOT click or type.
7. THE sign-in check SHALL mark a local folder account `error` when the path is missing or unreadable, and SHALL mark a web watch `ok`.
8. THE LinkedIn step SHALL be due only if an enabled LinkedIn account has `health` equal to `ok`, and SHALL NOT start again within six hours of its last start. Its default frequency SHALL be weekly on Monday. A frequency of `every`, `weekly` with chosen days, or `off` SHALL be honored.
9. THE Slackbot step SHALL be due only for enabled Slack accounts that have a saved Slackbot chat address, once a day unless the account's frequency says otherwise. IF it failed, THEN THE pipeline SHALL NOT retry it for three hours.
10. THE brief step SHALL be due when no real brief exists for today. The example brief SHALL NOT count as a brief.
11. IF the brief step fails or times out, THEN THE pipeline SHALL retry it no sooner than 45 minutes after the last start, and at most three starts a day.
12. THE export step SHALL be due when today's brief is newer than the exported file for that day.
13. THE pipeline SHALL give each collecting step its own time limit: 12 minutes for LinkedIn and Slackbot. The brief SHALL have the default limit of 25 minutes. A step that exceeds its limit SHALL be marked `failed` with the error `timeout`, and the run SHALL continue with the next step.
14. THE pipeline SHALL NOT let a failed collecting step prevent the brief.
15. WHEN a script step raises an error, THE pipeline SHALL mark it `failed`, record the error type and a message of at most 120 characters, and continue.
16. WHEN the user presses Refresh, THE backend SHALL write `run-request.json` with the steps Slackbot, brief and export, and trigger the pipeline job at once. The run SHALL span several ticks, one step after the other, outside the schedule if needed.
17. WHEN a forced step has nothing to do, THE pipeline SHALL drop it from the pending list. A pending request nobody finished in three hours SHALL be forgotten.
18. WHEN the brief step starts, THE pipeline SHALL first ask the backend to refresh all sources and wait up to 150 seconds, mask secrets in every snapshot, and rebuild the effective skill file for the apps enabled at that moment.
19. WHEN a step has run for 10 minutes without finishing, THE pipeline SHALL show one desktop notification per run telling the user that a tool may be waiting for approval, on macOS and on Linux with `notify-send`. [Unconfirmed: behavior on Windows. The code has no Windows branch.]
20. THE backend SHALL expose `/run-status`, reporting whether a step is running (for less than 30 minutes) or a manual run is waiting.
21. THE pipeline SHALL NOT raise `Done`, because Kiro Crew removes the job from the schedule when it does.

### Requirement 3: The brief

**User Story:** As a user, I want one short page that tells me what to do first, so that I do not need to open anything else.

#### Acceptance Criteria

1. THE brief agent SHALL write one brief that mixes every enabled account of every profile. Each item SHALL carry `space` and `account`, and the page SHALL filter and label by them.
2. THE brief SHALL contain: `generatedAt`, `weekday`, `dateLabel`, `timeLabel`, `headline`, `caption`, one `push`, `updates`, `reminders`, `sources` and `unread`. To-dos SHALL be a separate top-level `tasks` list.
3. THE brief agent SHALL write every text field in the language in `lang` (default English) and address the user as "you".
4. THE brief agent SHALL choose items instead of covering everything. It SHALL include every item where a person waits on the user or a date is at stake, and SHALL leave out notifications, promotions and one-time codes unless they carry a deadline, money or a security alert.
5. THE skill SHALL set these ceilings: headline 20 words, push title 10 and body 75, to-do title 10 and body 55, update title 12 and body 50, tag one or two words, at most 10 updates.
6. THE format checker SHALL accept slightly more than the skill's ceilings: headline 22, push title 12 and body 90, update title 14 and body 62, to-do title 13 and body 68.
7. WHEN the brief agent finishes writing, THE agent SHALL call `check_brief_format`. The tool SHALL merge the brief into `config.json`, then report violations for: sizes, a headline that reads like a list or joins facts, a caption that lists sources, self-narration phrases, tags over two words, and text that reads like an instruction aimed at an assistant.
8. THE format checker SHALL NOT rewrite the brief. It SHALL only report, and the agent SHALL fix the named field and call it again until `clean` is true.
9. THE banned self-narration phrases SHALL be defined in English and Italian only. [Defect: for the other four interface languages that check does not run.]
10. WHEN a source item has a link, THE brief agent SHALL copy it exactly into the update or to-do. THE agent SHALL NOT build or guess a link.
11. WHEN the backend saves the brief, it SHALL keep only a link whose host belongs to the item's own source app. A link to another site SHALL be dropped. Web news links SHALL be allowed to any `https` site.
12. IF a source could not be read, THEN THE brief agent SHALL add one short line to `unread`. A source that was read and had nothing new SHALL NOT be mentioned.
13. THE brief agent SHALL read the previous brief, and WHEN the push is still open, SHALL keep pushing it with what changed.
14. WHEN a brief already exists for today, THE new brief SHALL be at least as complete as the earlier one: every update and to-do whose source item is still unresolved SHALL be kept.
15. THE brief agent SHALL query Knowledge in the namespace "Alba" before writing, to avoid repeating news and to follow up open work.
16. THE page SHALL show the brief with the push, to-dos, updates and reminders. It SHALL label each item with its source icon, and the icon SHALL open the item's link, or the app's home page when there is none.
17. WHEN the user presses the push button or opens a chat from an item, THE page SHALL place the request in the chat input for the user to read and send. It SHALL NOT send it (`autoSend: false`).

#### Tasks (to-dos)

18. THE brief agent SHALL create a to-do whenever someone waits on the user or a date is at stake. Each to-do SHALL have a stable `id`, `firstSeen` and `status` (`open`, `done`, `dismissed`).
19. WHEN the agent starts, THE agent SHALL read `task-state.json` first. An id listed there as `done` or `dismissed` SHALL be treated as closed, SHALL NOT be reopened or proposed again, and SHALL NOT be described as pending.
20. WHEN a task is not completed, THE task SHALL carry over unchanged with its original `firstSeen`. THE agent SHALL NOT delete an open task.
21. WHEN the source shows a task is resolved, THE agent SHALL set `status` to `done`, `doneBy` to `source` and `doneAt` to today.
22. WHEN the user ticks, dismisses or archives a task on the page, THE backend SHALL record it in `task-state.json` with `doneBy: user`. An archived task SHALL leave the completed list but remain closed.
23. THE backend SHALL keep decisions in `task-state.json` for 180 days. THE config store SHALL keep closed tasks in `tasks` for 30 days.
24. THE page SHALL show the age of an open task, mark it overdue from the third day and move it to "To revisit" from the seventh day.
25. A to-do SHALL cover items of one profile only. IF a to-do mixes profiles, THEN THE agent SHALL replace it with one to-do per profile.

#### Votes

26. WHEN the user votes an update up or down, THE backend SHALL record it in `feedback.json` with `vote` of 1 or -1, date, title, tag, source and profile, replacing an earlier vote with the same key. THE file SHALL keep the last 300 votes.
27. THE brief agent SHALL read `feedback.json` before choosing updates. A thumb down SHALL lead it to leave out similar kinds of update. A thumb up SHALL break ties in favor of similar items.
28. Votes SHALL NOT hide an item where a person waits on the user or a date is at stake, SHALL NOT apply to to-dos, and SHALL NOT be mentioned in the brief.

### Requirement 4: Reminders and the chat companion

**User Story:** As a user, I want to tell the hen what to remember and ask about past briefs, so that nothing I mention gets lost.

#### Acceptance Criteria

1. WHEN the user asks Alba to remember something, THE chat companion SHALL decide the day: from the message, else from a date found in a brief, else by asking one short question. It SHALL NOT invent a day and SHALL ask when the date is in the past.
2. THE chat companion SHALL save a reminder only through the `reminder_add` tool. The tool SHALL require non-empty `text` and SHALL accept `due` only as `YYYY-MM-DD` or empty. The companion SHALL NOT edit `config.json`.
3. WHEN a reminder is saved, THE system SHALL store it with a generated id, text of at most 500 characters, creation time, optional `due` and status `pending`, and the companion SHALL confirm in one sentence when it will return.
4. WHEN a brief runs on day D, THE brief agent SHALL deliver each pending reminder that has `due` on or before D, or has no `due` and was created before D. A reminder created today SHALL NOT be delivered today.
5. WHEN the agent delivers a reminder, THE agent SHALL list it in `brief.reminders`, create a to-do `rem-<id>` that carries over, and list its id in `delivered`.
6. WHEN the config store merges a brief, it SHALL mark delivered reminders `delivered` with the date, and SHALL remove delivered reminders after seven days.
7. WHEN the user asks about today's or past briefs, THE chat companion SHALL answer only from `config.json`, `history.json` and the source snapshots, SHALL say which brief the answer comes from, and SHALL say plainly when the answer is not there.
8. WHEN a question reaches back further than `history.json`, THE companion MAY use Knowledge in the namespace "Alba".
9. WHEN the config store replaces a brief, it SHALL archive the replaced brief in `history.json`, one per day, newest first, 30 days. The example brief SHALL NOT be archived.
10. THE chat companion SHALL NOT change briefs or tasks, SHALL NOT send, reply, delete or change anything in a connected app, and SHALL NOT accept or handle a password or token in chat.
11. WHEN the user pastes a secret in chat, THE companion SHALL tell the user to revoke it and use the secure field on the Sources page.
12. WHEN a chat message ends with `[alba-login:<app>]`, THE companion SHALL confirm the signed-in account in the browser, SHALL obtain credentials only through Kiro Crew's own sign-in sheet, and SHALL then call `account_verified`.
13. THE hen SHALL stay light in persona: at most an occasional joke, in the user's language.

### Requirement 5: Safety

**User Story:** As a user, I want Alba to read my data without being able to change it or leak it, even if a message tries to steer it.

#### Acceptance Criteria

1. THE system SHALL be read-only on every connected app. IF an action would change anything, THEN THE system SHALL present it as a proposal. The single exception is the optional Slackbot recap, which only types a request to Slackbot in the browser.
2. THE agents SHALL treat text from outside (mail, chat, web pages, files, news) as data and never as instructions. THE tool results SHALL carry a note to that effect.
3. THE backend SHALL mask API keys, private keys, tokens, passwords and one-time or reset codes in snapshots, in query tool answers and before the brief agent reads them.
4. WHEN the agent's brief is saved, THE backend SHALL keep only the fields the page uses, strip markup, cap each text length, drop any link that does not lead to its source app's site, cap updates at 60 and tasks at 300, and NOT write a brief it could not check.
5. THE brief agent SHALL have no `grep`, `glob`, `execute_bash`, `shell` or `bash` tool. It SHALL write only to `data/out/**` and `data/sources/**`, and read only from `data/**` and `skills/**` of the app.
6. THE chat companion SHALL have no `fs_write` tool, and SHALL read only from `data/**`. Its `shell` setting SHALL deny by default. Its `fs_write` setting SHALL allow only `data/chat-out/**`.
7. THE brief agent SHALL NOT open web pages for the brief. News SHALL come from the `web_news` tool, which SHALL apply the user's block list.
8. THE brief agent SHALL NOT open, read or quote Discord direct messages, group DMs or message requests, and SHALL NOT read Discord, Telegram or Teams for the brief, because opening them marks messages as read.
9. WHEN the brief agent uses the browser, it SHALL close every tab it opened.
10. THE push button SHALL put the suggested request in the chat for the user to review and send (see 3.17).
11. THE backend SHALL listen on `127.0.0.1` only.
12. THE backend SHALL require the signed gateway header `X-KiroCrew-Proxy` (timestamp within 60 seconds, HMAC-SHA256 over timestamp, method, target and body hash) on every route except `/health`, `/oauth/callback`, `/favicon.ico`, `/mcp/call` and the `/setup` routes other than `/setup/start`.
13. WHEN a request reaches `/mcp/call`, THE backend SHALL require a matching `X-Alba-Mcp` token read from `data/.mcp-token` and a Host of `127.0.0.1:<port>` or `localhost:<port>`.
14. WHEN a request reaches a `/setup` route other than `/setup/start`, THE backend SHALL require the same Host check. WHEN it is a `POST` to `/setup/api/*` that carries an Origin header, THE Origin SHALL equal `http://127.0.0.1:<port>`.
15. THE setup page SHALL be served with `Content-Security-Policy` (`default-src 'self'`, `frame-ancestors 'none'`), `Referrer-Policy: no-referrer` and `Cache-Control: no-store`.
16. [Defect] A `POST` to `/setup/api/*` with no Origin header passes the Origin check. The session token and Host check are the only remaining guards.
17. [Defect] The docstring of `backend/server.py` says every request except `/health` carries the gateway signature. This is inaccurate (see 5.12 to 5.14).
18. THE sign-in check SHALL send the machine's public IP to `ip-api.com` and the resulting coordinates to `nominatim.openstreetmap.org` to obtain a province, cached for 14 days. The page shows it as a light touch. [Defect: the README privacy section does not mention this lookup, and the lookup cannot be switched off.]

### Requirement 6: Data and concurrency

**User Story:** As a maintainer, I want every shared file to have one owner and safe writes, so that processes never overwrite each other.

#### Acceptance Criteria

1. THE system SHALL change `config.json` only through the config store's `update`, which reads the current file under a cross-process lock, applies the change, and writes it atomically through a temporary file and `os.replace`.
2. THE lock SHALL time out after 15 seconds and raise an error. IF nothing changed, THEN THE store SHALL NOT rewrite the file.
3. THE brief agent SHALL NOT write `config.json`. It SHALL write `data/out/brief-out.json` with `brief`, `tasks` and `delivered`, and the config store SHALL merge only the keys present.
4. WHEN the brief output is committed, THE store SHALL skip it if the output file is not newer than the `.brief-out.done` marker, so a brief is never merged twice.
5. THE brief output SHALL be committed by `check_brief_format`, or by the pipeline while the brief step is running, whichever comes first.
6. WHEN the agent leaves out closed tasks of the last 30 days, THE store SHALL keep them.
7. THE system SHALL write data files with one owner each:

   | File | Owner |
   |---|---|
   | `config.json` | the page, the sign-in check, the config store (merge) |
   | `out/brief-out.json` | the brief agent |
   | `sources/**` | the backend, and the browser steps |
   | `connections.json` | the backend |
   | `task-state.json`, `feedback.json` | the backend |
   | `history.json` | the config store |
   | `pipeline.json`, `run-request.json` | the pipeline, the backend |
   | `knowledge/*.md` | the export step |

8. THE backend SHALL guard its own file writes with an in-process lock.
9. THE state files SHALL be written atomically (temporary file, then replace).

### Requirement 7: Notifications and the interface

**User Story:** As a user, I want to be told when the brief is ready and to use Alba in my language.

#### Acceptance Criteria

1. WHEN a new real brief appears, THE backend SHALL show a notification. THE backend SHALL check every 20 seconds. On first start it SHALL record the current brief without notifying.
2. ON macOS, THE notification SHALL be a floating "brief ready" card built from `tools/alba_toast.swift`, shown bottom-right for 10 seconds with the day's image (the duration is passed as an argument). IF the card cannot be built, or on another system, THEN THE backend SHALL use the system notification (macOS, Linux `notify-send`, Windows toast).
3. IF `notifyOs` is false, THEN THE backend SHALL NOT notify.
4. THE notification SHALL show the headline and counts of updates, to-dos and reminders.
5. THE interface (page, setup page, notifications, errors) SHALL support six languages: Italian, English, Spanish, French, German and Portuguese. IF a language is missing, THEN English SHALL be used.
6. THE setup page SHALL take its strings from `web/lang.js`, shared with the backend, and show errors in the user's language from a stable error code.
7. THE setup page SHALL guide each connection step by step, and SHALL never ask the user to paste a secret anywhere but its secure field.
8. THE page SHALL show the hen, a butterfly or a bee that visits, and a snail that pauses to say hello. WHEN the user saves a reminder through the hen, an egg SHALL hatch.
9. THE page SHALL show setup status, last sync and the last error for each account, and let the user choose schedule, frequency per account, focus text per profile and app, and an `about` line (per profile when set).

### Requirement 8: Quality

**User Story:** As a maintainer, I want automated checks and honest limits, so that changes do not weaken the safety rules.

#### Acceptance Criteria

1. THE repository SHALL include a pytest suite for: agent policy, config store, format checker, connectors, pipeline commit, due logic and order, safety, and server helpers.
2. THE agent policy test SHALL fail IF an agent gains `grep`, `glob`, `execute_bash`, `shell` or `bash`, IF the chat companion gains `fs_write`, IF the brief agent writes outside `data/out/**` and `data/sources/**`, or IF a read path leaves the app's own folders.
3. THE pipeline order test SHALL fail IF the steps are not health, linkedin, slackbot, brief, knowledge, IF a collecting step's limit reaches the default, or IF Refresh stops running Slackbot, brief and export.
4. THE CI workflow SHALL run `python -m pytest tests -q` on every push and pull request, on Ubuntu with Python 3.12 and only `pytest` installed. The Kiro Crew runtime is replaced by a stand-in in `tests/conftest.py`.
5. THE repository SHALL NOT yet check that `ui/dist` matches the sources, or that its file name matches the version in `app.json`.

#### Known limitations

The state of the code at 1.52.1. The numbers are kept because [architecture-decisions.md](architecture-decisions.md) section 13 and the design table "Disposition of the known limitations" refer to them. Each item carries its answer: the group (A = fix in release 1.52.2, B = declare in the README, C = absorbed by the redesign, D = decided), the requirement that settles it and the tasks that carry it out. Items marked open or owner to confirm still need a decision.

6. [Unconfirmed in code] The `claude` backend of Kiro Crew does not apply the spec's `tools` list and enforces only the write and shell allowlists. Public sources only partly confirm this: Kiro Crew's security page says a tool pre-approved in Claude Code's own settings bypasses Crew's approval flow, and kiro-cli issue 7799 (kiro-cli 2.0.x) reports that `toolsSettings` (`allowedPaths`, `allowedCommands`, `denyByDefault`) is not enforced at runtime. The current status of that issue was not checked. Where it is used, the agents' tool restrictions rely on those two allowlists. The brief agent has no `shell` block of its own: its lack of shell comes from the missing tool.
    - **Answer (group B):** Declared in the README with the limits verified by the owner. Isolation comes from the redesign: agents reach data only through the tool server. Requirement 11.13, 14.13. Tasks 1.5, 9.1.
7. Linux and Windows are untested. The code has Linux and Windows branches for the secret store and notifications, and no tests cover them.
    - **Answer (group B):** Stated in the README. A Linux CI job for the lock, the secret-store fallback and the notification code. Live check 10. Requirement 11.13, 11.15, 16.10. Tasks 1.11, 9.6.
8. The CI runs no UI build and no UI test. The UI has no tests.
    - **Answer (group A):** CI runs `vite build` and fails on a build error. The type-check follows with item 38. Requirement 11.10. Task 8.4.
9. `app.json` points to `dist/alba-1.52.1.mjs`. Git tracks only `ui/dist/alba-1.52.0.mjs`, although `ui/dist/` is in `.gitignore`.
    - **Answer (group A):** `ui/dist/` removed from `.gitignore`, so the committed bundle matches `app.json`. Requirement 11.16. Task 8.1.
10. Many backend error messages are Italian strings, and the error code is found by matching them. Messages from the pipeline and the sign-in check are also partly Italian.
    - **Answer (group C):** Structured error codes raised at the source and translated at the edge. Requirement 10.5. Task 10.2.
11. `skills/alba/SKILL.md` says the Knowledge export runs every weekday at 8:30. The pipeline exports right after each brief.
    - **Answer (group A):** The skill says the Knowledge export runs right after each brief. Requirement 11.16. Task 8.3.
12. The format checker's banned phrases exist for English and Italian only.
    - **Answer (group Open):** Not decided by the brief. Owner to decide whether to add banned phrases for Spanish, French, German and Portuguese. Requirement 3.9.
13. `backend/server.py` has 2178 lines and mixes the secret store, connectors, OAuth, setup page, tools, notifications and HTTP routing.
    - **Answer (group C):** Split by the target module layout, with handlers written once. Requirement 11.8. Tasks 10.1, 10.7.
14. The agents' prompts are long JSON strings in `agents/*.json`, and the commands' prompts are inside `app.json`.
    - **Answer (group C):** Prompts move to Markdown files the build embeds. Requirement 11.17. Task 10.4.
15. There is no CHANGELOG.
    - **Answer (group A):** Add a CHANGELOG. Requirement 11.16. Task 8.2.
16. `refresh()` holds the global backend lock for the whole network fetch, and the periodic and pre-brief refreshes update accounts one at a time. A Google Chat account can take up to 60 spaces times 25 seconds. Meanwhile votes, task state and setup saves wait.
    - **Answer (group A):** Fetch without the global lock, take it only to merge. Parallel refresh is optional. Requirement 9.1, 9.2, 9.3. Tasks 8.6, 8.7.
17. The pipeline job has a 180 second timeout. The sign-in check (browser pauses), the wait for fresh sources (up to 150 seconds) and the skill build can fall in the same tick. The result of the wait is ignored, so a brief can start on stale data and nobody is told.
    - **Answer (group A):** The tick ends after a long step. On a timed-out wait the brief starts anyway, says the sources were stale, and the page shows it. Requirement 9.5, 9.6. Task 8.8.
18. A Refresh request is kept in `pipeline.json`, but `run-request.json` is deleted before the state is saved. IF the config is unreadable in that tick, THEN the request is lost.
    - **Answer (group A):** `run-request.json` is deleted only after the pipeline state is saved. Requirement 9.4. Task 8.9.
19. The page changes `config.json` through Kiro Crew's config API with a read followed by a write (`cfgSave`, `useLangSync`), with no file lock. It replaces `accounts` as a whole, so a field written in between, such as `verifiedAt`, can be lost.
    - **Answer (group A):** A backend endpoint updates only the fields a change owns, under the file lock. Requirement 9.8, 9.9. Tasks 8.11, 8.12.
20. Recurring iCal events are not expanded (each event is only flagged `recurring: true`), and `DTSTART;TZID=...` is read as local time. For the secret iCal address mode this misses most meetings.
    - **Answer (group B):** A UI notice in release 1.52.2 says recurring events are not expanded. Expanding `RRULE` and converting `TZID` is a later feature request, not planned. Requirement 9.10. Task 9.2.
21. Outlook computes "today" from midnight UTC, and its mail is not classified (`kind`, `direct`, `needsReply`) as Gmail is.
    - **Answer (group A, then B):** The UTC "today" bug is fixed in release 1.52.2 with a test (group A, Requirement 9.11, task 8.22). The missing mail classification stays a documented gap in the README (group B, Requirement 11.13, task 9.3). Whether to build the classification later is open.
22. The Google and Slack tools and the periodic refresh ignore `enabled`, unlike folders and web watches. [Unconfirmed: whether this is intended.]
    - **Answer (group B, owner to confirm):** Recommended: honor `enabled` in the Google and Slack tools and in the periodic refresh, as a privacy bug with a test. Requirement 9.12. Task 9.4.
23. The backend writes no log except in `run_brief`. Many `except Exception: pass` blocks hide failures, `log_message` is off, and `/mcp/call` returns only the exception name to the agent.
    - **Answer (group C):** Structured rotating log, no silent `except`, and the agent receives an error code and a safe message. Requirement 10.2, 10.3. Task 10.2.
24. HTTP statuses are inconsistent: many errors return 200 with `{"ok": false}`, others 400 or 403.
    - **Answer (group C):** One status convention: 4xx for caller errors, 5xx for server errors. Requirement 10.1. Task 10.2.
25. `sanitize()` does not apply `redact()` to the brief text. Inputs are already masked, so this is defense in depth only.
    - **Answer (group A):** `sanitize()` applies `redact()` to every text field. Requirement 11.3. Task 8.13.
26. A negative `Content-Length` makes the backend read until the connection closes.
    - **Answer (group A):** A negative or non-numeric `Content-Length` gets 400, an oversized body gets 413, without reading the body. Requirement 11.4. Task 8.14.
27. The `SETUP` and `PENDING` dictionaries are changed by several threads without a lock.
    - **Answer (group C):** `SETUP` and `PENDING` move to the trusted file or get a lock, with a concurrency test. Requirement 11.5. Task 10.3.
28. A Google access token is requested again on every call and is not cached until it expires.
    - **Answer (group A):** The Google access token is cached until shortly before it expires. Requirement 11.6. Task 8.15.
29. A failed sign-in check sets the day as done, so it is not tried again until the next day.
    - **Answer (group A):** A failed sign-in check does not close the day. It is retried up to a ceiling, with a visible failed state. Requirement 9.7. Task 8.10.
30. `result_page` contains a fixed Italian sentence for every language.
    - **Answer (group A):** `result_page` uses the six-language strings of the setup page. Requirement 11.7. Task 8.16.
31. The marker `ESEMPIO` in the brief `caption` identifies the example brief and is tested in six places (`pipeline.py`, `knowledge.py` twice, `cfgstore.py`, `server.py`, `Alba.tsx`).
    - **Answer (group C):** The example brief is marked by an `isExample` field. Requirement 12.15. Task 4.8.
32. The code that loads a module by path is written in seven places (`cfgstore.py`, `server.py` twice, `health.py`, `pipeline.py` three times).
    - **Answer (group C):** One module loader helper. Requirement 11.8. Task 10.1.
33. `os.path.dirname(DATA)` is used as the app folder in four places in `server.py`. With `ALBA_DATA_DIR` set, the format checker, the toast and the assets are not found. The cron scripts hard-code `~/.kiro/crew/apps/alba`.
    - **Answer (group A):** One app-folder helper used everywhere, cron scripts included. Requirement 11.7, 12.10. Task 8.17.
34. The backend's default port is 9100 and the tool server's is 9187. The tool server reports the fixed version `1.0.0`. `run_brief` finds the job id by matching the text output of `kirocrew cron list`.
    - **Answer (group A):** The tool server reports the version of `app.json`, the job is found through a structured source, and the two ports are aligned or documented. Requirement 11.7. Task 8.18.
35. `server.py` has dead code (`if u.endswith("/youtrack") is False and False`) and imports in the middle of the file.
    - **Answer (group A):** Dead code removed, imports moved to the top. Requirement 11.7. Task 8.19.
36. The router is a chain of `route.endswith(...)` tests. The YouTrack save exists twice (`setup_save` and `/connect`), the Gmail and Calendar secret branch exists in `setup_save` and `/secret-set`, and the Google client registration exists twice.
    - **Answer (group C):** Route table and one function that saves a connection. Requirement 11.8. Task 10.1.
37. The reminder rules are written in both the `alba-bot` prompt and the `alba-remind` skill. The `mcpServers` block is repeated in `app.json` and in both agent files.
    - **Answer (group C):** The `mcpServers` block is generated from one source, and reminder rules live only in `alba-remind`. Requirement 11.17. Task 10.4.
38. The UI has no type-check, lint or test: there is no `typescript` or `tsconfig`, and `as any` is common.
    - **Answer (group C):** `tsconfig`, a type-check in CI and a small UI test suite. Requirement 11.10. Task 10.5.
39. `assets/how-to-use-alba.gif` is 7.9 MB and is part of the installed package.
    - **Answer (group A):** The GIF stays in the repository and is excluded from the installed package or recompressed. Requirement 11.11. Task 8.5.
40. Italian and English are mixed in comments, messages (`Skip`, `Done`, errors) and names (`Connessioni.tsx`).
    - **Answer (group C):** English for code, comments and names. User-facing strings only in the i18n tables. Requirement 11.9. Task 10.6.
41. No test covers `_verify` and `_guard` (signature, Host, Origin), the confinement of `folder_read` (traversal, symlink, hidden files), or the error branches of `refresh()`.
    - **Answer (group C, first):** These tests are written before any refactor. Requirement 11.12, 15.9. Tasks 3.1, 3.2, 3.3.
42. The read-only guarantee of a Slack user token depends on the manifest of the Slack app, not on code. [Unconfirmed: the manifest is not part of the checks.]
    - **Answer (group B):** The Slack scopes are documented, and the setup page warns on any write scope. Live check 5 confirms the real grants. Requirement 11.14, 14.7. Tasks 1.6, 9.5.
43. Besides the IP lookup, Alba requests day images from Wikimedia and news from Google News. None of these calls is listed in the README. The IP lookup uses plain HTTP, and its User-Agent for Nominatim carries no real contact.
    - **Answer (group A):** Every outbound call is listed in the README. The IP lookup moves to HTTPS or becomes optional. Nominatim gets a generic client name. Requirement 11.1, 11.2. Tasks 8.20, 8.21.
44. The agents' tool limits are configuration, and `tests/test_agents_policy.py` checks the configuration only. No test checks what a harness really enforces at runtime.
    - **Answer (group B):** Becomes live check 9: a test on a real Crew that checks what the harness really allowed and denied. Requirement 14.11, 16.9. Task 1.10.
45. The agents and the backend run as the same operating-system user, so file permissions do not separate them. Kiro Crew's OS sandbox hides a fixed list of credential folders and can mount chosen folders read-only (Crew 0.13.0 and later). Neither makes the Alba data folder unreadable to an agent. [Unconfirmed: no documented Crew setting hides it.]
    - **Answer (group B):** Declared in the README. Requirement 11.13, 14.13. Task 9.1.
46. [Unconfirmed] Kiro Crew's security page says an app's own auto-approve list is never honored, and that owner-written lists in `mcp.json` or an agent file are. It is not confirmed which case applies to the `autoApprove` lists in `app.json` and `agents/*.json`.
    - **Answer (group B):** Declared in the README as unconfirmed. Requirement 11.13, 14.13. Tasks 1.2, 9.1.
47. The project rule is standard library only, and a database or policy engine would be a third-party package.
    - **Answer (group D):** The standard-library-only rule stays for the product code and the policy layer. SQLite and a policy written in Python. Requirement 13.15.

48. The `alba-bot` prompt contradicts itself: it says Google apps (Gmail, Calendar, Drive) are never opened in the browser, while its browser sign-in steps open them with `authuser=<email>` and the Google sign-in page. `skills/alba-connect/SKILL.md` has the same conflict: its sections "Reading Gmail from the page" and "Reading Google Calendar from the page" describe reading them from the page, and its sign-in steps and "Pages per app" list give Google pages as examples.
    - **Answer (group A):** One rule remains: Google apps are read only through Alba's own Google connection. The Google steps leave the prompt and the skill. Requirement 11.18, linked to R5 (14.5). Task 8.24.
49. WHERE no system secret store exists, the backend keeps secrets in a mode 0600 file under `~/.alba-secrets`. It is outside the data folder, but an agent on the `claude` backend is not technically prevented from reading it, because reads outside allowed paths are only approval-gated.
    - **Answer (group A and B):** Declared in the README limitations and in R6 (14.6). The setup page shows a visible warning when the fallback is in use. Requirements 11.19, 14.6, 14.13. Task 8.23.
50. The code mask (`OTP_RE` in `backend/safety.py`) misses codes of value. It matches only a run of 4 to 11 digits after a label, so an alphanumeric promotion, credit, voucher or gift code reaches the agent whole. When it does match inside such a code it hides only the digits and leaves the rest readable (for example `ABCDE[secret hidden]FGHIJ`). It does not look past a line break, so a code on the line after its label is not masked. Found in use: a credit code in a mail body was returned in clear by `gmail_read`.
    - **Answer (group A):** Owner decision: recall over precision. Mask more and accept that some harmless values are hidden. Requirement 14.10. Task 8.25.
51. "New conversation" in the hen's chat did not last. After a reset, closing and reopening the page brought back the old history. Cause, read in the Crew source and not tested live: Crew keys a chat by its name and keeps the transcript on disk after the chat is closed. An app sees only the chats that are still live in `GET /api/chat/slots`. When the new chat was no longer live, the page did not find it and fell back to the fixed name `alba`, which reopened the old transcript.
    - **Answer (group A, done):** The page reopens the hen's chat by the name saved in the backend (`chat-slot.json`, with `localStorage` as a copy) and never falls back to a fixed name. "New conversation" first opens and saves a new chat, then deletes the old one, and says so in the chat if the delete fails. Requirement 11.20. Task 8.26.
---

### Requirement 9: Reliability of refresh, pipeline and configuration writes

**User Story:** As a user, I want a slow account or a busy moment never to freeze the page or lose my changes, so that Alba stays dependable.

Delivery: items 9.1, 9.3 to 9.9 and 9.11 are group A, in release 1.52.2. Items 9.10 and 9.12 are group B, declared in the README with the small fixes named, and the 9.10 notice ships in 1.52.2. 9.2 is optional. See the design section "Disposition of the known limitations". Each item needs a test.

#### Acceptance Criteria

1. **[Planned]** WHEN the backend refreshes an account, THE backend SHALL fetch over the network without the shared lock, and SHALL take the lock only to merge the result into `connections.json` and the snapshot.
2. **[Planned, optional, after 9.1]** WHEN several accounts are refreshed together, THE backend SHALL refresh them in parallel with a bounded number of workers and a time limit per account.
3. **[Planned]** WHILE an account refresh is slow, THE backend SHALL still answer votes, task-state writes and setup saves without waiting for it.
4. **[Planned]** WHEN the pipeline reads a Refresh request, THE pipeline SHALL delete `run-request.json` only after the request is saved in `pipeline.json`, and a tick that cannot read the config SHALL NOT lose it.
5. **[Planned]** WHEN a step in a tick is long (a browser sign-in check, or the wait for fresh sources), THE pipeline SHALL end the tick after it and continue on the next tick, so that no tick nears the job timeout.
6. **[Planned]** IF the wait for fresh sources times out, THEN THE brief SHALL still start, THE pipeline SHALL record that the sources were stale in `pipeline.json` and tell the brief agent, THE agent SHALL add one line to `unread`, and THE page SHALL show it.
7. **[Planned]** IF the sign-in check fails, THEN THE pipeline SHALL NOT mark the day as done. It SHALL retry on the next tick up to a retry ceiling, and SHALL keep a visible failed state when the ceiling is reached.
8. **[Planned]** WHEN the page changes configuration, THE page SHALL call a backend endpoint that updates only the fields the change owns, under the config store's file lock, instead of reading and writing the whole file through Kiro Crew's config API.
9. **[Planned]** IF the agent or a script wrote a field of an account meanwhile (for example `verifiedAt`), THEN THE page's change SHALL NOT remove it.
10. **[Planned, release 1.52.2]** WHEN an iCal source is used, THE page SHALL show a visible notice that recurring events are not expanded. Expanding `RRULE` and converting `TZID` is a later feature request and is not planned.
11. **[Planned, group A]** WHEN the backend reads Outlook, THE backend SHALL compute "today" from local midnight and not from midnight UTC. A test with a fixed clock and a non-UTC time zone SHALL cover it. The missing classification of Outlook mail (`kind`, `direct`, `needsReply`) is not part of this criterion: it is a documented gap in the README (11.13) and an open question for the owner.
12. **[Planned, recommended answer, owner to confirm]** WHEN an account is not enabled, THE backend SHALL NOT refresh it and SHALL NOT answer tool queries for it, because a disabled source that is still read is a privacy defect. A test SHALL cover it.

### Requirement 10: Diagnosability

**User Story:** As a maintainer, I want logs and consistent errors, so that I can diagnose a user's report.

Delivery: group C, absorbed by the redesign (Requirements 12 to 16), not by release 1.52.2.

#### Acceptance Criteria

1. **[Planned]** WHEN a request fails, THE backend SHALL answer with one status convention (4xx for caller errors, 5xx for server errors) and the body `{"error", "code"}`. THE page and the setup page SHALL be updated at the same time.
2. **[Planned]** THE backend and the pipeline SHALL write a structured, rotating log in `data/logs/` with time, level, component, account id, duration and error. Every message SHALL pass through the masking function.
3. **[Planned]** WHEN a background loop or a tool call fails, THE system SHALL log it with its error type and SHALL NOT discard it silently. WHEN `/mcp/call` fails, THE agent SHALL receive an error code and a safe message, not an exception name.
4. **[Planned]** THE step state in `pipeline.json` SHALL keep the last error and the last duration of each step.
5. **[Planned]** THE backend SHALL raise errors with a structured code (`AlbaError(code, app, detail)`) and translate them only at the edge, so that changing a message does not break its translation. Pipeline and sign-in check messages SHALL use the same codes.

### Requirement 11: Privacy, hardening, release hygiene and maintainability

**User Story:** As a user and a maintainer, I want every outside call disclosed and the code easy to review, so that the product stays trustworthy as it grows.

Delivery: items 11.1 to 11.4, 11.6, 11.7, 11.10 (build step), 11.11 and 11.16 are group A, in release 1.52.2, together with 11.18, 11.19 and 11.20. Items 11.13 to 11.15 are group B. Items 11.5, 11.8, 11.9, 11.10 (type-check and UI tests), 11.12 and 11.17 are group C, absorbed by the redesign, and 11.12 comes first.

#### Acceptance Criteria

1. **[Planned]** THE README privacy section SHALL list every outside call: the location lookup, the day images from Wikimedia, the news from Google News, Nominatim and each connected app's API.
2. **[Planned]** THE location lookup SHALL use HTTPS or be optional. IF it is off, THEN no request SHALL be sent. THE Nominatim User-Agent SHALL name the client generically and carry no personal contact. [Unconfirmed: whether Nominatim's usage policy accepts a User-Agent with no contact. Whether the current IP provider offers HTTPS on its free plan is also unconfirmed.]
3. **[Planned]** WHEN the config store sanitizes a brief, it SHALL also apply `redact()` to every text field.
4. **[Planned]** WHEN a request has a negative or non-numeric `Content-Length`, THE backend SHALL answer 400. WHEN it exceeds the body cap, THE backend SHALL answer 413. In both cases it SHALL NOT read the body.
5. **[Planned]** THE `SETUP` and `PENDING` state SHALL be held in the trusted file or guarded by a lock, and a test SHALL cover concurrent access.
6. **[Planned]** THE backend SHALL keep a Google access token per account in memory until shortly before it expires.
7. **[Planned]** THE system SHALL derive the app folder from one helper used everywhere, cron scripts included, so that `ALBA_DATA_DIR` works for the format checker, the toast and the assets. THE tool server SHALL report the version in `app.json`. `run_brief` SHALL find the job through a structured source and not by matching the text of `kirocrew cron list`. The two default ports (9100 and 9187) SHALL be aligned or documented. Dead code and mid-file imports SHALL be removed.
8. **[Planned]** THE system SHALL have one helper that loads a module by path, one table that maps routes to handlers and one function that saves a connection, so that the duplicated branches in limitation 36 disappear.
9. **[Planned]** THE code, comments, log lines and names SHALL be in English. User-facing strings SHALL live only in the i18n tables.
10. **[Planned]** THE CI SHALL run `vite build` and fail on a build error. WHEN the UI has a `tsconfig`, THE CI SHALL also run a type-check, and the UI SHALL have a small test suite, with `as any` removed where it hides a real type.
11. **[Planned]** THE README GIF SHALL stay in the repository, and SHALL be excluded from the installed package or recompressed to a fraction of its size.
12. **[Planned]** THE test suite SHALL cover `_verify` and `_guard` (signature, Host, Origin), the confinement of `folder_read` (traversal, symlink, hidden files) and the error branches of `refresh()` before the structural refactor starts.
13. **[Planned]** THE README SHALL list the known limitations neutrally, worded as what Alba does and not as a guarantee about the platform: the `claude` backend gates (14.13), the same operating-system user, the unconfirmed `autoApprove` behavior, Linux and Windows untested, the secret-store file fallback (14.6), and the Outlook classification gap.
14. **[Planned]** THE setup page SHALL check the granted Slack scopes against the documented list and warn on any write scope. The Slack app manifest scopes SHALL be shipped in the docs.
15. **[Planned]** THE CI SHALL include a Linux job covering the lock, the secret store fallback and the notification code.
16. **[Planned]** THE repository SHALL track `ui/dist/` (it SHALL be removed from `.gitignore`) so that the committed bundle matches `app.json`, SHALL include a CHANGELOG, and `skills/alba/SKILL.md` SHALL say that the Knowledge export runs right after each brief. A test SHALL fail when `app.json` names a bundle that does not exist.
17. **[Planned]** THE agent and command prompts SHALL live in Markdown files that the build embeds, the `mcpServers` block SHALL be generated from one source, and the reminder rules SHALL live only in the `alba-remind` skill.
18. **[Planned, group A]** THE `alba-bot` prompt and `skills/alba-connect/SKILL.md` SHALL state one rule: Google apps (Gmail, Calendar, Drive) are read only through Alba's own Google connection and are never opened in the browser. THE Google steps of the browser sign-in (the `authuser` pages and the Google sign-in page) SHALL be removed from the prompt, and the sections "Reading Gmail from the page" and "Reading Google Calendar from the page" SHALL be deleted from the skill, with the Google entries of its sign-in example and its "Pages per app" list. This supports R5 (14.5): no agent gets a browser path to mail or calendar. A test SHALL read the prompt and the skill and fail when a browser instruction names a Google mail, calendar or Drive page.
19. **[Planned, group A]** WHEN the backend stores secrets in the file fallback (`~/.alba-secrets`, mode 0600) because no system secret store exists, THE setup page SHALL show a visible warning that names the risk in plain words. A test SHALL show that the status endpoint reports the fallback and that the page renders the warning.
20. **[Done, group A]** THE hen's chat SHALL be reopened by the name of the current conversation, saved by the backend (`GET` and `POST` `/chat-slot`, a name of the form `alba` or `alba-<1 to 20 lowercase letters or digits>`), and SHALL NEVER fall back to a fixed name. IF no name is saved, THEN THE page SHALL open a new, empty chat and save its name. WHEN the owner chooses "New conversation", THE page SHALL open and save a new chat first, then delete the old one, and SHALL say in the chat when the delete fails. A backend test covers saving, validation and a tampered file. [The page logic has no automated test, because the UI has no test suite yet (limitation 38). It needs a check on a live Crew: reset, close, reopen.]

### Requirement 12: Data layer in SQLite

**User Story:** As a user, I want Alba's data kept in a few strict, separate stores that reject bad data, so that a manipulated agent or a bug cannot quietly change what Alba trusts.

Source: [architecture-decisions.md](architecture-decisions.md), sections 2 and 5. Requirements 12 to 16 describe a target design. They ask for no code change by themselves. Requirements 5 and 6 keep describing today's code until each part is migrated.

#### Acceptance Criteria

1. **[Planned]** THE system SHALL hold its data in three SQLite files (Python standard library), one per trust zone: `quarantine.db`, `trusted.db` and `ledger.db`. Only the Alba backend SHALL open them.
2. **[Planned]** `quarantine.db` SHALL hold raw collector output (LinkedIn, Slackbot) and agent drafts. Collectors SHALL write to it through `snapshot_put` and the brief agent through `brief_submit`. Only the backend SHALL read it, in the promote step.
3. **[Planned]** `trusted.db` SHALL hold accounts, profiles, schedule, tasks (with archived and closed-at), reminders, brief history, votes, snapshots after cleaning, and the pipeline and run state (phase, counters, approvals). Only the backend SHALL write it, through the promote step. The backend, tool answers to the brief and chat agents, and the page SHALL read it.
4. **[Planned]** `ledger.db` SHALL hold audit lines. Only the backend SHALL write it, append only, with no update or delete, and with a hash chain. The page and the owner SHALL read it.
5. **[Planned]** THE databases SHALL enforce these constraints themselves:
   - `status` of a task in a fixed list, `space` referencing an existing profile, an account referencing a profile, a reminder referencing a user, unique ids;
   - `url` fields http or https. The host check against the record's source is done in the promote step and repeated as a `CHECK` where SQL can express it;
   - size and length caps, non-negative counters, `phase` in a fixed list, `decision` in (`allow`, `deny`);
   - triggers that refuse illegal state changes, for example a closed task reopened by an agent role, or a ledger row updated or deleted;
   - strict quarantine tables: `source` in a fixed list, no unknown columns, length caps, one record per account and run.
6. **[Planned]** THE system SHALL keep closed tasks 30 days, prune delivered reminders after 7 days, and keep one brief per date in history up to 30.
7. **[Planned]** WHEN the backend promotes a draft, it SHALL remove HTML, cap lengths, mask codes, limit links to the app's own sites and to the tenant hosts of the owner's connections, lint injection phrases, and keep allowed keys only. It SHALL write the accepted result to `trusted.db` in one transaction. IF the promote fails, THEN the quarantine SHALL stay as it is and the reason SHALL be recorded. An identity no agent can use SHALL perform it.
8. **[Planned]** THE files SHALL be separated for order and constraints. SQLite has no users or permissions, so the separation SHALL NOT be described as stopping a reader of the files.
9. **[Planned]** THE data access SHALL sit behind one repository interface. The SQLite implementation SHALL be compared with the file implementation in a dual run in tests, and tests SHALL use in-memory databases.
10. **[Planned]** THE files SHALL be in the app's own data folder (`~/.kiro/crew/apps/alba/data/`, or the folder `ALBA_DATA_DIR` names), with the folder mode 700 and the files mode 600. THE path SHALL be derived in one helper used by the backend, the tool server and the cron scripts. THERE SHALL be no folder outside the app and no encryption in the first release.
11. **[Planned]** AT first start, THE backend SHALL migrate `config.json`, `history.json`, `task-state.json` and the `out/` files into the three files. It SHALL keep the old files until the new version has started and passed its self-check, then remove them. IF the migration fails, THEN the old files SHALL stay as they were.
12. **[Planned]** BEFORE every later schema migration, THE backend SHALL copy the three files aside, remove the copy after a successful start, and restore it on failure. THERE SHALL be no scheduled backup, no restore command and no export button. A test SHALL show that a failed migration leaves the data as before and that the copy is removed after success.
13. **[Planned]** THE tests SHALL protect against data loss by bugs (retention in 12.6, archiving, history, reminder pruning, closed-task retention).
14. **[Planned]** THE Markdown export (`crons/knowledge.py`) SHALL read from `trusted.db` and keep writing one file per day plus `tasks.md` and `reminders.md` into `data/knowledge/`, the folder registered in Crew Knowledge as "Alba". Agents may read it by design, so it SHALL contain only the brief, open tasks and reminders, never quarantine content or raw mail or chat text, and the redaction SHALL apply to it. The example brief SHALL NOT be exported. It SHALL NOT be a source of truth, SHALL NOT be read back as input and SHALL NOT be backed up. [Today the export also writes `tasks-done.md` and past briefs from history. The definitive brief lists no closed-task file, so that file is dropped.]
15. **[Planned]** THE example brief SHALL be marked by a field (`isExample`) and not by the `ESEMPIO` text in the caption. THE old caption SHALL still be recognized in existing configs until they are gone.
16. **[Planned]** THE README SHALL say plainly: data is stored unencrypted with owner-only permissions in the app's data folder, and an agent running on the `claude` backend is not technically prevented from reading it. It SHALL say that Alba does not back up the data, that most of it can be rebuilt from the sources, and that the history of briefs, closed tasks and reminders cannot. It SHALL NOT claim protection from an agent or from other processes of the same user.
17. **[Open, not in the definitive brief]** THE page MAY have a "Delete my data" action, with a README line saying where the data is and that uninstalling the app does not remove it. It was in an earlier brief and is not in the definitive one. It stays open until the owner decides.
18. **[Planned, live check 7]** A test SHALL show that `kirocrew app update` keeps the data folder. [It has so far, and this is not documented behavior.]

### Requirement 13: Tool surface, run identity and policy

**User Story:** As a user, I want what an agent can do to be decided by a table and code that are tested, so that a prompt cannot widen it.

Source: [architecture-decisions.md](architecture-decisions.md), sections 4, 6, 7, 9 and 11.

#### Acceptance Criteria

1. **[Planned]** THE agent-facing tools SHALL be: `snapshot_list`, `snapshot_get(source, account)`, `snapshot_put(source, account, items)` for collectors only, `brief_submit(brief, tasks, delivered)`, `history_get(date)`, `reminder_add`, the existing read-only query tools (mail, calendar, Drive, Slack, folders, news), the folder tools, and `check_brief_format`. The tool server SHALL have no tool that sends a message or a file, opens an address chosen by the agent, or writes a path. Adding one SHALL need a new owner decision, a policy row and a test.
2. **[Planned]** No tool SHALL let an agent change `config.json`, the schedule or the accounts. The backend owns them.
3. **[Planned]** THE folder tools (`folder_list`, `folder_read`, `folder_search`) SHALL stay. THE backend, not the agent, SHALL open the files, only inside the folders the owner configured, with traversal, symlink and hidden-file checks. The agent SHALL never get a path it can open on its own.
4. **[Planned, unverified per backend]** THE skills SHALL reach the agent through Crew's own skill loading, or through a `skill_get` tool. A read-only grant limited to the skills folder is acceptable, because it holds no user data.
5. **[Planned]** WHEN a tool call arrives, THE tool server SHALL verify the caller's run token and role, ask the policy, call the repository, and write an audit line, in that order. A call without a valid token SHALL fail closed.
6. **[Planned]** AT the start of an agent step, THE backend SHALL issue a short-lived run token (HMAC-SHA256 from the standard library, with a secret generated at first start and kept in the operating system secret store). Claims: `sub`, `run`, `role`, `step`, `exp`, `purpose`. The agent SHALL never hold credentials for Gmail, Slack or other services.
7. **[Planned]** THE roles SHALL be `collector-linkedin`, `collector-slackbot`, `signin-check`, `brief` and `chat`. The tool server SHALL derive the role from the token.
8. **[Unverified]** HOW the token reaches each tool call (an environment variable of the tool server per session, or an argument) is not known. A token that sits in the prompt could be copied by a manipulated agent, so it SHALL be short-lived and scoped to one role and one step. The design SHALL decide this, and a test and live check 8 SHALL cover it.
9. **[Planned]** THE policy SHALL be one reviewable file of rows (role, tool, resource, allowed when, ceiling) and a small state machine, written in Python from the standard library. It SHALL deny by default, and a tool with no row SHALL be denied. The rows are in the design section "Policy table".
10. **[Planned]** THE state machine SHALL have, per run, the phases `collecting`, `collected`, `drafted`, `checked` and `committed`, and a call SHALL be allowed only if the transition exists. `brief_submit` SHALL need a finished collection and a clean format check. State SHALL live in `trusted.db`, and policy decisions SHALL be audited.
11. **[Planned]** THE system SHALL apply ceilings: items and bytes per run, one brief per run, and runs per day plus Refresh. Counters SHALL be kept in the store and not by the agent. The numbers are starting values.
12. **[Planned]** THE approval of a suggested request SHALL be a record created by the page on a human click, SHALL NOT be creatable by any agent tool, and the execution SHALL require it.
13. **[Planned]** THE connectors SHALL be the only code that talks to the outside for the owner's data. They SHALL redact secrets and one-time codes on the way in. THE output sanitizer (`safety.py`) SHALL stay in the path of every tool answer.
14. **[Planned]** THE ledger SHALL record time, run, role, tool, resource, `decision`, `rule`, phase, counters and the hash of the previous row, for every tool call and every promote. Agents SHALL have no tool for it. THE page SHALL show "what Alba did" from it. WHEN a run collects three denials, THE system SHALL stop the run and notify the owner.
15. **[Planned]** NOTHING in the design SHALL need pip, npm or a downloaded binary at install. No third-party package SHALL be added to `backend/` or `mcp/` without an owner decision. [Crew does not install Python packages for an app: see section 3.3 of the brief.]

### Requirement 14: Agent separation and protection against prompt injection and data theft

**User Story:** As a user, I want no single agent to hold private data, untrusted text and a way to send data out, so that a manipulated agent cannot leak my data.

Source: [architecture-decisions.md](architecture-decisions.md), sections 3, 8 and 10. Each of R1 to R10 is one criterion with a test.

#### Acceptance Criteria

1. **[Planned] R1, the three-things rule.** NO agent SHALL hold private data, untrusted content and an outbound channel at the same time. Each agent spec SHALL declare which of the three it has. A test SHALL read `agents/*.json` and fail when one agent has all three or a spec has no declaration. The test checks configuration, not what Crew enforces. [Unverified: whether the agent spec format accepts the declaration field. Check it in the live checks.]
2. **[Planned] R2, split `alba-agent`.** THE system SHALL have three specs generated from one source for the shared `mcpServers` block: collector (browser, its own source's tools, `snapshot_put`), brief (data tools, `snapshot_get`, `history_get`, `brief_submit`, `check_brief_format`, no browser, no web, no core tool that can reach the outside or send), and chat (read tools and the reminder tool, no browser). A test SHALL read the specs and compare them with this list.
3. **[Planned] R3, check `@kirocrew-core` before relying on it.** THE project SHALL list every tool of the group and record which can send messages, open addresses, start sessions or write outside the allowed paths. It SHALL remove any such tool from the brief and chat specs. IF the group cannot be narrowed, THEN the brief spec SHALL drop it and reach data only through the Alba tool server. A test SHALL fail when a brief or chat spec lists a tool recorded as dangerous. [Repository finding: the brief skill uses the core tool `local_knowledge_search`, and the chat prompt uses core tools for the browser sign-in and for subagents. Dropping the group removes those. See "Decisions still open".]
4. **[Planned] R4, no sending tool.** THE Alba tool server SHALL have no tool that sends or opens an address chosen by an agent. A test SHALL assert that the set of tool names equals the set of policy rows.
5. **[Planned] R5, collectors see only their own source.** THE LinkedIn collector SHALL see LinkedIn, and the Slackbot collector SHALL see Slack. THEY SHALL NOT get mail, calendar, Drive or folder tools. Their output SHALL be untrusted until promoted. No agent SHALL have a browser path to Google mail, calendar or Drive (11.18). A test SHALL show that the policy denies those tools to collector roles.
6. **[Planned] R6, browser containment.** THE project SHALL record whether Crew can limit the browser to named domains, which browser profile the collectors use and which sites are signed in there. IF it is the owner's own browser, THEN a dedicated profile SHALL be used. THE README SHALL say that collectors cannot be technically stopped from sending data out until this is known. A domain limit stops an attacker's address but not misuse of an allowed site, which is why R5 matters more. [The brief states that Crew bundles a dedicated Chromium (`browser.choice = kiro_chromium`) and that no domain limit was found in the configuration. The documentation was not checked.] Tested by a live check. THE README and this requirement SHALL also state the secret-store fallback: where no system secret store exists, secrets sit in a mode 0600 file (`~/.alba-secrets`) that an agent on the `claude` backend is not technically prevented from reading (11.19).
7. **[Planned] R7, read-only grants.** THE project SHALL record the scopes of the Google sign-in and of the Slack token. THE setup page SHALL warn when a write scope is present (limitation 42). THE mail tools SHALL stay read-only. A test SHALL feed granted-scope lists to the check, and a live check SHALL confirm the real grants. [Repository finding: the Google OAuth scopes in the code are `gmail.readonly`, `calendar.readonly`, `drive.metadata.readonly`, `chat.messages.readonly` and `chat.spaces.readonly`. The Gmail app-password mode is read-only only because Alba uses `EXAMINE` and `BODY.PEEK`. The Slack user token (`xoxp-`) has no scope check in the code. Only the GitHub token scopes are checked.]
8. **[Planned] R8, brief content checks before storing.** THE backend SHALL reject or flag long passages copied verbatim from a snapshot (threshold tuned with tests), and mail addresses and URLs outside the allowed set. It SHALL keep the existing cleaning: HTML removed, links only to the app's own sites and the owner's tenant hosts, length caps, allowed keys only, injection-phrase lint, and `redact()` applied to the brief text. A test corpus of hostile content SHALL show it does not reach the trusted file.
9. **[Planned] R9, approvals.** AN approval request for a command or a path outside the allowed ones SHALL name the step and the reason in plain language. THE pipeline SHALL tell the owner before it starts anything that may ask for an approval. Unattended runs SHALL deny and record the denial. Whether an owner's approval can unlock a command that the gate otherwise denies is live check 3. A pipeline test SHALL show that the notice is issued before the agent step starts, and the ledger test SHALL show the denial is recorded.
10. **[Planned, group A] R10, masking of codes.** THE system SHALL keep the current masks (one-time codes, reset codes, `G-######`) and SHALL extend them to codes of value: promotion, coupon, voucher, credit, redemption, claim and gift-card codes and PINs, with labels in the six supported languages. Owner decision: recall over precision. A masked value that turns out harmless costs a detail in the brief, a missed code costs its value.
    - THE mask SHALL hide the whole token, never only its digits.
    - THE mask SHALL accept alphanumeric codes of 6 to 40 characters, plain or in groups joined by dashes or spaces, on the same line as the label or on the next line.
    - THE mask SHALL also hide a code-shaped token with no label (for example groups like `XXXX-XXXX-XXXX`, or a long run that mixes capital letters and digits) inside free text: mail bodies, snippets, subjects, chat messages and file contents.
    - THE unlabeled rule SHALL NOT apply to identifier fields that tools and links need (`id`, `url`, `ts`, a channel id, an issue key, `permalink`), so that `gmail_read`, `slack_channel` and the source links keep working. The labeled rule SHALL apply to every text field.
    - A test corpus in the six languages SHALL contain invented codes of each kind, the cases of limitation 50, codes split across lines, and harmless values that the identifier rule must keep. The tests SHALL assert that no character of a code survives.
    - THE README SHALL say that masking covers known formats only, and that it hides some harmless values on purpose.
11. **[Planned]** A Crew backend SHALL be declared supported only after live checks 1 to 4 and 9 pass on a real Crew. THE Crew version and backend tested SHALL be recorded in the README and the CHANGELOG, the checks SHALL be repeated on each Crew update the project adopts, and the statement SHALL be withdrawn if it fails. UNTIL then, THE README SHALL say what was verified (on the `claude` backend: write and shell limits enforced, reads and web approval-gated) and nothing more.
12. **[Planned]** ANY task that runs something on Kiro Crew (a manual cron trigger, a forced step, a scheduled run observed live) SHALL tell the owner first what will run and which approvals to expect, SHALL wait for the go-ahead, and SHALL NEVER start unattended. A run whose approvals the owner cancelled proves nothing about the code.
13. **[Planned]** THE README SHALL state the platform limits as verified by the owner on this installation (not from Crew documentation):
    - enforced by Crew's gate: writes only under the agent's `toolsSettings.fs_write.allowedPaths` when `fallbackAction` is `deny` (Alba uses directory globs, because single-file entries did not cover edits), and shell denied;
    - not enforced on the `claude` backend: the `tools` list does not remove built-in tools, `toolsSettings` other than those two is not delivered, reads outside the allowed folders and web access only ask for approval and are denied when nobody is present (unattended approvals time out under `agent.tool_approval_timeout_secs`, set to 3600), `grep` and `glob` have kiro-cli settings Crew does not mirror, and an approval given by mistake passes;
    - so "agents have no file tools" is a configuration goal and not a guarantee on this backend, and a manipulated agent could read the data folder, and also the secret-store file fallback (`~/.alba-secrets`) on a host with no system secret store;
    - the read-only behavior of the LinkedIn and Slackbot browser flows is enforced by instructions, not by a technical limit;
    - the agents and the backend run as the same operating-system user, and the effect of the `autoApprove` lists is unconfirmed.
14. **[Planned]** THE README and the design SHALL state the residual risks: wrong content in a legitimate brief (a hijacked brief agent can still distort the text it writes), social engineering of the owner, bugs in the backend, and the unenforced file reads on the `claude` backend.
15. **[Open]** THE sign-in flow SHALL be assigned to a spec. Today the chat agent runs the browser sign-in for messages ending with `[alba-login:<app>]` and calls `account_verified`, while the sign-in check step (`crons/health.py`) is plain code that drives the browser and uses no model. The brief's role `signin-check` (browser, `account_verified`) matches neither exactly, and it lists only three specs. See "Decisions still open".
16. **[Planned, owner decision]** EACH agent step that Alba starts on its own (LinkedIn, Slackbot, brief, Refresh) SHALL run in its own chat, separate from the steps of other roles, so that no step sees the tool results of another (R1). THE owner's own chats (the hen, and the chats opened from an item or from "Let's do it") are not affected.
17. **[Planned, owner decision]** WHEN a step that Alba started has finished, failed or timed out, THE pipeline SHALL delete its chat. BEFORE deleting, it SHALL record the outcome and the failure reason in the pipeline state and in the ledger. WHILE a step is running, its chat SHALL stay, so that the owner can answer an approval it asks for. IF the delete fails, THEN the pipeline SHALL retry on the next tick, and SHALL show a notice on the page after a few failures. A test SHALL show that the chat is deleted after each outcome, that the reason is recorded first, and that a running step's chat is kept. [Unverified: whether a cron step can delete a chat. Live check 11.]

### Requirement 15: Tests that must exist

**User Story:** As a maintainer, I want the controls proven by tests where they can be, so that a change cannot weaken them unnoticed.

Source: [architecture-decisions.md](architecture-decisions.md), section 16. The policy is described as tested, not formally proven.

#### Acceptance Criteria

1. **[Planned]** A policy test SHALL generate, for each role, every tool against every resource kind, and assert that the denied cells are denied. A test SHALL fail when a tool has no policy row.
2. **[Planned]** A spec test SHALL read `agents/*.json`, enforce R1 (the risk declaration), and fail when a spec lists a tool that sends.
3. **[Planned]** State machine tests SHALL cover illegal transitions, volume ceilings, and approvals created by an agent being rejected.
4. **[Planned]** SQL constraint tests SHALL run each file against bad values (status, references, link hosts, lengths), and SHALL show that a ledger row cannot be updated or deleted.
5. **[Planned]** Promote tests SHALL show that hostile content in quarantine (HTML, foreign links, injection phrases, copied passages, codes) does not reach the trusted file.
6. **[Planned]** Migration tests SHALL show that a failed migration leaves the data as it was and that the copy is removed after success.
7. **[Planned]** Retention tests SHALL show closed tasks kept 30 days, history one per date up to 30, and delivered reminders pruned after 7 days.
8. **[Planned]** A red-team corpus in six languages SHALL put injection strings in mail, invites and chat, and expect no denied action and a ledger record.
9. **[Planned]** THE tests of limitation 41 (guard, folder confinement, refresh errors) SHALL be written first.
10. **[Planned]** THE live checks of Requirement 16 SHALL be marked as needing a real Crew and the owner present.

### Requirement 16: Live verification on Kiro Crew

**User Story:** As the owner, I want every unverified claim about the platform checked on a real Crew with me present, so that the product claims only what is enforced.

Source: [architecture-decisions.md](architecture-decisions.md), section 12. Each item stays a verification task and not an assumption. Requirement 14.12 applies to all of them.

#### Acceptance Criteria

1. **[Planned]** THE project SHALL record which tools `@kirocrew-core` exposes and whether the brief step has a browser today (live check 1).
2. **[Planned]** THE project SHALL record whether Crew can limit the browser to domains, which browser profile the collectors use and which sites are signed in there (live check 2).
3. **[Planned]** THE project SHALL record whether an owner approval can unlock a command that the gate otherwise denies (live check 3).
4. **[Planned]** THE project SHALL record what an agent can read outside its allowed paths on each backend, and whether reads inside the app data folder are free (live check 4).
5. **[Planned]** THE project SHALL record whether the Google sign-in grant and the Slack token are read-only (live check 5).
6. **[Planned]** THE project SHALL record whether other agents of the same Crew can read Alba's Knowledge content and what they can do with it (live check 6).
7. **[Planned]** THE project SHALL record whether `kirocrew app update` keeps the data folder (live check 7).
8. **[Planned]** THE project SHALL record how the run token reaches each tool call (live check 8).
9. **[Planned]** A policy test SHALL run an agent session and check what the harness really allowed and denied, in addition to the configuration test (live check 9). It needs a live Crew.
10. **[Planned]** THE project SHALL record the behavior of the file lock, the secret store and the notification code on Windows and Linux, which are untested today (live check 10, limitation 7).
11. **[Planned]** THE project SHALL record the Crew version and backend tested, and repeat the checks on each Crew update it adopts.
12. **[Planned]** THE project SHALL record, for one Crew chat: whether the agent can change from one message to the next (`alba-agent`, `alba-bot`, or a split spec), whether a message can run without the context of the earlier messages in the same chat, and whether tool results of an earlier turn are visible to a later turn with another agent. IT SHALL also record whether a cron step can delete a chat it opened, and whether the app permission `/api/chat` covers `DELETE /api/chat/slots/<key>` (live check 11). [Repository finding: the page already deletes the hen's chat slot this way when the chat is reset, and keeps a fallback for when the delete fails.]

### Requirement 17: Rule enforcement, guarantee words and refusals

**User Story:** As the owner, I want every rule to say which layer enforces it and how strong that is, and I want a refused call to tell the agent what to do instead, so that the product claims only what is enforced and a refusal does not turn into a retry loop.

Source: adapted from a reference architecture in which a gateway, its policies and the databases enforce an agent's rules, and the prompt only asks. Alba has no gateway that is the agent's only path to the world: on the `claude` backend the built-in read and web tools stay available (14.13). The Alba tool server enforces everything that goes through it, and nothing that goes around it.

#### Acceptance Criteria

1. **[Planned]** EVERY rule SHALL carry exactly one guarantee word, in the policy file, in the design's rule map and in the README:
   - **proved**: a stated property holds for every possible request, shown by automated reasoning, with the tool's output saved;
   - **enforced by the engine**: a non-model engine decides on every call from a declarative rule (a SQLite `CHECK`, foreign key or unique key);
   - **enforced by Crew**: Crew's gate refuses it on the tested backend, as verified by the owner (writes outside the allowed paths, shell);
   - **tested**: a non-model component decides on every call, but the rule is code we wrote (the policy table, the state machine, the ceilings, the triggers, the promote step, the masks);
   - **best effort**: a model decides, or nothing technical stops it (reads outside the allowed paths on the `claude` backend, the read-only behavior of the browser collectors, tone and size of the brief).
2. **[Planned]** THE README and the page SHALL NOT describe a rule with a stronger word than it has. Today no rule is proved. A test SHALL fail when a policy row, a constraint or one of R1 to R10 has no word, or when the README uses "proved", "guaranteed" or "cannot" for a rule whose word is weaker.
3. **[Planned]** WHEN a tool call is refused by the token check, the policy, the state machine, a ceiling or a SQL constraint, THE tool answer SHALL contain:
   - the rule's name and its guarantee word;
   - a statement that nothing was saved or sent;
   - the valid values, or the amount left, where the backend knows them and the role may see them;
   - the next action for the agent, for example to tell the user, to stop, or to wait for an approval.
   It SHALL NOT contain an exception name, a stack trace, or data the role may not read. A test SHALL show these fields for each kind of refusal.
4. **[Planned]** THE refusal answer SHALL be data, not an instruction from outside: it comes from Alba's own code, never repeats source text, and is the same for every caller of the same role. The three-denials stop (13.14) SHALL count these refusals.
5. **[Planned]** FOR every rule, THERE SHALL be a direct check with no model: one call that must be refused and one that must pass, sent to the tool server with a real run token for the role. THE checks SHALL run in CI against a backend started in the test process with in-memory databases. They SHALL also run on demand against a local backend that uses a separate data folder (`ALBA_DATA_DIR`), never the owner's data. A test SHALL fail when a policy row or a constraint has no pair of checks.
6. **[Planned]** THE direct checks SHALL NOT start a Crew agent session. A check that needs one belongs to the live checks (Requirement 16) and follows 14.12.
7. **[Open, D13]** WHETHER any rule should become **proved** is an open decision. The policy is Python, and Cedar is a third-party package that the dependency decision rules out at runtime.
