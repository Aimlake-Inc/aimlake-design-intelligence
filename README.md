# Aimlake Design Intelligence

**Design intelligence for AI-powered software engineering.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Exceptional design. Intelligent motion. Accessible experiences. Production-grade engineering.

Aimlake Design Intelligence is an open-source design and frontend engineering system for AI coding agents. It provides context-aware design decisions, anti-generic UI standards, motion engineering, accessibility, performance, and specialized skills for marketing sites, SaaS products, dashboards, e-commerce, and mobile UI.

- **Repository:** [github.com/Aimlake-Inc/aimlake-design-intelligence](https://github.com/Aimlake-Inc/aimlake-design-intelligence)
- **Developer site:** [developer.aimlake.com/design-intelligence](https://developer.aimlake.com/design-intelligence/)
- **License:** MIT
- **Maintainer:** Aimlake

## What you get

| Component | Purpose |
|-----------|---------|
| `skills/` | 26 Agent Skills with workflows, criteria, and validation |
| `rules/` | Always-on and file-scoped design rules for Cursor |
| `agents/` | Design director and design auditor subagents |
| `commands/` | `/design-intake` and `/design-audit` chat commands |
| `references/` | Decision framework, anti-generic standards, motion matrix |
| `design-tokens/` | Starter semantic tokens |
| `examples/` | Landing, dashboard, and motion CSS reference demos |
| `scripts/validate.mjs` | Plugin manifest and skill frontmatter validation |

## Quick start (Cursor)

### Marketplace (recommended)

1. Open **Customize** in the Cursor sidebar and search for **Aimlake Design Intelligence** (marketplace listing pending Cursor review; install from GitHub or local plugin path until live).
2. Install at user or project scope.
3. Enable rules **Design Intelligence (core)** and optionally **Anti-generic UI**.

Or run `/add-plugin design-intelligence` when the plugin ID is live.

### Project install (manual)

Copy skills and rules into your repository:

```bash
git submodule add https://github.com/Aimlake-Inc/aimlake-design-intelligence.git .design-intelligence
# Symlink or copy skills/rules into .cursor/skills and .cursor/rules per docs/installation/manual.md
```

See [docs/installation/cursor.md](docs/installation/cursor.md).

### Local plugin development

```bash
mkdir -p ~/.cursor/plugins/local/design-intelligence
rsync -a --exclude .git ./ ~/.cursor/plugins/local/design-intelligence/
```

Reload Cursor (**Developer: Reload Window**). Uninstall the marketplace copy first if names conflict.

## Other environments

| Environment | Status | Doc |
|-------------|--------|-----|
| Claude Code | Portable skills (`.claude/skills`) | [docs/installation/claude-code.md](docs/installation/claude-code.md) |
| OpenAI Codex | Experimental adapter | [docs/installation/codex.md](docs/installation/codex.md) |
| Agent Skills (manual) | Copy `skills/` | [docs/installation/manual.md](docs/installation/manual.md) |

Core skills are agent-agnostic Markdown. Cursor-specific pieces live under `.cursor-plugin/`, `rules/`, `agents/`, and `commands/`.

## Core workflow

1. Invoke **`design-intelligence`** (or `/design-intake`) before significant UI work.
2. Classify the experience (SaaS, dashboard, e-commerce, etc.).
3. Load specialized skills (landing page, motion, a11y, …).
4. Run the **anti-generic** checklist.
5. Validate hierarchy, responsive layout, contrast, and motion.

Entry skill: [skills/design-intelligence/SKILL.md](skills/design-intelligence/SKILL.md)

## Philosophy

- **Context over templates** — Patterns follow product category and user intent.
- **Anti-generic** — Detect AI clichés; keep techniques only when they serve goals.
- **Motion with purpose** — See [skills/motion-engineering/SKILL.md](skills/motion-engineering/SKILL.md).
- **Production defaults** — Accessibility (WCAG 2.1 AA by default), performance budgets, real validation checklists.

## Development

```bash
cd "Aimlake Design Intelligence"
node scripts/validate.mjs
npm run examples   # preview examples/ at http://localhost:4173
```

CI runs the same validator on pull requests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). By participating, you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Report issues per [SECURITY.md](SECURITY.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).