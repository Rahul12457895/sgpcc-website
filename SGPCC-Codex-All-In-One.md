# SGPCC website upgrade: instructions for Codex

Website: https://www.sgpcc.in (live)
Goal: turn the site into a bulk building-materials supplier site for factories, contractors, builders and EPC companies across India, with complete product ranges and useful industrial-area pages.
Audit date: 15 December 2026

## HOW THE OWNER USES THIS FILE

1. Put this one file in the main folder of the website project. The missing-products list is included at the end.
2. Fill in what you know in section 1. Blanks are fine; work continues without them.
3. Paste this into Codex:

> Read SGPCC-Codex-All-In-One.md completely, including the product list in Appendix A. First save Appendix A as SGPCC-Missing-Products.csv. Use ONE-DAY FULL-SITE MODE. Work on the whole website: every brand, every existing product, every category, every supply page, and the new India, state and bulk landing pages. Work on a new branch. Do not stop after one product, brand or phase. Do not deploy or push. Save progress in PROGRESS.md and continue until every row is done or listed in MISSING-DATA.md.

4. If Codex stops early, paste: "Read PROGRESS.md and continue from the next unfinished row. Do not redo finished work. Do not deploy."
5. At the end, check the preview on a phone and computer. Publish only after that.

---

## ONE-DAY FULL-SITE MODE

Breadth first: upgrade the whole site before perfecting any single page. Never spend the day on one product or brand.

| Order | Work | Finished when |
|---|---|---|
| 1 | Phase 0 check, written to PROGRESS.md | Build works and data files are known |
| 2 | Phase 1 shared changes: bulk message, quote form, titles, canonicals, sitemap | They work on every page type |
| 3 | Phase 2 template | All 273 existing product pages use it |
| 4 | Landing pages from Phase 5 | India, state and national bulk pages are ready |
| 5 | First product pass, ALL 25 brands | Every existing product has been checked once against its official source |
| 6 | Second product pass, ALL 25 brands | Missing products are added where an official source exists |
| 7 | Phase 6 final check | Build passes and the owner report is ready |

- Do not wait for approval between phases. The owner reviews once, before publishing.
- Stop early only if the build is broken and cannot be fixed, or an action could delete data or affect the live site.
- In PROGRESS.md keep one row for each brand: existing products, checked, improved, added, missing data.
- Spend at most a few minutes on a product with no accessible official source. Log it and move on.
- Run the build after each brand and commit locally, so work is never lost.
- Speed never permits invented data. A missing fact goes to MISSING-DATA.md.

Brand order: UltraTech, Sika, Fosroc, Pidilite, STP, MC-Bauchemie, CIPY, Flowcrete, Bekaert, SGPCC Plywood, Tata Tiscon, JSW, Jindal Panther, Kamdhenu, Rathi, Rapid, Prime Gold, GSPL, Kalika Steel, Mapei, MYK Laticrete, Supreme, Kryton, Finolex, Birla White.

---

## 1. OWNER DETAILS (fill in; leave blank if unknown)

| Detail | Answer |
|---|---|
| Minimum order: cement | |
| Minimum order: TMT steel | |
| Minimum order: shuttering plywood | |
| Minimum order: construction chemicals | |
| Minimum order: other products | |
| Payment terms | |
| Usual dispatch time | |
| States where UltraTech dealership allows sales | |
| Brands with a current dealer certificate | |
| Correct start year (website says 1999; Google information says 2016) | |
| Gurugram, Delhi, Pune: staffed office or only a registered address? (Gurugram: owner says no staff) | |
| Three completed bulk orders: product, quantity, city, client permission yes/no | |
| Plywood: film GSM, sheet weight, reuses, core wood, IS certificate | |
| Top 20 best-selling products (Sika Chapdur is one) | |

---

## 2. RULES FOR CODEX

1. Work on a new git branch. Do not push, merge or deploy. The owner publishes.
2. Inspect the existing framework, data files and components first. Reuse them. Do not rebuild the site or add a new framework.
3. Keep every existing URL working. If a URL must change, add a permanent redirect.
4. Never invent specifications, prices, stock, delivery times, minimum orders, projects, reviews, ratings, certificates or dealership claims.
5. If a fact is missing, leave that row out of the public page and add it to `MISSING-DATA.md`. Never show "TBD", "N/A" or blank rows to visitors.
6. Technical facts must come from the manufacturer's official INDIA website or India data sheet. IndiaMART, Justdial, other dealers and other countries' data sheets are not valid sources.
7. Save the source URL and date checked for every product.
8. Write original text. Do not copy manufacturer paragraphs. Link to the official data sheet instead of re-hosting it.
9. Do not download manufacturer photos or logos unless the owner confirms permission. Use existing images or a neutral category image.
10. A manufacturer listing a product does not prove SGPCC supplies it. Mark new products "Availability confirmed on enquiry".
11. If you cannot open an official website, say so and list the product in `MISSING-DATA.md`. Do not fill it from memory.

---

## 3. WHAT THE AUDIT FOUND

- Sitemap: 336 URLs, including 273 products, 25 brands, 14 categories, 17 supply pages and 4 location pages.
- Sika: 26 products, but **0 in Industrial Flooring and 0 in Admixtures**. Sika Chapdur is missing.
- Fosroc: only 7 products. Its official buildings page names far more.
- These brand pages have **no individual product pages in the sitemap**: Rathi, Rapid, Prime Gold, GSPL, Kalika Steel, SGPCC Group Plywood.
- STP and MC-Bauchemie pages are mostly product groups, not individual products.
- Product pages can be very thin. UltraTech OPC 53 has one sentence, three uses, no specifications, no data sheet, no FAQ and no bulk-order details.
- That product's title says "Buy at Dealer Price", but no price is shown.
- Shuttering plywood shows one listing, with no GSM, weight, standard or minimum order.
- Manesar supply page: UltraTech appears only in the brand list and footer. No delivery, minimum-order or project information.
- `sgpcc.in` and `www.sgpcc.in` may both be in Google with different titles. Check redirects and canonicals.

---

## PHASE 0: INSPECT AND PLAN (no changes)

Report:
1. Framework, routing, hosting configuration, and where products, brands and locations are stored.
2. Whether `sgpcc.in`, `www.sgpcc.in`, `http` and `https` all end at one address in one redirect.
3. Canonical tags, robots.txt, sitemap, duplicate titles, missing descriptions and broken links.
4. Structured data already present.
5. Whether `/supply/[city]` and `/locations/[city]` repeat each other.
6. Build, lint and test commands, and whether they pass now.
7. A file-by-file plan for Phases 1 to 6.

Write this to PROGRESS.md and continue to Phase 1.

---

## PHASE 1: TECHNICAL FIXES AND BULK-SUPPLY MESSAGE

### Technical
- Use `https://www.sgpcc.in` as the main address, unless Phase 0 finds a strong reason not to. Redirect every other version permanently.
- Give each indexable page a self-referencing canonical, unique title, unique description and one H1.
- Put only canonical, indexable, working pages in the sitemap.
- Render main content in the initial HTML, including products hidden behind "Show all". Use real links to product pages.
- Add BreadcrumbList and Organization structured data using visible, true information.
- Do not add Product price, rating, review or stock markup unless real values are visible on the page.
- Compress images, set width and height, and lazy-load images below the first screen.

### Bulk message on every page
Add one reusable component near the top of home, brand, category, product and supply pages:

- Heading: **Bulk supply for projects across India**
- Text: "For factories, contractors, builders and EPC companies. Share your product, quantity and site location for a project quote with GST invoice."
- Show the minimum order only if section 1 has it.
- Buttons: **Get bulk quote** and **WhatsApp sales**
- Do not repeat this block several times on one page.

### Bulk quote form
Fields: name, company, phone, email (optional), product/brand, quantity and unit, delivery city and PIN code, required date, BOQ upload (optional), message.

- Pre-fill the product or city from the current page.
- Use the project's existing form or email service. If none exists, build a WhatsApp message from the fields and ask the owner before adding a paid service. In that case, leave out the file upload.
- If uploads are supported: validate on the server, limit file type and size, and never make uploaded files public.
- Add spam protection, a clear success message and a clear error message.
- If analytics exists, track form submissions, phone clicks and WhatsApp clicks without sending personal details.

### Correct claims
- Replace "Buy at Dealer Price" with "Bulk Supply & Project Quote".
- Show "Authorised dealer" only for brands confirmed in section 1. List the unconfirmed ones for the owner; do not silently change them.
- Do not call a place an office or branch if section 1 says it is unstaffed. Use "We supply to Gurugram".
- Use one consistent business start year.

---

## PHASE 2: PRODUCT PAGE TEMPLATE

Extend the existing product data structure, adapting names to the codebase:

```ts
type ProductContent = {
  slug: string;
  name: string;
  brand: string;
  categories: string[];
  summary: string;
  uses: string[];
  benefits?: string[];
  specifications?: { label: string; value: string; testMethod?: string }[];
  packaging?: string[];
  coverage?: { condition: string; value: string }[];
  applicationSteps?: string[];
  limitations?: string[];
  storage?: string;
  bulkOrder?: { minimum?: string; dispatch?: string };
  faqs?: { question: string; answer: string }[];
  relatedProducts?: string[];
  officialSourceUrl: string;
  datasheetUrl?: string;
  sourceCheckedOn: string;
  status: "draft" | "ready";
};
```

Page order:
1. Breadcrumb, product name, brand and short answer to "What is it used for?"
2. Bulk quote buttons
3. Uses
4. Specification table
5. Packaging and coverage
6. Basic application steps and limitations
7. What to send for a bulk quote
8. Official data sheet link
9. Two to four genuinely useful FAQs
10. Related products

Title pattern: `[Product] Bulk Supplier in India | SGPCC`

Only `ready` pages can be indexed or enter the sitemap. A page is ready when it has an official source, an original summary, real uses, and at least three product-specific facts. New pages that fail this stay unpublished.

**Existing thin pages:** keep them live and improve them. Do not noindex or delete them in bulk. Give the owner a list first.

---

## PHASE 3: ADD SIKA CHAPDUR FIRST

Use this as the model for all other products.

- URL: `/products/sika-chapdur-in`
- Brand: Sika
- Category: Industrial Flooring
- Title: `Sika Chapdur Floor Hardener Bulk Supplier in India | SGPCC`
- H1: `Sika Chapdur (IN) Floor Hardener`
- Description: `Bulk Sika Chapdur (IN) non-metallic dry shake floor hardener in 30 kg bags for warehouses, factories and parking areas. Request a project quote from SGPCC.`
- Official source: https://ind.sika.com/dam/dms/in01/p/sika_chapdur_in_.pdf (July 2020, version 02.01; check whether a newer India version exists)

**Summary:** Sika Chapdur (IN) is a ready-to-use, non-metallic floor hardener. It is spread over fresh concrete and trowelled in to make a harder, more wear-resistant and less dusty floor.

**Uses:** warehouses, factories, parking areas, garages and service stations, shopping malls, public areas.

| Specification | Value |
|---|---|
| Type | Non-metallic mineral dry shake floor hardener |
| Packaging | 30 kg bag |
| Colour | Natural concrete grey |
| Bulk density | 1.5 ± 0.1 kg/L at 27 °C |
| Compressive strength | At least 70 N/mm² (IS 4031 Part 6) |
| Abrasion resistance | About 1.70 mm wear loss (IS 1237) |
| Surface hardness | 8 to 9 Mohs (IS 13630 Part 13) |
| Application temperature | +5 °C to +35 °C |
| Shelf life | 12 months from production, in sealed original packaging |

| Duty | Consumption | Approximate 30 kg bags for 1,000 m² |
|---|---|---|
| Light | 3.5 to 4.0 kg/m² | 117 to 134 |
| Medium | 4.5 to 5.0 kg/m² | 150 to 167 |
| Heavy | 5.5 to 6.0 kg/m² | 184 to 200 |

Note under the table: "Bag counts are calculated from the data sheet consumption and rounded up, without wastage. Confirm the rate with your project engineer."

**Application overview**
1. Let surface bleed water evaporate, or remove it.
2. Spread about 60% evenly and work it in.
3. Spread the remaining 40% and work it in.
4. Finish with a hand or power trowel.
5. Cure immediately after finishing.

**Limitations:** for experienced professionals; not for air-entrained concrete; do not add water to the treated surface; do not apply in strong wind; slight colour variation is normal.

**For a bulk quote, send:** floor area in m², duty level, city, required date and concrete pour schedule.

**FAQs**
- *How many bags are needed for 1,000 m²?* About 150 to 167 bags for medium duty at 4.5 to 5.0 kg/m², before wastage.
- *Can it be used on an old concrete floor?* It is a dry shake product for fresh concrete. For an existing floor, ask for a suitable repair or coating system.

**Optional calculator:** area × selected consumption ÷ 30, rounded up. Show the minimum and maximum, and state that wastage is excluded.

Link this page from the Sika, Industrial Flooring and relevant supply pages.

Use this page as the pattern and continue directly with all brands.

---

## PHASE 4: COMPLETE THE PRODUCT RANGES

**Save Appendix A (end of this file) as `SGPCC-Missing-Products.csv` and start from it.** It has 237 missing products already found: Sika 71, Fosroc 141, UltraTech 22, Bekaert 3. Process every row, update its status, then find missing products for the other brands and add them to the same file. This list is not the full range of any brand: also check the Sika waterproofing, joint sealing, roofing, tile, concrete protection, strengthening, curing, car-park, ESD and wet-area pages.

For EVERY new and existing product, open its official data sheet and fill every field that the source provides:
what it is; uses; benefits; type/base; colour; pack size; density; strength and other test results with test method; thickness; mixing ratio; consumption/coverage; application temperature; pot life and curing time; application steps; limitations and safety; storage; shelf life; relevant IS/EN/ASTM standard; official data sheet link; bulk enquiry details.
For steel: grade, diameters, length, weight per metre, standard and bundle details. For pipes: size, pressure class and standard. For cement: type, IS standard, pack size, strength and setting time. For plywood: size, thickness, film GSM, core, weight and reuses.
Skip fields that do not apply or have no official value. Never copy one product's values to another.


Work brand by brand. Extend the supplied CSV so it also records: brand, official product name, category, official URL, data sheet URL, already on site (yes/no), discontinued/renamed, supply confirmed by owner, status.

Cover all 25 brands today, in the brand order above. Within each brand, do best-selling products first. Commit after each brand. Priority A, B and C below give starting points; they do not mean later brands can be skipped.

### Priority A: Sika
Starting points:
- Flooring: https://ind.sika.com/en/construction/flooring.html
- Grouting and anchoring: https://ind.sika.com/en/construction/grouting-anchoring.html
- Admixtures: https://ind.sika.com/en/construction/concrete-technologyadmixtures.html
- Waterproofing: https://ind.sika.com/en/construction/waterproofing-systems.html
- Joint sealing: https://ind.sika.com/en/construction/joint-sealing.html
- Concrete repair: https://ind.sika.com/en/construction/concrete-repair.html
- Structural strengthening: https://ind.sika.com/en/construction/structural-strengthening.html
- Data sheet index: https://ind.sika.com/en/documents-resources/pds.html

Official India sources already found for:
- Sika Chapdur (IN)
- Sikafloor SynTop-410 and Sikafloor QuartzTop-100 (dry shake hardeners)
- Sikafloor-80 EpoCem Primer, Sikafloor-81 EpoCem, Sikafloor-82 EpoCem
- Sikafloor-305 W, Sikafloor-330
- Sika FloorJoint XS, Sika FloorJoint EX A

Check current India names and data sheets for these ranges: SikaGrout, Sikadur, Sika AnchorFix, Sika ViscoCrete, Sikament, SikaRapid, SikaPaver, Sigunit, Sikafloor, SikaCeram, Sikalastic, Sikagard, Sika MonoTop, SikaWrap, Sika CarboDur. Some are ranges, not single products. Do not publish a range name as a product.

### Priority A: Fosroc
Source: https://www.fosroc.com/sectors/buildings-2 (confirm India availability for each)

| Category | Candidates missing from the site |
|---|---|
| Grouts | Conbextra GP1, Conbextra EP10, EP10M, EP10 LV |
| Repair | Renderoc S2, HB2, SP40, HS Xtra, RG, RGS, RGL, LA Xtra, CF, FC, CS, Plug |
| Anchoring | Lokfix, Lokfix S (FS), E35S, E55S, E75 |
| Admixtures | Conplast SP430, SP430G8, SP500, SP600, P211, Auramix 200, 300, 402, 403, 500 |
| Curing and release | Concure WB Clear, WB White, WB Standard, Reebol, Reebol Emulsion |
| Waterproofing | Brushbond RFX, Brushbond TGP, Nitoproof 600PF, Proofex Torchseal, Proofex Engage, Nitocote CM210 |
| Bonding | Nitobond EP, Nitobond AR |
| Sealants | Nitoseal PU40, Thioflex 600 |
| Flooring and car parks | Nitoflor FC150, Nitoflor TF5000, Trafficguard UR100, UR150 |
| Tile | Nitotile GP, GPX, MPA, GTA |

### Priority A: UltraTech
Check the 18 current pages against https://www.ultratechcement.com. Add specifications to all cement pages. Check the Building Solutions range for tile adhesive, grout, waterproofing, repair and block-jointing products. Show sales areas only if section 1 confirms them.

### Priority B: expand
- **Pidilite:** Dr. Fixit and Roff. Existing: 14 pages. Check waterproofing, grouts, repair, sealants, admixtures, flooring and tile products.
- **STP:** replace generic groups with real products where data sheets exist. Check ShaliPlast, ShaliGrout, ShaliBond, ShaliSeal, ShaliFloor and Super Thermolay.
- **MC-Bauchemie:** replace 10 generic groups with confirmed India products, keeping the old URLs as useful group pages.
- **CIPY:** check epoxy, PU, anti-static, car-park, waterproofing and floor-hardener products. Existing: 6 pages.
- **Flowcrete:** add real systems under the 10 existing groups.
- **Bekaert:** check Dramix grades and their data sheets.

### Priority B: steel and plywood
- Rathi, Rapid, Prime Gold, GSPL, Kalika: create product pages only with confirmed grade, sizes and manufacturer source.
- Tata Tiscon, JSW, Jindal Panther, Kamdhenu: add grade, diameters, standard, bundle details and weight information where officially published.
- SGPCC Group Plywood: create separate 12 mm and 18 mm details using section 1. No IS claim without a certificate.

### Priority C: check for gaps
Mapei (56), MYK Laticrete (45), Supreme (25), Kryton (13), Finolex (8), Birla White (5). Improve current thin pages before adding more.

Exclude products that are not for building or construction, consumer-only items, discontinued products and products sold only outside India.

---

## PHASE 5: INDUSTRIAL AREAS ACROSS INDIA

Do **not** generate brand × product × city pages. Google treats many similar pages made mainly for rankings as spam.

### 5A. One all-India page
Create `/industrial-supply-india`:
- H1: `Bulk Building Materials Supply to Industrial Areas Across India`
- Explain products, order process, quote requirements and freight confirmation.
- Show every region and industrial area below as searchable text.
- Link an area only when it has a ready page.

### 5B. State landing pages (build all of these)

Every industrial area in 5C must appear in visible text on its state page, so SGPCC is clearly connected with each area.

| URL | H1 |
|---|---|
| `/supply/state/rajasthan` | Bulk Building Materials Supplier in Rajasthan |
| `/supply/state/haryana` | Bulk Building Materials Supplier in Haryana |
| `/supply/state/delhi-uttar-pradesh` | Bulk Building Materials Supplier in Delhi and Uttar Pradesh |
| `/supply/state/punjab-himachal-uttarakhand` | Bulk Building Materials Supplier in Punjab, Himachal and Uttarakhand |
| `/supply/state/gujarat` | Bulk Building Materials Supplier in Gujarat |
| `/supply/state/maharashtra-goa` | Bulk Building Materials Supplier in Maharashtra and Goa |
| `/supply/state/madhya-pradesh-chhattisgarh` | Bulk Building Materials Supplier in Madhya Pradesh and Chhattisgarh |
| `/supply/state/tamil-nadu-kerala` | Bulk Building Materials Supplier in Tamil Nadu and Kerala |
| `/supply/state/karnataka` | Bulk Building Materials Supplier in Karnataka |
| `/supply/state/telangana-andhra-pradesh` | Bulk Building Materials Supplier in Telangana and Andhra Pradesh |
| `/supply/state/east-northeast-india` | Bulk Building Materials Supplier in East and Northeast India |

Each page needs:
- a short, original introduction about buying materials for that state's industrial areas
- every area from 5C, with the main industries there when checked against a state industrial corporation or government source
- suitable product categories for those industries, with the reason
- how freight, unloading and delivery are confirmed, without invented times
- which GST details a buyer should send
- a bulk quote form with the state filled in
- links to ready area pages, products and real projects

Do not swap only the state name. If two pages read the same after removing place names, rewrite them.
Do not state or imply UltraTech sales coverage in a state until section 1 confirms it.

### 5C. Area list

| State/region | Areas |
|---|---|
| Rajasthan | Bhiwadi, Chopanki, Khushkhera, Tapukara, Neemrana, Behror, Alwar, Jaipur, Kota, Jodhpur |
| Haryana | IMT Manesar, Gurugram, Bawal, Dharuhera, Rewari, Faridabad, Bahadurgarh, Kundli, Sonipat, Panipat |
| Delhi and UP | Delhi, Noida, Greater Noida, Ghaziabad, Kanpur, Lucknow |
| Punjab, HP, Uttarakhand | Ludhiana, Baddi, Haridwar, Rudrapur |
| Gujarat | Ahmedabad, Sanand, Vadodara, Halol, Bharuch, Dahej, Ankleshwar, Surat, Vapi, Rajkot, Mundra |
| Maharashtra and Goa | Pune, Chakan, Talegaon, Ranjangaon, Pimpri-Chinchwad, Mumbai, Navi Mumbai, Bhiwandi, Nashik, Waluj, Nagpur, Goa |
| Madhya Pradesh and Chhattisgarh | Indore, Pithampur, Bhopal, Mandideep, Raipur |
| Tamil Nadu and Kerala | Chennai, Sriperumbudur, Oragadam, Hosur, Coimbatore, Kochi |
| Karnataka | Bengaluru, Peenya, Bidadi, Narasapura |
| Telangana and Andhra Pradesh | Hyderabad, Patancheru, Sri City, Visakhapatnam |
| East and Northeast | Kolkata, Haldia, Jamshedpur, Bhubaneswar, Guwahati |

The owner must remove any area SGPCC cannot really supply.

### 5D. Area page publishing rule
Keep the 17 current `/supply/` URLs and improve them. Publish a new area page only when it has at least two of these:
- a real completed supply or project
- confirmed minimum order or dispatch time for that area
- original photos from a local delivery
- confirmed local products or restrictions
- genuinely useful local ordering information

Other areas appear on their state page and the all-India page. Prepare a draft data entry for each, so the page can go live as soon as the owner adds real details. Do not create hidden or indexed placeholder pages. Never claim an office, warehouse or past project without proof.

### 5E. Priority pages
1. **Bhiwadi:** cement, RMC, TMT, shuttering plywood and construction chemicals.
2. **Manesar:** add an UltraTech cement section and industrial-flooring section, including Sika Chapdur.
3. **Neemrana, Chakan and Pune:** industrial flooring, grouts and repair.
4. **Other current supply pages:** replace generic text as real information arrives.

Manesar cement section:
- Heading: `Bulk UltraTech Cement Supply for Manesar Projects`
- Text: "SGPCC takes bulk UltraTech cement enquiries for factories, warehouses and contractors in Manesar. Share the cement type, quantity, site PIN code and unloading details for a quote with GST invoice."

### 5F. National bulk pages
Improve the existing category page when it targets the same search. Do not make a competing duplicate. Targets:
- Bulk cement supplier in India
- Bulk TMT steel supplier in India
- Film-faced shuttering plywood supplier in India
- Construction chemicals supplier in India
- Industrial flooring materials supplier in India
- Waterproofing materials supplier for projects

---

## PHASE 6: PROJECTS, LINKS AND FINAL CHECK

### Projects
Build a projects section from section 1 only: material, quantity, city, project type, challenge, original photos. Use client names and logos only with permission. Do not publish an empty projects page.

### Internal links
- Brand → products → category
- Product → related products and relevant area pages
- Area → main products and real projects
- Use natural link text, not repeated city keyword lists.

### Final checks
- Build, lint and tests pass.
- No broken links, duplicate slugs, duplicate titles or missing canonicals.
- Sitemap has no redirected, noindexed, draft or 404 URLs.
- Every published specification matches its official source.
- Quote form success and error states work; do not send test enquiries to real customers.
- Test at 360 px, 768 px and desktop widths.
- Check keyboard use, form labels and colour contrast.

Give the owner:
1. Changed-files summary
2. `SGPCC-Missing-Products.csv` with final statuses
3. `MISSING-DATA.md`
4. Preview instructions
5. List of claims needing owner approval

Do not deploy.

---

## 4. OWNER'S WORK AFTER PUBLISHING

- [ ] Submit the sitemap in Google Search Console.
- [ ] Request indexing for home, Sika Chapdur, UltraTech, plywood, Bhiwadi and Manesar.
- [ ] Add Sika Chapdur, UltraTech cement and shuttering plywood to Google Business Profile products.
- [ ] Add new stock and delivery photos.
- [ ] Ask real customers for honest Google reviews.
- [ ] Add bulk products to IndiaMART with the same company details.
- [ ] Ask UltraTech, Sika and other confirmed brands for a dealer-locator listing.
- [ ] Review Search Console queries and bulk enquiries every month.

SEO usually takes months, and no code can guarantee a first-place ranking.

---

## APPENDIX A: MISSING PRODUCTS (save as SGPCC-Missing-Products.csv)

```csv
brand,product_name,category,short_description,official_page_url,datasheet_url,source_note,action,owner_confirms_supply,status
Sika,Sika Chapdur (IN),Industrial Flooring,Non-metallic dry shake floor hardener,https://ind.sika.com/en/construction/flooring/concrete-floor-screed.html,https://ind.sika.com/dms/getdocument.get/fa56e1e6-4b85-4187-8a67-24b25c5aabab/sika_chapdur_in_.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor CureHard-24,Industrial Flooring,Sodium silicate surface hardener and densifier,https://ind.sika.com/en/construction/flooring/concrete-floor-screed.html,https://ind.sika.com/dms/getdocument.get/342c1c25-0327-4ac0-b4bc-58fccc253590/sikafloor_curehard-24.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor SynTop-410,Industrial Flooring,Non-metallic dry shake hardener,https://ind.sika.com/en/construction/flooring.html,https://ind.sika.com/dms/getdocument.get/50bfff81-c757-46be-bf6f-759079070ce7/pds-sikafloor-syntop-410.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor QuartzTop-100,Industrial Flooring,Mineral dry shake hardener,https://ind.sika.com/en/construction/flooring.html,https://ind.sika.com/dms/getdocument.get/d4dd9a4f-78c4-4563-8a04-33eb5ec465a8/pds-sikafloor-quartztop-100.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-619,Industrial Flooring,Low-viscosity epoxy impregnation,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/f7bf9cd7-9c2e-4053-8509-094df8200263/sikafloor_-619.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-290 Primer,Industrial Flooring,Two-part epoxy primer,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/b2f88e4f-854b-41cc-93a3-00f13cffa2bf/sikafloor_-290_primer.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-161 HC,Industrial Flooring,Epoxy primer and screed binder,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/0b77c7ee-de6d-44df-83e9-531621196b49/sikafloor_-161_hc.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-390 N,Industrial Flooring,"Crack-bridging, chemical-resistant epoxy coating",https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/faca2d0a-02fb-4e6d-bbf8-67c48168772a/sikafloor_-390_n.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-291,Industrial Flooring,Three-part self-smoothing epoxy underlay screed,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/6b38401c-1dbd-40cd-a4dc-e5b94aa6ac02/sikafloor_-291.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-264 HC N,Industrial Flooring,Self-smoothing epoxy flooring and coating resin,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/01549559-70f5-4cf2-b411-580748cf3b91/sikafloor_-264_hcn.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor EpoCem ES-14 AP,Industrial Flooring,Epoxy-cement hybrid flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/2e4f2840-6427-4850-abbd-b00012f1053c/sikafloor_epocemes-14ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-20 AP,Industrial Flooring,Self-smoothing flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/5ca1b666-7273-4486-9c7c-dfdc9590203e/sikafloor_multidures-20ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-15 AP,Industrial Flooring,Self-smoothing flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/ff4010f0-48d9-453d-9d08-cd5693e251c4/sikafloor_multidures-15ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-10 AP,Industrial Flooring,Self-smoothing flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/55a7f5fd-d04e-47a4-8b19-9d7c78972310/sikafloor_multidures-10ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-05 AP,Industrial Flooring,Self-smoothing flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/78553a9b-e0ae-4d82-83e7-201def800824/sikafloor_multidures-05ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-05 RC AP,Industrial Flooring,Coloured epoxy roller coat,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/0db2476e-56a8-498c-935b-25525ead391e/sikafloor_multidures-05rcap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor MultiDur ES-30 AP,Industrial Flooring,Self-smoothing flooring system,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/10bdea44-e4ae-4a33-b3f3-f72db46d7acc/sikafloor_multidures-30ap.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-315,Industrial Flooring,Abrasion-resistant polyurethane seal coat,https://ind.sika.com/en/construction/flooring/production-and-processingareas-dryareas.html,https://ind.sika.com/dms/getdocument.get/2a0952fd-7950-405d-b94c-2904a72ecf63/sikafloor_-315.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-80 EpoCem Primer,Industrial Flooring,Water-based epoxy primer,https://ind.sika.com/en/construction/flooring/production-and-processingareas-extremeexposure.html,https://ind.sika.com/dms/getdocument.get/d69f7d58-0e8c-4664-ae4d-d1a1e9bba507/sikafloor_-80_epocemprimer.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-81 EpoCem,Industrial Flooring,"Epoxy-cement screed, 1.5 to 3 mm",https://ind.sika.com/en/construction/flooring/production-and-processingareas-extremeexposure.html,https://ind.sika.com/dms/getdocument.get/43d53e5c-5223-4148-853a-bae6de54dacd/sikafloor_-81_epocem.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-82 EpoCem,Industrial Flooring,"Epoxy-cement screed, 3 to 7 mm",https://ind.sika.com/en/construction/flooring/production-and-processingareas-extremeexposure.html,https://ind.sika.com/dms/getdocument.get/afe8bbe4-237d-4af7-a33f-ef59ab912d97/sikafloor_-82_epocem.pdf,official India page or data sheet,add,,pending
Sika,Sikafloor-305 W,Industrial Flooring,Two-part matt polyurethane seal coat,https://ind.sika.com/en/construction/flooring/commercial-publicresidentialareas.html,,official India page or data sheet,add,,pending
Sika,Sikafloor-330,Industrial Flooring,Two-part elastic comfort floor,https://ind.sika.com/en/construction/flooring/commercial-publicresidentialareas.html,,official India page or data sheet,add,,pending
Sika,Sika FloorJoint XS,Sealants & Expansion Joints,Carbon-fibre prefabricated floor joint panel,https://ind.sika.com/en/construction/flooring/floor-joints.html,,official India page or data sheet,add,,pending
Sika,Sika FloorJoint EX A,Sealants & Expansion Joints,Prefabricated panel for wide eccentric floor joints,https://ind.sika.com/en/construction/flooring/floor-joints.html,,official India page or data sheet,add,,pending
Sika,SikaGrout-104,"Grouts, Repair & Bonding",Non-shrink pourable grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/008ea2a4-2571-4aa4-98c6-d5850e6d81d2/sikagrout_-104.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout-214 IN S,"Grouts, Repair & Bonding",Shrinkage-compensated precision grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/f021fbb9-cd4f-47a4-9864-8835afe93749/sikagrout_-214_ins.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout-214 IN,"Grouts, Repair & Bonding",High-strength non-shrink precision grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/1b8ded51-083a-4e8c-9d9a-e1577ec669c9/sikagrout_-214_in.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout-214 TR,"Grouts, Repair & Bonding",Heat-resistant precision grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/a84c6242-ca3c-4c07-9dc6-9d59106b8990/sikagrout_-214_tr.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout VHS,"Grouts, Repair & Bonding",High-strength cementitious grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/e722d8ff-583d-4e6f-8ba6-6dfeb633fc15/sikagrout_vhs.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout-295 IN,"Grouts, Repair & Bonding",Ultra-high-strength precision grout,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/f169041d-e7b2-4767-a27f-f6e520e3ced5/sikagrout_-295_in.pdf,official India page or data sheet,add,,pending
Sika,SikaGrout-3200 IN,"Grouts, Repair & Bonding",Grout for onshore wind towers,https://ind.sika.com/en/construction/grouting-anchoring/cementitious-grouting.html,https://ind.sika.com/dms/getdocument.get/28b32f19-fa87-437b-a75f-a486f4a15caa/sikagrout-3200-in.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-42 IN,"Grouts, Repair & Bonding",Three-part pourable epoxy grout,https://ind.sika.com/en/construction/grouting-anchoring/epoxy-grouts.html,https://ind.sika.com/dms/getdocument.get/c7267786-caba-45aa-a99c-b734350ec991/sikadur_-42_in.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-42 HES IN,"Grouts, Repair & Bonding",Three-part high-performance epoxy grout,https://ind.sika.com/en/construction/grouting-anchoring/epoxy-grouts.html,https://ind.sika.com/dms/getdocument.get/a4326e6f-0d1b-48b5-9608-90e30439437f/sikadur_-42_hes_in.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-42 MP IN,"Grouts, Repair & Bonding",Three-part multipurpose epoxy grout,https://ind.sika.com/en/construction/grouting-anchoring/epoxy-grouts.html,https://ind.sika.com/dms/getdocument.get/8b3555d2-ccf9-4066-88d0-09aa18aab066/sikadur_-42_mp_in.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-53 UF Grout,"Grouts, Repair & Bonding",Moisture-insensitive flowable epoxy grout,https://ind.sika.com/en/construction/grouting-anchoring/epoxy-grouts.html,https://ind.sika.com/dms/getdocument.get/c9133cdc-0b69-4359-8a0d-ae7a0ae19cd4/sikadur_-53_uf_grout.pdf,official India page or data sheet,add,,pending
Sika,Sika AnchorFix-2+ Tropical,"Grouts, Repair & Bonding",Anchoring adhesive for medium to high loads,https://ind.sika.com/en/construction/grouting-anchoring/anchoring-fixing.html,https://ind.sika.com/dms/getdocument.get/55e5dce8-03ed-45cf-9e31-18a669cc8ed0/sika_anchorfix_-2tropical.pdf,official India page or data sheet,add,,pending
Sika,Rokkon-1,"Grouts, Repair & Bonding",Cementitious capsule for rock stabilisation,https://ind.sika.com/en/construction/grouting-anchoring/anchoring-fixing.html,https://ind.sika.com/dms/getdocument.get/4d91248e-37f9-4f40-a759-c8188bf8c2ee/rokkon_-1.pdf,official India page or data sheet,add,,pending
Sika,Rokkon R (FS),"Grouts, Repair & Bonding",Polyester resin capsule for rock stabilisation,https://ind.sika.com/en/construction/grouting-anchoring/anchoring-fixing.html,https://ind.sika.com/dms/getdocument.get/7d0a6663-2301-4bd9-acdf-f7c8171180f3/rokkon_r_fs_.pdf,official India page or data sheet,add,,pending
Sika,Sika MonoTop-3400 Abraroc,"Grouts, Repair & Bonding",Abrasion-resistant concrete repair mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/69dbeb2c-6b16-4bd0-b6ee-6a829deda777/sika_monotop_-3400abraroc.pdf,official India page or data sheet,add,,pending
Sika,Sika MonoTop-122 F,"Grouts, Repair & Bonding",Fibre-reinforced thixotropic repair mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/ca7536bd-8f65-4bcd-9632-bd250acd0186/sika_monotop_-122f.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-53 UF Mortar,"Grouts, Repair & Bonding",Moisture-insensitive epoxy mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/03edba09-20b4-448f-a90e-6bd84c40527f/sikadur_-53_uf_mortar.pdf,official India page or data sheet,add,,pending
Sika,Sikagard-720 EpoCem IN,"Grouts, Repair & Bonding",Pore filler and levelling mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/d1059fb8-765e-4a7e-9c4e-c8da2af66bd6/sikagard_-720_epocemin.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-43 HE (h),"Grouts, Repair & Bonding",Epoxy patch repair and filling mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/b3bb7c38-32f7-40e9-852c-3a07c70cd512/sikadur_-43_he_h.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-41 IN,"Grouts, Repair & Bonding",Epoxy patching mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/6e8a9acb-95ca-4630-aff6-35de0c53dd95/sikadur_-41_in.pdf,official India page or data sheet,add,,pending
Sika,Sikadur-52 IN SLV Mortar,"Grouts, Repair & Bonding",Epoxy patch repair mortar,https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/93993562-ac5a-4670-a711-286b28110b32/sikadur_-52_in_slv-mortar.pdf,official India page or data sheet,add,,pending
Sika,SikaLatex SBR,"Grouts, Repair & Bonding","SBR polymer for waterproofing, repair and bonding",https://ind.sika.com/en/construction/repair-mortars.html,https://ind.sika.com/dms/getdocument.get/1385c868-f5ee-4e69-8c6b-a2dca0a19349/sikalatex_sbr.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-5203 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/1fb484ca-5cb8-4689-860f-15971733c01c/sikaplast_-5203_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-4233 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/7d141185-3c01-4a0f-ac25-e62d233aad62/sikaplast_-4233_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-5201 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/0e755bf8-231f-4618-ad22-4ec2c70080e5/sikaplast_-5201_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-5202 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/b7f76ded-0600-45c5-a63b-a00122262ac6/sikaplast_-5202_ns.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-2004 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/d1701893-b844-4e35-9eb8-5fb9e48a27e4/sika_viscocrete_-2004ns.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-5138,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/935cb48d-e645-4690-af73-fce339d6e86b/sika_viscocrete_-5138.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-5227 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/2b7262cb-768f-4c12-a5e5-fd15e881a90f/sika_viscocrete_-5227ns.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoFlow-5263 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/466a4588-11b0-4e2e-8e75-5bf03494fda4/sika_viscoflow_-5263ns.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoFlow-50 H,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/0f54aeb8-ac48-4f77-b555-95ffb236cc33/sika_viscoflow_-50h.pdf,official India page or data sheet,add,,pending
Sika,Sikament-3007 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/f1dd04cf-53cd-41cb-9982-7c47b98a59cf/sikament_-3007_ns.pdf,official India page or data sheet,add,,pending
Sika,Sikament-2004 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/ab46517e-9a05-4f1a-bb3d-0dd23336dce4/sikament_-2004_ns.pdf,official India page or data sheet,add,,pending
Sika,Sikament-4101 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/a8b6171e-8dbd-4689-b424-d0243dc2a6b7/sikament_-4101_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-5202 NS-1,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/1f6968ce-8660-4a00-968d-9685cb3fba11/sikaplast_-5202_ns-1.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-348 X,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/751fe89c-08d3-48dd-bb16-e1365b2083ae/sikaplast-348-x.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-5132 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/ce7dc588-245a-40d6-bd34-f39a9033f163/sikaplast_-5132_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-3001 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/2d02d1b9-8706-4801-87b2-0df3bd3d12e4/sikaplast_-3001_ns.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-355 X,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/63f6e4af-b44d-494b-82b3-26d7e1716e2f/sikaplast-355-x.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-376 X,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/7da00078-290b-40bf-8bd4-2e4661983fdb/sikaplast-376-x.pdf,official India page or data sheet,add,,pending
Sika,SikaPlast-309 PR,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/f922a5f9-9a81-4050-93ee-8ef7ae827e45/sikaplast_-309_pr.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-5201 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/2c520caf-aff9-4100-9d19-f0342a79be8a/sika_viscocrete_-5201ns.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-735 PR,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/83f7e918-aa77-466f-b84b-ab478f0361c2/sika-viscocrete-735pr.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoCrete-730 PR,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/72f2c2f4-a1fd-4f7c-821a-398a1abe77a3/sika-viscocrete-730pr.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoFlow-903 X M,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/e2c1e6e5-012e-40f3-a7b6-e4834d5e2127/sika-viscoflow-903xm.pdf,official India page or data sheet,add,,pending
Sika,Sika ViscoFlow-6262 NS,Concrete Admixtures,Superplasticizer / water reducer,https://ind.sika.com/en/construction/concrete-technologyadmixtures/superplasticizers.html,https://ind.sika.com/dms/getdocument.get/a5ea5446-ee2a-4929-9959-ba39e737c547/sika_viscoflow_-6262ns.pdf,official India page or data sheet,add,,pending
Fosroc,Conplast P211,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430 DIS,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430ES2,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430KRM6,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430SRV,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430G8,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP430G8 DIS,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP337,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP440,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP500,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP500 KL,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP550,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast SP600,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 200,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 201,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 300,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 402,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 403,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auramix 500,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auracast 100,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auracast 102,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auracast 270M,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auracast 404,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Auracast 405,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Reebol,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Reebol Emulsion,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Reebol Emulsion Xtra,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure WB Clear,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure WB White,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure WB Standard,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure AB White,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure 1315 White,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Concure 1315 Clear,Concrete Admixtures,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast WL Xtra,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast WP90,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conplast Crystalline,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 3PI,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 3PI Standard,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 3SI,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 3SI Standard,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 4PI,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 4PI Standard,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 4SI,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Torchseal 4SI Standard,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Self Adhesive Geotext,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Self Adhesive PR15,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Self Adhesive PR20,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex Engage,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex 3000,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex PGP,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex ORG,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex OGP,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Proofex OFB,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Fosroc Membrane HDPE-P,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Fosroc Membrane HDPE-S,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Fosroc Membrane HDPE-P(Smooth)RF,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Brushbond TGP,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Brushbond RFX,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Brushbond TI Flexicoat,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Brushcrete,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Hydroproof Xtra,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoproof 100/120,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoproof 600 Standard,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoproof 600PF,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoproof UVR Topcoat,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Fosroc Polyurea WPE,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Fosroc Polyurea WH 200,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote CM210,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote EP405,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote EP410,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote NT402,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote ET550,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote ET402,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Supercast SW20,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Supercast SW30,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Supercast EPT,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Supercast Predimax Injection Hose,Waterproofing,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitobond EP,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitobond EP Standard,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitobond SBR,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitobond AR,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitobond AR Standard,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix S (FS),"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix TR,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix E35S,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix E55S,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Lokfix E75,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc S2,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc HB2,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc SP40,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc HS Xtra,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc RG,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc RG Spl,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc RGM,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc RGS,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc RGL,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc LA Xtra,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc CF,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc FC,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc CS,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Renderoc Plug,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conbextra GP1,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conbextra Bedding Mortar,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conbextra EP10,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conbextra EP10M,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Conbextra EP10 LV,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitofill WS60,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitofill UR63,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitowrap CWS,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitowrap GW,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoplate CPS,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Reebaklens,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Reebaklens RR,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitozinc Primer,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitozinc Primer Standard,"Grouts, Repair & Bonding",,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Trafficguard UR100,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Trafficguard UR150,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoflor FC150,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoflor FC150T,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoflor TF5000,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoflor EU5,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Cemtop 250T,Industrial Flooring,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitoseal PU40,Sealants & Expansion Joints,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Thioflex 600,Sealants & Expansion Joints,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Expoband One,Sealants & Expansion Joints,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Decofill,Sealants & Expansion Joints,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile GP,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile GPX,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile MPA,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile GTA,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile Grout,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitotile EPW Grout,Tile Adhesives,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote Wallguard,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Dekguard S,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Dekguard S Standard,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Dekguard PU,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote SN522,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote SN525,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
Fosroc,Nitocote UR512,Wall Finishes & Coatings,,https://www.fosroc.com/sectors/buildings-2,,official page; confirm current India data sheet,verify,,pending
UltraTech,TILEFIXO-CT,Tile Adhesives,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,TILEFIXO-VT,Tile Adhesives,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,TILEFIXO-NT,Tile Adhesives,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,TILEFIXO-YT,Tile Adhesives,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Style Epoxy Grout,Tile Adhesives,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,MICROKRETE HS1,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,MICROKRETE HS2,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,MICROKRETE HS3,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,BASEKRETE,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,POWERGROUT NS1,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,POWERGROUT NS2,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,POWERGROUT NS3,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Crack Filler,"Grouts, Repair & Bonding",,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Seal & Dry SBR,Waterproofing,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Seal & Dry Flex,Waterproofing,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Seal & Dry Hi-Flex,Waterproofing,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,MYKROFILL,Waterproofing,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,READIPLAST,Plaster & Masonry,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,Readiplast Pro,Plaster & Masonry,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,SUPER STUCCO,Plaster & Masonry,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,FIXOBLOCK,Plaster & Masonry,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
UltraTech,XTRALITE AAC Block,Plaster & Masonry,,https://ultratechcement.com/products/ultratech-building-products,,official page; check current name,verify,,pending
Bekaert,Dramix 3D 80/60BG,Steel Fibre,Steel fibre for concrete reinforcement,https://construction.bekaert.com,https://www.bekaert.com/content/dam/corporate/dop/Datasheet_Dramix%203D%208060BG_EN_20231204_8060BG_Dramix%203D.pdf,official global source; confirm India availability,verify,,pending
Bekaert,Dramix 4D 80/60BGPE,Steel Fibre,Steel fibre for concrete reinforcement,https://construction.bekaert.com,https://www.bekaert.com/content/dam/corporate/dop/Datasheet_Dramix%204D%208060BGPE_EN_20260203_8060BGPE_Dramix%204D.pdf,official global source; confirm India availability,verify,,pending
Bekaert,Dramix 5D 65/60BG,Steel Fibre,Steel fibre for concrete reinforcement,https://construction.bekaert.com,,official global source; confirm India availability,verify,,pending
```
