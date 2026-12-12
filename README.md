# SGPCC | Logo-derived Next.js brand redesign

This project uses Next.js App Router, Tailwind CSS 4, Motion, Manrope, Source Sans 3, Noto Sans Devanagari, React Icons, Embla, React Hook Form, Zod and Sonner.

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:3001. The app is preconfigured to run development mode on port 3001.

```bash
npm run qa:static
npm run lint
npm run build
```

`npm run qa:static` checks source integrity. Browser interaction, accessibility and Lighthouse checks are available separately below.

## Single sources of truth

- `src/content/site.config.js`: all verified business information, office addresses, GSTINs, phone numbers, partner logos, map coordinates and canonical domain. Existing data preserved exactly.
- `src/lib/services.ts`: nine prioritised service categories plus the legacy insulation route, labels, icon map, brand category hues, featured flooring entry point.
- `src/lib/images.ts`: 12 local generated-photo paths with original SVG fallbacks and alt text. Add `public/images/generated/*.webp` when ready.
- `src/data/testimonials.ts`: typed, strictly placeholder sample entries. Hidden automatically in production if there are no genuine testimonials. Only non-placeholder entries with supplied ratings/dates are used for Review JSON-LD.
- `src/app/globals.css`: design tokens, Tailwind v4 theme mapping, scale, focus states and motion preferences.
- `public/patterns/pinwheel-pattern.svg`: logo-inspired low-contrast motif.

## Imagery

No commercial stock photographs or remote hosts are used by the new image config. Existing UltraTech assets and partner logos remain unchanged. Twelve original code-generated WebP concept illustrations are included. The `StockImage` component still falls back to original SVG artwork if any individual WebP is missing. These illustrations are not photographs of actual SGPCC projects. Refer to `SGPCC_12_IMAGE_PROMPTS.md` to create each one.

## Contact workflow

The quote form validates client-side and prepares a WhatsApp message. It does **not** send/store a lead in the backend. A `mailto:` fallback is included and the `/api/quote` route remains an unconfigured API stub.

## Icon/manifest assets

All favicon, Apple touch and manifest icons plus the 1200×630 Open Graph image are generated from the provided logo and included in `public/`. Do not change the official UltraTech logo assets.

## Remaining launch work

- Re-run build, browser tests and Lighthouse on the deployment target; local scores do not guarantee real-user performance.
- Supply original SGPCC project photos and confirmed product specifications.
- Obtain client permission before activating testimonials and rating markup.
- Add verified webmaster verification token.
- Verify map coordinate accuracy if changes are desired. The existing coordinate values were not altered in this redesign.

## Browser, performance and SEO checks

Google Chrome must be installed. The browser suite uses the installed Chrome channel, so no Playwright browser download is needed. Keep the development server on port 3001 for interactive work. For production measurements, use separate terminals:

```powershell
npm.cmd run build
npm.cmd run prod -- --port 3002
```

Then run the checks (PowerShell):

```powershell
$env:QA_BASE_URL='http://localhost:3002'
npm.cmd run qa:browser
npm.cmd run qa:lighthouse
```

Run Lighthouse separately from builds and browser tests to reduce CPU contention. It audits the homepage, flooring, cement service and Bhiwadi location templates with the default simulated mobile settings. Set QA_LIGHTHOUSE_ROUTES to a comma-separated list of paths to change coverage. Reports are saved in artifacts/audit/ (HTML and JSON); the Playwright report is in playwright-report/. Generated reports are ignored by Git. The 51 browser checks cover all 16 sitemap pages on mobile/desktop, accessibility on four templates, navigation at 320?1440px, quotation validation and a stubbed WhatsApp draft, FAQs, gallery dismissal, carousel controls, map failure recovery, metadata, sitemap, robots and manifest icons. No enquiry is sent during tests.

Chrome DevTools MCP 1.16.0 was added to the local Codex host configuration as chrome-devtools using the Windows cmd.exe /c npx.cmd launcher, a 60-second startup timeout, headless Chrome, an isolated browser profile, and disabled usage statistics/CrUX lookups. Check it with codex mcp get chrome-devtools. Restart the Codex extension or desktop client to load the newly registered server into its tool list. The configuration lives outside this repository. Official setup references: https://learn.chatgpt.com/docs/extend/mcp?surface=cli and https://github.com/ChromeDevTools/chrome-devtools-mcp.
