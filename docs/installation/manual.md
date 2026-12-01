# Manual repository installation

Use this when you cannot install a Cursor plugin or vendor skills via package managers.

## Layout

```
your-project/
├── .design-intelligence/   # git submodule → github.com/Aimlake-Inc/aimlake-design-intelligence
└── AGENTS.md               # optional: tell agents to load design-intelligence skill
```

## AGENTS.md snippet

```markdown
## Design

Before UI implementation, read `.design-intelligence/skills/design-intelligence/SKILL.md`.
Apply anti-generic standards from `.design-intelligence/references/anti-generic-standards.md`.
```

## Updating

```bash
git submodule update --remote .design-intelligence
```

## Validation

From the submodule root:

```bash
node scripts/validate.mjs
```