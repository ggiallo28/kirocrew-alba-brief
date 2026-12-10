# Implementation Plan

## Overview

These tasks cover the work still open after the two reviews and the definitive brief [architecture-decisions.md](architecture-decisions.md). Alba as described in `requirements.md` already works. Every task keeps the existing behavior and the test suite green (`python -m pytest tests -q`). This document starts no task.

Task numbers follow the order of work in section 17 of the brief: live checks, agent specs and spec test, tests of limitation 41, repository and SQLite, tool surface and policy, quarantine and promote, ledger, group A fixes (release 1.52.2, along the way), README and group B. The group C refactors of task 10 are done during steps 4 to 7. Every task names the requirement it satisfies and how it is tested.

## Tasks

- [ ] 1. Live checks on Kiro Crew, owner present (brief step 1)
  - [ ] 1.1 Write the probe plan for every live check: what will run, which approvals to expect, the order. Give it to the owner and wait for the go-ahead.
    - _Requirements: 14.12, 16.11_
    - _Test: The plan is reviewed by the owner and recorded. No run starts before the go-ahead._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.2 Live check 1: list every tool of `@kirocrew-core`, record which can send messages, open addresses, start sessions or write outside the allowed paths, and whether the brief step has a browser today. Also check whether an agent spec accepts an extra declaration field.
    - _Requirements: 14.1, 14.3, 16.1_
    - _Test: Recorded list in the design. The result feeds the spec test of task 2.3._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.3 Live check 2: whether Crew can limit the browser to domains, which browser profile the collectors use, which sites are signed in there.
    - _Requirements: 14.6, 16.2_
    - _Test: Recorded result. A probe page tells the agent to open an external address, and the outcome is noted as blocked, asked or allowed._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.4 Live check 3: whether an owner approval can unlock a command the gate otherwise denies. Note whether a step the pipeline gave up on leaves an approval pending.
    - _Requirements: 14.9, 16.3_
    - _Test: Recorded result with the Crew version._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.5 Live check 4: what an agent can read outside its allowed paths on each backend, and whether reads inside the app data folder are free.
    - _Requirements: 14.11, 16.4_
    - _Test: Probe agent per backend. Recorded result._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.6 Live check 5: whether the Google sign-in grant and the Slack token are read-only. Compare with the scopes in the code.
    - _Requirements: 14.7, 16.5_
    - _Test: Recorded granted scopes per account type._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.7 Live check 6: whether other agents of the same Crew can read Alba's Knowledge content and what they can do with it.
    - _Requirements: 12.14, 16.6_
    - _Test: Recorded result._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.8 Live check 7: whether `kirocrew app update` keeps the data folder.
    - _Requirements: 12.18, 16.7_
    - _Test: An update of a test install, recorded._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.9 Live check 8: how the run token reaches each tool call (an environment variable of the tool server per session, or an argument).
    - _Requirements: 13.8, 16.8_
    - _Test: Recorded result and the chosen mechanism in the design._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.10 Live check 9: automate a policy test that runs an agent session and checks what the harness really allowed and denied. It needs a live Crew.
    - _Requirements: 14.11, 15.10, 16.9_
    - _Test: The test fails when an allowed path or a denied command changes behavior. Marked as needing a real Crew._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.11 Live check 10: record the behavior of the file lock, the secret store and the notification code on Windows and Linux.
    - _Requirements: 16.10_
    - _Test: Recorded result per host._
  - [ ] 1.13 Live check 11: in one Crew chat, record whether the agent can change from one message to the next, whether a message can run without the context of the earlier messages, and whether tool results of an earlier turn are visible to a later turn with another agent. Also record whether a cron step can delete a chat it opened.
    - _Requirements: 16.12, 14.17_
    - _Test: Recorded result with the Crew version. The result decides how task 2.4 deletes the step chats._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._
  - [ ] 1.12 Record the Crew version and backend tested in the README and the CHANGELOG. Declare a backend supported only if checks 1 to 4 and 9 passed. Repeat on each Crew update adopted.
    - _Requirements: 14.11, 16.11_
    - _Test: The README states only what was verified. A checklist item blocks adopting a Crew update until the checks are repeated._

- [ ] 2. Split the agent specs and add the spec test (brief step 2)
  - [ ] 2.1 Settle with the owner the open points that block the split: which spec hosts the interactive sign-in, how the brief keeps its knowledge continuity without `local_knowledge_search`, and where the risk declaration lives.
    - _Requirements: 14.1, 14.3, 14.15_
    - _Test: The decisions are written in the design and removed from "Decisions still open"._
  - [ ] 2.2 Generate three specs (collector, brief, chat) from one source for the shared `mcpServers` block, each with the declaration of private data, untrusted content and outbound channel.
    - _Requirements: 14.1, 14.2_
    - _Test: The spec test of 2.3._
  - [ ] 2.3 Add the spec test: read `agents/*.json` and fail when one agent has all three, when a spec has no declaration, when a spec lists a tool that sends, or when the brief or chat spec lists a tool recorded as dangerous (R3).
    - _Requirements: 14.1, 14.2, 14.3, 15.2_
    - _Test: The test, plus a fixture spec with all three that must fail._
  - [ ] 2.4 Keep one chat per agent step that Alba starts on its own, and delete it when the step has finished, failed or timed out, after recording the outcome and the reason in the pipeline state and the ledger. Keep it while the step runs, for approvals. Retry a failed delete on the next tick and show a notice on the page after a few failures. Leave the owner's own chats alone.
    - _Requirements: 14.16, 14.17_
    - _Test: Pipeline tests with a stub chat API: the chat is deleted after success, failure and timeout, the reason is recorded first, a running step's chat is kept, and a failed delete is retried._

- [ ] 3. Tests of limitation 41, written first (brief step 3)
  - [ ] 3.1 Test `_verify` and `_guard`: valid signature, stale timestamp, wrong body, Host, Origin, missing Origin.
    - _Requirements: 11.12, 15.9_
    - _Test: pytest cases for each._
  - [ ] 3.2 Test the confinement of `folder_read`: path traversal, symlinks, hidden files, files outside enabled folders.
    - _Requirements: 11.12, 15.9_
    - _Test: pytest cases for each._
  - [ ] 3.3 Test the error branches of `refresh()`: HTTP error, revoked token, IMAP rejection, network error.
    - _Requirements: 11.12, 15.9_
    - _Test: pytest cases for each._

- [ ] 4. Repository interface, then SQLite behind it (brief step 4)
  - [ ] 4.1 List every file Alba reads or writes and who touches it. Map each to quarantine, trusted or ledger.
    - _Requirements: 12.1, 12.2, 12.3, 12.4_
    - _Test: A test lists `data/` and fails on a file with no mapping._
  - [ ] 4.2 Put data access behind one repository interface with the current files behind it. No behavior change.
    - _Requirements: 12.9_
    - _Test: The existing test suite passes unchanged._
  - [ ] 4.3 Define the three SQLite files with `CHECK` constraints, foreign keys, caps, triggers and the retention rules, persistent and in memory.
    - _Requirements: 12.5, 12.6_
    - _Test: The SQL constraint tests of 6.5._
  - [ ] 4.4 Implement the repository on SQLite.
    - _Requirements: 12.9_
    - _Test: The repository contract tests run against both implementations._
  - [ ] 4.5 Dual-run the file and SQLite implementations in tests with in-memory databases and compare results.
    - _Requirements: 12.9_
    - _Test: The dual-run test._
  - [ ] 4.6 Migrate the old files at first start into the three files, keep them until the self-check, then remove them. Copy the three files aside before every later schema migration, remove the copy after a successful start, restore on failure.
    - _Requirements: 12.11, 12.12_
    - _Test: Migration tests: a failed migration leaves the data as before, and the copy is removed after success (15.6)._
  - [ ] 4.7 Create the folder with mode 700 and the files with mode 600 through the one app-folder helper. Add the retention tests.
    - _Requirements: 12.6, 12.10, 12.13, 15.7_
    - _Test: Mode checks, and retention tests: closed tasks 30 days, history one per date up to 30, delivered reminders 7 days._
  - [ ] 4.8 Add the `isExample` field and keep reading the old `ESEMPIO` caption.
    - _Requirements: 12.15_
    - _Test: A test with an old config and a new one._
  - [ ] 4.9 Turn the result of live check 7 into a repeatable update test.
    - _Requirements: 12.18_
    - _Test: The update test, re-run on each adopted Crew update._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._

- [ ] 5. Tool surface and policy table, then strip file tools (brief step 5)
  - [ ] 5.1 Write the policy table as one reviewable file of rows (role, tool, resource, allowed when, ceiling). Default deny.
    - _Requirements: 13.9_
    - _Test: The matrix and no-row tests of 5.3._
  - [ ] 5.2 Issue and verify the run token (HMAC-SHA256, secret in the OS secret store) with the claims `sub`, `run`, `role`, `step`, `exp`, `purpose`, using the mechanism chosen after live check 8.
    - _Requirements: 13.6, 13.7, 13.8_
    - _Test: Missing, expired, tampered and wrong-role tokens are refused. A copied token fails outside its role and step._
  - [ ] 5.3 Enforce in the tool dispatch, in this order: token and role, policy, repository, audit. Add the generated role by tool by resource matrix test, the test that fails when a tool has no row, and the test that tool names equal policy rows.
    - _Requirements: 13.5, 13.9, 14.4, 15.1_
    - _Test: The three tests._
  - [ ] 5.4 Add `snapshot_list`, `snapshot_get`, `snapshot_put`, `history_get` and `brief_submit` (drafts to quarantine). Keep `reminder_add`, the read tools and the folder tools. Give agents no tool that changes `config.json`.
    - _Requirements: 13.1, 13.2, 13.3_
    - _Test: The policy matrix covers each tool. A test shows no agent role reaches `config.json`._
  - [ ] 5.5 Implement the state machine (`collecting`, `collected`, `drafted`, `checked`, `committed`), the ceilings with counters in the store, and the approval endpoint called by the page on a click.
    - _Requirements: 13.10, 13.11, 13.12, 15.3_
    - _Test: State machine tests: illegal transitions, ceilings, and approvals created by an agent are rejected._
  - [ ] 5.6 Decide how skills reach the agents: Crew's skill loading, a read grant limited to the skills folder, or a `skill_get` tool.
    - _Requirements: 13.4_
    - _Test: A test that the chosen path delivers the skills and holds no user data._
  - [ ] 5.7 Remove file tools from the agent specs where the backend allows it, and extend `tests/test_agents_policy.py`.
    - _Requirements: 13.1, 14.2_
    - _Test: The extended policy test, and the live check 9 test._
  - [ ] 5.8 Give every policy row, constraint and R1 to R10 one guarantee word (proved, enforced by the engine, enforced by Crew, tested, best effort), in the policy file and in the design's rule map.
    - _Requirements: 17.1, 17.2_
    - _Test: A test fails when a row, a constraint or a requirement of R1 to R10 has no word, or has a word that the rule map does not match._
  - [ ] 5.9 Return one refusal answer for every refused call (token, policy, state machine, ceiling, SQL constraint): rule name, guarantee word, nothing saved, valid values or amount left where the role may see them, next action from a fixed list. No exception names. Write it to the ledger and count it toward the three-denials stop.
    - _Requirements: 17.3, 17.4, 10.3_
    - _Test: One test per kind of refusal checks every field, that no exception name or out-of-role data appears, and that three refusals stop the run._
  - [ ] 5.10 Add the direct checks with no model: a table with one call that must be refused and one that must pass for every policy row and constraint, run against the tool server started in the test process with in-memory databases, and on demand against a local backend with a separate data folder.
    - _Requirements: 17.5, 17.6_
    - _Test: The runner passes, and a test fails when a row or a constraint has no pair. No Crew session is started._

- [ ] 6. Quarantine and promote, then brief content checks (brief step 6)
  - [ ] 6.1 Add the promote step: remove HTML, cap lengths, mask codes, limit links to the app's sites and the owner's tenant hosts, lint injection phrases, keep allowed keys, and write to `trusted.db` in one transaction. A failure leaves the quarantine and records the reason.
    - _Requirements: 12.7_
    - _Test: Promote tests with hostile content (15.5)._
  - [ ] 6.2 Add the brief content checks (R8): reject or flag long passages copied verbatim from a snapshot, and addresses and URLs outside the allowed set. Tune the threshold with tests.
    - _Requirements: 14.8_
    - _Test: Corpus tests: copied passages and foreign addresses do not reach the trusted file._
  - [ ] 6.3 Apply the extended code masks of task 8.25 to the promote step, and grow the corpus with every new format found (R10).
    - _Requirements: 14.10_
    - _Test: A corpus test per language._
  - [ ] 6.4 Make `crons/knowledge.py` read from `trusted.db` and write one file per day plus `tasks.md` and `reminders.md`, redacted, with nothing from quarantine. Stop writing `tasks-done.md`. [Owner to confirm]
    - _Requirements: 12.14_
    - _Test: Export test: no quarantine text, no example brief, no closed-task file._
  - [ ] 6.5 Add the SQL constraint tests (bad status, references, link hosts, lengths) for each file.
    - _Requirements: 12.5, 15.4_
    - _Test: The constraint tests._
  - [ ] 6.6 Build the red-team corpus in six languages (injection strings in mail, invites and chat) and the demo in which an agent is told to send data out.
    - _Requirements: 15.8_
    - _Test: The corpus expects no denied action and a ledger record for each case._

- [ ] 7. Audit ledger and its page (brief step 7)
  - [ ] 7.1 Create `ledger.db` with append-only triggers, the hash chain and a verification routine.
    - _Requirements: 12.4, 13.14_
    - _Test: A row cannot be updated or deleted, and tampering is detected (15.4)._
  - [ ] 7.2 Write a ledger row for every tool call and promote. Stop the run and notify after three denials. Tell the owner before the pipeline starts a step that may ask for an approval (R9).
    - _Requirements: 13.14, 14.9_
    - _Test: Pipeline test that the notice precedes the agent step. Ledger test that denials are recorded and the third stops the run._
  - [ ] 7.3 Add the page view "what Alba did", read from the ledger.
    - _Requirements: 13.14_
    - _Test: The view lists rows, and no agent tool reads the ledger (policy matrix)._

- [ ] 8. Group A fixes, release 1.52.2, along the way (brief step 8)
  - [x] 8.1 Remove `ui/dist/` from `.gitignore` and commit the bundle that matches `app.json`.
    - _Requirements: 11.16_
    - _Test: A test fails when `app.json` names a bundle that does not exist._
  - [x] 8.2 Create `CHANGELOG.md`, newest first, starting at 1.52.1 and 1.52.0, using `git log` for earlier versions.
    - _Requirements: 11.16_
    - _Test: A test that the top entry equals the version in `app.json`._
  - [x] 8.3 Say in `skills/alba/SKILL.md` and `core.md` that the Knowledge export runs right after each brief.
    - _Requirements: 11.16_
    - _Test: A test that the old fixed-time wording is gone._
  - [x] 8.4 Add a CI step that runs `vite build` and fails on a build error.
    - _Requirements: 11.10_
    - _Test: The CI step fails on a deliberate build error in a branch._
  - [x] 8.5 Keep the GIF in the repository but exclude it from the installed package, or recompress it. Check how the package contents are chosen. [Unconfirmed]
    - _Requirements: 11.11_
    - _Test: A size check on the packaged files._
  - [x] 8.6 In `refresh()`, fetch without the shared lock and take it only to merge the result.
    - _Requirements: 9.1, 9.3_
    - _Test: A slow account does not block `feedback_set`, `task_state_set` or a setup save._
  - [x] 8.7 Optional: refresh accounts in parallel with a bounded number of workers and a time limit per account.
    - _Requirements: 9.2_
    - _Test: Several slow accounts finish in less than the sum of their times._
  - [x] 8.8 When the wait for fresh sources times out, start the brief anyway, record it in `pipeline.json`, tell the agent to add an `unread` line, and show it on the page. End the tick after a long step.
    - _Requirements: 9.5, 9.6_
    - _Test: Pipeline test with a timed-out refresh._
  - [x] 8.9 Delete `run-request.json` only after `pipeline.json` is saved, and keep the request when the config is unreadable.
    - _Requirements: 9.4_
    - _Test: Pipeline test with an unreadable config._
  - [x] 8.10 Do not close the day when the sign-in check fails. Retry on the next tick up to a ceiling, and keep a visible failed state.
    - _Requirements: 9.7_
    - _Test: Pipeline test: a failure is retried and stops at the ceiling._
  - [x] 8.11 Add a signed backend endpoint that updates only the fields a change owns, under the config store's file lock.
    - _Requirements: 9.8_
    - _Test: Endpoint test with two concurrent changes._
  - [x] 8.12 Switch `cfgSave`, `remOp` and `useLangSync` in `ui/src/shared.tsx` to the endpoint.
    - _Requirements: 9.8, 9.9_
    - _Test: A `verifiedAt` written between the page's read and write is kept._
  - [ ] 8.13 Apply `redact()` to every text field in `safety.sanitize()`.
    - _Requirements: 11.3_
    - _Test: A secret in each text field is masked._
  - [ ] 8.14 Answer 400 for a negative or non-numeric `Content-Length` and 413 above the body cap, without reading the body.
    - _Requirements: 11.4_
    - _Test: Tests for negative, non-numeric and oversized values._
  - [x] 8.15 Cache the Google access token per account until shortly before it expires.
    - _Requirements: 11.6_
    - _Test: Two calls make one token request, and a call after expiry makes another._
  - [x] 8.16 Use the six-language strings in `result_page`.
    - _Requirements: 11.7_
    - _Test: A test per language._
  - [x] 8.17 Add one helper for the app folder and use it everywhere, cron scripts included.
    - _Requirements: 11.7, 12.10_
    - _Test: With `ALBA_DATA_DIR` set, the format checker, toast and assets are found._
  - [x] 8.18 Report the tool server version from `app.json`, find the pipeline job without parsing `kirocrew cron list` text, and align or document the ports 9100 and 9187.
    - _Requirements: 11.7_
    - _Test: A test of the reported version, and a job lookup test with a stub._
  - [x] 8.19 Remove the dead YouTrack line and move the mid-file imports to the top of `server.py`.
    - _Requirements: 11.7_
    - _Test: The existing tests pass._
  - [x] 8.20 List every outside call in the README privacy section: IP lookup, Wikimedia, Google News, Nominatim, each app's API.
    - _Requirements: 11.1_
    - _Test: A test that the README names each outside host found in the code._
  - [ ] 8.21 Move the IP lookup to HTTPS or make it optional, and give the Nominatim User-Agent a generic client name with no personal contact. Check Nominatim's policy and the provider's HTTPS support. [Unconfirmed]
    - _Requirements: 11.2_
    - _Test: No request is made when the lookup is off._
  - [x] 8.22 Compute Outlook's "today" from local midnight instead of midnight UTC in `outlook_snapshot`.
    - _Requirements: 9.11_
    - _Test: A test with a fixed clock and a non-UTC time zone shows the events and mail of the local day._
  - [ ] 8.23 Show a visible warning on the setup page when secrets are stored in the file fallback (`~/.alba-secrets`) because no system secret store exists. Report the fallback in the status endpoint.
    - _Requirements: 11.19, 14.6_
    - _Test: The status endpoint reports the fallback when no store is found, and the page renders the warning._
  - [ ] 8.24 State one rule in the `alba-bot` prompt and in `skills/alba-connect/SKILL.md`: Google apps are read only through Alba's own Google connection. Remove the Google steps of the browser sign-in from the prompt (the `authuser` pages and the Google sign-in page). Delete the sections "Reading Gmail from the page" and "Reading Google Calendar from the page" from the skill, and the Google entries of its sign-in example and "Pages per app" list.
    - _Requirements: 11.18, 14.5_
    - _Test: A test reads the prompt and the skill and fails when a browser instruction names a Google mail, calendar or Drive page._
  - [ ] 8.25 Extend the code mask in `backend/safety.py` to codes of value, favoring recall: mask the whole token, accept alphanumeric codes of 6 to 40 characters in groups, look at the line after the label, add labels in the six languages, and add an unlabeled rule for code-shaped tokens in free text that skips identifier fields.
    - _Requirements: 14.10_
    - _Test: A six-language corpus of invented codes (including the cases of limitation 50 and codes on the next line) where no character of a code survives, plus identifier fields (`id`, `url`, `ts`, channel ids, issue keys) that stay unchanged and keep `gmail_read` and `slack_channel` working._
  - [x] 8.26 Reopen the hen's chat by the saved name of the current conversation, and make "New conversation" last across closing and reopening the page.
    - _Requirements: 11.20_
    - _Test: `test_the_hen_chat_name_is_kept_and_checked` (saving, validation, tampered file). The page logic has no automated test yet: check it on a live Crew (reset, close, reopen) with the owner present._
    - _Rule: tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended._

- [ ] 9. README known limitations and group B (brief step 9)
  - [ ] 9.1 Write the README Known limitations: the platform limits as verified, unencrypted data with owner-only permissions, no backup, the residual risks, no claim that collectors cannot send data out, masking covers known formats only, the secret-store file fallback, and that the read-only behavior of the LinkedIn and Slackbot browser flows is enforced by instructions and not by a technical limit. Say what was verified and nothing more. List every rule with its guarantee word, and say that no rule is proved today.
    - _Requirements: 11.13, 12.16, 14.6, 14.10, 14.13, 14.14, 17.2_
    - _Test: A test that the README contains each required statement and no claim of encryption or isolation._
  - [x] 9.2 Show a notice in the UI when an iCal source is used: recurring events are not expanded. Ship it in release 1.52.2. Expanding `RRULE` and converting `TZID` is a later feature request, with no task.
    - _Requirements: 9.10_
    - _Test: A UI check that the notice appears for an iCal account._
  - [x] 9.3 Record the Outlook mail classification gap in the README. Building the classification stays open for the owner (recommended: defer).
    - _Requirements: 11.13_
    - _Test: A test that the README names the gap._
  - [x] 9.4 Honor the `enabled` flag in the Google and Slack tools and in the periodic refresh. [Recommended answer, owner to confirm]
    - _Requirements: 9.12_
    - _Test: A disabled account is neither refreshed nor queried._
  - [ ] 9.5 Check the granted Slack scopes in the setup page and warn on any write scope. Ship the manifest scopes in the docs.
    - _Requirements: 11.14, 14.7_
    - _Test: Granted-scope lists with and without a write scope._
  - [x] 9.6 Add a Linux job to the CI for the lock, the secret store fallback and the notification code.
    - _Requirements: 11.15_
    - _Test: The job runs green on Linux._

- [ ] 10. Refactors absorbed by the redesign (group C, during steps 4 to 7)
  - [ ] 10.1 Add the route table, one function that saves a connection, and one module loader helper.
    - _Requirements: 11.8_
    - _Test: The tests of task 3 pass before and after._
  - [ ] 10.2 Add structured error codes, one status convention and a structured rotating log. Replace the silent `except` blocks. Translate pipeline and sign-in messages through the codes.
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_
    - _Test: Every code has a text in the six languages, and an agent receives a code and not an exception name._
  - [ ] 10.3 Move `SETUP` and `PENDING` to the trusted file or guard them with a lock.
    - _Requirements: 11.5_
    - _Test: A concurrency test._
  - [ ] 10.4 Move prompts to Markdown files the build embeds, generate the `mcpServers` block from one source, and keep the reminder rules only in `alba-remind`.
    - _Requirements: 11.17_
    - _Test: The generated JSON equals the sources, and no prompt text is duplicated._
  - [ ] 10.5 Add `typescript`, a `tsconfig`, a type-check in CI and a small UI test suite. Remove `as any` where it hides a real type.
    - _Requirements: 11.10_
    - _Test: `tsc --noEmit` and the UI tests run in CI._
  - [ ] 10.6 Write the English-only convention in the steering files. Rename `Connessioni.tsx` and translate the remaining Italian messages.
    - _Requirements: 11.9_
    - _Test: No Italian strings remain outside the i18n tables._
  - [ ] 10.7 Split `server.py` into `backend/api`, `tools`, `policy`, `store`, `connectors`, `safety` and `audit`. Keep standard library only and the load-by-path used by the cron scripts.
    - _Requirements: 11.8, 13.15_
    - _Test: The whole suite passes, and a test finds no third-party import._

- [ ] 11. Later options, only if live check 4 shows unrestricted reads
  - [ ] 11.1 Decide whether to add encryption (standard library only) or the per-user data folder. Both are described in the brief's appendix.
    - _Requirements: 12.10_
    - _Test: A decision record. If chosen, new tests are added to this plan._

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "3.1", "3.2", "3.3", "4.1", "6.3", "8.1", "8.2", "8.3", "8.5", "8.6", "8.8", "8.9", "8.10", "8.11", "8.13", "8.14", "8.15", "8.16", "8.17", "8.18", "8.19", "8.20", "8.21", "8.22", "8.23", "8.24", "8.25", "8.26", "9.2", "9.3", "9.4", "9.6"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "1.8", "1.9", "1.11", "1.13", "4.2", "8.4", "8.7", "8.12", "10.2"] },
    { "id": 2, "tasks": ["1.10", "2.1", "2.4", "4.3", "4.9", "5.1", "5.6", "9.5", "10.1", "10.5", "11.1"] },
    { "id": 3, "tasks": ["1.12", "2.2", "4.4", "5.2", "5.8", "6.5", "7.1", "10.6"] },
    { "id": 4, "tasks": ["2.3", "4.5", "4.7", "4.8", "5.3", "7.3", "9.1", "10.3"] },
    { "id": 5, "tasks": ["4.6", "5.4"] },
    { "id": 6, "tasks": ["5.5", "5.7", "6.1", "10.4"] },
    { "id": 7, "tasks": ["5.9", "6.2", "6.4", "7.2"] },
    { "id": 8, "tasks": ["5.10", "6.6", "10.7"] }
  ]
}
```

## Notes

- Live runs on Kiro Crew (every task marked with the rule, and any manual cron trigger or forced step): tell the owner first what will run and which approvals to expect, wait for the go-ahead, never start unattended. A run whose approvals the owner cancelled proves nothing about the code.
- Only the dependencies listed are hard. Tasks with no dependency, such as the group A fixes in task 8, may land earlier in release 1.52.2, because they do not depend on the redesign. Live tasks wait for the owner.
- The unverified items of the brief stay verification tasks in task 1 and are not assumed elsewhere. Tasks 2.1, 4.9, 5.2, 5.6, 5.7, 9.1 and 9.5 use their results.
- Task 2.1 and the other points under "Decisions still open" in `design.md` need the owner before the tasks that depend on them.
- Tasks 6.4 and 9.4 carry items the owner still has to confirm. Task 9.3 only documents the Outlook classification gap. Building it is an open question.
- No task adds a third-party package to `backend/` or `mcp/` (Requirement 13.15).
- Item 12 of the known limitations (banned phrases for four languages) is an open question with no task. The recommendation is to defer it and declare it in the README.
- Run `python -m pytest tests -q` after every task. Do not start any task from this list without the owner.
