---
name: video-production
description: >-
  Guides hero videos, product loops, and motion exports for web performance. Use when adding background video, Remotion exports, or Lottie hero assets.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Video production

## When to apply
- Hero video, product loops, motion exports for marketing

## Workflow
1. Prefer short loops with poster image for LCP; autoplay muted only.
2. Compress (bitrate, resolution); lazy-load below fold video.
3. Reduced motion: show poster frame, no autoplay.
4. For code-driven video (Remotion), separate repo concerns from app bundle.
5. Caption and audio policy documented for accessibility.

## Validation
- [ ] Poster image is LCP candidate or deferred appropriately
- [ ] Pause/stop control when audio present

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
