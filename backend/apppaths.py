"""The one place that says where Alba's code and data live. Standard library only.

Every part of the app (backend, MCP server, cron scripts, the format checker) derives its folders from here, so that
`ALBA_DATA_DIR` moves the data everywhere at once and the code folder (assets, tools, skills, app.json) is always the
folder this file was installed in, never "the parent of the data folder".

Cron scripts and other files that are loaded by path import it the same way:

    spec = importlib.util.spec_from_file_location("alba_apppaths", "<app>/backend/apppaths.py")
"""
import importlib.util
import json
import os

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # the installed app folder: backend/, crons/, assets/, app.json
DEFAULT_DATA = os.path.expanduser("~/.kiro/crew/apps/alba/data")


def app_dir() -> str:
    return APP


def data_dir() -> str:
    """The data folder: ALBA_DATA_DIR when set (tests, a second install), else Crew's usual place."""
    return os.environ.get("ALBA_DATA_DIR") or DEFAULT_DATA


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
