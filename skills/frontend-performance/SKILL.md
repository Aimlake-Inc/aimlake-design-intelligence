---
name: frontend-performance
description: >-
  Optimizes Core Web Vitals, bundle size, fonts, images, and animation cost for UI work. Use when performance budgets matter or metrics regress.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Frontend performance

## When to apply
- LCP/INP/CLS issues, heavy bundles, animation jank

## Workflow
1. Establish budgets from product context (marketing vs app).
2. Images: modern formats, dimensions, priority only for LCP.
3. Fonts: subset, preload critical weights only.
4. Code-split routes and heavy 3D/motion vendors.
5. Profile interactions affecting INP.

## Validation
- [ ] LCP element identified and optimized
- [ ] No layout shift from async fonts or ads

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
