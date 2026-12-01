---
name: layout-intelligence
description: >-
  Applies grids, breakpoints, spacing systems, and composition rules for clear hierarchy. Use for page structure, dashboard grids, and responsive reflow.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Layout intelligence

## When to apply
- Grid systems, spacing inconsistencies, broken responsive layouts

## Workflow
1. Pick layout model: 12-col marketing, sidebar app, or full-bleed editorial.
2. Spacing scale: 4px base; section rhythm multiples of 8.
3. Align type and boxes to grid; avoid arbitrary centering stacks.
4. Container max-width matched to content type (docs wider than marketing).
5. Use `responsive-design` for breakpoint behavior.

## Validation
- [ ] No unintentional horizontal scroll at 320px
- [ ] Vertical rhythm consistent between sections

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
