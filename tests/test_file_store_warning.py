"""8.23: the status endpoint and the setup info report the secret-store file fallback, and the page renders a warning."""
import json
import os
import re
from conftest import load, ROOT


def _srv():
    return load("alba_server_fb", "backend/server.py")


def test_status_reports_fallback_when_no_store(monkeypatch):
    srv = _srv()
    monkeypatch.setattr(srv, "store_kind", lambda: "file")
    assert srv.status()["storeFallback"] is True


def test_status_no_fallback_with_system_store(monkeypatch):
    srv = _srv()
    monkeypatch.setattr(srv, "store_kind", lambda: "keychain")
    assert srv.status()["storeFallback"] is False


def test_page_renders_warning_in_all_languages():
    js = open(os.path.join(ROOT, "web/lang.js"), encoding="utf-8").read()
    assert len(re.findall(r'"fileStore": "[^"]*\.alba-secrets', js)) == 6
    setup = open(os.path.join(ROOT, "web/setup.js"), encoding="utf-8").read()
    assert "storeFallback" in setup and "T.fileStore" in setup
    assert 'id="t-warn"' in open(os.path.join(ROOT, "web/index.html"), encoding="utf-8").read()
