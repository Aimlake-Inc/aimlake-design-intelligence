---
name: design-polish
description: >-
  Applies targeted visual refinement—spacing, type, states—without full redesign. Use when UI is functional but feels unfinished or inconsistent.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Design polish

## When to apply
- "Make it look better" on existing functional UI

## Workflow
1. Do not re-architect IA; fix rhythm, alignment, and states.
2. Normalize spacing to scale; align baselines and grids.
3. Unify border-radius, shadow, and border tokens.
4. Improve empty/loading/error microcopy and visuals.
5. Run anti-generic review; remove decorative noise.

## Validation
- [ ] Before/after summary of token-level changes
- [ ] No new dependencies for polish alone

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
