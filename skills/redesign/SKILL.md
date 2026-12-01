---
name: redesign
description: >-
  Plans and executes UI redesigns with migration strategy and risk control. Use when refreshing brand, consolidating IA, or replacing legacy UI.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Redesign

## When to apply
- Visual refresh, IA change, legacy UI replacement

## Workflow
1. Inventory screens and traffic-critical paths first.
2. Phased rollout: shell → high-traffic → long tail.
3. Token and component migration before one-off page rewrites.
4. Maintain feature parity unless explicitly cutting scope.
5. Run `design-audit` on each phase.

## Validation
- [ ] Rollback strategy for layout-breaking changes
- [ ] User-facing breaking changes documented

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
