---
name: mobile-ui-design
description: >-
  Designs touch-first mobile interfaces with safe areas, thumb reach, and platform-appropriate patterns. Use for native mobile, React Native, and mobile-web product shells.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Mobile UI design

## When to apply
- React Native, Expo, or mobile-primary web apps

## Workflow
1. Minimum touch target 44×44pt; respect safe areas.
2. Primary actions in bottom third when one-handed use is likely.
3. Navigation: tab bar or drawer—do not mix three patterns.
4. For motion on native, prefer React Native Reanimated over web ports.
5. Platform idiom: follow iOS/Android HIG where not conflicting with brand.

## Validation
- [ ] No hover-only affordances
- [ ] Forms usable with on-screen keyboard

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
