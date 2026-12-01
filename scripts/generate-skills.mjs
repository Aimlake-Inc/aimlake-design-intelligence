#!/usr/bin/env node
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const skills = [
  {
    name: "design-strategy",
    description:
      "Defines information architecture, positioning, page goals, and content hierarchy before visual design. Use when planning new products, major redesigns, or unclear scope for marketing or application UI.",
    body: `# Design strategy

## When to apply
- Greenfield product or major redesign
- Unclear page goals or competing CTAs
- Stakeholder asks for "sections" without user journeys

## Workflow
1. Map primary user jobs and success metrics.
2. Define site/app IA: top nav, hubs, and depth ≤3 for critical tasks.
3. Assign each screen one primary goal and one primary action.
4. Content audit: eliminate duplicate messaging across hero and feature grids.
5. Hand off to visual skills with a written narrative (who, job, proof, action).

## Decision criteria
- Choose clarity over coverage; fewer routes beat mega-menus.
- Developer and enterprise audiences: lead with proof (docs, security, ROI), not adjectives.

## Validation
- [ ] Every top-level nav item maps to a measurable outcome
- [ ] No page without a single primary CTA
- [ ] IA diagram or bullet outline documented in chat`,
  },
  {
    name: "premium-web-design",
    description:
      "Crafts distinctive, high-end marketing and brand websites with editorial typography, intentional whitespace, and restrained motion. Use for corporate, luxury, agency, or premium SaaS marketing sites.",
    body: `# Premium web design

## When to apply
- Brand or corporate marketing sites
- Premium positioning (luxury, boutique, high-trust services)

## Workflow
1. Run \`design-intelligence\` intake; confirm brand archetype (premium vs energetic).
2. Typography-led layout: one display voice, one readable body, optional mono for details.
3. Whitespace as structure; limit container nesting to two levels per section.
4. Photography or typography carries emotion—not gradient blobs.
5. Motion: slow, confident (350–600ms), opacity + transform only.

## Anti-generic
- Reject default purple SaaS gradients and identical rounded bento blocks.
- One distinctive layout move (asymmetric hero, overlap, or bold type).

## Validation
- [ ] Hero communicates positioning without cliché stock patterns
- [ ] Lighthouse contrast and font loading strategy documented`,
  },
  {
    name: "landing-page-design",
    description:
      "Builds conversion-focused landing pages with clear hierarchy, proof, and CTA placement. Use for product launches, campaigns, waitlists, and lead capture—not full marketing sites.",
    body: `# Landing page design

## When to apply
- Single-offer pages, launch pages, waitlists, lead gen

## Workflow
1. Above fold: value proposition, proof hint, primary CTA (not three equal buttons).
2. Narrative: problem → solution → proof → objections → CTA.
3. Social proof placed before final CTA; specifics beat logo walls alone.
4. Mobile-first CTA sticky or repeated once mid-page if page is long.
5. Apply \`conversion-optimization\` for form friction and trust cues.

## Validation
- [ ] One primary CTA label consistent throughout
- [ ] Proof section within first two scroll depths on mobile`,
  },
  {
    name: "enterprise-dashboard-design",
    description:
      "Designs dense, scannable admin and analytics dashboards with filters, tables, and keyboard-friendly workflows. Use for B2B SaaS ops, logistics, fintech back-office, and internal tools.",
    body: `# Enterprise dashboard design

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
- [ ] Works at 1280px and compact laptop widths`,
  },
  {
    name: "saas-product-design",
    description:
      "Shapes in-app SaaS UX: onboarding, settings, billing, collaboration, and feature discovery. Use for subscription software UI inside the authenticated product.",
    body: `# SaaS product design

## When to apply
- Authenticated app shells, onboarding, settings, billing UI

## Workflow
1. Separate **marketing** patterns from **product** patterns (no gradient heroes in-app).
2. Onboarding: progressive disclosure; defer advanced settings.
3. Settings grouped by mental model (account, workspace, security).
4. Use established component vocabulary from \`design-system\` when present.
5. Upgrade/pricing moments: transparent limits, no dark patterns.

## Validation
- [ ] New user path to first value ≤3 steps
- [ ] Destructive actions confirmed with clear copy`,
  },
  {
    name: "mobile-ui-design",
    description:
      "Designs touch-first mobile interfaces with safe areas, thumb reach, and platform-appropriate patterns. Use for native mobile, React Native, and mobile-web product shells.",
    body: `# Mobile UI design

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
- [ ] Forms usable with on-screen keyboard`,
  },
  {
    name: "ecommerce-design",
    description:
      "Optimizes catalog, product detail, cart, and checkout UX for trust and conversion. Use for stores, marketplaces, and subscription boxes with merchandising.",
    body: `# E-commerce design

## When to apply
- PLP, PDP, cart, checkout, order tracking

## Workflow
1. PDP: imagery, price, variant selection, shipping/returns above fold.
2. PLP: filters left or top sheet on mobile; avoid card-only layouts hiding density needs.
3. Cart: editable lines, shipping estimate, trust badges near pay CTA.
4. Guest checkout path; error messages at field level.
5. Performance: optimize LCP for hero product image.

## Validation
- [ ] Price and CTA visible on PDP without scroll on common mobile heights
- [ ] Checkout shows progress and security cues`,
  },
  {
    name: "design-system",
    description:
      "Defines tokens, components, states, and documentation for reusable UI. Use when creating or extending component libraries, Storybook, or token pipelines.",
    body: `# Design system

## When to apply
- New component library, token migration, or scaling team UI consistency

## Workflow
1. Start from \`design-tokens/base.json\` or existing repo tokens.
2. Define semantic tokens (surface, border, accent) not only raw palettes.
3. Components: variants, sizes, states (hover, focus, disabled, loading).
4. Document do/don't for composition; forbid one-off shadows per screen.
5. Pair with \`typography\` and \`color-intelligence\`.

## Validation
- [ ] Tokens referenced in code, not hard-coded hex in features
- [ ] Focus ring specification included`,
  },
  {
    name: "typography",
    description:
      "Establishes type scales, roles, pairing, and readable line lengths for web and product UI. Use when choosing fonts, fixing weak hierarchy, or localizing text-heavy interfaces.",
    body: `# Typography

## When to apply
- Weak hierarchy, font overload, or readability issues

## Workflow
1. Assign roles: display, heading, body, label, mono (optional).
2. Scale: modular scale (e.g. 1.25) with max 4 sizes per viewport.
3. Line length 45–75 characters for body; tighter for UI labels.
4. Load strategy: subset, \`font-display: swap\`, limit families to 2.
5. Numeric data: tabular figures in dashboards.

## Validation
- [ ] Body text ≥16px mobile
- [ ] Heading levels map to semantic HTML`,
  },
  {
    name: "color-intelligence",
    description:
      "Builds accessible, semantic color systems from brand constraints—not decorative gradients. Use for themes, dark mode, charts, and status colors.",
    body: `# Color intelligence

## When to apply
- Palette selection, dark mode, semantic colors, chart series

## Workflow
1. Define roles: bg, surface, border, text, accent, danger, success, warning.
2. Test contrast for text and interactive states (default WCAG AA).
3. Dark mode: lift surfaces with lightness steps, not gray washes only.
4. Charts: distinguishable hues + patterns for color-blind safety.
5. Reject "AI purple" defaults unless brand mandates.

## Validation
- [ ] All text pairs meet stated WCAG level
- [ ] Focus/hover distinct from default state`,
  },
  {
    name: "layout-intelligence",
    description:
      "Applies grids, breakpoints, spacing systems, and composition rules for clear hierarchy. Use for page structure, dashboard grids, and responsive reflow.",
    body: `# Layout intelligence

## When to apply
- Grid systems, spacing inconsistencies, broken responsive layouts

## Workflow
1. Pick layout model: 12-col marketing, sidebar app, or full-bleed editorial.
2. Spacing scale: 4px base; section rhythm multiples of 8.
3. Align type and boxes to grid; avoid arbitrary centering stacks.
4. Container max-width matched to content type (docs wider than marketing).
5. Use \`responsive-design\` for breakpoint behavior.

## Validation
- [ ] No unintentional horizontal scroll at 320px
- [ ] Vertical rhythm consistent between sections`,
  },
  {
    name: "micro-interactions",
    description:
      "Implements purposeful hover, press, toggle, and validation feedback with CSS or minimal JS. Use for buttons, inputs, switches, and loading affordances.",
    body: `# Micro-interactions

## When to apply
- Button states, form validation, toggles, skeleton loaders

## Workflow
1. CSS first: 120–220ms transitions on transform/opacity.
2. Press: scale 0.98 or subtle translate; respect reduced motion.
3. Validation: inline, immediate, with icon + text (not color alone).
4. Loading: disable control + inline spinner; avoid blocking whole page.
5. See \`motion-engineering\` before adding libraries.

## Validation
- [ ] Focus visible for keyboard users
- [ ] States do not rely on hover-only cues on touch`,
  },
  {
    name: "scroll-animation",
    description:
      "Implements scroll-linked reveals, progress, and pinning with performance-safe patterns. Use for marketing storytelling—not default on dashboards.",
    body: `# Scroll animation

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
- [ ] Content available without waiting for animation`,
  },
  {
    name: "interactive-3d",
    description:
      "Integrates Three.js, React Three Fiber, or Spline for purposeful 3D—not decorative weight. Use for product viewers, spatial demos, and hero moments with performance budgets.",
    body: `# Interactive 3D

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
- [ ] FPS acceptable on target devices`,
  },
  {
    name: "data-visualization",
    description:
      "Designs charts, KPIs, and tables for accurate, accessible data communication. Use for analytics, reports, fintech metrics, and operational dashboards.",
    body: `# Data visualization

## When to apply
- Charts, sparklines, KPI tiles, comparative metrics

## Workflow
1. Choose chart type by data relationship (trend, part-to-whole, distribution).
2. Label axes and units; never rely on color alone.
3. Truncate y-axis only with clear annotation (avoid misleading scales).
4. Tables for dense comparison; charts for patterns.
5. Empty and error states with guidance.

## Validation
- [ ] Color-blind-safe series distinction
- [ ] Numbers align for scan (tabular figures)`,
  },
  {
    name: "responsive-design",
    description:
      "Refactors layouts across breakpoints with mobile-first CSS and container queries where appropriate. Use when fixing breakage, touch targets, or adaptive navigation.",
    body: `# Responsive design

## When to apply
- Multi-breakpoint layouts, adaptive nav, fluid type

## Workflow
1. Mobile-first base styles; enhance at \`md\`/\`lg\` breakpoints.
2. Container queries for card components in variable-width parents.
3. Reflow narrative: do not only shrink desktop hero text.
4. Images: \`srcset\`, explicit dimensions, art direction if needed.
5. Test 320, 390, 768, 1280 widths.

## Validation
- [ ] Touch targets and readable type on smallest width
- [ ] No clipped focus outlines`,
  },
  {
    name: "accessibility",
    description:
      "Implements WCAG-aligned semantics, keyboard paths, ARIA discipline, and motion preferences. Use for audits, form fixes, and compliance-targeted UI.",
    body: `# Accessibility

## When to apply
- WCAG requirements, keyboard traps, screen reader issues, a11y audits

## Workflow
1. Semantic HTML first; ARIA only when semantics insufficient.
2. Keyboard: logical tab order, skip links, visible focus.
3. Forms: labels, describedby for errors, autocomplete attributes.
4. \`prefers-reduced-motion\` honored (see \`motion-engineering\`).
5. Announce dynamic updates via live regions when needed.

## Validation
- [ ] Keyboard-only path for primary tasks
- [ ] Automated + spot-check with axe or equivalent`,
  },
  {
    name: "frontend-performance",
    description:
      "Optimizes Core Web Vitals, bundle size, fonts, images, and animation cost for UI work. Use when performance budgets matter or metrics regress.",
    body: `# Frontend performance

## When to apply
- LCP/INP/CLS issues, heavy bundles, animation jank

## Workflow
1. Establish budgets from product context (marketing vs app).
2. Images: modern formats, dimensions, priority only for LCP.
3. Fonts: subset, preload critical weights only.
4. Code-split routes and heavy 3D/motion vendors.
5. Profile interactions affecting INP.

## Validation
- [ ] LCP element identified and optimized
- [ ] No layout shift from async fonts or ads`,
  },
  {
    name: "conversion-optimization",
    description:
      "Improves funnels, CTAs, forms, and trust signals using evidence-based UX patterns. Use for landing pages, signup, checkout, and pricing screens.",
    body: `# Conversion optimization

## When to apply
- Low conversion, form abandonment, unclear CTAs

## Workflow
1. Single primary CTA per view; secondary actions de-emphasized.
2. Reduce fields; inline validation; show progress on multi-step flows.
3. Trust: security, refund policy, human support near commitment points.
4. Avoid dark patterns (hidden costs, trick toggles).
5. Pair with \`landing-page-design\` or \`ecommerce-design\`.

## Validation
- [ ] CTA copy matches user intent stage
- [ ] Error recovery does not wipe user input`,
  },
  {
    name: "design-audit",
    description:
      "Reviews existing UI against design-intelligence intake, anti-generic standards, a11y, and performance. Use before release or after AI-generated UI bursts.",
    body: `# Design audit

## When to apply
- Pre-release review, quality gate, post-generation cleanup

## Workflow
1. Re-run \`design-intelligence\` classification on current UI.
2. Score against \`references/anti-generic-standards.md\`.
3. Check a11y, responsive, and motion sections of related skills.
4. Prioritize findings: blocker / major / minor.
5. Propose minimal diffs, not full redesign unless requested.

## Validation
- [ ] Written report with file references and fix order
- [ ] Blockers addressed before sign-off`,
  },
  {
    name: "visual-regression",
    description:
      "Sets up and interprets visual regression testing for UI components and pages. Use when stabilizing design systems or catching unintended CSS drift.",
    body: `# Visual regression

## When to apply
- Design system CI, CSS refactors, cross-browser consistency

## Workflow
1. Stabilize stories or pages under test; mock dynamic data.
2. Capture baselines at agreed breakpoints and themes.
3. Review diffs: intentional vs regression; update baselines deliberately.
4. Mask volatile regions (timestamps, ads) when needed.
5. Integrate in CI per \`.github/workflows/validate.yml\` patterns.

## Validation
- [ ] Deterministic renders (fonts, animations paused)
- [ ] Documented baseline update policy`,
  },
  {
    name: "redesign",
    description:
      "Plans and executes UI redesigns with migration strategy and risk control. Use when refreshing brand, consolidating IA, or replacing legacy UI.",
    body: `# Redesign

## When to apply
- Visual refresh, IA change, legacy UI replacement

## Workflow
1. Inventory screens and traffic-critical paths first.
2. Phased rollout: shell → high-traffic → long tail.
3. Token and component migration before one-off page rewrites.
4. Maintain feature parity unless explicitly cutting scope.
5. Run \`design-audit\` on each phase.

## Validation
- [ ] Rollback strategy for layout-breaking changes
- [ ] User-facing breaking changes documented`,
  },
  {
    name: "design-polish",
    description:
      "Applies targeted visual refinement—spacing, type, states—without full redesign. Use when UI is functional but feels unfinished or inconsistent.",
    body: `# Design polish

## When to apply
- "Make it look better" on existing functional UI

## Workflow
1. Do not re-architect IA; fix rhythm, alignment, and states.
2. Normalize spacing to scale; align baselines and grids.
3. Unify border-radius, shadow, and border tokens.
4. Improve empty/loading/error microcopy and visuals.
5. Run anti-generic review; remove decorative noise.

## Validation
- [ ] Before/after summary of token-level changes
- [ ] No new dependencies for polish alone`,
  },
  {
    name: "video-production",
    description:
      "Guides hero videos, product loops, and motion exports for web performance. Use when adding background video, Remotion exports, or Lottie hero assets.",
    body: `# Video production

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
- [ ] Pause/stop control when audio present`,
  },
];

for (const skill of skills) {
  const dir = path.join(root, "skills", skill.name);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const content = `---
name: ${skill.name}
description: >-
  ${skill.description}
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

${skill.body}

## Integration

Start substantial UI work with \`design-intelligence\`. Cross-check anti-generic patterns in \`references/anti-generic-standards.md\`.
`;
  writeFileSync(path.join(dir, "SKILL.md"), content, "utf8");
}

console.log(`Wrote ${skills.length} skills under ${path.join(root, "skills")}`);