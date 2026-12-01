---
name: design-audit
description: >-
  Reviews existing UI against design-intelligence intake, anti-generic standards, a11y, and performance. Use before release or after AI-generated UI bursts.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Design audit

## When to apply
- Pre-release review, quality gate, post-generation cleanup

## Workflow
1. Re-run `design-intelligence` classification on current UI.
2. Score against `references/anti-generic-standards.md`.
3. Check a11y, responsive, and motion sections of related skills.
4. Prioritize findings: blocker / major / minor.
5. Propose minimal diffs, not full redesign unless requested.

## Validation
- [ ] Written report with file references and fix order
- [ ] Blockers addressed before sign-off

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
