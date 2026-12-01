---
name: interactive-3d
description: >-
  Integrates Three.js, React Three Fiber, or Spline for purposeful 3D—not decorative weight. Use for product viewers, spatial demos, and hero moments with performance budgets.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Interactive 3D

## When to apply
- Product configurators, spatial demos, justified hero 3D

## Workflow
1. Justify bundle cost vs static image or video fallback.
2. Lazy-load canvas; static poster for LCP and reduced motion.
3. R3F: suspend loaders, dispose geometries on unmount.
4. Spline: bounded interactivity; no full-page scroll capture.
5. Lighting and materials match brand, not default gray studio.

## Validation
- [ ] Fallback when WebGL unavailable
- [ ] FPS acceptable on target devices

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
