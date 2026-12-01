---
name: micro-interactions
description: >-
  Implements purposeful hover, press, toggle, and validation feedback with CSS or minimal JS. Use for buttons, inputs, switches, and loading affordances.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Micro-interactions

## When to apply
- Button states, form validation, toggles, skeleton loaders

## Workflow
1. CSS first: 120–220ms transitions on transform/opacity.
2. Press: scale 0.98 or subtle translate; respect reduced motion.
3. Validation: inline, immediate, with icon + text (not color alone).
4. Loading: disable control + inline spinner; avoid blocking whole page.
5. See `motion-engineering` before adding libraries.

## Validation
- [ ] Focus visible for keyboard users
- [ ] States do not rely on hover-only cues on touch

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
