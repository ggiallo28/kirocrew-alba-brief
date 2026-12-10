"""The repository: the one interface every part of Alba uses to read and write its data folder (task 4.2, Requirement 12.9).

Purpose: callers (backend, cron scripts, the tool server) name what they want ("connections", a snapshot, the config) and
never build a path into the data folder or open a file there themselves. Today the files of the data folder sit behind
the interface (`FileRepository`); the SQLite implementation of task 4.4 replaces it without changing the callers.
Constraints: standard library only, no I/O at import, loaded by path like every other module of the app.

Documents are JSON values with a fixed name (see DOCS). Every name maps to a row of backend/datamap.py, and
tests/test_store.py fails when one does not. Reads are lenient: a missing or unreadable document gives the default,
as the code did before. Writes are atomic (a temporary file, then a rename).
"""
from __future__ import annotations

import abc
import glob
import importlib.util
import json
import os
import time
from typing import Any, Callable

_HERE = os.path.dirname(os.path.abspath(__file__))

# name -> (path relative to the data folder, JSON indent used when writing; None = compact)
DOCS: dict[str, tuple[str, int | None]] = {
    "config": ("config.json", 2),
    "connections": ("connections.json", 2),
    "slackbot": ("slackbot.json", 2),
    "task_state": ("task-state.json", 1),
    "feedback": ("feedback.json", 2),
    "chat_slot": ("chat-slot.json", 2),
    "history": ("history.json", 2),
    "pipeline": ("pipeline.json", 1),
    "run_request": ("run-request.json", None),
    "refresh_request": ("refresh-request.json", None),
    "refresh_done": ("refresh-done.json", None),
    "linkedin_history": ("out/linkedin-history.json", 2),
}

# name -> path relative to the data folder, for the small text values
TEXTS: dict[str, str] = {
    "notified": ".notified",
    "mcp_token": ".mcp-token",
    "skill_effective": "skill-effective.md",
}

SOURCES = "sources"
KNOWLEDGE = "knowledge"
LOG = "logs/backend.log"
CACHE = ".toast"


def _load(name: str, fname: str):
    spec = importlib.util.spec_from_file_location(name, os.path.join(_HERE, fname))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class Repository(abc.ABC):
    """What Alba stores, independent of how. Every method is safe to call when the data does not exist yet."""

    # ---- named JSON documents
    @abc.abstractmethod
    def get(self, doc: str, default: Any = None) -> Any:
        """The document, or `default` when it is missing or unreadable."""

    @abc.abstractmethod
    def put(self, doc: str, value: Any) -> None:
        """Replace the document, atomically."""

    @abc.abstractmethod
    def exists(self, doc: str) -> bool: ...

    @abc.abstractmethod
    def delete(self, doc: str) -> bool:
        """Remove the document. True when it was there."""

    @abc.abstractmethod
    def age(self, doc: str) -> float | None:
        """Seconds since the epoch of the last write, or None when missing."""

    # ---- config.json, with its lock and merge-on-write (backend/cfgstore.py)
    @abc.abstractmethod
    def config(self, default: Any = None) -> Any:
        """The config, or `default` when it is missing or unreadable."""

    @abc.abstractmethod
    def config_update(self, fn: Callable[[dict], Any]) -> dict:
        """Change the config under the lock, on the file as it is now."""

    @abc.abstractmethod
    def config_patch(self, ops: list) -> dict: ...

    @abc.abstractmethod
    def reminder_add(self, text: str, due: str = "") -> dict: ...

    @abc.abstractmethod
    def brief_commit(self) -> bool:
        """Merge the brief agent's draft into the config, after the checks. True when a new draft was merged."""

    @abc.abstractmethod
    def migrate_legacy(self) -> None:
        """Move data that older versions left elsewhere to its current place. Never removes the old copy."""

    @abc.abstractmethod
    def out_dir(self) -> str:
        """The one folder an agent may write to, created when missing."""

    # ---- source snapshots
    @abc.abstractmethod
    def snapshot_key(self, space: str, name: str) -> str:
        """The key of a snapshot for a profile folder and a file name."""

    @abc.abstractmethod
    def snapshots(self, pattern: str = "*.json") -> list[str]:
        """Keys of the snapshots whose name matches, in every profile."""

    @abc.abstractmethod
    def snapshot_get(self, key: str, default: Any = None) -> Any: ...

    @abc.abstractmethod
    def snapshot_put(self, key: str, value: Any) -> None: ...

    @abc.abstractmethod
    def snapshot_age(self, key: str) -> float: ...

    @abc.abstractmethod
    def snapshot_index(self) -> None:
        """Rewrite the list of snapshots the agent reads."""

    @abc.abstractmethod
    def snapshots_redact(self) -> int:
        """Redact secrets and one-time codes in every snapshot. Number of snapshots changed."""

    # ---- small text values, the Knowledge export, the cache, the log
    @abc.abstractmethod
    def cache_dir(self) -> str:
        """A folder for files that are not data (the built notification helper, cached artwork), created when missing."""

    @abc.abstractmethod
    def text_get(self, name: str) -> str | None: ...

    @abc.abstractmethod
    def text_put(self, name: str, text: str, private: bool = False) -> None: ...

    @abc.abstractmethod
    def knowledge_put(self, name: str, text: str) -> None: ...

    @abc.abstractmethod
    def knowledge_age(self, name: str) -> float | None: ...

    @abc.abstractmethod
    def log(self, line: str) -> None:
        """Append one line to the backend log, with the time in front. Never raises."""


class FileRepository(Repository):
    """The current files of the data folder. `data_dir` is a path, or a function that gives it, read on every call
    (the cron scripts and the tests move the data folder by changing a module attribute). `paths`, when given, is a
    function returning {document name: file path} for the documents whose file a caller names itself (server.py keeps
    CONN, TASK_STATE, FEEDBACK and CHAT_SLOT as module attributes). `cfgstore` and `safety`, when given, are functions
    that return those modules (the pipeline passes its own loaders, which its tests replace)."""

    def __init__(self, data_dir: str | Callable[[], str], paths: Callable[[], dict] | None = None,
                 cfgstore: Callable[[], Any] | None = None, safety: Callable[[], Any] | None = None):
        self._dir = data_dir if callable(data_dir) else (lambda: data_dir)
        self._paths = paths
        self._cfgstore_fn = cfgstore
        self._safety_fn = safety
        self._cfgstore = None
        self._safety = None

    # ---- helpers
    @property
    def base(self) -> str:
        return self._dir()

    def path(self, rel: str) -> str:
        return os.path.join(self.base, *rel.split("/"))

    def _doc(self, doc: str) -> tuple[str, int | None]:
        if doc not in DOCS:
            raise KeyError("unknown document: " + doc)
        rel, indent = DOCS[doc]
        fixed = self._paths().get(doc) if self._paths else None
        return (fixed or self.path(rel)), indent

    def _store(self):
        if self._cfgstore_fn:
            return self._cfgstore_fn()
        if self._cfgstore is None:
            self._cfgstore = _load("alba_cfgstore", "cfgstore.py")
        return self._cfgstore

    def _safety_mod(self):
        if self._safety_fn:
            return self._safety_fn()
        if self._safety is None:
            self._safety = _load("alba_safety", "safety.py")
        return self._safety

    @staticmethod
    def _read(path: str, default: Any) -> Any:
        try:
            with open(path, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return default

    @staticmethod
    def _write(path: str, value: Any, indent: int | None) -> None:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        tmp = path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(value, f, ensure_ascii=False, indent=indent)
        os.replace(tmp, path)

    @staticmethod
    def _mtime(path: str) -> float | None:
        try:
            return os.path.getmtime(path)
        except OSError:
            return None

    # ---- documents
    def get(self, doc, default=None):
        if doc == "config":
            return self.config(default)
        return self._read(self._doc(doc)[0], default)

    def put(self, doc, value):
        if doc == "config":
            raise ValueError("the config changes only through config_update or config_patch")
        path, indent = self._doc(doc)
        self._write(path, value, indent)

    def exists(self, doc):
        return os.path.exists(self._doc(doc)[0])

    def delete(self, doc):
        try:
            os.remove(self._doc(doc)[0])
            return True
        except FileNotFoundError:
            return False

    def age(self, doc):
        return self._mtime(self._doc(doc)[0])

    # ---- config
    def config(self, default=None):
        return self._read(self._doc("config")[0], default)

    def config_update(self, fn):
        return self._store().update(self._doc("config")[0], fn)

    def config_patch(self, ops):
        return self._store().page_patch(self.base, ops)

    def reminder_add(self, text, due=""):
        return self._store().add_reminder(self.base, text, due)

    def brief_commit(self):
        return self._store().commit_output(self.base)

    def out_dir(self):
        return self._store().ensure_out(self.base)

    def migrate_legacy(self):
        # the LinkedIn history moved into out/, the one folder the agent may write to
        old = self.path("linkedin-history.json")
        new = self._doc("linkedin_history")[0]
        if os.path.exists(old) and not os.path.exists(new):
            import shutil
            os.makedirs(os.path.dirname(new), exist_ok=True)
            shutil.copyfile(old, new)

    # ---- snapshots (the key is the path, which the agent also sees in sources/_index.json)
    def snapshot_key(self, space, name):
        return os.path.join(self.base, SOURCES, space, name)

    def snapshots(self, pattern="*.json"):
        return glob.glob(os.path.join(self.base, SOURCES, "*", pattern))

    def _own(self, key: str) -> str:
        p = os.path.realpath(key)
        root = os.path.realpath(os.path.join(self.base, SOURCES))
        if os.path.commonpath([p, root]) != root:
            raise ValueError("not a snapshot of this data folder")
        return key

    def snapshot_get(self, key, default=None):
        return self._read(self._own(key), default)

    def snapshot_put(self, key, value):
        self._write(self._own(key), value, 2)

    def snapshot_age(self, key):
        return self._mtime(self._own(key)) or 0.0

    def snapshot_index(self):
        files = sorted(self.snapshots())
        src = os.path.join(self.base, SOURCES)
        os.makedirs(src, exist_ok=True)
        self._write(os.path.join(src, "_index.json"), {"generatedAt": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "files": files}, 1)

    def snapshots_redact(self):
        return self._safety_mod().redact_sources(self.base)

    # ---- texts
    def _text(self, name: str) -> str:
        if name not in TEXTS:
            raise KeyError("unknown text: " + name)
        return self.path(TEXTS[name])

    def text_get(self, name):
        try:
            with open(self._text(name), encoding="utf-8") as f:
                return f.read()
        except OSError:
            return None

    def text_put(self, name, text, private=False):
        path = self._text(name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        if private:   # created with mode 600, never readable by others even for a moment
            fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write(text)
            return
        tmp = path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
        os.replace(tmp, path)

    # ---- cache
    def cache_dir(self):
        d = self.path(CACHE)
        os.makedirs(d, exist_ok=True)
        return d

    # ---- Knowledge export
    def _knowledge(self, name: str) -> str:
        if os.path.basename(name) != name or not name.endswith(".md"):
            raise ValueError("a Knowledge file is a plain .md name")
        return os.path.join(self.base, KNOWLEDGE, name)

    def knowledge_put(self, name, text):
        path = self._knowledge(name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        tmp = path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
        os.replace(tmp, path)

    def knowledge_age(self, name):
        return self._mtime(self._knowledge(name))

    # ---- log
    def log(self, line):
        try:
            path = self.path(LOG)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "a", encoding="utf-8") as f:
                f.write(time.strftime("%F %T") + " " + line + "\n")
        except Exception:
            pass
