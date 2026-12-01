# Motion stack selection matrix

Choose tooling from project context. Prefer what is already installed; do not add libraries for a single hover effect.

| Need | First choice | When to escalate |
|------|--------------|------------------|
| Hover/focus micro feedback | CSS `transition` on `transform`, `opacity` | Spring physics → Motion or react-spring |
| List enter/reorder | CSS or `@formkit/auto-animate` | Complex choreography → GSAP or Motion |
| Scroll-linked sections | CSS `animation-timeline` / Intersection Observer | Pin/scrub timelines → GSAP ScrollTrigger |
| Route / shared element | View Transitions API | Cross-framework → Motion `layoutId` |
| Timeline choreography | GSAP | React-specific → Motion + `useGSAP` |
| Smooth scroll | Native + `scroll-behavior` | Lenis when custom scroll UX required |
| 3D product / hero | Three.js + R3F | Designer-authored → Spline embed |
| Vector brand motion | Lottie / dotLottie | Interactive state machine → Rive |
| Mobile native | React Native Reanimated | Web-only skills do not apply |

## Performance defaults

- Animate `transform` and `opacity` first; avoid layout properties unless necessary
- Respect `prefers-reduced-motion`: provide instant state or opacity-only fallback
- One scroll listener per page; debounce and use `passive: true`
- Cap simultaneous animating nodes on dashboards (batch or simplify)

## Library-specific entry skills

- CSS-only work: `micro-interactions`, `scroll-animation`
- GSAP: use project `gsap-*` skills if present; else follow `motion-engineering`
- Motion (formerly Framer Motion): `motion/react`, layout animations for React
- 3D: `interactive-3d` before adding Three.js bundle cost