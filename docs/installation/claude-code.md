# Installing in Claude Code

Claude Code supports project skills as directories containing `SKILL.md`.

## Steps

1. Clone or submodule this repository into your project (e.g. `.design-intelligence/`).
2. Symlink or copy skills:

```bash
mkdir -p .claude/skills
for d in .design-intelligence/skills/*/; do
  ln -sf "$(pwd)/$d" ".claude/skills/$(basename "$d")"
done
```

3. Add `CLAUDE.md` (or extend it) with:

```markdown
For UI, frontend, or design tasks, follow `.design-intelligence/skills/design-intelligence/SKILL.md` and linked references.
```

## Portability notes

- Cursor-specific `rules/`, `agents/`, and `commands/` are optional in Claude Code.
- References under `references/` are resolved relative to the repository root; keep paths stable when symlinking.

**Status:** Documented manual install; marketplace-style install is not claimed until validated on your Claude Code version.