---
name: responsive-design
description: >-
  Refactors layouts across breakpoints with mobile-first CSS and container queries where appropriate. Use when fixing breakage, touch targets, or adaptive navigation.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Responsive design

## When to apply
- Multi-breakpoint layouts, adaptive nav, fluid type

## Workflow
1. Mobile-first base styles; enhance at `md`/`lg` breakpoints.
2. Container queries for card components in variable-width parents.
3. Reflow narrative: do not only shrink desktop hero text.
4. Images: `srcset`, explicit dimensions, art direction if needed.
5. Test 320, 390, 768, 1280 widths.

## Validation
- [ ] Touch targets and readable type on smallest width
- [ ] No clipped focus outlines

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
