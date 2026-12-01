---
name: motion-engineering
description: >-
  Selects and implements production motion across CSS, WAAPI, View Transitions,
  GSAP, Motion, Lenis, React Spring, AutoAnimate, Three.js, R3F, Spline, Rive,
  and Lottie. Use when adding animations, page transitions, scroll effects, or
  choosing animation libraries for web or React Native projects.
license: MIT
metadata:
  author: Aimlake
  version: "1.0.0"
---

# Motion engineering

Comprehensive motion decision system for frontend and mobile. Pair with `design-intelligence` for product-appropriate motion stance.

## When to apply

- Adding or refactoring animations, transitions, scroll UX, or page transitions
- Choosing between CSS, GSAP, Motion, Lenis, Lottie, 3D runtimes, or Reanimated
- Performance issues or jank from existing motion

## Decision flow

1. **Purpose** — Feedback (hover, toggle), navigation (route, focus), emphasis (one-shot), or ambient (subtle). If ambient does not support brand goals, omit.
2. **Surface** — Web CSS · Web React/Vue · React Native · Canvas/WebGL
3. **Stack** — Prefer dependencies already in `package.json`. See [references/motion-stack-matrix.md](../../references/motion-stack-matrix.md)
4. **Reduced motion** — Always implement `prefers-reduced-motion: reduce` (instant state or opacity-only).
5. **Performance** — Animate `transform` and `opacity`; avoid layout thrashing; cap simultaneous tweens on data views.

## Library guidance

### CSS transitions and keyframes

Use for: hovers, focus rings, simple enter/exit, skeleton loaders.

```css
@media (prefers-reduced-motion: no-preference) {
  .control {
    transition: transform 180ms cubic-bezier(0.2, 0, 0, 1);
  }
  .control:active {
    transform: scale(0.98);
  }
}
```

### Web Animations API

Use for: imperative one-off animations without a library; timeline sync with JS.

### View Transitions API

Use for: same-document route or state changes where supported; provide non-VT fallback.

### GSAP (+ ScrollTrigger)

Use for: scroll-scrubbed timelines, complex sequences, cross-element choreography. Scope with `gsap.context()` in React; kill on unmount. Prefer `skills/scroll-animation` for scroll-specific patterns.

### Motion (`motion/react`)

Use for: React layout animations, gestures, springs, `layoutId` shared elements. Former package name: `framer-motion` → migrate imports to `motion/react` when upgrading.

### Lenis

Use when: custom smooth scroll is a product requirement. Do not stack with conflicting scroll hijacks. Keep native scroll for long documentation pages unless specified.

### React Spring

Use for: physics-based springs in React when Motion is not already adopted.

### AutoAnimate

Use for: list insert/remove/reorder with minimal code.

### Three.js / React Three Fiber

Use for: interactive 3D that justifies bundle size. Lazy-load canvas routes.

### Spline

Use for: designer-built 3D embeds; wire loading and reduced-motion static poster.

### Rive / Lottie

Use for: vector brand animation. Prefer dotLottie for size; pause off-screen.

### React Native Reanimated

Use for: native mobile gestures and transitions; do not port web GSAP patterns verbatim.

## Anti-patterns

- Animating every section on scroll without narrative purpose
- `width`/`height`/`top`/`left` animations on large lists
- Parallax on low-end mobile without testing
- Autoplay video + scroll hijack + Lenis on the same page
- Multiple scroll libraries registered

## Validation

- [ ] Duration ≤ 400ms for UI feedback unless brand premium motion is documented
- [ ] Easing documented (entrance decelerate, exit accelerate)
- [ ] No motion blocks reading or form input
- [ ] INP: interactions remain responsive under animation load
- [ ] Reduced-motion path verified in browser or simulator

## Cross-skills

- `micro-interactions` — buttons, toggles, validation states  
- `scroll-animation` — pinning, reveal, progress  
- `interactive-3d` — R3F, Spline integration patterns  
- `frontend-performance` — budgets and profiling  
- `video-production` — export and hero video loops  