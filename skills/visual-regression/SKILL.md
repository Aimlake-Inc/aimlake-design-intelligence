---
name: visual-regression
description: >-
  Sets up and interprets visual regression testing for UI components and pages. Use when stabilizing design systems or catching unintended CSS drift.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Visual regression

## When to apply
- Design system CI, CSS refactors, cross-browser consistency

## Workflow
1. Stabilize stories or pages under test; mock dynamic data.
2. Capture baselines at agreed breakpoints and themes.
3. Review diffs: intentional vs regression; update baselines deliberately.
4. Mask volatile regions (timestamps, ads) when needed.
5. Integrate in CI per `.github/workflows/validate.yml` patterns.

## Validation
- [ ] Deterministic renders (fonts, animations paused)
- [ ] Documented baseline update policy

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
