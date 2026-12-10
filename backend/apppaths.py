"""The one place that says where Alba's code and data live. Standard library only.

Every part of the app (backend, MCP server, cron scripts, the format checker) derives its folders from here, so that
`ALBA_DATA_DIR` moves the data everywhere at once and the code folder (assets, tools, skills, app.json) is always the
folder this file was installed in, never "the parent of the data folder".

Cron scripts and other files that are loaded by path import it the same way:

    spec = importlib.util.spec_from_file_location("alba_apppaths", "<app>/backend/apppaths.py")
"""
from __future__ import annotations

import importlib.util
import json
import os

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # the installed app folder: backend/, crons/, assets/, app.json
CREW_APPS = os.path.expanduser("~/.kiro/crew/apps")
DEFAULT_DATA = os.path.join(CREW_APPS, "alba", "data")


def app_dir() -> str:
    return APP


def _installed_data(app: str) -> str | None:
    """<app>/data when the code runs from an app folder that Crew installed (~/.kiro/crew/apps/<name>), so an install
    under another name (a test copy) never shares Alba's data folder."""
    try:
        if os.path.dirname(os.path.realpath(app)) == os.path.realpath(CREW_APPS):
            return os.path.join(app, "data")
    except (OSError, ValueError):
        pass
    return None


def data_dir() -> str:
    """The data folder: ALBA_DATA_DIR when set (tests), else the data folder of the installed app this code belongs to,
    else Crew's usual place for Alba (a checkout outside Crew, run by hand)."""
    return os.environ.get("ALBA_DATA_DIR") or _installed_data(APP) or DEFAULT_DATA


def app_file(*parts: str) -> str:
    return os.path.join(APP, *parts)


def data_file(*parts: str) -> str:
    return os.path.join(data_dir(), *parts)


def version() -> str:
    """The version in app.json, or "0.0.0" when it cannot be read."""
    try:
        with open(app_file("app.json"), encoding="utf-8") as f:
            return str(json.load(f).get("version") or "0.0.0")
    except (OSError, ValueError):
        return "0.0.0"


def load_module(name: str, *parts: str):
    """Load one of the app's own modules by path (the app is not a package; the cron scripts are loaded by path too)."""
    spec = importlib.util.spec_from_file_location(name, app_file(*parts))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod
