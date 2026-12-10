"""The IP location lookup is opt-in (`ipLookup` in config.json) and the Nominatim client name is generic."""
import io
import json

from conftest import load

hl = load("alba_health_loc", "crons/health.py")


def _no_network(monkeypatch):
    calls = []

    def boom(*a, **k):
        calls.append(a)
        raise AssertionError("network request made")
    monkeypatch.setattr(hl.urllib.request, "urlopen", boom)
    return calls


def test_no_request_when_lookup_is_off(monkeypatch):
    calls = _no_network(monkeypatch)
    assert hl._location_update({}) is None
    assert hl._location_update({"ipLookup": False}) is None
    assert hl._location_update({"ipLookup": "yes"}) is None
    assert calls == []


def test_lookup_runs_when_enabled_and_uses_generic_user_agent(monkeypatch):
    seen = []

    def fake(req, timeout=0):
        seen.append(req)
        url = req if isinstance(req, str) else req.full_url
        body = {"status": "success", "lat": 1, "lon": 2, "countryCode": "IT"} if "ip-api" in url else {"address": {"county": "Aosta"}}
        return io.BytesIO(json.dumps(body).encode())
    monkeypatch.setattr(hl.urllib.request, "urlopen", fake)
    out = hl._location_update({"ipLookup": True})
    assert out["region"] == "Aosta" and out["country"] == "IT"
    ua = seen[1].get_header("User-agent")
    assert ua == hl.NOMINATIM_UA and "contact" not in ua.lower() and "@" not in ua
