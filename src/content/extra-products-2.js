// Catalogue expansion #2 – real photos only, every image checked to load.
// Sources: mapei.com (India), myklaticrete.com, drfixit.co.in, kryton.com (official sites);
// Sika & Fosroc packs from Moglix and L&T-SuFin (both brands' own sites show no pack photos).

const MAPEI = 'https://cdnmedia.mapei.com/images/librariesprovider25/products-images/';
const MYK = 'https://media.myklaticrete.com/mykl/';
const DRF = 'https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/';
const KRY = 'https://www.kryton.com/wp-content/uploads/';
const MOG = 'https://cdn.moglix.com/p/';
const LNT = (id) => `https://lntsufin.com/storage/mediafiles/catalog/live/${id}/original/${id}_image_0.jpg`;

const p = (brand, slug, name, image, type, description, uses) => ({ brand, slug, name, image, type, description, uses });

// ───────────── MAPEI – 56 products (REPLACES the 14 Mapei items in extra-products.js) ─────────────
const mapei = [
  ['adesilex-p9', 'Adesilex P9', '4_102-adesilex-p9-b-25kg-int-940402-mondi_7fe7eb33c1a745c191801388f63d965e.png', 'Tile adhesive', 'Cementitious tile adhesive with no vertical slip and long open time, for ceramic and vitrified tiles on walls and floors.', ['Ceramic tiles', 'Vitrified tiles']],
  ['keraflex', 'Keraflex', '4_106-keraflex-g-25kg-int-940206-mondi_de5bad24a9b14fccaa16a54abedfa876.png', 'Tile adhesive', 'Polymer-modified, deformable tile adhesive for vitrified tiles, large formats and external facades.', ['Large-format tiling', 'Facades']],
  ['kerabond', 'Kerabond', '4_kerabond-g-25kg-int-940204_ae89280bcfc846e1a3a6bc9779ee04e7.png', 'Tile adhesive', 'Standard cementitious adhesive for fixing ceramic tiles on floors and walls.', ['Wall tiling', 'Floor tiling']],
  ['kerabond-t', 'Kerabond T', '4_kerabond-t-g-25kg-int-940269_320e7659eabb4fa58b3a4fc9ac224eea.png', 'Tile adhesive', 'Cementitious tile adhesive with no vertical slip for ceramic tiles on walls and floors.', ['Ceramic tiles', 'Wall tiling']],
  ['elastorapid', 'Elastorapid', '4_115-elastorapid-a-b-g-25kg-int-940254_db7d61eead264108af9be73d3cff3a1e.png', 'Tile adhesive', 'Two-component, fast-setting, highly deformable adhesive for stone and tiles in demanding areas.', ['Stone fixing', 'Tile fixing']],
  ['granirapid', 'Granirapid', '4_granirapid-g-a-b-28kg-int_554ee90bb7e2414b94496a3139623eee.png', 'Tile adhesive', 'Two-component, fast-setting adhesive for natural stone, granite and marble.', ['Granite', 'Marble']],
  ['ultralite-s1', 'Ultralite S1', '4_71-ultralite-s1_e327eeee46a04e2fb28658b1bc595770.png', 'Tile adhesive', 'Lightweight, high-yield deformable adhesive for large-format porcelain and stone.', ['Porcelain tiles', 'Stone']],
  ['kerapoxy', 'Kerapoxy', '4_141-kerapoxy-a-b-5kg-int-9454491_aa49516b3f204bda823fa3af901f0a10.png', 'Epoxy grout', 'Two-component, acid-resistant epoxy grout for kitchens, labs and food plants.', ['Kitchens', 'Food plants']],
  ['kerapoxy-cq', 'Kerapoxy CQ', '4_150-kerapoxy-cq-a-b-3kg-int-945031_b773a02aedd2453b9827158eff2f256c.png', 'Epoxy grout', 'Easy-clean, stain-resistant epoxy grout for ceramic and stone tiles.', ['Ceramic tiles', 'Stone tiles']],
  ['ultracolor-plus', 'Ultracolor Plus', '4_2801-ultracolor-plus-113-5kg-int-952724_a866f044907f49a6a611e1087831d1fc.png', 'Tile grout', 'Fast-setting, anti-efflorescence, water-repellent grout for joints 2–20 mm.', ['Tile joints', '2–20 mm joints']],
  ['keracolor-ff', 'Keracolor FF', '4_131-keracolor-ff-130-5kg-int-952702_4a9b2f1b94a146f3bc1243c3a0989d96.png', 'Tile grout', 'Polymer-modified cementitious grout for joints up to 6 mm.', ['Narrow joints', 'Up to 6 mm']],
  ['keracolor-gg', 'Keracolor GG', '4_132-keracolor-gg-5kg-int-952704_52a55b994d2748cea0e7b462ae39c19b.png', 'Tile grout', 'Cementitious grout for wide tile joints from 4 to 15 mm.', ['Wide joints', '4–15 mm']],
  ['mapelastic-smart', 'Mapelastic Smart', '4_2013-mapelastic-smart-a-b-30kg-int_fca99acb8498454e9630fec10ee46dbd.png', 'Flexible waterproofing', 'Highly flexible two-component cementitious membrane for terraces, bathrooms, balconies and tanks.', ['Terraces', 'Bathrooms', 'Tanks']],
  ['mapelastic-foundation', 'Mapelastic Foundation', '4_2069-mapelastic-foundation-a-b-32kg-int_c7fccb6dff6242f1bfb2c094274a23e7.png', 'Basement waterproofing', 'Flexible cementitious membrane for foundations, basements and retaining walls.', ['Foundations', 'Basements']],
  ['aquaflex-roof', 'Aquaflex Roof', '4_2121-aquaflex-roof-20kg-int_a850cbf72b394bc8984317d62647d109.png', 'Roof waterproofing', 'Ready-to-use, fibre-reinforced liquid membrane for exposed roofs and terraces.', ['Exposed roofs', 'Terraces']],
  ['purtop-1000', 'Purtop 1000', '4_2126-purtop-1000-225-220kg-int_3bb21a3b3cd747a39c0a9dbb5c2306f1.png', 'Polyurea membrane', 'Spray-applied pure polyurea membrane for seamless roof, deck and tank waterproofing.', ['Decks', 'Tanks']],
  ['purtop-easy', 'Purtop Easy', '4_7482-purtop-easy-25kg-b-int-942226tec_00a9759458ed4878a73a4973886033fd.png', 'PU membrane', 'Single-component polyurethane liquid membrane for roofs and balconies, brush or roller applied.', ['Roofs', 'Balconies']],
  ['idrosilex', 'Idrosilex', '4_332-idrosilex-polvere-1kg-int-952630_5efda0953f5848339c16c9ef3b8f1f87.png', 'Cementitious waterproofing', 'Osmotic cementitious waterproofing for basements, tanks and walls against water pressure.', ['Basements', 'Water tanks']],
  ['plastimul', 'Plastimul', '4_323-plastimul-20kg-int-946840ra_18068be9d923419f8741df0aac2f9160.png', 'Bituminous coating', 'Bitumen emulsion for waterproofing foundations and underground structures.', ['Foundations', 'Underground structures']],
  ['mapeband', 'Mapeband', '4_337-mapeband_b266c5f6fd37454284041cd96c660965.png', 'Waterproofing tape', 'Rubber-coated tape for corners and joints in waterproofing systems.', ['Corners', 'Joint sealing']],
  ['idrostop', 'Idrostop', '4_411-idrostop-10-6pz-10mx10mm-int_d343b7a6e33b420f8b6fb1897eca64da.png', 'Swelling waterbar', 'Hydro-expansive profile for sealing construction joints in concrete.', ['Construction joints', 'Concrete sealing']],
  ['idrostop-b25', 'Idrostop B25', '4_420-idrostop-b25_dsc6876_57cde0009d354f5eb7ba18a7ef2d9d91.png', 'Swelling waterbar', 'Bentonite-based expansive waterstop for concrete construction joints.', ['Construction joints', 'Water exclusion']],
  ['mapeproof-swell', 'Mapeproof Swell', '4_2063-mapeproof-swell_23b47098a47c43aa98fcc2a098e148f4.png', 'Swelling sealant', 'Hydro-expansive paste for sealing joints, pipe penetrations and tie-holes.', ['Pipe penetrations', 'Tie holes']],
  ['mapesil-lm', 'Mapesil LM', '4_408-mapesil-lm-310ml-int_c2ba94d65ce241b3bc94a83cd3da3841.png', 'Silicone sealant', 'Low-modulus neutral silicone sealant for stone, facades and expansion joints.', ['Facades', 'Expansion joints']],
  ['mapefoam', 'Mapefoam', '4_407-mapefoam_48293f58facd4369b590ba1f38ea70cd.png', 'Joint backer rod', 'Closed-cell polyethylene backer cord used before applying joint sealants.', ['Joint preparation', 'Sealant backing']],
  ['dynamon-sx', 'Dynamon SX', '4_677-dynamon-sx-jerrycan-25-kg-215225_77cb87a21b4f40d0b7edae7315c68882.png', 'Concrete admixture', 'Acrylic superplasticiser for high-workability ready-mix and precast concrete.', ['Ready-mix concrete', 'Precast concrete']],
  ['dynamon-sp1', 'Dynamon SP1', '4_671-dynamon-sp1_7694a396758f4648b51debacfcf76838.png', 'Concrete admixture', 'Superplasticiser for precast concrete with low w/c ratio and high early strength.', ['Low water-cement ratios', 'Early strength']],
  ['mapefluid-n200', 'Mapefluid N200', '4_704-mapefluid-n200-25kg-int_9b69a8a8b55c428293832bce808ef820.png', 'Concrete admixture', 'Naphthalene-based superplasticiser for workable, high-strength concrete.', ['High-strength concrete', 'Workability']],
  ['mapeplast-n10', 'Mapeplast N10', '4_760-mapeplast-n10_dfa2c466ac8f4518ad5d254e2ef7049c.png', 'Concrete admixture', 'Water-reducing plasticiser for general-purpose concrete.', ['General concreting', 'Water reduction']],
  ['mapeplast-sf', 'Mapeplast SF', '4_780-mapeplast-sf-10kg_d5a3be64766c40ddb127c5b86ad533f2.png', 'Silica fume', 'Micro-silica additive for high-strength, low-permeability, durable concrete.', ['Durable concrete', 'Permeability reduction']],
  ['mapetard', 'Mapetard', '4_772-mapetard-fustini-25-kg-086125_55711c632dbf48249fc7595fae57b62b.png', 'Retarder', 'Set-retarding admixture for long transport times and hot-weather concreting.', ['Hot-weather concreting', 'Long hauls']],
  ['expancrete', 'Expancrete', '4_expancrete-sacco-arodo-20-kg-2024_7a7fa16e9bc54d35bec439be49c9a7c3.png', 'Expanding agent', 'Expansive admixture to compensate shrinkage in concrete and mortar.', ['Shrinkage control', 'Mortar']],
  ['mapecure-e', 'Mapecure E', '4_793-mapecure-e-jerrycan-23kg_e05a02cc696d4ab3add4f80fb441308d.png', 'Curing compound', 'Water-based curing compound that prevents rapid water loss from fresh concrete.', ['Concrete curing', 'Moisture retention']],
  ['mapegrout-t40', 'Mapegrout T40', '4_308-mapegrout-t40-25kg-int-947027ric_5b9e415a5446445d9bbb89f82dd301e0.png', 'Repair mortar', 'Fibre-reinforced thixotropic mortar for repairing concrete, medium strength.', ['Concrete repairs', 'Patching']],
  ['mapegrout-t60', 'Mapegrout T60', '4_mapegrout-t60-25kg-int-sacco-plastica-2023_d8e7addb624e4f7eb73babac6e55d2bb.png', 'Repair mortar', 'Sulphate-resistant, fibre-reinforced thixotropic mortar for structural concrete repair.', ['Structural repairs', 'Concrete']],
  ['mapegrout-sv', 'Mapegrout SV', '4_463_mapegrout-sv-25kg-int_947020-1_93cac06467574203a80d041aa3fd7885.png', 'Rapid repair mortar', 'Fast-setting, flowable mortar for manhole fixing and quick road and floor repairs.', ['Road repairs', 'Manhole fixing']],
  ['planitop-hdm-maxi', 'Planitop HDM Maxi', '4_1065-planitop-hdm-maxi--25comp-akg-int-947025_be5af528f96b4f98951aa4bcee97162c.png', 'Repair mortar', 'Fibre-reinforced pozzolanic mortar for repairing and strengthening masonry.', ['Masonry repairs', 'Strengthening']],
  ['mapefill-r', 'Mapefill R', '4_299-mapefill-r_bd306a380b994db7815948209c85fc34.png', 'Non-shrink grout', 'Fluid, expansive grout for anchoring machinery, bolts and base plates.', ['Machinery bases', 'Anchor bolts']],
  ['planigrout-300', 'Planigrout 300', '4_369-planigrout-300-a-b-c-30-5kg-int_c046a5bcdc774111869336517f09ac7f.png', 'Epoxy grout', 'Three-component epoxy grout for heavy machinery bases and crane rails.', ['Heavy machinery', 'Crane rails']],
  ['mapefer', 'Mapefer', '4_301-mapefer_3b6260438a924ca99c16a9d4734b1efc.png', 'Rebar protection', 'Anti-corrosion cementitious coating for reinforcement bars during concrete repair.', ['Rebar protection', 'Concrete repairs']],
  ['eporip', 'Eporip', '4_366-eporip-a-b-1-5-0-5kg-int-9448101_1ebcfa92588a4fd39fc038ddd6cb0a57.png', 'Epoxy bonding agent', 'Epoxy adhesive for bonding new concrete to old and sealing cracks in screeds.', ['Concrete bonding', 'Screed cracks']],
  ['epojet', 'Epojet', '4_epojet-a-b-5kg-int-95870529-fronte_planet_5b50d2aa30f84aeb80409ae51a1c156d.png', 'Injection resin', 'Super-fluid epoxy resin for injecting and monolithically bonding cracks in concrete.', ['Crack injection', 'Concrete bonding']],
  ['epojet-lv', 'Epojet LV', '4_365-epojet-lv-a-b-5kg-int-95810073_f5e12350656e44fd8d317a86ef6655f8.png', 'Injection resin', 'Very low-viscosity epoxy for injecting fine cracks in concrete.', ['Fine cracks', 'Concrete injection']],
  ['mapewrap-31', 'MapeWrap 31', '4_1008-mapewrap-31-a-b-5kg-int_9454231_0224_dd045a49a71d438ebb4f294a7b04425a.png', 'Structural strengthening', 'Epoxy saturant for bonding carbon-fibre (FRP) fabrics in structural strengthening.', ['FRP fabrics', 'Structural reinforcement']],
  ['mapefloor-i-500-w', 'Mapefloor I 500 W', '4_2016-mapefloor-i-500-w-a-b-26kg-int_859f905d136f4ef28ce2bdfdb04e2647.png', 'Epoxy flooring', 'Water-based epoxy self-levelling flooring for industrial and commercial floors.', ['Industrial floors', 'Commercial floors']],
  ['mapefloor-i-900', 'Mapefloor I 900', '4_2044-mapefloor-i900-a-b-10-5kg-int_71a0288b9b594e6baf91753fe6ce9e6c.png', 'Epoxy flooring', 'Solvent-free epoxy primer and binder for resin floor systems.', ['Resin floors', 'Priming']],
  ['mapefloor-cpu-hd', 'Mapefloor CPU/HD', '4_2054-mapefloor-cpu-hd_8bf791ff3ee546eabe2bdfdf3a1e7f7d.png', 'PU-cement flooring', 'Heavy-duty polyurethane-cement floor for food plants and chemical areas.', ['Food plants', 'Chemical areas']],
  ['mapetop-n-ar6', 'Mapetop N AR6', '4_mapetop-n-ar6-25kg-int-9400982_a9e9a6d70cdc411b83e1f8f22e59f94f.png', 'Floor hardener', 'Dry-shake floor hardener for abrasion-resistant industrial concrete floors.', ['Industrial floors', 'Abrasion protection']],
  ['nivoplan', 'Nivoplan', '4_151-nivoplan-g-25kg-int_57f053eba17a45d88c08d852807446ba.png', 'Levelling mortar', 'Cementitious levelling mortar for walls and floors, 2–30 mm.', ['Walls', 'Floor levelling']],
  ['ultraplan-eco', 'Ultraplan Eco', '4_ultraplan-ec25-23kg-int-940471_48aa08a0e92a47ef8968f9dc2adf508d.png', 'Self-levelling screed', 'Ultra-fast self-levelling underlayment, 1–10 mm, for floors before final finishes.', ['Floor preparation', 'Levelling']],
  ['mapeprim-sp', 'Mapeprim SP', '4_533_mapeprim-sp-a-b-4kg-int_4e626133ec644fef8526dc3391e5ca9e.png', 'Epoxy primer', 'Two-component epoxy primer for consolidating and preparing substrates.', ['Substrate preparation', 'Consolidation']],
  ['primer-g', 'Primer G', '4_532-primer-g-5kg-95810691_e26ce9c9a69e407b862c430375d65227.png', 'Primer', 'Synthetic-resin primer for absorbent substrates before levelling compounds and adhesives.', ['Levelling preparation', 'Adhesive preparation']],
  ['primer-sn', 'Primer SN', '4_2901-primer-sn-comp-a-b-16-4kg-int_a72fcd5c47d247b894410b31e67a23ad.png', 'Epoxy primer', 'Filled epoxy primer for resin flooring systems.', ['Resin flooring', 'Priming']],
  ['lampocem', 'Lampocem', '4_202-lampocem-5kg-int-952742_a505894a51224c6790c78d30c341a1d7.png', 'Rapid-setting mortar', 'Ultra-rapid hydraulic binder for stopping water leaks and fixing anchors.', ['Leak plugging', 'Anchoring']],
  ['malech', 'Malech', '4_543-malech-10kg-int_2898ad6ce5be4f21bd007f49dd4f36d9.png', 'Primer', 'Acrylic primer that evens out absorbency before paints and wall coatings.', ['Wall coatings', 'Paint preparation']],
  ['mapetherm-ar1', 'Mapetherm AR1', '4_457-mapetherm-ar1_f2c8c56e7c074bfc9d05c187430f290d.png', 'Insulation adhesive', 'Cementitious adhesive and skim coat for external thermal insulation boards.', ['Insulation boards', 'Skim coats']],
].map(([s, n, f, t, d, uses]) => p('mapei', 'mapei-' + s, 'Mapei ' + n, MAPEI + f, t, d, uses));

// ───────────── MYK LATICRETE – 45 products (merge with existing 4; skip duplicates by name) ─────────────
const myk = [
  ['laticrete-226-3642', 'LATICRETE 226 + 3642 Screed', '2024/09/1-LATICRETE-2263642-2.png', 'Floor screed', 'High-strength, latex-modified thick-bed mortar and screed system for floors.', ['Thick-bed installation', 'Floor screeds']],
  ['latascreed-100', 'LATASCREED 100', '2024/08/1-LATICRETE-2263642-1.png', 'Floor screed', 'Ready-to-use screed mortar for levelling floors before tiling.', ['Floor levelling', 'Tile preparation']],
  ['laticrete-9237', 'LATICRETE 9237 Waterproofing', '2024/08/4-LATICRETE-9237-1.png', 'Waterproofing membrane', 'Liquid-applied waterproofing membrane with fabric for showers, balconies and pools.', ['Showers', 'Balconies', 'Pools']],
  ['laticrete-111-73', 'LATICRETE 111 + 73', '2024/11/LATICRETE®-111-73-1-5-1.png', 'Tile adhesive system', 'Thin-set mortar mixed with 73 latex additive for high-bond tile fixing.', ['Tile fixing', 'High-bond installation']],
  ['laticrete-111-4237', 'LATICRETE 111 + 4237', '2024/11/Group-1000007469-2-1.png', 'Tile adhesive system', 'Thin-set mortar with 4237 latex additive for exterior and wet-area tiling.', ['Exterior tiling', 'Wet areas']],
  ['laticrete-345', 'LATICRETE 345 Super Flex', '2024/08/Group-1000006165-1.png', 'Tile adhesive', 'Highly flexible adhesive for large tiles, facades and heated floors.', ['Facades', 'Heated floors']],
  ['laticrete-335-maxi', 'LATICRETE 335 Maxi', '2024/10/multipurposeLFTadhesive.png', 'Tile adhesive', 'Multipurpose adhesive for large-format tiles on floors and walls.', ['Large tiles', 'Walls']],
  ['laticrete-335', 'LATICRETE 335 Super Flex', '2024/08/Group-1000006165-7.png', 'Tile adhesive', 'Flexible polymer-modified adhesive for vitrified tiles and stone.', ['Vitrified tiles', 'Natural stone']],
  ['laticrete-325-high-flex', 'LATICRETE 325 High Flex', '2024/08/Group-1000006164-1.png', 'Tile adhesive', 'High-flex adhesive for tile-on-tile and demanding substrates.', ['Tile-on-tile installation', 'Difficult substrates']],
  ['laticrete-325', 'LATICRETE 325 Shear Wall Adhesive', '2024/08/Group-1000006164.png', 'Tile adhesive', 'Adhesive for fixing tiles on concrete shear walls and smooth surfaces.', ['Shear walls', 'Smooth surfaces']],
  ['laticrete-315-plus', 'MYK LATICRETE 315 Plus', '2024/08/Group-1000006164-2.png', 'Tile adhesive', 'Polymer-modified adhesive for vitrified tiles on floors and walls.', ['Vitrified tiles', 'Floors']],
  ['laticrete-313', 'LATICRETE 313', '2026/01/313.png', 'Tile adhesive', 'Cementitious tile adhesive for ceramic and vitrified tiles.', ['Ceramic tiles', 'Vitrified tiles']],
  ['laticrete-307', 'MYK LATICRETE 307', '2024/08/Group-1000006164-3.png', 'Tile adhesive', 'Tile adhesive for vitrified tiles on internal floors and walls.', ['Interior floors', 'Wall tiling']],
  ['latafix-305', 'MYK Latafix 305', '2024/08/Group-1000006164-4-1.png', 'Tile adhesive', 'Economical tile adhesive for ceramic tiles on internal floors.', ['Ceramic tiles', 'Internal floors']],
  ['laticrete-303', 'MYK LATICRETE 303', '2025/02/L_303_20_Kg_Bag-1.png', 'Tile adhesive', 'Basic cementitious adhesive for ceramic floor tiles.', ['Ceramic flooring', 'Tile fixing']],
  ['latapoxy-fast-clear', 'LATAPOXY Fast & Clear', '2025/10/Fast-Clear-BOX-Black-1-3.png', 'Epoxy adhesive', 'Fast-setting clear epoxy adhesive for stone and specialty fixing.', ['Stone bonding', 'Specialty fixing']],
  ['dwa-215-plus', 'DWA 215 Plus', '2025/03/DWA_215_Plus.png', 'Wood & specialty adhesive', 'Specialty adhesive for wooden flooring and engineered surfaces.', ['Wood flooring', 'Engineered surfaces']],
  ['latapoxy-300', 'LATAPOXY 300', '2024/08/Group-1000007542.png', 'Epoxy adhesive', 'Two-component epoxy adhesive for chemical-resistant tile and stone fixing.', ['Chemical-resistant tiling', 'Stone fixing']],
  ['latapoxy-270', 'LATAPOXY 270', '2024/08/Group-1000007461.png', 'Epoxy adhesive', 'Epoxy adhesive for bonding tiles to metal, wood and difficult substrates.', ['Metal substrates', 'Wood substrates']],
  ['pua-212', 'PUA 212', '2024/08/Group-1000007543.png', 'PU adhesive', 'Polyurethane adhesive for bonding wood, stone and tiles to varied substrates.', ['Wood bonding', 'Stone fixing']],
  ['dwa-215', 'DWA 215', '2024/08/Group-1000007587.png', 'Wood adhesive', 'Adhesive for wooden flooring installations.', ['Wood flooring', 'Floor bonding']],
  ['latapoxy-310', 'LATAPOXY 310', '2024/08/Frame-1000007363-1.png', 'Stone adhesive', 'Epoxy adhesive for vertical stone cladding and anchoring.', ['Stone cladding', 'Anchoring']],
  ['laticrete-320', 'LATICRETE 320 Stone Adhesive', '2024/08/image-320-1.png', 'Stone adhesive', 'Adhesive for fixing granite and marble on floors and walls.', ['Granite', 'Marble']],
  ['laticrete-340', 'LATICRETE 340 Stone Adhesive', '2024/08/image-340-1.png', 'Stone adhesive', 'High-performance adhesive for heavy natural stone and facades.', ['Heavy stone', 'Facades']],
  ['sp-100-duo', 'SpectraLOCK SP-100 DUO', '2024/08/Group-1000006165-6.webp', 'Epoxy grout', 'Two-component, stain-proof epoxy tile grout.', ['Tile joints', 'Stain resistance']],
  ['sp-100-uno', 'SP-100 UNO', '2024/08/Group-1000007464.png', 'Epoxy grout', 'Single-pack epoxy grout, easy to mix and stain-resistant.', ['Tile joints', 'Stain resistance']],
  ['latapoxy-dazzle', 'LATAPOXY Dazzle', '2024/08/Group-1000007468-1-1.png', 'Designer grout', 'Decorative metallic and glitter additive for epoxy grout joints.', ['Metallic finishes', 'Decorative joints']],
  ['stellar-grout', 'STELLAR Grout', '2024/08/Group-1000007460.png', 'Designer grout', 'Decorative epoxy grout with glass-bead finish.', ['Decorative joints', 'Glass-bead finishes']],
  ['latapoxy-2000', 'LATAPOXY 2000', '2024/08/Group-1000007462-1.png', 'Industrial epoxy grout', 'Chemical-resistant epoxy grout for industrial and food-processing floors.', ['Industrial floors', 'Food processing']],
  ['laticrete-600', 'MYK LATICRETE 600 Grout', '2024/08/Group-1000006165-4.webp', 'Tile grout', 'Polymer-modified unsanded grout for narrow tile joints.', ['Narrow joints', 'Tile grouting']],
  ['laticrete-500', 'LATICRETE 500 Sanded Grout', '2024/08/Group-1000006165-3.webp', 'Tile grout', 'Sanded cementitious grout for wider tile joints.', ['Wide joints', 'Tile grouting']],
  ['laticrete-1776', 'LATICRETE 1776 Grout', '2024/08/Group-1000007459.png', 'Tile grout', 'High-performance cementitious grout with improved stain resistance.', ['Cement grouting', 'Stain protection']],
  ['maxiseal-plus', 'MaxiSeal Plus', '2024/08/MaxiSeal-plus.png', 'Tile & stone sealer', 'Penetrating sealer that protects tiles and stone from water and stains.', ['Tile protection', 'Stone sealing']],
  ['maxiseal-aqua', 'MaxiSeal Aqua', '2024/08/MaxiSeal-AQUA-2.png', 'Tile & stone sealer', 'Water-based sealer for natural stone and tiles.', ['Stone sealing', 'Tile sealing']],
  ['maxiseal', 'MaxiSeal', '2024/08/Frame-1000007365-1.png', 'Tile & stone sealer', 'Protective sealer for porous tiles and stone.', ['Porous tiles', 'Stone protection']],
  ['laticrete-190-sealer', 'LATICRETE 190 Sealer', '2024/08/LATICRETE®-190-Sealer.png', 'Grout sealer', 'Sealer that protects cementitious grout joints from stains.', ['Grout sealing', 'Stain protection']],
  ['preserva-plus', 'Preserva Plus', '2024/08/Group-1000007588-1.png', 'Colour enhancer', 'Colour and gloss enhancer for natural stone.', ['Stone colour enhancement', 'Gloss finishes']],
  ['preserva', 'Preserva', '2024/08/Group-1000008066.png', 'Stone protector', 'Stone protection treatment for marble and granite.', ['Marble', 'Granite']],
  ['clenza-marble', 'Clenza Marble & Stone Cleaner', '2024/08/Group-1000007466.png', 'Cleaner', 'pH-neutral cleaner for marble and natural stone.', ['Marble cleaning', 'Natural stone']],
  ['clenza-glass', 'Clenza Glass & Multi-Surface Cleaner', '2025/05/image-front-1-clenza.png', 'Cleaner', 'Cleaner for glass and multiple surfaces.', ['Glass cleaning', 'Surface care']],
  ['clenza-eg', 'Clenza EG', '2024/08/Group-1000007376.png', 'Epoxy grout cleaner', 'Removes epoxy grout haze from tile surfaces after grouting.', ['Grout haze removal', 'Tile cleaning']],
  ['clenza-ga', 'Clenza GA', '2024/08/Group-1000007375-1.png', 'Grout haze remover', 'Removes cement grout haze and efflorescence from tiles.', ['Efflorescence removal', 'Tile cleaning']],
  ['aac-block-adhesive', 'MYK LATICRETE AAC Block Adhesive', '2024/08/Mask-group-8-2.png', 'Block adhesive', 'Thin-bed mortar for laying AAC and fly-ash blocks, replacing conventional mortar.', ['AAC masonry', 'Fly-ash blocks']],
  ['super-set', 'Super Set', '2024/08/Group-1000007492.png', 'Cement additive', 'Additive that improves strength and workability of cement mortar.', ['Mortar modification', 'Workability']],
  ['superset-iwp', 'SUPERSET IWP', '2024/08/SUPERSET®-IWP.png', 'Integral waterproofing', 'Integral waterproofing additive for concrete, plaster and mortar.', ['Concrete waterproofing', 'Plaster']],
].map(([s, n, f, t, d, uses]) => p('myk-laticrete', 'myk-' + s, n, MYK + encodeURI(f).replace(/®/g, '%C2%AE'), t, d, uses));

// ───────────── PIDILITE / DR. FIXIT – 4 more ─────────────
const pidilite = [
  p('pidilite', 'pidilite-pidifin-2k', 'Dr. Fixit Pidifin 2K', DRF + '1715087528663a28a81cb0b.png', 'Cementitious waterproofing', 'Two-component cementitious coating for waterproofing bathrooms, toilets, water tanks and basements.', ['Bathrooms', 'Water tanks']),
  p('pidilite', 'pidilite-roofseal-select', 'Dr. Fixit Roofseal Select', DRF + '17370110196788af4b163d1.png', 'Roof waterproofing', 'Acrylic elastomeric roof coating that waterproofs terraces and reduces heat.', ['Terraces', 'Heat reduction']),
  p('pidilite', 'pidilite-raincoat-select', 'Dr. Fixit Raincoat Select', DRF + '1746689349681c5d4571c2f.png', 'Exterior wall waterproofing', 'Waterproof exterior coating that protects walls from rain, algae and fungus.', ['Exterior walls', 'Rain protection']),
  p('pidilite', 'pidilite-super-latex', 'Dr. Fixit Super Latex', DRF + '16191734746082a06281358.png', 'SBR latex', 'SBR latex additive for waterproof, high-bond repair mortars and plasters.', ['Repair mortars', 'Plaster']),
];

// ───────────── FOSROC – 4 more (real Fosroc packs) ─────────────
const fosroc = [
  p('fosroc', 'fosroc-conbextra-gp2', 'Fosroc Conbextra GP2', LNT('17115-9'), 'Non-shrink grout', 'Free-flowing, high-strength, non-shrink cementitious grout for base plates, machine foundations and anchor bolts. 25 kg bag.', ['Machine foundations', 'Anchor bolts']),
  p('fosroc', 'fosroc-brushbond', 'Fosroc Brushbond', LNT('17211-1976'), 'Cementitious waterproofing', 'Two-component, polymer-modified cementitious coating for waterproofing tanks, basements and wet areas.', ['Tanks', 'Basements']),
  p('fosroc', 'fosroc-nitobond-sbr-300', 'Fosroc Nitobond SBR 300', LNT('17436-3436'), 'SBR bonding agent', 'SBR-based bonding agent and mortar modifier for repairs, screeds and waterproof plaster.', ['Screeds', 'Waterproof plaster']),
  p('fosroc', 'fosroc-brushbond-ultraflex', 'Fosroc Brushbond Ultraflex', LNT('17211-1984'), 'Flexible waterproofing', 'Highly flexible, polymer-modified cementitious waterproofing coating for terraces and wet areas.', ['Terraces', 'Wet areas']),
];

// ───────────── SIKA – 8 more (real Sika packs) ─────────────
const sika = [
  p('sika', 'sika-wp-shield-103-pm', 'Sika WP Shield-103 PM Membrane', MOG + 'golKjGvKIf1Zz-xxlarge.jpeg', 'Bitumen membrane', 'APP-modified bitumen membrane with mineral finish for exposed roof waterproofing. 10 m x 1 m roll.', ['Exposed roofs', 'Roof waterproofing']),
  p('sika', 'sika-raintite', 'Sika Raintite', MOG + 'I/O/S/d/MINIOSYKI0NZS-xxlarge.jpg', 'Roof waterproofing', 'Elastomeric acrylic waterproof coating for roofs and exterior walls.', ['Roof coatings', 'Exterior walls']),
  p('sika', 'sika-sikacim', 'Sika Sikacim', MOG + 'I/1/P/d/MINI1PPJI0NZS-xxlarge.jpg', 'Integral waterproofing', 'Integral waterproofing liquid for concrete, plaster and mortar.', ['Concrete waterproofing', 'Mortar']),
  p('sika', 'sika-sikacim-pink', 'Sika Sikacim Pink', MOG + 'I/P/N/d/MINIPN3RI0NZS-xxlarge.jpg', 'Integral waterproofing', 'Coloured integral waterproofing admixture, so dosing can be checked on site.', ['Integral waterproofing', 'Dose monitoring']),
  p('sika', 'sika-rustoff-100', 'Sika Rustoff 100', MOG + 'J/H/S/d/MINJHS9HI09MW-xxlarge.jpg', 'Rust remover', 'Rust remover and converter for reinforcement bars and steel before repair or coating.', ['Reinforcement bars', 'Steel preparation']),
  p('sika', 'sika-top-122-hs', 'Sika Top 122 HS', MOG + 'I/Q/V/d/MINIQVVEI09MW-xxlarge.jpg', 'Repair mortar', 'Polymer-modified, high-strength repair mortar for concrete patching. 30 kg.', ['Concrete repairs', 'Patching']),
  p('sika', 'sika-sbr-100', 'Sika SBR 100', MOG + 'I/Q/V/d/MINIQVVEI03AO-xxlarge.jpg', 'SBR bonding agent', 'SBR latex for bonding coats, waterproof plasters and repair mortars.', ['Bond coats', 'Repair mortars']),
  p('sika', 'sika-hibond', 'Sika Hibond', MOG + 'I/P/N/d/MINIPN3RI03AO-xxlarge.jpg', 'Bonding agent', 'Bonding agent for plaster and new-to-old concrete joints.', ['Plaster bonding', 'Concrete joints']),
];

// ───────────── KRYTON – 9 more (official site) ─────────────
const kryton = [
  ['con-fume', 'Kryton Con-Fume', '2017/12/03_con-fumeBag_2022.png', 'Densifier admixture', 'Silica-fume based admixture that densifies concrete for strength and low permeability.', ['High-strength concrete', 'Permeability reduction']],
  ['kma', 'Kryton KMA', '2014/02/KMAPail_2024.png', 'Waterproofing admixture', 'Crystalline waterproofing admixture for shotcrete and precast concrete.', ['Shotcrete', 'Precast concrete']],
  ['krystol-broadcast', 'Krystol Broadcast', '2014/02/KrystolBoadcast_2024.png', 'Crystalline waterproofing', 'Dry-shake crystalline waterproofing for fresh slabs and floors.', ['Fresh slabs', 'Floor waterproofing']],
  ['hydrostop-sealer', 'Kryton Hydrostop Sealer', '2014/02/HydrostopSealer2024.png', 'Penetrating sealer', 'Penetrating water-repellent sealer for concrete and masonry.', ['Concrete sealing', 'Masonry']],
  ['krystol-leak-repair', 'Krystol Leak Repair Kit', '2024/09/KrystolLeakRepair_1-2.png', 'Leak repair', 'Crystalline kit for permanently repairing leaking cracks and joints.', ['Leaking cracks', 'Joint repairs']],
  ['krystol-repair-grout', 'Krystol Repair Grout', '2014/02/KrystolRepairGrout_2024.png', 'Repair grout', 'Crystalline repair mortar for sealing cracks, honeycombing and tie-holes.', ['Honeycombing', 'Tie holes']],
  ['waterstop-system', 'Kryton Krystol Waterstop System', '2024/09/Kryton-Waterstop-System-768x530.png', 'Joint waterproofing', 'Crystalline system for waterproofing construction joints, pipe penetrations and cracks.', ['Construction joints', 'Pipe penetrations']],
  ['krystol-waterstop-grout', 'Krystol Waterstop Grout', '2014/02/KrystolWaterstopGrout_2024.png', 'Joint grout', 'Crystalline grout for keying and sealing construction joints.', ['Joint sealing', 'Concrete keyways']],
  ['krystol-waterstop-treatment', 'Krystol Waterstop Treatment', '2014/02/KrystolWaterstopTreatment_2024.png', 'Joint treatment', 'Crystalline slurry for treating construction joints and repair areas.', ['Construction joints', 'Repair areas']],
].map(([s, n, f, t, d, uses]) => p('kryton', 'kryton-' + s, n, KRY + f, t, d, uses));

const packSizes = {
  'mapei-kerabond-t': '25 kg',
  'mapei-mapelastic-smart': '30 kg kit',
  'mapei-mapelastic-foundation': '32 kg kit',
  'mapei-dynamon-sx': '25 kg',
  'mapei-mapecure-e': '23 kg',
  'mapei-mapegrout-t60': '25 kg',
  'mapei-eporip': '2 kg kit',
};

export const extraProducts2 = [...mapei, ...myk, ...pidilite, ...fosroc, ...sika, ...kryton]
  .map(item => ({ ...item, packs: packSizes[item.slug] }));
