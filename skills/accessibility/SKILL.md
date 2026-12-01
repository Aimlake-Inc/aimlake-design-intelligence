---
name: accessibility
description: >-
  Implements WCAG-aligned semantics, keyboard paths, ARIA discipline, and motion preferences. Use for audits, form fixes, and compliance-targeted UI.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Accessibility

## When to apply
- WCAG requirements, keyboard traps, screen reader issues, a11y audits

## Workflow
1. Semantic HTML first; ARIA only when semantics insufficient.
2. Keyboard: logical tab order, skip links, visible focus.
3. Forms: labels, describedby for errors, autocomplete attributes.
4. `prefers-reduced-motion` honored (see `motion-engineering`).
5. Announce dynamic updates via live regions when needed.

## Validation
- [ ] Keyboard-only path for primary tasks
- [ ] Automated + spot-check with axe or equivalent

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
