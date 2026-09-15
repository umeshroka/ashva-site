// Single source of truth for the four services — used by the homepage rows,
// the footer, and JSON-LD's offer catalog. Keeping this as data (not inline
// JSX) means promoting these to standalone routes later (see the SEO
// section's "Option B") is a routing change, not a rewrite. `slug` isn't
// used yet but matches the route shape the handoff proposes
// (`/services/odoo-implementation`) if that's ever built.
export interface Service {
  slug: string;
  index: string;
  name: string;
  tag: string;
}

export const SERVICES: Service[] = [
  {
    slug: "odoo-implementation",
    index: "01",
    name: "Odoo Implementation",
    tag: "End-to-end: process mapping to go-live",
  },
  {
    slug: "customisation-integration",
    index: "02",
    name: "Customisation & Integration",
    tag: "Custom modules, third-party connections",
  },
  {
    slug: "training-support",
    index: "03",
    name: "Training & Support",
    tag: "Role-specific training, ongoing support",
  },
  {
    slug: "website-development",
    index: "04",
    name: "Website Development",
    tag: "Odoo-powered or standalone",
  },
];
