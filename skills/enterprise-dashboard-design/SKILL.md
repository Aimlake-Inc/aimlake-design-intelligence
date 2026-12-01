---
name: enterprise-dashboard-design
description: >-
  Designs dense, scannable admin and analytics dashboards with filters, tables, and keyboard-friendly workflows. Use for B2B SaaS ops, logistics, fintech back-office, and internal tools.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Enterprise dashboard design

## When to apply
- Admin, analytics, ops, support, or configuration consoles

## Workflow
1. Layout: persistent nav + content grid; avoid marketing hero patterns.
2. Prioritize tables, filters, and bulk actions; cards only for KPI summary.
3. Use consistent column alignment and numeric tabular figures.
4. Empty, loading, and error states for every data view.
5. Motion limited to row selection, toast, and panel slide.

## Validation
- [ ] Critical KPIs scannable in <5 seconds
- [ ] Filter state visible and resettable
- [ ] Works at 1280px and compact laptop widths

## Integration

Start substantial UI work with `design-intelligence`. Cross-check anti-generic patterns in `references/anti-generic-standards.md`.
