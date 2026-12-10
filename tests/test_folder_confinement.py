"""Confinement of folder_read (backend/server.py _folder_tool): traversal, symlinks, hidden files, paths outside
the enabled folders. Requirements 11.12, 15.9. Uses tmp_path only; never touches the real data folder."""
import json
import os

import pytest

from conftest import load


@pytest.fixture(scope="module")
def srv(tmp_path_factory):
    os.environ["ALBA_DATA_DIR"] = str(tmp_path_factory.mktemp("data"))
    return load("alba_server_confinement", "backend/server.py")


@pytest.fixture
def env(srv, monkeypatch, tmp_path):
    base = tmp_path.resolve()
    data = base / "data"
    root = base / "root"
    data.mkdir()
    root.mkdir()
    (base / "outside").mkdir()
    (base / "outside" / "secret.txt").write_text("OUTSIDE-SECRET")
    (base / "root2").mkdir()   # sibling sharing the root's name as a prefix
    (base / "root2" / "x.txt").write_text("SIBLING")
    (root / "ok.txt").write_text("hello inside")
    (root / ".hidden.txt").write_text("HIDDEN-CONTENT")
    (root / ".dot").mkdir()
    (root / ".dot" / "a.txt").write_text("in hidden dir")
    (root / "sub").mkdir()
    (root / "sub" / "b.txt").write_text("nested")
    monkeypatch.setattr(srv, "DATA", str(data))

    def configure(enabled=True, **extra):
        acc = {"id": "f1", "label": str(root), "space": "Work", "enabled": enabled, **extra}
        (data / "config.json").write_text(json.dumps({"accounts": {"folder": [acc]}}))

    configure()
    env_ = type("Env", (), {})()
    env_.base, env_.root, env_.configure = base, root, configure
    env_.read = lambda p, **kw: srv._folder_tool("folder_read", {"path": str(p), **kw}, "")
    return env_


def test_reads_a_visible_file_inside(env):
    r = env.read(env.root / "ok.txt")
    assert r.get("text") == "hello inside"
    r = env.read(env.root / "sub" / "b.txt")
    assert r.get("text") == "nested"


def test_path_traversal_is_refused(env):
    for p in (f"{env.root}/../outside/secret.txt", f"{env.root}/sub/../../outside/secret.txt"):
        r = env.read(p)
        assert "error" in r and "OUTSIDE-SECRET" not in json.dumps(r)


def test_sibling_folder_with_same_prefix_is_refused(env):
    r = env.read(env.base / "root2" / "x.txt")
    assert "error" in r and "SIBLING" not in json.dumps(r)


def test_absolute_path_outside_is_refused(env):
    assert "error" in env.read(env.base / "outside" / "secret.txt")
    assert "error" in env.read("/etc/hosts")
    assert "error" in env.read("")


def test_folder_itself_and_directories_are_refused(env):
    assert "error" in env.read(env.root)
    assert "error" in env.read(env.root / "sub")


def test_symlink_to_file_outside_is_refused(env):
    link = env.root / "link.txt"
    os.symlink(env.base / "outside" / "secret.txt", link)
    r = env.read(link)
    assert "error" in r and "OUTSIDE-SECRET" not in json.dumps(r)


def test_symlink_to_directory_outside_is_refused(env):
    os.symlink(env.base / "outside", env.root / "dirlink")
    r = env.read(env.root / "dirlink" / "secret.txt")
    assert "error" in r and "OUTSIDE-SECRET" not in json.dumps(r)


def test_symlink_to_hidden_file_inside_is_refused(env):
    link = env.root / "viahidden.txt"
    os.symlink(env.root / ".hidden.txt", link)
    r = env.read(link)
    assert "error" in r and "HIDDEN-CONTENT" not in json.dumps(r)


def test_hidden_file_and_hidden_directory_are_refused(env):
    for p in (env.root / ".hidden.txt", env.root / ".dot" / "a.txt"):
        r = env.read(p)
        assert "error" in r and "hidden" in json.dumps(r).lower()


def test_disabled_folder_is_not_readable(env):
    env.configure(enabled=False)
    r = env.read(env.root / "ok.txt")
    assert "error" in r and "hello inside" not in json.dumps(r)


def test_exclude_pattern_blocks_a_file(env):
    env.configure(patterns={"exclude": ["*.txt"]})
    r = env.read(env.root / "ok.txt")
    assert "error" in r and "hello inside" not in json.dumps(r)


def test_include_pattern_blocks_other_files(env):
    env.configure(patterns={"include": ["*.md"]})
    assert "error" in env.read(env.root / "ok.txt")


def test_binary_file_is_not_read(env):
    (env.root / "bin.dat").write_bytes(b"\x00\x01\x02binary")
    assert "error" in env.read(env.root / "bin.dat")


def test_secrets_are_redacted_in_what_is_read(env):
    (env.root / "keys.txt").write_text("token ghp_" + "a" * 36 + " end")
    r = env.read(env.root / "keys.txt")
    assert "ghp_" + "a" * 36 not in json.dumps(r)
