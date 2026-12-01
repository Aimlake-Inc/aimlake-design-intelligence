# Agent Skills adapter

Portable surface area (all agents):

| Path | Format |
|------|--------|
| `skills/*/SKILL.md` | YAML frontmatter: `name`, `description` (required) |
| `references/*.md` | Linked from skills; keep relative paths |
| `design-tokens/*.json` | Optional starter tokens |

Cursor-specific (not required elsewhere):

| Path | Format |
|------|--------|
| `.cursor-plugin/plugin.json` | Plugin manifest |
| `rules/*.mdc` | Cursor rules with `description`, optional `globs` |
| `agents/*.md` | Subagent defs with `name`, `description` |
| `commands/*.md` | Chat commands with `name`, `description` |

## Description field

Write `description` in third person with **what** and **when** triggers. Max 1024 characters. This matches Cursor Agent Skills discovery behavior.

## Do not duplicate

Adapters should **point** to core skills, not fork their text. Platform install docs belong in `docs/installation/`, not duplicated inside each skill.