// Catalogue expansion #3 – real photos only (official Supreme & Finolex sites; Cipy's own IndiaMART listings).
// `images` = gallery (first = main photo). `category` uses the NEW category slugs (see prompt).

const SUP = 'https://www.supreme.co.in/uploads/images/';
const FIN = 'https://www.finolexpipes.com/site/assets/files/';
const IM = 'https://';

const p = (brand, slug, name, images, type, category, description) =>
  ({ brand, slug, name, image: images[0], images, type, category, description });

// ───────────── SUPREME: fix Silpaulin photo (main = clear sheet photo, 2nd = site photo) ─────────────
export const productImageUpdates = {
  'supreme-silpaulin-construction-sheet': [
    'https://www.supreme.co.in/dist/img/xf/silpaulin-banner.jpg',
    SUP + 'tQ2oFPynvBcVh8zuJj168EHlnuks3TUeeuDd5Ffo.jpg',
  ],
};

export const extraProducts3 = [
  // ───────────── SUPREME – 21 more ─────────────
  p('supreme', 'supreme-upvc-astm-threaded-pipes', 'Supreme uPVC High Pressure Pipes – ASTM Threaded', [SUP + 'zG6aEjXrMqDccwvXvJg8fwxvvNBfM0ydKODGloNU.png'], 'uPVC pressure pipes', 'pipes-plumbing', 'Threaded uPVC high-pressure pipes to ASTM standards for cold-water plumbing in homes, buildings and industry.'),
  p('supreme', 'supreme-lifelineplus-cpvc', 'Supreme LifelinePlus CPVC Hot & Cold Water System (IPS)', [SUP + 'UhTCSBuKwMJ6Ny79fHYYdKcdCVzAhpqSFpX0C6lf.png'], 'CPVC pipes', 'pipes-plumbing', 'CPVC pipes and fittings in IPS series for hot and cold water lines in residential and commercial buildings.'),
  p('supreme', 'supreme-indo-green-ppr', 'Supreme Indo Green PPR Pipes – Hot & Cold Water', [SUP + '3AZuT057CfcwnurCFypa6bUWffRenheVshe1AvQF.jpg'], 'PPR pipes', 'pipes-plumbing', 'PP-R pipes and fittings joined by heat fusion for leak-free hot and cold water plumbing.'),
  p('supreme', 'supreme-silbond-solvent-cement', 'Supreme Silbond Solvent Cement', [SUP + 'sgg5PqlEntDIu0Axj6BHKK0ofKeXDfXoRDpteczN.png'], 'Solvent cement', 'pipes-plumbing', 'Solvent cements for jointing uPVC, CPVC and PVC pipes and fittings.'),
  p('supreme', 'supreme-upvc-pressure-pipes', 'Supreme uPVC Pressure Pipes & Fittings', [SUP + '5rZacjmwOQzp90zPosSaN5iFSSGhRHSdN4NtPLt9.jpg'], 'uPVC pressure pipes', 'pipes-plumbing', 'uPVC pressure pipes and fittings for water supply mains and industrial lines.'),
  p('supreme', 'supreme-hdpe-pipes', 'Supreme HDPE Pipes', [SUP + 'Ycsjm2x5ohC8yhTuTeEiWwENiXr1pul7XDupPUHX.png'], 'HDPE pipes', 'pipes-plumbing', 'High-density polyethylene pipes for water supply, sewerage and industrial pipelines.'),
  p('supreme', 'supreme-flameguard-cpvc-sprinkler', 'Supreme FlameGuard CPVC Fire Sprinkler System', [SUP + 'KybdViJwsBjsd2R2o7IPbYL0ngEQz66xcp8NIrYg.jpg'], 'Fire sprinkler pipes', 'pipes-plumbing', 'CPVC pipes and fittings for automatic fire sprinkler systems in buildings.'),
  p('supreme', 'supreme-serene-low-noise-drainage', 'Supreme Serene – PP Low Noise Drainage System', [SUP + '5o2EeiUHRcTXWQnR3pMbMYrNEo3qcQ17uGP5BdXe.jpg'], 'Drainage pipes', 'pipes-plumbing', 'Low-noise polypropylene soil and waste drainage system for high-rise and premium buildings.'),
  p('supreme', 'supreme-skyrise-swr', 'Supreme Skyrise Low Noise SWR Drainage', [SUP + 'uuqu42AB5EUTabdYlARfHxuHNyxn1knFsfxwsoC7.png'], 'SWR drainage', 'pipes-plumbing', 'Low-noise SWR drainage pipes and fittings for multi-storey buildings.'),
  p('supreme', 'supreme-pvc-drain-structured-wall', 'Supreme PVC Drain Pipe – Structured Wall', [SUP + 'RRqlKxJF1mkw2A6JiAnjcCWpDeItiSyZk86HkihP.png'], 'Drainage pipes', 'pipes-plumbing', 'Structured-wall PVC pipes for underground drainage and sewer lines.'),
  p('supreme', 'supreme-nu-drain-inspection-chambers', 'Supreme Nu-Drain Readymade Inspection Chambers', [SUP + '3BhdFEJ43NmJN6AgghpdvMSavdkOdlodY4dkBC8h.jpg'], 'Inspection chambers', 'pipes-plumbing', 'Ready-made plastic inspection chambers that replace brick chambers in drainage networks.'),
  p('supreme', 'supreme-ultra-manhole-chambers', 'Supreme Ultra Manhole Chambers', [SUP + 'PiC4DJhI7pz3TS4gREwK95gErrkmAPSBYsaNqkNU.jpg'], 'Manhole chambers', 'pipes-plumbing', 'Plastic manhole chambers for sewer and storm-water networks.'),
  p('supreme', 'supreme-ultragard-manhole-covers', 'Supreme UltraGard Composite Manhole Covers & Gratings', [SUP + 'pgV99WmnnHgvTjmNRRZwTpFT8JVAxioAGs09QS98.png'], 'Manhole covers', 'pipes-plumbing', 'Composite manhole covers and gratings — theft-resistant and corrosion-free.'),
  p('supreme', 'supreme-safegard-septic-tanks', 'Supreme Safegard Plastic Septic Tanks', [SUP + 'hQQZnYNiwik73RdzaCVd68OqXGib3ssgYtZ0vuMM.jpg'], 'Septic tanks', 'pipes-plumbing', 'Ready-to-install plastic septic tanks for sites, homes and buildings.'),
  p('supreme', 'supreme-siltank-water-tanks', 'Supreme Siltank Overhead & Loft Water Tanks', [SUP + 'nvOdMVk7yP0jmaUZ0cW1Ix9X95C8AQ4q4O2EKpqD.jpg'], 'Water tanks', 'pipes-plumbing', 'Overhead and loft plastic water storage tanks.'),
  p('supreme', 'supreme-amrutam-underground-tanks', 'Supreme Amrutam Underground Water Tanks', [SUP + 'FnVh7cExj84XeFJup6z1OIgdRSDCeYXrKEWvCJ8D.jpg'], 'Water tanks', 'pipes-plumbing', 'Underground water storage tanks that install without a concrete sump.'),
  p('supreme', 'supreme-column-pipes', 'Supreme PVC Column Pipes for Submersible Pumps', [SUP + '8L8uG2bG4Ee18WSxLuVV7IIYqMDjSob14lQKYmqr.jpg'], 'Column pipes', 'pipes-plumbing', 'PVC column pipes for submersible borewell pumps.'),
  p('supreme', 'supreme-casing-pipes', 'Supreme Casing Pipes', [SUP + 'S9KztnOR3pThrW6GjkOqyAQukf4WrJWGSK1A41aX.jpg'], 'Casing pipes', 'pipes-plumbing', 'PVC casing pipes for borewells.'),
  p('supreme', 'supreme-rainbow-rainwater-gutter', 'Supreme Rainbow Rainwater Gutter System', [SUP + 'RzVfxqF6E4OF0OCF1KIgmr10jOXjgy1yLBoS4NC3.jpg'], 'Rainwater gutters', 'pipes-plumbing', 'PVC rainwater gutters and down-pipes for roofs.'),
  p('supreme', 'supreme-cableshield-conduit', 'Supreme Cableshield Electrical Conduit Pipes', [SUP + 'giZJlkBS46wwaLEnzUP8TMAwpBYFWM7iqwETo8PB.png'], 'Electrical conduits', 'pipes-plumbing', 'PVC conduit pipes and fittings for concealed and surface electrical wiring.'),

  // ───────────── FINOLEX – 8 (official site) ─────────────
  p('finolex', 'finolex-astm-pipes-fittings', 'Finolex ASTM Pipes & Fittings', [FIN + '1143/astm_revised-brighter-2.png'], 'uPVC plumbing pipes', 'pipes-plumbing', 'uPVC ASTM pipes and fittings for cold-water plumbing in homes and buildings.'),
  p('finolex', 'finolex-cpvc-pipes-fittings', 'Finolex CPVC Pipes & Fittings', [FIN + '144693/cpvc-pipe-366x366-1-edit.jpg'], 'CPVC pipes', 'pipes-plumbing', 'CPVC pipes and fittings for hot and cold water supply.'),
  p('finolex', 'finolex-swr-pipes-fittings', 'Finolex SWR Pipes & Fittings', [FIN + '1141/swr_new_solvents_1_1-1.png'], 'SWR drainage', 'pipes-plumbing', 'Soil, waste and rainwater (SWR) drainage pipes and fittings.'),
  p('finolex', 'finolex-sewerage-pipes', 'Finolex Sewerage Pipes', [FIN + '1140/sewerage_group_03_new.png'], 'Sewer pipes', 'pipes-plumbing', 'PVC sewerage pipes for underground sewer lines.'),
  p('finolex', 'finolex-solvent-cement-primer', 'Finolex Solvent Cement, Lubricant & Primer', [FIN + '1408/finolex_primer-4-1-1-1_copy.png'], 'Solvent cement', 'pipes-plumbing', 'Solvent cement, primer and rubber lubricant for jointing PVC and CPVC pipes.'),
  p('finolex', 'finolex-agri-pipes', 'Finolex PVC Pipes for Agriculture', [FIN + '1135/agri_pipe_v4_new_solvent_1.png'], 'Agriculture pipes', 'pipes-plumbing', 'PVC pressure pipes for irrigation and water supply.'),
  p('finolex', 'finolex-casing-pipes', 'Finolex Casing Pipes', [FIN + '1136/casing_pipe_new.png'], 'Casing pipes', 'pipes-plumbing', 'Finolex PVC casing pipes line the walls of drilled borewells.'),
  p('finolex', 'finolex-column-pipes', 'Finolex Column Pipes', [FIN + '1137/column_pipes_new.png'], 'Column pipes', 'pipes-plumbing', 'Column pipes for submersible pumps.'),

  // ───────────── CIPY – 6 (Cipy's own photos of its systems) ─────────────
  p('cipy', 'cipy-esd-flooring', 'Cipy ESD Flooring System', [IM + '5.imimg.com/data5/NS/HE/MY-2478781/esd-flooring-service-500x500.png'], 'ESD flooring', 'industrial-flooring', 'Static-dissipative / conductive floor coating system for electronics, labs and clean rooms.'),
  p('cipy', 'cipy-car-park-coating', 'Cipy Car Park Coating System', [IM + '4.imimg.com/data4/RL/XW/MY-2478781/car-park-coatings-500x500.jpg'], 'Car park coating', 'industrial-flooring', 'Waterproof, anti-skid PU traffic coating for parking decks and ramps.'),
  p('cipy', 'cipy-polyurea-spray-coating', 'Cipy Polyurea Spray Coating', [IM + '5.imimg.com/data5/TF/VP/MY-2478781/polyurea-spray-coating-500x500.png'], 'Polyurea coating', 'industrial-flooring', 'Fast-curing spray-applied polyurea for floors, waterproofing and protective lining.'),
  p('cipy', 'cipy-spray-polyurethane-coating', 'Cipy Spray Applied Polyurethane Coating', [IM + '4.imimg.com/data4/UK/UI/MY-2478781/spray-applied-polyurethane-500x500.jpg'], 'Protective coating', 'waterproofing', 'Spray-applied polyurethane coating for corrosion protection of pipes, tanks and structures.'),
  p('cipy', 'cipy-protective-coatings', 'Cipy Protective Coatings', [IM + '4.imimg.com/data4/DJ/NJ/MY-2478781/top-coats-500x500.png'], 'Protective coating', 'waterproofing', 'Epoxy and polyurethane protective coatings for tanks, treatment plants and concrete.'),
  p('cipy', 'cipy-densi-polished-system', 'Cipy Densi Polished Floor System', [IM + '5.imimg.com/data5/ON/EO/MY-2478781/densi-polished-floor-500x500.png'], 'Concrete densifier', 'industrial-flooring', 'Densifier and polishing system for hard, dust-proof, glossy concrete floors.'),
];
