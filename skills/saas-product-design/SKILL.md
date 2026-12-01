---
name: saas-product-design
description: >-
  Shapes in-app SaaS UX: onboarding, settings, billing, collaboration, and feature discovery. Use for subscription software UI inside the authenticated product.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# SaaS product design

## When to apply
- Authenticated app shells, onboarding, settings, billing UI

## Workflow
1. Separate **marketing** patterns from **product** patterns (no gradient heroes in-app).
2. Onboarding: progressive disclosure; defer advanced settings.
3. Settings grouped by mental model (account, workspace, security).
4. Use established component vocabulary from `design-system` when present.
5. Upgrade/pricing moments: transparent limits, no dark patterns.

## Validation
- [ ] New user path to first value ≤3 steps
- [ ] Destructive actions confirmed with clear copy

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
