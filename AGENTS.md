# Product photography and visibility

- Publish products with an existing SGPCC photo under `public/products/` or an official manufacturer image URL. Maintain approved hostnames in `src/content/photo-hosts.mjs`. An official URL qualifies without a local copy or a checksum. Local copies at `public/products/<brand>/<slug>.<extension>` improve reliability.
- Never display logos, generated TMT drawings or generic illustrations as product images. Do not recreate generic duplicated ranges. Mark entries without a photo with `hidden: true`. Clear the flag when adding a photo.
- Use the default export of `src/content/products.js` for product routes, grids, carousels, sitemap and structured data. A remote photo outage must not remove a product page.
- For brands with zero visible products, retain the badge, description, contact buttons and “Full product range available – ask our team”. List the genuine product names from `allProducts` as text with individual WhatsApp quote links. Always link to all other brands in the same category.
- Run the production build and catalogue browser tests. Verify product URLs, imagery, text-only enquiries and same-category links.

# Third-party scripts

- Keep WhatsApp and call actions as direct links. Load any future analytics through next/script with strategy="lazyOnload".
