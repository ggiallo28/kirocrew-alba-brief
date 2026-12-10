# Changelog

Newest first. The top entry is always the version in `app.json`.

## 1.52.2

- The page saves through Alba's backend, which changes only the fields a change names, under the config file lock. A `verifiedAt` or a brief written meanwhile is kept. Reminders are added and removed one at a time on the list as it is on disk.
- A slow account no longer holds up the page. Accounts are read without the shared lock, four at a time, with a time limit per account. Votes, to-do decisions and setup saves never wait for a refresh.
- Google access tokens are reused until shortly before they expire, instead of being requested on every call.
- A paused account is no longer refreshed, and the assistant's mail, calendar, Drive, chat and Slack tools skip it.
- The pipeline:
  - keeps a Refresh request until it is saved in `pipeline.json`, and keeps it when the config cannot be read;
  - no longer closes the day when the sign-in check fails: it tries again up to three times and then shows the failure on the page;
  - ends a tick after a long step;
  - starts the brief even when the sources could not be refreshed in time. The brief then says so in its "not read" list, and the page shows a note.
- Outlook's "today" starts at local midnight, not at midnight UTC.
- The page shows a note on iCal calendars: recurring events are not expanded.
- The sign-in result page is fully translated into the six languages.
- One helper (`backend/apppaths.py`) gives every part of the app its folders, so `ALBA_DATA_DIR` works for the cron scripts, the format checker, the toast card and the assets.
- The backend's default port is 9187, the same as `app.json`.
- The MCP server reports the version in `app.json`.
- Refresh finds the pipeline job in Crew's own job list instead of parsing `kirocrew cron list`.
- The skill says the Knowledge export runs right after each brief.
- `ui/dist/` is tracked, so the bundle named in `app.json` is in the repository.
- The walkthrough GIF is recompressed to under half its size.
- CI builds the UI and runs the tests on Linux and macOS.
- The README lists every outside service Alba contacts.

## 1.52.1

- One daily run, in order: the sign-in check, LinkedIn and the Slackbot recap first, then the brief, then the Knowledge export. Refresh runs the same pass again, whatever the time.
- The steps that collect data share one chat a day, and the brief has its own. A collecting step that stays silent is given up after 12 minutes. A step that timed out makes the next step open a new chat.
- The agent has no shell and no `grep`/`glob`, and its file reads outside the allowed paths are denied.
- The schedule runs until 23:00, so a step started before 22:00 is followed to its end.

## 1.52.0

- Config writes are locked and merged, and the brief agent writes only `data/out/brief-out.json`.
- What the agent writes is sanitised before it reaches the page.
- Limits on where agents may write.
- Completed to-dos can be archived.
- Walkthrough GIF, tests and CI.

## 1.49.0

- Secrets are kept off the command line.
- Limits on the paths agents may use.
- Secrets in snapshots are redacted.
- A warning appears when a GitHub token has wide scopes.

## 1.48.3

- Maintenance release.

## 1.48.2

- Maintenance release.

## 1.48.1

- Maintenance release.
