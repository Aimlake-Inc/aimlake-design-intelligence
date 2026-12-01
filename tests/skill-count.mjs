import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = path.join(root, "skills");
const dirs = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const expected = [
  "accessibility",
  "color-intelligence",
  "conversion-optimization",
  "data-visualization",
  "design-audit",
  "design-intelligence",
  "design-polish",
  "design-strategy",
  "design-system",
  "ecommerce-design",
  "enterprise-dashboard-design",
  "frontend-performance",
  "interactive-3d",
  "landing-page-design",
  "layout-intelligence",
  "micro-interactions",
  "mobile-ui-design",
  "motion-engineering",
  "premium-web-design",
  "redesign",
  "responsive-design",
  "saas-product-design",
  "scroll-animation",
  "typography",
  "video-production",
  "visual-regression",
];

const missing = expected.filter((n) => !dirs.includes(n));
const extra = dirs.filter((n) => !expected.includes(n));

if (missing.length || extra.length) {
  console.error("Skill layout mismatch.");
  if (missing.length) console.error("Missing:", missing.join(", "));
  if (extra.length) console.error("Extra:", extra.join(", "));
  process.exit(1);
}

console.log(`OK: ${dirs.length} skills`);