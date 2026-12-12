# SGPCC visual identity and QA notes

## Local Chrome review ? 12 December 2026

Reviewed all 16 sitemap URLs in Chrome at 390px and 1440px, with additional menu checks at 320, 390, 768, 1024 and 1440px. Manually reviewed 320px homepage, UltraTech and quotation-form screenshots. The development server on port 3001 was preserved; Lighthouse used a separate optimized production server on port 3002.

### Changes

- Location-page quote links now target the current page's form.
- Mobile navigation overlays the page, scrolls within the viewport and leaves the fixed contact actions accessible. Existing outside-click/Escape dismissal, icons and transitions remain covered.
- Quotation fields have unique labels, required-state announcements, linked error messages, length limits and stricter phone/service validation. Editing a prepared draft clears the stale handoff state. WhatsApp/email fallback instructions use customer-facing wording.
- Gallery closes on the backdrop or Escape, restores focus, supports arrow keys and scrolls in short viewports.
- Service pages show useful enquiry guidance instead of an internal TODO, and prioritize their hero image.
- Service/location social cards include explicit images. Theme color uses the Next viewport export. Manifest icon paths use the tracked Icons folder's exact casing; this fixes production 404s masked by Windows development mode.
- Hero copy is server-rendered immediately; decorative floating badges use CSS. Counters render consistent initial values for reduced-motion hydration.
- Repaired lint with the native Next flat configuration and a compatible ESLint 9 dependency. Fixed exposed entity/effect errors without suppressing the rules.

### Verification

- Production build, TypeScript, lint, static/icon checks and git diff whitespace checks: PASS.
- Browser suite: all 51 cases validated. The initial full production run passed 43; all eight remaining cases passed after the counter correction and test-locator corrections. Test changes normalized canonical URL syntax, checked mobile-only controls at mobile widths and matched the service label including its required marker. The final rerun is in playwright-report/.
- Eight automated WCAG A/AA accessibility scans across four page templates and two widths: no violations detected. This is automated coverage, not a complete accessibility certification.
- Initial route sweep: no JavaScript exceptions, broken same-page anchors, duplicate IDs, failed loaded images or horizontal page o`verflow.
- WhatsApp was stubbed in the form test; no enquiry was sent. Map tile failures were simulated and the directions fallback remained available.

### Lighthouse mobile results

| Route | Performance | Accessibility | Best practices | SEO | LCP | Blocking time |
|---|---:|---:|---:|---:|---:|---:|
| / | 82 | 100 | 100 | 100 | 1.2 s | 700 ms |
| /epoxy-pu-uncrete-flooring | 83 | 100 | 100 | 100 | 1.3 s | 690 ms |
| /services/cement-rmc | 78 | 100 | 100 | 100 | 2.2 s | 910 ms |
| /locations/bhiwadi | 81 | 100 | 100 | 100 | 1.0 s | 810 ms |

All four final runs had zero cumulative layout shift and no Lighthouse run warnings. Reports use default Lighthouse simulated mobile settings and were run sequentially after browser tests/builds finished. Scores depend on local machine load and do not measure real-user Core Web Vitals or establish Google indexing/rankings. The exploratory baseline was recorded during other checks and is not a controlled before/after comparison.

HTML/JSON reports and screenshots are in artifacts/audit/. Re-run with npm run qa:lighthouse; use QA_BASE_URL for the production address. The remaining performance opportunity is reducing startup JavaScript (approximately 134?146 KiB of estimated unused code) and hydration work. Shared form validation and animation bundles are candidates for measured deferred loading; Lighthouse also flags framework legacy polyfills.

### Chrome MCP

Chrome DevTools MCP 1.16.0 is registered globally on this Codex host with the documented Windows cmd.exe /c npx.cmd launcher, Windows environment paths, a 60-second startup timeout and 120-second tool timeout. It uses an isolated headless Chrome profile and disables usage statistics and CrUX lookups. A real MCP handshake, 37 discovered tools, local-page opening and performance trace were verified using the registered Windows launcher. The unthrottled desktop trace reported LCP 1,553 ms and CLS 0.00; it is separate from the simulated mobile Lighthouse measurements. The raw trace and MCP result are saved in artifacts/audit/chrome-trace.json.gz and artifacts/audit/mcp-performance.json. Restart the Codex extension/desktop client to load it into the client's tool list. Configuration is outside the repository; verify with codex mcp get chrome-devtools.

References: [Codex MCP setup](https://learn.chatgpt.com/docs/extend/mcp?surface=cli), [Chrome DevTools Windows setup](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md#codex).

### Remaining launch work

The dependency audit also found existing critical/high advisories, including the pinned Next.js version and its dependencies. The dependency install still reported 12 advisories (7 moderate, 3 high, 2 critical) after the lint compatibility repair. These were recorded in artifacts/audit/dependency-findings.json; re-run npm audit for current details. A tested framework/dependency upgrade remains separate from these UI/SEO corrections. Search Console verification, verified business claims, exact map coordinates and genuine project imagery still require the underlying business evidence.

---


## Literature revisions ? 20 October 2026

Implemented the six-page literature revision in `src/`: title-case header tagline, three coloured statistics cards, ten prioritised service categories, clickable brand logos and the requested dealer/distributor heading, revised connected process cards and quote CTA, Manrope headings with Source Sans 3 body text, twelve supplied FAQs, updated locations heading, a major service areas section and four distinct location pages with canonical metadata and sitemap entries. Existing insulation and flooring routes remain available.

Restored the UltraTech yellow-gradient design from the reference supplied in chat, using the existing Embla library for autoplay, previous/next controls and pagination. Autoplay pauses for interaction and respects reduced motion.

Validation completed:
- `npm run build`: PASS, including all service and location routes.
- `npm run qa:static`: PASS, including favicon checks. Updated the service-count expectation and whitespace-sensitive checks in the existing QA script.
- Production browser checks in Chrome: PASS for service order, twelve FAQs and expansion, brand links, carousel arrows/dots/autoplay, reduced-motion behaviour, mobile menu/Escape, location responses/canonical URLs/JSON-LD, new service routes, retained insulation route and sitemap entries.
- Homepage overflow checks: PASS at 360, 390, 768, 1024 and 1440px. Reviewed mobile UltraTech and desktop FAQ screenshots. No browser runtime errors in the final interaction run.
- `npm run lint`: BLOCKED by the pre-existing FlatCompat configuration (circular config serialization). A separate run with the native Next flat config also encountered the installed ESLint/parser incompatibility (`scopeManager.addGlobals is not a function`). Lint is not claimed as passed.

The historical checklist below records broader launch work; browser checks above do not imply a Lighthouse audit, verified map coordinates or verified business authorisations.


## Contact and map revision ? 20 October 2026

Removed the public map TODO. All four office cards now provide address-based Google Maps directions, with semantic addresses, accessible contact links and an expanded/collapsed map control. The overview retains the original approximate coordinates and explicitly describes them as city locations; exact office coordinates have not been verified. Navigation uses full postal addresses instead of overview coordinates.

The Leaflet map now uses circle markers without external icon downloads, validates coordinate ranges, constructs popup content with DOM text nodes, supports keyboard activation, cleans up on hide/unmount, resizes with its container and displays a useful message when loading or map tiles fail.

Validation: production build PASS; browser checks PASS for all four directions URLs, address cards, 360/768/1440px contact layouts, map loading, keyboard popups, hide/reopen, simulated tile failure and continuing availability of directions links. No browser runtime errors observed. Google Maps URL reference: https://developers.google.com/maps/documentation/urls/get-started#directions.

## Sampling method
512 × 512 PNG supplied by user. Measured RGB values using Pillow, FASTOCTREE cluster quantisation, with direct sampled pixel spot checks. Original extracted clusters: Indigo #444791; maroon #A1282F; crimson #EF2832; magenta #C82668; orange #FCA512; amber #FEC269; bright yellow #FCEC0B; lime #9BD424; green #11AA34; teal #32B088; sky blue #0C9AD3; royal blue #066EAF. Theme ink #22254E is a deliberately darkened derivative of sampled logo indigo, not an exact logo pixel.

## Contrast tokens (WCAG AA for regular text: 4.5:1)
| Foreground | Background | Ratio | Regular text |
|---|---|---:|---|
| ink #22254E | cream #FBFAF7 | 13.95:1 | PASS |
| ink #22254E | white #FFFFFF | 14.56:1 | PASS |
| slate #526073 | cream #FBFAF7 | 6.13:1 | PASS |
| maroon #A1282F | cream #FBFAF7 | 7.03:1 | PASS |
| white #FFFFFF | ink #22254E | 14.56:1 | PASS |
| ink #22254E | yellow #F6C100 | 8.70:1 | PASS |
| ink #22254E | wa #25D366 | 7.34:1 | PASS |
| white #FFFFFF | deepwa #075E54 | 7.67:1 | PASS |
| white #FFFFFF | wa #25D366 | 1.98:1 | FAIL |
| white #FFFFFF | ultra_navy #162C65 | 13.27:1 | PASS |
| ultra_navy #162C65 | ultra_yellow #FFE100 | 10.13:1 | PASS |
| white #FFFFFF | success #17633C | 7.28:1 | PASS |
| white #FFFFFF | error #A62232 | 7.25:1 | PASS |





White on WhatsApp green fails (1.98:1). UI uses dark indigo labels on the green button and places the official white WhatsApp glyph over a small dark-green #075E54 circle. The logo itself is an image and is not subject to ordinary text contrast rules.

## Approximate UltraTech partner-section colours
Yellow #FFE100 and dark blue #162C65 are design approximations based on the official brand’s yellow/dark-blue visual treatment, *not* official published RGB specifications. UltraTech logo and photography are existing local assets, not recreated. Official reference: https://www.ultratechcement.com/corporate/media/press-kit and https://www.ultratechcement.com/content/dam/ultratechcementwebsite/pdf/media/press-kit/ultratech-name-and-logo-usage-guidelines.pdf.

## Type scale
Manrope headings; Source Sans 3 body; Noto Sans Devanagari for Hindi. Fonts load through Next font with swap. Display clamp(2.65rem,5.5vw,5rem), H1 clamp(2.25rem,4.6vw,4.25rem), H2 clamp(1.85rem,3.2vw,3rem), H3 clamp(1.35rem,2vw,1.75rem), H4 clamp(1.125rem,1.5vw,1.375rem); body 1rem, small .875rem, overline .75rem.

## Manual browser QA, not yet tested
- [ ] `npm install`; `npm run build`; `npm run lint`.
- [ ] Audit layouts and overflow at 360/390/768/1024/1440px; target touch area 44px.
- [ ] Test mobile keyboard navigation, focus order, FAQ and Services accordion, close on Escape.
- [ ] Review image fallback by temporarily renaming one generated WebP, then restore it. Replace conceptual illustrations with approved original project photos or AI-rendered images when available.
- [ ] Test Windows/Android/iOS favicon, manifest and app icons.
- [ ] Run Lighthouse Mobile Performance, Accessibility, SEO and Best Practices, target 90+ (not guaranteed).
- [ ] Validate all contact numbers and GSTINs, preserve existing map coordinates exactly.
- [ ] Verify users understand that WhatsApp draft is not delivered until they click Send.
- [ ] Review Search Console rich-results and schema for review validity. No fabricated review markup.
- [ ] Validate real authorizations, original UltraTech imagery usage and project photos before production.

## Remaining facts to supply
[TODO: Verified response-time commitment], [TODO: real testimonials and consent], [TODO: genuine project photos], [TODO: technical product data and site-specific availability], [TODO: exact map coordinates if company wishes to update existing markers].

## Deployment notes
1. Replace prior project folder with ZIP contents; keep `.env` if used, not included.
2. `npm install` and `npm run dev` (port 3001) then verify locally.
3. Twelve code-generated conceptual WebP illustrations are included at public/images/generated. If a file is removed, the client image component automatically falls back to a source SVG illustration. Replace these with genuine photos or generated renders when approved.
4. The quote form opens WhatsApp and provides mailto fallback; `/api/quote` remains an unconfigured API stub and does not receive leads.
5. Original site data is preserved in `src/content/site.config.js`; do not change office coordinates without user confirmation.
6. `src/lib/services.ts` and `src/lib/images.ts` own service names and image paths.
7. No external stock image CDN or `remotePatterns` is needed for local image files.