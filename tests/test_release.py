"""Release hygiene (8.1, 8.2, 8.3, 8.5, 8.20, 9.2, 9.3): what the repository and the package must hold."""
import json
import os
import re

from conftest import ROOT


def app():
    with open(os.path.join(ROOT, "app.json"), encoding="utf-8") as f:
        return json.load(f)


def test_the_bundle_named_in_app_json_exists():
    a = app()
    names = {a["ui"]["entry"]} | {p["entryPoint"] for p in a["ui"]["pages"]}
    for n in names:
        assert os.path.isfile(os.path.join(ROOT, "ui", n)), n
        assert a["version"] in n


def test_ui_dist_is_not_ignored():
    with open(os.path.join(ROOT, ".gitignore"), encoding="utf-8") as f:
        assert not any(l.strip().rstrip("/") in ("ui/dist", "dist") for l in f)


def test_the_changelog_starts_at_the_current_version():
    with open(os.path.join(ROOT, "CHANGELOG.md"), encoding="utf-8") as f:
        top = next(l for l in f if l.startswith("## "))
    assert top.strip() == "## " + app()["version"]


def test_the_skill_says_the_export_follows_each_brief():
    for rel in ("skills/alba/SKILL.md", "skills/alba/core.md"):
        txt = open(os.path.join(ROOT, rel), encoding="utf-8").read()
        assert "every weekday at 8:30" not in txt, rel
        assert "right after each brief" in txt, rel


def test_the_packaged_gif_stays_small():
    # Crew copies the whole app folder on install (it skips only .git, node_modules and the like), so the GIF ships with it
    assert os.path.getsize(os.path.join(ROOT, "assets", "how-to-use-alba.gif")) < 4_000_000


# hosts written in the code that are examples in error messages or placeholders, not places Alba connects to
_NOT_CONTACTED = {"127.0.0.1", "localhost", "tuodominio.atlassian.net", "nome.youtrack.cloud", "github", "upload", "example.com"}


def _hosts_in_code() -> set[str]:
    hosts = set()
    for folder in ("backend", "crons", "mcp"):
        for dp, _, files in os.walk(os.path.join(ROOT, folder)):
            for fn in files:
                if fn.endswith(".py"):
                    src = open(os.path.join(dp, fn), encoding="utf-8").read()
                    hosts |= set(re.findall(r"https?://([A-Za-z0-9.-]+\.[A-Za-z]{2,})", src))
                    hosts |= set(re.findall(r'IMAP4_SSL\("([^"]+)"', src))
    return {h for h in hosts if h not in _NOT_CONTACTED and not h.endswith(".example.com")}


def test_the_readme_names_every_outside_host():
    readme = open(os.path.join(ROOT, "README.md"), encoding="utf-8").read()
    missing = sorted(h for h in _hosts_in_code() if h not in readme)
    assert not missing, missing
    assert "upload.wikimedia.org" in readme


def test_the_readme_records_the_known_gaps():
    readme = open(os.path.join(ROOT, "README.md"), encoding="utf-8").read()
    assert "Outlook mail is not classified" in readme
    assert "Recurring events in an iCal calendar are not expanded" in readme


def test_the_ical_notice_is_on_the_page_in_six_languages():
    i18n = open(os.path.join(ROOT, "ui", "src", "i18n.ts"), encoding="utf-8").read()
    assert i18n.count('icalNote: "') == 6
    page = open(os.path.join(ROOT, "ui", "src", "pages", "Connessioni.tsx"), encoding="utf-8").read()
    assert "t.icalNote" in page
    srv = open(os.path.join(ROOT, "backend", "server.py"), encoding="utf-8").read()
    assert '"mode": v.get("mode")' in srv   # the page tells an iCal calendar apart from a Google sign-in one
