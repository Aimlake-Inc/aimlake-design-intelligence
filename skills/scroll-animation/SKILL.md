---
name: scroll-animation
description: >-
  Implements scroll-linked reveals, progress, and pinning with performance-safe patterns. Use for marketing storytelling—not default on dashboards.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Scroll animation

## When to apply
- Reveal-on-scroll, progress indicators, pinned storytelling sections

## Workflow
1. Confirm narrative need; dashboards usually skip scroll FX.
2. Prefer CSS view-timeline or IO-triggered classes.
3. GSAP ScrollTrigger only for pin/scrub timelines; kill on route change.
4. One scroll controller; avoid Lenis + native + hijack conflicts.
5. Reduced motion: show final state immediately.

## Validation
- [ ] No jank on mid-tier mobile during fast scroll
- [ ] Content available without waiting for animation

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
