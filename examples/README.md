# Examples

Runnable reference implementations for **Aimlake Design Intelligence** skills. Each demo documents classification, intentional choices, and anti-generic rejections in its local `README.md`.

| Demo | Skills | Description |
|------|--------|-------------|
| [landing-saas](./landing-saas/) | `landing-page-design`, `conversion-optimization` | Developer-platform landing with code-forward hero |
| [dashboard-ops](./dashboard-ops/) | `enterprise-dashboard-design`, `data-visualization` | Logistics ops console with KPIs and filterable table |
| [motion-css](./motion-css/) | `micro-interactions`, `motion-engineering` | CSS-only motion with `prefers-reduced-motion` |

Shared token CSS lives in [shared/tokens.css](./shared/tokens.css) (mirrors [design-tokens/base.json](../design-tokens/base.json)).

## Preview locally

From the repository root:

```bash
npm run examples
```

Or:

```bash
npx --yes serve examples -p 4173
```

Then open:

- [http://localhost:4173/](http://localhost:4173/) — index
- [http://localhost:4173/landing-saas/](http://localhost:4173/landing-saas/)
- [http://localhost:4173/dashboard-ops/](http://localhost:4173/dashboard-ops/)
- [http://localhost:4173/motion-css/](http://localhost:4173/motion-css/)

## Using with agents

Point an agent at a demo README when calibrating output:

- “Match structure and hierarchy of `examples/landing-saas` without copying fictitious product copy.”
- “Follow table and filter density of `examples/dashboard-ops`.”
- “Apply motion rules from `examples/motion-css`.”

Contributions welcome per [CONTRIBUTING.md](../CONTRIBUTING.md).