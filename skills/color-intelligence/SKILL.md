---
name: color-intelligence
description: >-
  Builds accessible, semantic color systems from brand constraints—not decorative gradients. Use for themes, dark mode, charts, and status colors.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Color intelligence

## When to apply
- Palette selection, dark mode, semantic colors, chart series

## Workflow
1. Define roles: bg, surface, border, text, accent, danger, success, warning.
2. Test contrast for text and interactive states (default WCAG AA).
3. Dark mode: lift surfaces with lightness steps, not gray washes only.
4. Charts: distinguishable hues + patterns for color-blind safety.
5. Reject "AI purple" defaults unless brand mandates.

## Validation
- [ ] All text pairs meet stated WCAG level
- [ ] Focus/hover distinct from default state

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
