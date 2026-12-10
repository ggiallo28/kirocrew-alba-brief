import json
import os

from conftest import ROOT


def agent(name):
    with open(os.path.join(ROOT, "agents", name + ".json"), encoding="utf-8") as f:
        return json.load(f)


def test_no_agent_can_search_or_run_commands_outside_its_folders():
    # grep and glob have settings of their own that Crew does not mirror from fs_read, so the agents simply do not have them
    for name in ("alba-agent", "alba-bot"):
        a = agent(name)
        for key in ("tools", "allowedTools"):
            assert not {"grep", "glob", "execute_bash", "shell", "bash"} & set(a.get(key, [])), (name, key)


def test_the_chat_agent_cannot_write_files():
    a = agent("alba-bot")
    assert "fs_write" not in a["tools"] and "fs_write" not in a.get("allowedTools", [])
    w = a["toolsSettings"]["fs_write"]   # on the claude backend Crew's own gate enforces this, and only with the deny fallback
    assert w["fallbackAction"] == "deny" and all("chat-out" in p for p in w["allowedPaths"])


def test_neither_agent_can_run_shell_commands():
    for name in ("alba-agent", "alba-bot"):
        sh = agent(name)["toolsSettings"]["shell"]
        assert sh["denyByDefault"] is True and sh["allowedCommands"] == [], name


def test_the_brief_agent_writes_only_to_its_own_folders():
    w = agent("alba-agent")["toolsSettings"]["fs_write"]
    assert w["fallbackAction"] == "deny"   # without it a write outside the list waits for an approval nobody gives
    paths = w["allowedPaths"]
    assert sorted(paths) == ["~/.kiro/crew/apps/alba/data/out/**", "~/.kiro/crew/apps/alba/data/sources/**"]


def test_reads_stay_inside_the_data_and_skills_folders():
    for name, ok in (("alba-agent", {"data", "skills"}), ("alba-bot", {"data"})):
        for p in agent(name)["toolsSettings"]["fs_read"]["allowedPaths"]:
            assert p.startswith("~/.kiro/crew/apps/alba/") and p.split("/")[5] in ok, (name, p)
