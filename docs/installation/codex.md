# OpenAI Codex and other agents

## Experimental status

Codex and other Agent Skills-compatible CLIs evolve quickly. This repository targets the **Agent Skills** layout (`skills/<name>/SKILL.md` with YAML frontmatter). Treat Codex integration as **experimental** until you verify on your CLI version.

## Suggested approach

1. Point the agent's skills directory at `skills/` from this repo (clone, submodule, or copy).
2. Inject a short system or project instruction referencing `skills/design-intelligence/SKILL.md` for UI work.
3. Use `references/` as read-only context files; no duplicate content in prompts.

## Adapter

See [docs/adapters/agent-skills.md](../adapters/agent-skills.md) for path conventions shared across agents.