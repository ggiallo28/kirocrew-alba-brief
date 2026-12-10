"""8.11 and 8.12: the page changes config.json only through the backend, one named set of fields at a time, under the file lock."""
import json
import os
import threading

import pytest

from conftest import ROOT, load

store = load("alba_cfgstore_patch", "backend/cfgstore.py")


def read(p):
    return json.loads(p.read_text())


def test_a_page_change_keeps_a_verified_at_written_meanwhile(tmp_path):
    cfgp = tmp_path / "config.json"
    cfgp.write_text(json.dumps({"accounts": {"slack": [{"id": "a1", "label": "acme", "enabled": True}]}}))
    page_copy = read(cfgp)   # the page reads the file...
    store.update(str(cfgp), lambda c: c["accounts"]["slack"][0].update(verifiedAt="2026-12-10"))   # ...the agent verifies the account...
    page_copy["accounts"]["slack"][0]["label"] = "Acme"   # ...and the page renames it from its older copy
    store.page_patch(str(tmp_path), [{"op": "set", "fields": {"accounts": page_copy["accounts"]}}])
    a = read(cfgp)["accounts"]["slack"][0]
    assert a["label"] == "Acme" and a["verifiedAt"] == "2026-12-10"


def test_a_page_change_leaves_every_other_field_alone(tmp_path):
    cfgp = tmp_path / "config.json"
    cfgp.write_text(json.dumps({"brief": {"generatedAt": "new"}, "health": {"a1": {"status": "ok"}}, "schedule": {"time": "08:00"}}))
    store.page_patch(str(tmp_path), [{"op": "set", "fields": {"schedule": {"time": "07:30"}}}])
    c = read(cfgp)
    assert c == {"brief": {"generatedAt": "new"}, "health": {"a1": {"status": "ok"}}, "schedule": {"time": "07:30"}}


def test_two_concurrent_changes_both_land(tmp_path):
    cfgp = tmp_path / "config.json"
    cfgp.write_text(json.dumps({}))
    errs = []

    def go(ops):
        try:
            for _ in range(20):
                store.page_patch(str(tmp_path), ops)
        except Exception as e:
            errs.append(e)
    a = threading.Thread(target=go, args=([{"op": "set", "fields": {"focus": "ai"}}],))
    b = threading.Thread(target=go, args=([{"op": "set", "fields": {"schedule": {"time": "09:00"}}}],))
    a.start(); b.start(); a.join(); b.join()
    assert not errs
    c = read(cfgp)
    assert c["focus"] == "ai" and c["schedule"] == {"time": "09:00"}


def test_reminders_change_one_at_a_time_on_the_list_on_disk(tmp_path):
    cfgp = tmp_path / "config.json"
    cfgp.write_text(json.dumps({"reminders": [{"id": "r1", "status": "delivered"}, {"id": "r2", "status": "pending"}]}))
    store.page_patch(str(tmp_path), [{"op": "reminder_add", "reminder": {"id": "r3", "text": "call", "status": "pending"}}])
    store.page_patch(str(tmp_path), [{"op": "reminder_add", "reminder": {"id": "r3", "text": "dup"}}])
    store.page_patch(str(tmp_path), [{"op": "reminder_remove", "id": "r2"}])
    assert [(r["id"], r["status"]) for r in read(cfgp)["reminders"]] == [("r1", "delivered"), ("r3", "pending")]


@pytest.mark.parametrize("ops", [
    [{"op": "set", "fields": {"health": {}}}],           # owned by the sign-in check
    [{"op": "set", "fields": {"reminders": []}}],        # reminders change one at a time
    [{"op": "set", "fields": {}}],
    [{"op": "drop"}],
    [],
    "x",
])
def test_bad_changes_are_refused_and_nothing_is_written(tmp_path, ops):
    cfgp = tmp_path / "config.json"
    cfgp.write_text(json.dumps({"health": {"a": 1}}))
    with pytest.raises(ValueError):
        store.page_patch(str(tmp_path), ops)
    assert read(cfgp) == {"health": {"a": 1}}


def test_the_endpoint_applies_a_signed_change(tmp_path, monkeypatch):
    import hashlib
    import hmac
    import io
    import time
    os.environ["ALBA_DATA_DIR"] = str(tmp_path)
    srv = load("alba_server_patch", "backend/server.py")
    monkeypatch.setattr(srv, "DATA", str(tmp_path))
    monkeypatch.setattr(srv, "SECRET", "s3cret")
    (tmp_path / "config.json").write_text(json.dumps({"lang": "it"}))
    body = json.dumps({"ops": [{"op": "set", "fields": {"lang": "en"}}]}).encode()
    path = "/apps/alba/api/config-patch"
    ts = str(int(time.time()))
    sig = hmac.new(b"s3cret", f"{ts}:POST:{path}:{hashlib.sha256(body).hexdigest()}".encode(), hashlib.sha256).hexdigest()
    h = srv.H.__new__(srv.H)
    h.path, h.headers = path, {"Content-Length": str(len(body)), "X-KiroCrew-Proxy": f"{ts}:{sig}"}
    h.rfile, h.wfile = io.BytesIO(body), io.BytesIO()
    out = {}
    h._out = lambda code, obj: out.update(code=code, obj=obj)
    h.do_POST()
    assert out == {"code": 200, "obj": {"ok": True}}
    assert read(tmp_path / "config.json")["lang"] == "en"


def test_the_page_never_writes_the_whole_file():
    src = open(os.path.join(ROOT, "ui", "src", "shared.tsx"), encoding="utf-8").read()
    assert "api.put(" not in src and "apiRef.put(" not in src
    assert "/apps/alba/api/config-patch" in src
