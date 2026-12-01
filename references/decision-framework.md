# Design decision framework

Run this framework before generating or materially changing UI. Capture answers in the implementation plan (do not skip when the user says "just make it look good").

## Intake dimensions

| Dimension | Questions |
|-----------|-----------|
| Product category | What is being built? (SaaS, marketplace, mobile app, marketing site, admin, fintech, etc.) |
| Business objectives | Acquisition, activation, retention, revenue, compliance, education? |
| Audience | Role, expertise, urgency, device context, accessibility needs |
| Brand | Positioning (premium, utilitarian, playful, clinical), existing brand assets |
| User intent | Task completion vs exploration vs monitoring vs purchase |
| Design system | Existing tokens, components, Figma library, or greenfield |
| Stack | Framework, styling approach, animation libraries already in repo |
| Devices | Mobile-first, desktop-only, responsive breakpoints required |
| Accessibility | WCAG target (2.1 AA default), motion preferences, localization |
| Performance | LCP/INP/CLS budget, offline, low-end devices |
| Conversion | Primary CTA, funnel stage, trust signals required |
| Hierarchy | What must be seen in 3 seconds? What is secondary? |
| Content density | Data-heavy vs editorial vs sparse dashboard |

## Experience classification

Pick one primary and optional secondary:

- Enterprise SaaS
- Consumer application
- Marketplace
- E-commerce
- Fintech
- Healthcare
- Logistics
- Creative agency
- Corporate website
- Developer platform
- AI application
- Admin dashboard
- Mobile application

## Pattern selection

Match patterns to classification, not to "trending UI":

| Classification | Favor | Avoid defaulting to |
|----------------|-------|---------------------|
| Enterprise SaaS | Dense tables, filters, clear IA, subdued motion | Decorative hero, bento marketing grids |
| Developer platform | Docs hierarchy, code prominence, neutral chrome | Purple gradients, glass cards |
| E-commerce | Product imagery, price/trust, cart clarity | Generic SaaS hero |
| Admin dashboard | Scannable metrics, consistent grid, keyboard paths | Animated backgrounds |
| AI application | Transparent state, citations, progressive disclosure | Fake chat bubbles only |

## Output contract

Before coding, state:

1. Classification and rationale (one paragraph)
2. Typography direction (roles, not random Google Fonts)
3. Color intent (semantic roles, not palette decoration)
4. Layout model (grid, sidebar, feed, wizard)
5. Motion stance (functional only vs brand accent; reduced-motion plan)
6. Anti-generic review (which clichés were rejected)
7. Validation checklist for this task