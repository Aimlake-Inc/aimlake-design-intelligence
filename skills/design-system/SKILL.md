---
name: design-system
description: >-
  Defines tokens, components, states, and documentation for reusable UI. Use when creating or extending component libraries, Storybook, or token pipelines.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Design system

## When to apply
- New component library, token migration, or scaling team UI consistency

## Workflow
1. Start from `design-tokens/base.json` or existing repo tokens.
2. Define semantic tokens (surface, border, accent) not only raw palettes.
3. Components: variants, sizes, states (hover, focus, disabled, loading).
4. Document do/don't for composition; forbid one-off shadows per screen.
5. Pair with `typography` and `color-intelligence`.

## Validation
- [ ] Tokens referenced in code, not hard-coded hex in features
- [ ] Focus ring specification included

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
