"""Tests of the request guard of backend/server.py: `_verify` (gateway signature), `_guard` (routes, Host)
and the Origin check of the setup API (task 3.1, limitation 41). Standard library + pytest only.

Known behavior pinned here (not changed): a setup POST with no Origin header is accepted."""
from __future__ import annotations

import hashlib
import hmac
import http.client
import json
import threading
import time
from http.server import ThreadingHTTPServer

import pytest
from conftest import load

KEY = "test-proxy-secret"


@pytest.fixture(scope="module")
def srv(tmp_path_factory):
    import os
    os.environ["ALBA_DATA_DIR"] = str(tmp_path_factory.mktemp("guard-data"))
    return load("alba_server_guard", "backend/server.py")


@pytest.fixture(autouse=True)
def secret(srv, monkeypatch):
    monkeypatch.setattr(srv, "SECRET", KEY)


def sign(method="GET", target="/x", body=b"", ts=None, key=KEY):
    ts = str(int(time.time()) if ts is None else ts)
    msg = f"{ts}:{method}:{target}:{hashlib.sha256(body).hexdigest()}"
    return f"{ts}:{hmac.new(key.encode(), msg.encode(), hashlib.sha256).hexdigest()}"


# ---------- _verify ----------
def test_verify_valid_signature(srv):
    assert srv._verify(sign("POST", "/a?b=1", b"{}"), "POST", "/a?b=1", b"{}")
    assert srv._verify(sign("GET", "/a", b""), "GET", "/a", b"")


@pytest.mark.parametrize("delta", [-61, 61, -3600])
def test_verify_stale_timestamp(srv, delta):
    h = sign(ts=int(time.time()) + delta)
    assert not srv._verify(h, "GET", "/x", b"")


def test_verify_recent_timestamp_within_window(srv):
    assert srv._verify(sign(ts=int(time.time()) - 30), "GET", "/x", b"")


def test_verify_wrong_body_method_target(srv):
    h = sign("POST", "/x", b'{"a":1}')
    assert not srv._verify(h, "POST", "/x", b'{"a":2}')
    assert not srv._verify(h, "GET", "/x", b'{"a":1}')
    assert not srv._verify(h, "POST", "/y", b'{"a":1}')


def test_verify_wrong_key(srv):
    assert not srv._verify(sign(key="other"), "GET", "/x", b"")


@pytest.mark.parametrize("header", ["", "nocolon", "abc:deadbeef", f"{int(time.time())}:", ":sig", "-5:x"])
def test_verify_malformed_header(srv, header):
    assert not srv._verify(header, "GET", "/x", b"")


def test_verify_empty_secret_rejects_everything(srv, monkeypatch):
    h = sign()
    monkeypatch.setattr(srv, "SECRET", "")
    assert not srv._verify(h, "GET", "/x", b"")
    assert not srv._verify(sign(key=""), "GET", "/x", b"")


def test_verify_non_ascii_signature_does_not_raise(srv):
    assert not srv._verify(f"{int(time.time())}:\u00e9\u00e9", "GET", "/x", b"")


# ---------- _guard (called on a stub, no socket) ----------
class Stub:
    def __init__(self, srv, path, headers=None):
        self.path = path
        self.headers = headers or {}
        self.out = None
        self._srv = srv

    def _out(self, code, obj):
        self.out = (code, obj)


def guard(srv, path, headers=None, method="GET", body=b""):
    s = Stub(srv, path, headers)
    return srv.H._guard(s, method, body), s.out


def test_guard_health_is_open(srv):
    assert guard(srv, "/health") == ("/health", None)
    assert guard(srv, "/") == ("", None)


def test_guard_protected_route_without_signature(srv):
    assert guard(srv, "/state") == (None, (401, {"error": "unauthorized"}))


def test_guard_protected_route_with_valid_signature(srv):
    h = {"X-KiroCrew-Proxy": sign("GET", "/state?x=1")}
    assert guard(srv, "/state?x=1", h) == ("/state", None)


def test_guard_signature_binds_the_full_target_and_body(srv):
    h = {"X-KiroCrew-Proxy": sign("POST", "/state", b"{}")}
    assert guard(srv, "/state", h, "POST", b"{}")[0] == "/state"
    assert guard(srv, "/state", h, "POST", b'{"x":1}')[0] is None
    assert guard(srv, "/other", h, "POST", b"{}")[0] is None


def test_guard_stale_signature_rejected(srv):
    h = {"X-KiroCrew-Proxy": sign("GET", "/state", ts=int(time.time()) - 600)}
    assert guard(srv, "/state", h)[1][0] == 401


@pytest.mark.parametrize("host,ok", [
    ("127.0.0.1:{p}", True), ("localhost:{p}", True), ("LOCALHOST:{p}", True),
    ("evil.example:{p}", False), ("127.0.0.1:1", False), ("127.0.0.1", False), ("", False),
])
def test_guard_setup_host(srv, host, ok):
    r, out = guard(srv, "/setup/api/state", {"Host": host.format(p=srv.PORT)})
    if ok:
        assert (r, out) == ("/setup/api/state", None)
    else:
        assert (r, out) == (None, (403, {"error": "host"}))


def test_guard_setup_missing_host_header(srv):
    assert guard(srv, "/setup/")[1] == (403, {"error": "host"})


def test_guard_mcp_call_host(srv):
    assert guard(srv, "/mcp/call", {"Host": f"127.0.0.1:{srv.PORT}"}) == ("/mcp/call", None)
    assert guard(srv, "/mcp/call", {"Host": "evil.example"}) == (None, (403, {"error": "host"}))


def test_guard_setup_start_needs_signature(srv):
    assert guard(srv, "/setup/start", {"Host": f"127.0.0.1:{srv.PORT}"}, "POST")[1][0] == 401
    h = {"Host": f"127.0.0.1:{srv.PORT}", "X-KiroCrew-Proxy": sign("POST", "/setup/start")}
    assert guard(srv, "/setup/start", h, "POST") == ("/setup/start", None)


# ---------- Origin check of the setup API (real server on an ephemeral port) ----------
@pytest.fixture()
def live(srv, monkeypatch):
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), srv.H)
    port = httpd.server_address[1]
    monkeypatch.setattr(srv, "PORT", port)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    yield port
    httpd.shutdown()
    httpd.server_close()


def post(port, origin=None, path="/setup/api/__none__"):
    c = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
    h = {"Content-Type": "application/json"}
    if origin is not None:
        h["Origin"] = origin
    c.request("POST", path, body=json.dumps({}), headers=h)
    r = c.getresponse()
    data = r.read()
    c.close()
    return r.status, json.loads(data or b"{}")


def test_origin_same_site_passes_the_check(live):
    status, body = post(live, f"http://127.0.0.1:{live}")
    assert body.get("error") != "origin" and status != 403  # past the guard, whatever the route answers


@pytest.mark.parametrize("origin", ["http://evil.example", "http://localhost:{p}", "null", "https://127.0.0.1:{p}"])
def test_origin_foreign_rejected(live, origin):
    status, body = post(live, origin.format(p=live))
    assert status == 403 and body["error"] == "origin"


def test_origin_missing_is_currently_accepted(live):
    # Known defect (pinned, not fixed): with no Origin header the setup API is not blocked.
    status, body = post(live, None)
    assert status != 403 and body.get("error") != "origin"


def test_origin_empty_is_currently_accepted(live):
    # Known defect (pinned): an empty Origin value is falsy and skips the check.
    assert post(live, "")[1].get("error") != "origin"


def test_origin_not_checked_outside_setup_api(live):
    # /setup/api only: other routes rely on the signature, and an unsigned one is 401 whatever the Origin.
    c = http.client.HTTPConnection("127.0.0.1", live, timeout=5)
    c.request("POST", "/state", body=b"{}", headers={"Origin": "http://evil.example"})
    assert c.getresponse().status == 401
    c.close()
