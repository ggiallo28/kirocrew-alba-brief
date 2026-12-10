"""Live check 10 (task 1.11): how the file lock, the secret store and the notification code behave on this host.

Run by CI on Linux, macOS and Windows after the test suite. It never fails the job: it records what happened, in the job
summary ($GITHUB_STEP_SUMMARY) and in platform-probe.json, so the result can be copied into the live probe plan.
Uses only a throwaway data folder and a throwaway secret (service "alba.probe.ci-<random>"), removed at the end.
"""
import importlib.util
import json
import os
import platform
import secrets
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "backend"))
os.environ["ALBA_DATA_DIR"] = tempfile.mkdtemp(prefix="alba-probe-")


def load(name, rel):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, rel))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


BUMP = """
import importlib.util, sys
spec = importlib.util.spec_from_file_location("cfgstore", sys.argv[1])
s = importlib.util.module_from_spec(spec); spec.loader.exec_module(s)
for _ in range(int(sys.argv[3])):
    s.update(sys.argv[2], lambda c: c.update(n=int(c.get("n", 0)) + 1))
"""


def probe_lock() -> dict:
    p = os.path.join(os.environ["ALBA_DATA_DIR"], "config.json")
    with open(p, "w", encoding="utf-8") as f:
        json.dump({}, f)
    t0 = time.time()
    procs = [subprocess.Popen([sys.executable, "-c", BUMP, os.path.join(ROOT, "backend", "cfgstore.py"), p, "50"]) for _ in range(6)]
    rcs = [x.wait(120) for x in procs]
    with open(p, encoding="utf-8") as f:
        n = json.load(f).get("n")
    store = load("cfgstore_probe", "backend/cfgstore.py")
    timed_out = False
    with store.file_lock(p):
        try:
            with store.file_lock(p, timeout=0.3):
                pass
        except TimeoutError:
            timed_out = True
    return {"ok": n == 300 and all(r == 0 for r in rcs) and timed_out, "updates": n, "expected": 300,
            "second_holder_times_out": timed_out, "seconds": round(time.time() - t0, 2)}


def probe_secrets(srv) -> dict:
    kind = srv.store_kind()
    acc = "ci-" + secrets.token_hex(4)
    value = "probe-" + secrets.token_hex(8)
    out = {"store": kind}
    try:
        srv.secret_put("probe", acc, value)
        out["read_back"] = srv.secret_get("probe", acc) == value
        srv.secret_del("probe", acc)
        out["deleted"] = srv.secret_get("probe", acc) is None
        if kind == "file":
            fp = srv._file_path(srv._svc("probe", acc))
            out["file_fallback_dir"] = os.path.dirname(fp)
        out["ok"] = bool(out["read_back"] and out["deleted"])
    except Exception as e:
        out.update(ok=False, error=f"{type(e).__name__}: {str(e)[:200]}")
    return out


def probe_notify(srv) -> dict:
    calls = []
    real = srv.subprocess.run

    def spy(argv, **k):
        r = real(argv, **k)
        calls.append({"tool": os.path.basename(str(argv[0])), "returncode": r.returncode,
                      "stderr": (r.stderr.decode("utf-8", "replace") if isinstance(r.stderr, bytes) else str(r.stderr or ""))[:200]})
        return r
    srv.subprocess.run = spy
    try:
        srv.notify_os("Alba CI probe", "platform check", "If you can read this, notifications work on this host.")
    finally:
        srv.subprocess.run = real
    if not calls:
        return {"ok": False, "notifier": None, "note": "no notifier found on this host: notify_os does nothing, silently"}
    c = calls[0]
    return {"ok": c["returncode"] == 0, "notifier": c["tool"], "returncode": c["returncode"], "stderr": c["stderr"]}


def main():
    srv = load("alba_server_probe", "backend/server.py")
    res = {"host": f"{platform.system()} {platform.release()}", "python": platform.python_version(), "plat": srv.PLAT,
           "lock": probe_lock(), "secrets": probe_secrets(srv), "notify": probe_notify(srv)}
    text = json.dumps(res, indent=1)
    print(text)
    with open("platform-probe.json", "w", encoding="utf-8") as f:
        f.write(text)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as f:
            f.write(f"### Platform probe: {res['host']} (Python {res['python']})\n\n| Part | OK | Details |\n|---|---|---|\n")
            for part in ("lock", "secrets", "notify"):
                d = dict(res[part]); ok = d.pop("ok", False)
                f.write(f"| {part} | {'yes' if ok else 'NO'} | `{json.dumps(d)}` |\n")
            f.write("\n")


if __name__ == "__main__":
    main()
