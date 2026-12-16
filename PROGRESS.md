# SGPCC local upgrade · 16 December 2026

On sgpcc-full-upgrade, starting from c31f5e2 including the owner's two Beyond/timber additions. No tracked changes on arrival. No push, merge or deployment.

## Baseline and implementation plan

Next.js 16 App Router, static params with a dynamic search page, Tailwind, Vercel project sgpcc-website. The live HTTPS www home returned 200. HTTPS apex and HTTP www reached it in one hop. HTTP apex took two. The first redirect happens before Next at the host. No production changes authorised.

- npm run build, npm run lint and npm run qa:static passed. Playwright against next start passed 82 of 85. Two viewport tests still expected an empty plywood catalogue and one expected an enquiry label despite the two new items.
- scripts/check-pages.py found 338 unique sitemap paths with titles, descriptions, self canonicals, one H1 and no missing internal page destinations. robots.js allows public pages and lists the sitemap. Existing business, website, FAQ, product, list, service and breadcrumb schemas. Locations are contact/address pages. Supply pages cover procurement, industrial areas and city FAQs.
- Phase 1. Update app/layout.js, site.config.js, home copy, location labels, QuoteForm.jsx and a shared bulk panel. Keep the WhatsApp draft workflow.
- Phase 2. Extend content/products.js and lib/catalogue.js with reviewed data. Update products/[slug]/page.js, category and brand lists, HTML links and schema.
- Phases 3–4. Record official sources and dates per item, use Sika India Chapdur as the worked example and keep unsubstantiated candidates offline.
- Phase 5. Extend cities.js through regional data, supply/[city], supply/state/[state], industrial-supply-india, services.ts, category routes and sitemap.js.
- Phase 6. Keep unapproved projects offline. Recheck links, form handoff, layout, tests and production build locally.

## Catalogue review

Checked counts include source searches with no exact match and Appendix A overlaps. Improved counts existing records with manufacturer links or technical updates. Added counts new URLs including previously hidden models. See CSV for individual evidence.

|Brand|Existing records|Checked rows|Improved|Added|Rows needing review|
|---|---:|---:|---:|---:|---:|
| UltraTech | 18 | 46 | 7 | 7 | 39 |
| Sika | 35 | 153 | 30 | 67 | 83 |
| Fosroc | 7 | 148 | 0 | 0 | 148 |
| Pidilite | 19 | 27 | 15 | 5 | 21 |
| STP Limited | 9 | 28 | 0 | 3 | 25 |
| MC-Bauchemie | 10 | 13 | 0 | 3 | 10 |
| CIPY | 9 | 9 | 3 | 3 | 6 |
| Flowcrete | 10 | 28 | 5 | 18 | 10 |
| Bekaert | 3 | 6 | 0 | 0 | 6 |
| SGPCC Plywood | 2 | 2 | 0 | 0 | 2 |
| Tata Tiscon | 4 | 4 | 4 | 0 | 4 |
| JSW | 6 | 6 | 6 | 0 | 6 |
| Jindal Panther | 4 | 4 | 4 | 0 | 4 |
| Kamdhenu | 3 | 3 | 3 | 0 | 3 |
| Rathi | 1 | 1 | 1 | 0 | 1 |
| Rapid | 1 | 1 | 1 | 1 | 0 |
| Prime Gold | 1 | 1 | 1 | 0 | 1 |
| GSPL | 1 | 1 | 1 | 0 | 1 |
| Kalika Steel | 1 | 2 | 1 | 0 | 2 |
| Mapei | 56 | 56 | 0 | 0 | 56 |
| MYK Laticrete | 45 | 45 | 39 | 0 | 45 |
| Supreme | 26 | 29 | 24 | 3 | 26 |
| Kryton | 13 | 15 | 7 | 2 | 13 |
| Finolex | 8 | 8 | 8 | 0 | 8 |
| Birla White | 5 | 6 | 5 | 0 | 6 |
