---
name: design-intelligence
description: >-
  Orchestrates context-aware design decisions for AI coding agents: product
  classification, brand-aware patterns, anti-generic UI review, skill routing,
  and validation. Use when building or redesigning websites, SaaS, dashboards,
  mobile UI, e-commerce, marketing pages, or any frontend requiring intentional
  design engineering—not generic AI templates.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Aimlake Design Intelligence

Design intelligence for AI-powered software engineering.

## When to apply

Activate when the user asks to:

- Design, redesign, polish, or "make beautiful" a UI
- Build landing pages, dashboards, apps, or design systems
- Fix generic-looking AI-generated interfaces
- Choose layout, typography, color, or motion direction

Skip only for non-visual backend work with no UI impact.

## Workflow

### 1. Context intake

Gather or infer from repo and user message. Missing critical fields → ask one concise question batch.

| Field | Why it matters |
|-------|----------------|
| Product category | Drives layout and density |
| Business goal | Drives CTA and information priority |
| Audience | Drives tone, density, a11y |
| Brand / positioning | Drives type and color (not random palettes) |
| Existing design system | Reuse tokens and components |
| Stack | Match patterns to framework capabilities |
| Devices | Responsive and touch targets |
| WCAG target | Default 2.1 AA unless stated |
| Performance budget | Limits motion, images, fonts |
| Conversion / primary action | Anchors hero and nav |

Full matrix: [references/decision-framework.md](../../references/decision-framework.md)

### 2. Classify experience

Assign **one primary** label:

Enterprise SaaS · Consumer application · Marketplace · E-commerce · Fintech · Healthcare · Logistics · Creative agency · Corporate website · Developer platform · AI application · Admin dashboard · Mobile application

Document one sentence: *why this classification fits.*

### 3. Route to specialized skills

| Situation | Skill |
|-----------|--------|
| Positioning, IA, page goals | `design-strategy` |
| Marketing / brand site | `premium-web-design`, `landing-page-design` |
| SaaS product UI | `saas-product-design` |
| Ops / analytics UI | `enterprise-dashboard-design` |
| Native or responsive app shell | `mobile-ui-design`, `responsive-design` |
| Store / catalog | `ecommerce-design` |
| Tokens + components | `design-system` |
| Type / color / layout | `typography`, `color-intelligence`, `layout-intelligence` |
| Motion | `motion-engineering`, `micro-interactions`, `scroll-animation` |
| 3D | `interactive-3d` |
| Charts / metrics | `data-visualization` |
| a11y / perf / CRO | `accessibility`, `frontend-performance`, `conversion-optimization` |
| QA | `design-audit`, `visual-regression` |
| Refresh existing UI | `redesign`, `design-polish` |
| Promo video / motion export | `video-production` |

Load only skills relevant to the task; avoid loading the entire library.

### 4. Anti-generic review

Before implementation, read [references/anti-generic-standards.md](../../references/anti-generic-standards.md) and explicitly reject patterns that do not serve the classified experience.

### 5. Plan output (required)

Produce a short **Design plan** in chat:

1. Classification + rationale  
2. Layout model (grid, sidebar, feed, etc.)  
3. Typography roles (not font names until justified)  
4. Color semantics (background, surface, accent, danger, success)  
5. Motion stance + `prefers-reduced-motion` fallback  
6. Primary CTA and hierarchy  
7. Skills used  
8. Validation checklist (from section below)

### 6. Implement and validate

Implement using project conventions. Re-run validation before completion.

## Validation requirements

- [ ] Primary action visible without scrolling (mobile where applicable)
- [ ] Type scale uses ≤4 distinct levels in a viewport
- [ ] Spacing from a consistent scale
- [ ] Color contrast meets stated WCAG level
- [ ] No decorative pattern from anti-generic list without documented rationale
- [ ] Responsive at 320px and desktop reference width
- [ ] Motion serves feedback or navigation; reduced-motion respected
- [ ] No new animation library unless matrix in `references/motion-stack-matrix.md` requires it

## Examples

**Input:** "Build a fintech dashboard for wire transfers."

**Output plan excerpt:** Classification: Fintech + Admin dashboard. Layout: persistent sidebar + dense table with filter rail. Motion: row highlight on selection only. Reject: gradient hero, glass cards. Skills: `enterprise-dashboard-design`, `data-visualization`, `accessibility`.

**Input:** "Landing page for a developer API."

**Output plan excerpt:** Classification: Developer platform. Layout: editorial hero with code sample, doc-style sections. Reject: bento feature grid with stock icons. Skills: `landing-page-design`, `typography`, `conversion-optimization`.

## Related agents

For large audits, delegate discovery to `design-auditor` or orchestration to `design-director` under `agents/`.