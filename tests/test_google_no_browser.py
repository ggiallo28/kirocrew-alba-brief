"""Google apps are read only through Alba's own Google connection (R11.18, R14.5).

The alba-bot prompt and the alba-connect skill must not give a browser
instruction that names a Google mail, calendar, Drive or sign-in page.
"""
from __future__ import annotations

import json
import re

from pathlib import Path

from conftest import ROOT as _ROOT

ROOT = Path(_ROOT)

FORBIDDEN = re.compile(
    r"(mail\.google\.com|calendar\.google\.com|drive\.google\.com|accounts\.google\.com|authuser)",
    re.I,
)


def _texts() -> dict[str, str]:
    bot = json.loads((ROOT / "agents" / "alba-bot.json").read_text(encoding="utf-8"))
    skill = (ROOT / "skills" / "alba-connect" / "SKILL.md").read_text(encoding="utf-8")
    return {"alba-bot prompt": bot["prompt"], "alba-connect skill": skill}


def test_no_google_page_in_browser_instructions():
    for name, text in _texts().items():
        hits = FORBIDDEN.findall(text)
        assert not hits, f"{name} names a Google page: {hits}"


def test_rule_is_stated_and_page_sections_are_gone():
    texts = _texts()
    for name, text in texts.items():
        assert "Alba's own Google connection" in text, name
    skill = texts["alba-connect skill"]
    assert "Reading Gmail from the page" not in skill
    assert "Reading Google Calendar from the page" not in skill
