---
name: typography
description: >-
  Establishes type scales, roles, pairing, and readable line lengths for web and product UI. Use when choosing fonts, fixing weak hierarchy, or localizing text-heavy interfaces.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Typography

## When to apply
- Weak hierarchy, font overload, or readability issues

## Workflow
1. Assign roles: display, heading, body, label, mono (optional).
2. Scale: modular scale (e.g. 1.25) with max 4 sizes per viewport.
3. Line length 45–75 characters for body; tighter for UI labels.
4. Load strategy: subset, `font-display: swap`, limit families to 2.
5. Numeric data: tabular figures in dashboards.

## Validation
- [ ] Body text ≥16px mobile
- [ ] Heading levels map to semantic HTML

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
