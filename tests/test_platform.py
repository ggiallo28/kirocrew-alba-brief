"""9.6: the code that differs per operating system (file lock, secret-store fallback, notifications), run on every CI host."""
import json
import os
import stat
import sys
import types

import pytest

from conftest import load

store = load("alba_cfgstore_platform", "backend/cfgstore.py")


_BUMP = """
import importlib.util, sys
spec = importlib.util.spec_from_file_location("cfgstore", sys.argv[1])
s = importlib.util.module_from_spec(spec); spec.loader.exec_module(s)
for _ in range(int(sys.argv[3])):
    s.update(sys.argv[2], lambda c: c.update(n=int(c.get("n", 0)) + 1))
"""


def test_the_file_lock_holds_across_processes(tmp_path):
    # separate Python processes, so it runs the same on Windows (msvcrt) and on macOS and Linux (fcntl)
    import subprocess
    from conftest import ROOT
    p = str(tmp_path / "config.json")
    with open(p, "w", encoding="utf-8") as f:
        json.dump({}, f)
    mod = os.path.join(ROOT, "backend", "cfgstore.py")
    procs = [subprocess.Popen([sys.executable, "-c", _BUMP, mod, p, "25"]) for _ in range(4)]
    assert all(x.wait(60) == 0 for x in procs)
    with open(p, encoding="utf-8") as f:
        assert json.load(f)["n"] == 100


def test_the_lock_times_out_instead_of_hanging(tmp_path):
    p = str(tmp_path / "config.json")
    with store.file_lock(p):
        with pytest.raises(TimeoutError):
            with store.file_lock(p, timeout=0.2):
                pass


@pytest.fixture
def srv(tmp_path_factory):
    os.environ["ALBA_DATA_DIR"] = str(tmp_path_factory.mktemp("data"))
    return load("alba_server_platform", "backend/server.py")


def test_the_secret_file_fallback_is_private(srv, tmp_path, monkeypatch):
    monkeypatch.setattr(srv, "store_kind", lambda: "file")
    monkeypatch.setattr(srv.os.path, "expanduser", lambda p: str(tmp_path) if p == "~" else p)
    srv.secret_put("slack", "acc1", "xoxp-secret")
    fp = srv._file_path(srv._svc("slack", "acc1"))
    assert srv.secret_get("slack", "acc1") == "xoxp-secret"
    if os.name == "posix":
        assert stat.S_IMODE(os.stat(fp).st_mode) == 0o600
        assert stat.S_IMODE(os.stat(os.path.dirname(fp)).st_mode) == 0o700
    srv.secret_del("slack", "acc1")
    assert srv.secret_get("slack", "acc1") is None


def test_linux_notifications_use_notify_send(srv, monkeypatch):
    calls = []
    monkeypatch.setattr(srv, "PLAT", "linux")
    monkeypatch.setattr(srv.shutil, "which", lambda n: "/usr/bin/" + n if n == "notify-send" else None)
    monkeypatch.setattr(srv.subprocess, "run", lambda argv, **k: calls.append(argv) or types.SimpleNamespace(returncode=0))
    srv.notify_os("Brief", "Mon", "body")
    assert calls and calls[0][0] == "notify-send" and "body" in calls[0]


def test_a_missing_notifier_is_silent(srv, monkeypatch):
    monkeypatch.setattr(srv, "PLAT", "linux")
    monkeypatch.setattr(srv.shutil, "which", lambda n: None)
    srv.notify_os("Brief", "", "body")   # no exception
