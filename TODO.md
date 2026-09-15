# Future ideas / backlog

Things deliberately deferred or flagged during the build — not started,
not forgotten. Add to this as things come up.

## Content needed from you

- **Founder name & title.** The Approach section's "Founder-led" badge
  doesn't name anyone yet (kept generic on purpose, 2026-09-07). Also feeds
  the JSON-LD `founder` field once there's a name to put there.
- **Founder portrait.** The Approach section's left column has room for one.
- **Case study.** One real project with a real outcome. The original design
  handoff flagged this as "the single biggest missing piece of persuasion
  on the site."
- **Client names/logos.** Natural slot near the stats band.
- **LinkedIn URL.** For the footer and JSON-LD `sameAs`.

## Decisions still open

- **Privacy policy page.** Removed (2026-09-07) — form-only site, not
  needed yet. Worth adding back before real enquiries start flowing through
  production, since the quote form does collect personal data (name,
  company, email, etc.).
- **`--paper-faint` contrast.** The faint/secondary text color (kickers'
  meta text, footer labels, marquee items) measures ~2.65:1 contrast in
  both themes — below WCAG AA (needs 4.5:1 normal / 3:1 large text). It's
  an explicitly specified design token, so left as-is; revisit if
  accessibility compliance matters more than the current look.

## Possible future work

- **Per-service pages** (`/services/odoo-implementation`, etc.) — the site
  is intentionally one page for now, but service data already lives in
  `src/lib/services-data.ts` as a single source of truth, so this is a
  routing change, not a rewrite, if more SEO surface is wanted later.
- **Terms / legal notice page.** Low priority per the original brief.
- **Vercel Speed Insights.** Code's already wired in (`<SpeedInsights />`
  in `src/app/layout.tsx`, package installed) — it just needs to be
  enabled on the Vercel project (Analytics tab → Speed Insights), which
  requires upgrading off the free Hobby plan. Dormant and harmless until
  then; no code changes needed if/when you upgrade.
