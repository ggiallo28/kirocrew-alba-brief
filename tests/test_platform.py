"""9.6: the code that differs per operating system (file lock, secret-store fallback, notifications), run on every CI host."""
import json
import multiprocessing as mp
import os
import stat
import sys
import types

import pytest

from conftest import load

store = load("alba_cfgstore_platform", "backend/cfgstore.py")


def _bump(path, n):
    s = load("alba_cfgstore_child", "backend/cfgstore.py")
    for _ in range(n):
        s.update(path, lambda c: c.update(n=int(c.get("n", 0)) + 1))


@pytest.mark.skipif(sys.platform.startswith("win"), reason="fork start method")
def test_the_file_lock_holds_across_processes(tmp_path):
    p = str(tmp_path / "config.json")
    with open(p, "w") as f:
        json.dump({}, f)
    ctx = mp.get_context("fork")
    procs = [ctx.Process(target=_bump, args=(p, 25)) for _ in range(4)]
    for x in procs:
        x.start()
    for x in procs:
        x.join(30)
    assert json.load(open(p))["n"] == 100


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
