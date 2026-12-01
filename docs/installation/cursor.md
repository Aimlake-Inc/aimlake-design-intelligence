# Installing in Cursor

Aimlake Design Intelligence ships as a **Cursor plugin** with skills, rules, agents, and commands.

## From the marketplace

When published:

1. **Customize** → search **Aimlake Design Intelligence** → **Install**.
2. Choose user scope (all projects) or project scope (this repo only).
3. Confirm **design-intelligence-core** rule is enabled for UI work.
4. Optional: enable **anti-generic-ui** for frontend file patterns.

Chat commands:

- `/design-intake` — context intake and design plan
- `/design-audit` — audit scope against standards

## Manual project linkage

1. Add this repository as a submodule or subtree at `.design-intelligence/`.
2. In `.cursor/rules`, add a rule that points agents to `.design-intelligence/skills/design-intelligence/SKILL.md` for UI tasks.
3. Copy or symlink `skills/` into `.cursor/skills/` if your Cursor version loads project skills from that path.

Run validation from the plugin root:

```bash
node scripts/validate.mjs
```

## Local plugin path

For contributors, sync to `~/.cursor/plugins/local/design-intelligence` and reload the window. See root [README.md](../../README.md).