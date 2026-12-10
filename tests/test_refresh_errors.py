"""Error branches of server.refresh() and _fetch_error (task 3.3, requirements 11.12, 15.9).

Every network call is replaced (urllib.request.urlopen, imaplib.IMAP4_SSL, the Slack reader). The data folder is a
temporary one; no real secret and no real ~/.kiro data is touched.
"""
import imaplib
import io
import json
import urllib.error

import pytest

from conftest import load


@pytest.fixture(scope="module")
def srv(tmp_path_factory):
    import os
    old = os.environ.get("ALBA_DATA_DIR")
    os.environ["ALBA_DATA_DIR"] = str(tmp_path_factory.mktemp("refresh_errors_data"))
    try:
        return load("alba_server_refresh_errors", "backend/server.py")
    finally:
        if old is None:
            os.environ.pop("ALBA_DATA_DIR", None)
        else:
            os.environ["ALBA_DATA_DIR"] = old


def _setup(srv, tmp_path, monkeypatch, app, conn, acc="a1"):
    monkeypatch.setattr(srv, "DATA", str(tmp_path))
    monkeypatch.setattr(srv, "CONN", str(tmp_path / "connections.json"))
    (tmp_path / "config.json").write_text(json.dumps(
        {"accounts": {app: [{"id": acc, "label": "me@example.com", "space": "Work", "enabled": True}]}}))
    (tmp_path / "connections.json").write_text(json.dumps({acc: conn}))
    monkeypatch.setattr(srv, "secret_get", lambda a, i: "fake-token")
    return acc


def _conn(tmp_path):
    return json.loads((tmp_path / "connections.json").read_text())


def _http_error(code, body=b""):
    return urllib.error.HTTPError("https://example.invalid/x", code, "err", {}, io.BytesIO(body))


def _no_snapshot(tmp_path):
    return not list(tmp_path.glob("sources/*/*.json"))


# ---------------------------------------------------------------- HTTP error
def test_http_error_with_json_reason_is_recorded(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "youtrack", {"app": "youtrack", "url": "https://yt.example.invalid"})
    body = json.dumps({"error": "unauthorized", "error_description": "Token is not valid"}).encode()

    def boom(req, timeout=None):
        raise _http_error(401, body)
    monkeypatch.setattr(srv.urllib.request, "urlopen", boom)
    r = srv.refresh(acc)
    assert r == {"ok": False, "error": "HTTP 401: Token is not valid"}
    c = _conn(tmp_path)[acc]
    assert c["lastError"] == "HTTP 401: Token is not valid"
    assert "lastSync" not in c
    assert _no_snapshot(tmp_path)


def test_http_error_with_unreadable_body_keeps_only_the_code(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "youtrack", {"app": "youtrack", "url": "https://yt.example.invalid"})

    def boom(req, timeout=None):
        raise _http_error(503, b"<html>down</html>")
    monkeypatch.setattr(srv.urllib.request, "urlopen", boom)
    assert srv.refresh(acc) == {"ok": False, "error": "HTTP 503"}


def test_http_error_reason_is_capped(srv):
    body = json.dumps({"message": "x" * 500}).encode()
    msg = srv._fetch_error(_http_error(500, body))
    assert msg == "HTTP 500: " + "x" * 170


def test_jira_style_error_messages_are_read(srv):
    body = json.dumps({"errorMessages": ["one", "two"]}).encode()
    assert srv._fetch_error(_http_error(400, body)) == "HTTP 400: one; two"


def test_a_failed_refresh_clears_nothing_from_an_earlier_success(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "youtrack",
                 {"app": "youtrack", "url": "https://yt.example.invalid", "lastSync": "2024-01-01T00:00:00", "count": 3})
    monkeypatch.setattr(srv.urllib.request, "urlopen", lambda req, timeout=None: (_ for _ in ()).throw(_http_error(500)))
    srv.refresh(acc)
    c = _conn(tmp_path)[acc]
    assert c["lastSync"] == "2024-01-01T00:00:00" and c["count"] == 3 and c["lastError"] == "HTTP 500"


# ---------------------------------------------------------------- revoked token
@pytest.mark.parametrize("code,text", [
    ("slack:token_revoked", "token Slack revocato"),
    ("slack:invalid_auth", "token Slack non valido"),
    ("ms:invalid_grant", "accesso Microsoft scaduto: ricollega l'account"),
])
def test_revoked_token_is_reported_in_words(srv, tmp_path, monkeypatch, code, text):
    acc = _setup(srv, tmp_path, monkeypatch, "slack", {"app": "slack", "url": "slack"})

    def boom(a):
        raise RuntimeError(code)
    monkeypatch.setattr(srv, "slack_snapshot", boom)
    assert srv.refresh(acc) == {"ok": False, "error": text}
    assert _conn(tmp_path)[acc]["lastError"] == text
    assert _no_snapshot(tmp_path)


def test_unknown_runtime_error_text_is_cut_to_120_characters(srv):
    assert srv._fetch_error(RuntimeError("y" * 300)) == "y" * 120


def test_a_later_success_clears_the_error(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "slack", {"app": "slack", "url": "slack", "lastError": "old"})
    monkeypatch.setattr(srv, "slack_snapshot", lambda a: [])
    assert srv.refresh(acc) == {"ok": True, "count": 0}
    c = _conn(tmp_path)[acc]
    assert "lastError" not in c and c["count"] == 0 and "lastSync" in c


# ---------------------------------------------------------------- IMAP rejection
class _FakeIMAP:
    def __init__(self, *a, **k):
        self.logged_out = False

    def login(self, user, pw):
        raise imaplib.IMAP4.error("[AUTHENTICATIONFAILED] Invalid credentials")

    def logout(self):
        self.logged_out = True


def test_imap_rejection_is_reported_and_no_snapshot_is_written(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "gmail", {"app": "gmail", "mode": "secret", "url": "secret"})
    monkeypatch.setattr(srv.imaplib, "IMAP4_SSL", _FakeIMAP)
    r = srv.refresh(acc)
    assert r == {"ok": False, "error": "password per le app rifiutata"}
    assert _conn(tmp_path)[acc]["lastError"] == "password per le app rifiutata"
    assert _no_snapshot(tmp_path)


def test_imap_connection_is_closed_after_a_rejection(srv, monkeypatch):
    made = []

    def factory(*a, **k):
        m = _FakeIMAP()
        made.append(m)
        return m
    monkeypatch.setattr(srv.imaplib, "IMAP4_SSL", factory)
    with pytest.raises(imaplib.IMAP4.error):
        srv.gmail_imap_snapshot("me@example.com", "abcd efgh")
    assert made and made[0].logged_out


# ---------------------------------------------------------------- network error
@pytest.mark.parametrize("exc,name", [
    (urllib.error.URLError("no route"), "URLError"),
    (TimeoutError("timed out"), "TimeoutError"),
    (ConnectionResetError("reset"), "ConnectionResetError"),
])
def test_network_error_is_recorded_by_type_name(srv, tmp_path, monkeypatch, exc, name):
    acc = _setup(srv, tmp_path, monkeypatch, "youtrack", {"app": "youtrack", "url": "https://yt.example.invalid"})

    def boom(req, timeout=None):
        raise exc
    monkeypatch.setattr(srv.urllib.request, "urlopen", boom)
    assert srv.refresh(acc) == {"ok": False, "error": name}
    assert _conn(tmp_path)[acc]["lastError"] == name
    assert _no_snapshot(tmp_path)


def test_imap_network_error_during_connect(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "gmail", {"app": "gmail", "mode": "secret", "url": "secret"})

    def boom(*a, **k):
        raise OSError("network unreachable")
    monkeypatch.setattr(srv.imaplib, "IMAP4_SSL", boom)
    assert srv.refresh(acc) == {"ok": False, "error": "OSError"}


# ---------------------------------------------------------------- guards before the network
def test_missing_credential_does_not_touch_the_network(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "youtrack", {"app": "youtrack", "url": "https://yt.example.invalid"})
    monkeypatch.setattr(srv, "secret_get", lambda a, i: None)
    monkeypatch.setattr(srv.urllib.request, "urlopen", lambda *a, **k: pytest.fail("network used"))
    assert srv.refresh(acc) == {"ok": False, "error": "credenziale mancante nel portachiavi"}


def test_unknown_or_unlinked_accounts_return_errors(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "slack", {"app": "slack", "url": "slack"})
    assert srv.refresh("nope") == {"ok": False, "error": "non collegato"}
    (tmp_path / "config.json").write_text(json.dumps({"accounts": {}}))
    assert srv.refresh(acc) == {"ok": False, "error": "account non trovato in Alba"}


def test_failure_after_disconnect_records_nothing(srv, tmp_path, monkeypatch):
    acc = _setup(srv, tmp_path, monkeypatch, "slack", {"app": "slack", "url": "slack"})

    def boom(a):
        (tmp_path / "connections.json").write_text("{}")
        raise RuntimeError("slack:token_revoked")
    monkeypatch.setattr(srv, "slack_snapshot", boom)
    assert srv.refresh(acc)["ok"] is False
    assert _conn(tmp_path) == {}
