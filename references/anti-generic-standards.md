# Anti-generic AI design standards

Detect and prevent common AI-generated UI problems. Techniques are not banned outright — evaluate whether each serves product, brand, and usability.

## Detection signals

| Signal | Likely problem | Fix direction |
|--------|----------------|---------------|
| Every surface is `rounded-2xl` + shadow | Card soup | Flatten hierarchy; one elevation level for interactive layers |
| Purple/blue gradient hero + pill CTA | Template SaaS | Derive palette from brand or industry semantics |
| Glassmorphism on forms | Legibility | Solid surfaces for inputs; glass only for non-critical overlays |
| Bento grid with icon in every cell | Decorative density | One hero metric; group related data |
| 5+ font sizes in one viewport | Weak hierarchy | 3–4 type roles with consistent scale |
| Icon + badge on every list row | Noise | Icons only when disambiguating actions |
| GSAP on every section | Motion fatigue | Motion on state change and focus paths only |
| Identical hero on mobile/desktop | Weak responsive IA | Reflow narrative, not shrink desktop |

## Review checklist (run before shipping)

- [ ] Can a user name the primary action in 3 seconds?
- [ ] Is there one clear typographic voice (display + body + mono if needed)?
- [ ] Do spacing values come from a scale (4/8px), not arbitrary margins?
- [ ] Are decorative elements removable without losing function?
- [ ] Does color encode meaning (success, danger, link), not atmosphere only?
- [ ] Does the layout work at 320px width without horizontal scroll?
- [ ] Is motion tied to feedback, navigation, or emphasis — not wallpaper?
- [ ] Would this still feel on-brand if gradients and glow were removed?

## Intentional alternatives

- **Hierarchy**: Type size + weight + whitespace before boxes and color blocks
- **Distinctiveness**: One memorable layout choice (asymmetric hero, editorial type, strong grid) per product
- **Consistency**: Reuse component vocabulary; avoid one-off "special" sections
- **Accessibility**: Contrast and focus rings are part of the aesthetic, not patches