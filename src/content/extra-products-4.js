// TMT brands that had 0 products – photos from each brand's own official website / own listing.
// `images` = gallery (first = main photo). Category = new slug `tmt-steel`.

const p = (brand, slug, name, images, type, description) =>
  ({ brand, slug, name, image: images[0], images, type, category: 'tmt-steel', description });

export const extraProducts4 = [
  // RAPID – SBF Rapid (SBF Ispat, Bhiwadi) – sbfrapid.com
  p('rapid', 'rapid-sbf-tmt-bars', 'SBF Rapid TMT Bars – Fe 500 / 500D / 550 / 550D / CRS', [
    'https://sbfrapid.com/wp-content/uploads/2022/07/AVM_7486-scaled.jpeg',
    'https://sbfrapid.com/wp-content/uploads/2022/08/AVM_7461-scaled.jpg',
    'https://sbfrapid.com/wp-content/uploads/2022/10/New-Project-34-2.jpg',
  ], 'TMT bars', 'SBF Rapid TMT bars made at Bhiwadi in Fe 500, 500D, 550, 550D and corrosion-resistant (CRS) grades. 8 mm to 32 mm. High strength with a ductile core for residential, commercial and industrial RCC work.'),

  // RATHI – Shri Rathi Group (Rathi steel legacy since 1942) – shrirathigroup.com
  p('rathi', 'rathi-7-star-fe600-tmt', 'Rathi 7 STAR Fe-600 TMT Bars', [
    'https://www.shrirathigroup.com/wp-content/uploads/2022/03/ss1.jpg',
  ], 'TMT bars', 'Rathi 7 STAR Fe-600 grade TMT bars – higher strength grade that can reduce steel consumption compared with ordinary Fe-415 bars. BIS certified to IS 1786.'),
  p('rathi', 'rathi-fe500d-fe550d-tmt', 'Rathi Fe-500D / Fe-550D TMT Bars', [
    'https://www.shrirathigroup.com/wp-content/uploads/2022/03/ss2.jpg',
  ], 'TMT bars', 'Rathi Fe-500D and Fe-550D ductile TMT bars for earthquake-resistant residential and commercial construction. BIS certified to IS 1786.'),

  // PRIME GOLD – primegoldgroup.com
  p('prime-gold', 'prime-gold-tmt-bars', 'Prime Gold TMT Bars – Fe 500D / 550D', [
    'https://www.primegoldgroup.com/blog/wp-content/uploads/2026/12/Corrosion-Resistant-PRIMEGOLD-TMT-Bars.webp',
    'https://www.primegoldgroup.com/blog/wp-content/uploads/2026/12/PrimeGold-TMT-Bars_-Builders-Guide.webp',
    'https://www.primegoldgroup.com/blog/wp-content/uploads/2026/12/PrimeGold-Steel-for-House-Construction.webp',
  ], 'TMT bars', 'Primegold TMT bars made with Thermex technology from primary steel, with a distinctive embossed rib pattern for strong bonding with concrete. For houses, high-rise buildings and infrastructure.'),

  // GSPL – Geetai Steels Pvt Ltd, Jalna (manufacturer's own listing photo)
  p('gspl', 'gspl-500-tmt-bars', 'GSPL 500 / 550 / 550D TMT Bars', [
    'https://tiimg.tistatic.com/fp/1/006/391/gspl-500-tmt-bar-10-mm-259.jpg',
  ], 'TMT bars', 'GSPL TMT bars by Geetai Steels, Jalna – Fe 500, 550 and 550D grades made from MS billets with QST (Thermex) technology. 8 mm to 32 mm, 12 m length.'),

  // KALIKA – kalikasteels.com (official site has no branded bar close-up: uses their own testing-lab photos)
  p('kalika-steel', 'kalika-tmt-bars', 'Kalika Steel TMT Bars – Fe 500D / 550', [
    'https://kalikasteels.com/wp-content/uploads/2023/05/Introduction-1.png',
    'https://kalikasteels.com/wp-content/uploads/2023/05/Introduction-2.jpg',
  ], 'TMT bars', 'Kalika Steel TMT bars from Jalna, Maharashtra – Fe 500D and Fe 550 grades, tested in Kalika\'s in-house laboratory, with good weldability and elongation. GreenPro certified manufacturing.'),
];
