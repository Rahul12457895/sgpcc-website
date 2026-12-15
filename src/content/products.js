import {existsSync} from 'node:fs'
import path from 'node:path'
import {photoHosts} from './photo-hosts.mjs'
import {extraProducts2} from './extra-products-2.js'
import {extraProducts} from './extra-products.js'
import {rangeProducts} from './ranges.js'

// SGPCC product catalogue – one entry per product we supply.
// brand: must match `slug` in src/content/brands.js
// category: cement-rmc | tmt-steel-rcc-accessories | plywood | pipes | chemicals | finishes-flooring
// Products without photos remain available for text-only enquiries.

const barSizes = ['8 mm', '10 mm', '12 mm', '16 mm', '20 mm', '25 mm', '32 mm']
const steelCategory = 'tmt-steel-rcc-accessories'

const chemicalCategory = 'construction-chemicals-waterproofing'

const products = [
  // ULTRATECH – CEMENT
  { slug: 'ultratech-opc-53', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech OPC 53 Grade', description: 'High early-strength Ordinary Portland Cement for RCC, high-rise structures, precast and industrial foundations.', uses: ['RCC slabs, beams & columns', 'Precast & industrial structures', 'High-grade concrete'], image: '/products/ultratech/ultratech-opc-53.jpg' },
  { slug: 'ultratech-opc-43', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech OPC 43 Grade', description: 'General-purpose Ordinary Portland Cement for plain and reinforced concrete, masonry and plastering.', uses: ['General construction', 'Masonry & plastering', 'Plain & reinforced concrete'], image: '/products/ultratech/ultratech-opc-43.jpg' },
  { slug: 'ultratech-ppc', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech PPC (Portland Pozzolana Cement)', description: 'Fly-ash based blended cement with lower heat of hydration and better long-term durability.', uses: ['Foundations & mass concrete', 'Plastering & masonry', 'Structures exposed to moisture'], image: '/products/ultratech/ultratech-ppc.jpg' },
  { slug: 'ultratech-super', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech Super', description: "UltraTech's premium cement brand for strong, durable concrete in residential and commercial construction.", uses: ['Slabs, beams & columns', 'Commercial buildings', 'Durable concrete'], image: '/products/ultratech/ultratech-super.jpg' },
  { slug: 'ultratech-premium', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech Premium', description: 'Premium-grade UltraTech cement for high-performance concrete and long-lasting structures.', uses: ['High-performance concrete', 'Structural elements', 'Long service-life structures'], image: '/products/ultratech/ultratech-premium.jpg' },
  { slug: 'ultratech-super-plus', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech Super Plus', description: 'Advanced UltraTech cement variant for demanding structural concrete work.', uses: ['Structural concrete', 'Commercial & industrial projects'], image: '/products/ultratech/ultratech-super-plus.jpg' },
  { slug: 'ultratech-weather-plus', brand: 'ultratech', category: 'cement-rmc', group: 'Cement', name: 'UltraTech Weather Plus', description: 'Water-repellent cement that helps protect structures from dampness and seepage.', uses: ['Damp-prone areas', 'External walls & roofs', 'Foundations & basements'], image: '/products/ultratech/ultratech-weather-plus.jpg' },

  // ULTRATECH – READY MIX CONCRETE
  { slug: 'ultratech-rmc-standard', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Ready Mix Concrete (M10–M60)', description: 'Plant-batched ready-mix concrete in standard and high grades, delivered by transit mixer to site. Plant serviceability confirmed per project.', uses: ['Slabs & foundations', 'Industrial floors', 'Roads & pavements'], image: '/products/ultratech/ultratech-rmc-standard.jpg' },
  { slug: 'ultratech-freeflow-plus', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Freeflow+', description: 'Self-compacting, free-flowing concrete for congested reinforcement and hard-to-reach areas.', uses: ['Congested reinforcement', 'Complex formwork', 'Fast placing'], image: '/products/ultratech/ultratech-freeflow-plus.jpg' },
  { slug: 'ultratech-rapid', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Rapid', description: 'Early-strength concrete for faster de-shuttering and quicker project cycles.', uses: ['Fast-track projects', 'Early de-shuttering', 'Repairs with short downtime'], image: '/products/ultratech/ultratech-rapid.jpg' },
  { slug: 'ultratech-ifloors', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech iFloors', description: 'Concrete designed for industrial flooring applications such as factories and warehouses.', uses: ['Factory floors', 'Warehouses', 'Logistics parks'], image: '/products/ultratech/ultratech-ifloors.jpg' },
  { slug: 'ultratech-maxsheen', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech MaxSheen', description: 'Concrete for decorative yet durable flooring finishes.', uses: ['Showroom floors', 'Commercial lobbies', 'Decorative flooring'], image: '/products/ultratech/ultratech-maxsheen.jpg' },
  { slug: 'ultratech-corroprotect', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Corroprotect', description: 'Concrete with a corrosion inhibitor to protect reinforcement steel in aggressive environments.', uses: ['Coastal & chemical-exposure areas', 'Basements', 'Infrastructure'], image: '/products/ultratech/ultratech-corroprotect.jpg' },
  { slug: 'ultratech-aquaseal', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Aquaseal', description: 'Self-healing concrete that improves protection against seepage.', uses: ['Water tanks', 'Basements & retaining walls', 'Roof slabs'], image: '/products/ultratech/ultratech-aquaseal.jpg' },
  { slug: 'ultratech-firesafe', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Firesafe', description: 'Fire-resistant concrete that slows the spread of fire, e.g. in electrical duct areas.', uses: ['Electrical ducts & shafts', 'Fire-sensitive zones'], image: '/products/ultratech/ultratech-firesafe.jpg' },
  { slug: 'ultratech-pervious', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Pervious', description: 'Permeable concrete that lets rainwater drain through into the ground.', uses: ['Parking areas', 'Walkways', 'Rainwater recharge zones'], image: '/products/ultratech/ultratech-pervious.jpg' },
  { slug: 'ultratech-thermocon-plus', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Thermocon+', description: 'Lightweight concrete with thermal-insulating properties.', uses: ['Roof insulation', 'Lightweight fills'], image: '/products/ultratech/ultratech-thermocon-plus.jpg' },
  { slug: 'ultratech-decor', brand: 'ultratech', category: 'cement-rmc', group: 'Ready Mix Concrete', name: 'UltraTech Decor', description: 'Concrete for distinctive, durable landscape and architectural designs.', uses: ['Landscaping', 'Architectural features'], image: '/products/ultratech/ultratech-decor.jpg' },

  {
    slug: 'tata-tiscon-550sd', brand: 'tata-tiscon', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'Tata Tiscon 550SD TMT Rebar',
    description: 'Super-ductile TMT rebar with superior strength and ductility for all construction needs.',
    uses: ['RCC structures', 'Industrial buildings'], sizes: barSizes,
    image: 'https://tatatiscon.co.in/wp-content/uploads/2025/06/550sd-tmt-bar.webp',
  },
  {
    slug: 'tata-tiscon-crs550d', brand: 'tata-tiscon', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'Tata Tiscon CRS550D',
    description: 'Next-generation corrosion-resistant TMT rebar for longer-lasting structures.',
    uses: ['Coastal construction', 'Exposed structures'], sizes: barSizes,
    image: 'https://tatatiscon.co.in/wp-content/uploads/2026/07/crsd-550d-menu-image-768x768.webp',
  },
  {
    slug: 'tata-tiscon-superlinks', brand: 'tata-tiscon', category: steelCategory, type: 'tmt',
    group: 'Stirrups', name: 'Tata Tiscon Superlinks',
    description: 'High-strength readymade stirrups made from ribbed TMT rebars; save time and wastage on site.',
    uses: ['Beam reinforcement', 'Column reinforcement'],
    image: 'https://tatatiscon.co.in/wp-content/uploads/2025/06/superlink.webp',
  },
  {
    slug: 'tata-tiscon-gfx-superlinks', brand: 'tata-tiscon', category: steelCategory, type: 'tmt',
    group: 'Stirrups', name: 'Tata Tiscon GFX Superlinks',
    description: 'Coated readymade stirrups for extra corrosion protection in coastal and humid areas.',
    uses: ['Coastal projects', 'Humid environments'],
    image: 'https://tatatiscon.co.in/wp-content/uploads/2026/11/Tata-Tiscon-How-GFX-Coated-Superlinks-Can-Fit-Into-Reinforcement-Planning-for-Coastal-Gujarat-Projects-Website-Blog-Banner.webp',
  },
  {
    slug: 'jsw-neosteel-550d', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'JSW Neosteel 550D',
    description: 'High-strength, high-ductility TMT rebars made with HYQST technology.',
    uses: ['RCC construction', 'Commercial buildings'], sizes: barSizes,
    image: 'https://www.jswneosteel.in/wp-content/uploads/2025/12/neo_prod_pix1.jpg',
  },
  {
    slug: 'jsw-neosteel-eds', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'JSW Neosteel EDS',
    description: 'Extra-ductile TMT bars for critical safety in seismic zones.',
    uses: ['Seismic zones', 'Structural reinforcement'], sizes: barSizes,
    image: 'https://www.jswneosteel.in/wp-content/uploads/2025/12/neo_prod_pix2.jpg',
  },
  {
    slug: 'jsw-neosteel-600', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'JSW Neosteel 600',
    description: 'Ultra high-strength TMT rebars for demanding applications.',
    uses: ['Heavy construction', 'Industrial projects'], sizes: barSizes,
    image: 'https://www.jswneosteel.in/wp-content/uploads/2025/12/JSW-Neosteel-600_Card2.jpg',
  },
  {
    slug: 'jsw-neosteel-crs', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'JSW Neosteel CRS',
    description: 'Corrosion-resistant TMT rebars for long-lasting protection.',
    uses: ['Coastal structures', 'Exposed concrete'], sizes: barSizes,
    image: 'https://www.jswneosteel.in/wp-content/uploads/2025/12/neo_prod_pix6.jpg',
  },
  {
    slug: 'jsw-neosteel-fastbuild', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'JSW Neosteel Fastbuild',
    description: 'Custom cut & bend TMT bars delivered ready to fix, for faster construction.',
    uses: ['Scheduled reinforcement', 'Prefabrication'],
    image: 'https://www.jswneosteel.in/wp-content/uploads/2025/12/neo_prod_pix5.jpg',
  },
  {
    slug: 'jsw-neostrands', brand: 'jsw', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'JSW Neostrands',
    description: 'Low-relaxation prestressed concrete (LRPC) strands for PSC and post-tensioned structures.',
    uses: ['Prestressed concrete', 'Post-tensioned structures'],
    image: 'https://www.jswneosteel.in/wp-content/uploads/2026/03/Brand-overview-for-homepage.jpg',
  },
  {
    slug: 'jindal-panther-tmt', brand: 'jindal-panther', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'Jindal Panther TMT Rebar (Fe500D / Fe550D / Fe600 / CRS)',
    description: 'BIS-certified TMT bars in high-strength and corrosion-resistant grades.',
    uses: ['RCC structures', 'Infrastructure'], sizes: barSizes,
    image: 'https://docs.jindalpanther.com/document/123/page/1695222494tmt-banner1.jpg',
  },
  {
    slug: 'jindal-panther-cut-bend', brand: 'jindal-panther', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'Jindal Panther Cut & Bend Rebar',
    description: 'Rebars cut and bent to your bar bending schedule, ready for site.',
    uses: ['Scheduled reinforcement', 'Precast work'],
    image: 'https://docs.jindalpanther.com/document/123/page/1695276101cut-and-bend-rebar.jpg',
  },
  {
    slug: 'jindal-panther-wire-mesh', brand: 'jindal-panther', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'Jindal Panther Welded Wire Mesh',
    description: 'Prefabricated welded steel mesh for slabs, roads and precast.',
    uses: ['Slabs', 'Roads', 'Precast elements'],
    image: 'https://docs.jindalpanther.com/document/123/page/1695362377welded-wiremesh.jpg',
  },
  {
    slug: 'jindal-panther-binding-wire', brand: 'jindal-panther', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'Jindal Panther Binding Wire',
    description: 'Annealed binding wire for tying reinforcement bars.',
    uses: ['Rebar tying', 'Reinforcement cages'],
    image: 'https://docs.jindalpanther.com/document/123/post/1695376624binding-wire.jpg',
  },
  {
    slug: 'kamdhenu-nxt', brand: 'kamdhenu', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'Kamdhenu Nxt TMT Bar',
    description: 'Next-generation interlock steel with a double-rib design for superior bonding with concrete.',
    uses: ['RCC construction', 'Commercial projects'], sizes: barSizes,
    image: 'https://www.kamdhenulimited.com/upload/1762952791.webp',
  },
  {
    slug: 'kamdhenu-pas-10000', brand: 'kamdhenu', category: steelCategory, type: 'tmt',
    group: 'TMT Rebars', name: 'Kamdhenu PAS 10000',
    description: 'High-strength alloy steel TMT bar for highly durable construction.',
    uses: ['Structural reinforcement', 'Infrastructure'], sizes: barSizes,
    image: 'https://www.kamdhenulimited.com/upload/1759819712.webp',
  },
  {
    slug: 'kamdhenu-structural-steel', brand: 'kamdhenu', category: steelCategory, type: 'tmt',
    group: 'Steel & RCC Accessories', name: 'Kamdhenu Structural Steel',
    description: 'Angles, channels and sections for structural and fabrication work.',
    uses: ['Steel fabrication', 'Structural frames'],
    image: 'https://www.kamdhenulimited.com/upload/1756212533.webp',
  },
  {
    slug: 'bekaert-dramix-flooring', brand: 'bekaert', category: steelCategory, type: 'steel-fibre',
    group: 'Steel Fibre', name: 'Bekaert Dramix Steel Fibre – Industrial Flooring',
    description: 'Steel fibres mixed into concrete for crack control and jointless/large-panel industrial floors.',
    uses: ['Industrial flooring', 'Large-panel floors'],
    image: 'https://bekaert.scene7.com/is/image/bekaert/Content_subpage_applications_choosing_the_right_floor?wid=1200',
  },
  {
    slug: 'bekaert-dramix-precast', brand: 'bekaert', category: steelCategory, type: 'steel-fibre',
    group: 'Steel Fibre', name: 'Bekaert Dramix Steel Fibre – Precast',
    description: 'Steel fibre reinforcement for precast elements, reducing or replacing rebar and mesh.',
    uses: ['Precast elements', 'Precast panels'],
    image: 'https://bekaert.scene7.com/is/image/bekaert/Precast_Gutter-_GLOBAL_PAGE1?wid=1200',
  },
  {
    slug: 'bekaert-dramix-underground', brand: 'bekaert', category: steelCategory, type: 'steel-fibre',
    group: 'Steel Fibre', name: 'Bekaert Dramix Steel Fibre – Tunnels & Shotcrete',
    description: 'Fibre reinforcement for tunnel linings, segments and sprayed concrete.',
    uses: ['Tunnel linings', 'Shotcrete', 'Tunnel segments'],
    image: 'https://bekaert.scene7.com/is/image/bekaert/Pic_1?wid=1200',
  },

  ...[
    ['gspl', 'GSPL', 'GSPL reinforcement bars for cast-in-place concrete, ordered by diameter and specified steel grade.'],
    ['rathi', 'Rathi', 'Rathi TMT bars form the longitudinal reinforcement in beams and columns on building projects.'],
    ['rapid', 'Rapid', 'Rapid rebars for reinforced slabs and footings are supplied against the project bar schedule.'],
    ['prime-gold', 'Prime Gold', 'Prime Gold offers Fe 500, Fe 500D and Fe 550D bars for reinforced concrete frames.'],
    ['kalika', 'Kalika Steel', 'Kalika Steel TMT bars cover 8–32 mm diameters for site fabrication of reinforcement cages.'],
  ].map(([folder, name, description]) => ({
    hidden: true, slug: folder + '-tmt-bars', brand: folder === 'kalika' ? 'kalika-steel' : folder,
    category: steelCategory, type: 'tmt', group: 'TMT Rebars',
    name: name + ' TMT Bars (Fe 500 / Fe 500D / Fe 550D)',
    description,
    uses: ['Residential buildings', 'Commercial projects', 'Industrial construction'], sizes: barSizes,
  })),
  {
    brand: 'supreme',
    slug: 'supreme-silpaulin-construction-sheet',
    category: 'pipes-plumbing',
    additionalSections: {[chemicalCategory]: 'Underlay & Membranes'},
    name: 'Supreme Silpaulin HDPE Construction Sheet (Underlay / Polythene Sheet)',
    seoTitle: 'Supreme Silpaulin HDPE Construction Sheet | SGPCC',
    group: 'Underlay & Membranes',
    type: 'Underlay sheet / vapour barrier',
    image: 'https://www.supreme.co.in/uploads/images/tQ2oFPynvBcVh8zuJj168EHlnuks3TUeeuDd5Ffo.jpg',
    imageFit: 'cover',
    description: 'Supreme Silpaulin HDPE construction sheet, laid as an underlay below rafts, floor slabs, PCC, parking floors, column footings and terrace gardens. Acts as a moisture and vapour barrier and stops cement slurry loss into the soil. Available in rolls; ask us for thickness (GSM / micron) and width.',
    uses: ['Rafts and footings', 'Floor slabs and PCC', 'Terrace gardens'],
    keywords: ['LDPE sheet', 'HDPE sheet', 'polythene sheet', 'construction underlay', 'raft underlay', 'vapour barrier', 'Supreme Silpaulin', 'tarpaulin'],
  },
]

const finishesCategory = 'wall-finishes-flooring'
const categoryByBrand = {
  sika: chemicalCategory,
  kryton: chemicalCategory,
  pidilite: chemicalCategory,
  'myk-laticrete': finishesCategory,
  fosroc: chemicalCategory,
  'stp-limited': chemicalCategory,
  'mc-bauchemie': chemicalCategory,
  mapei: finishesCategory,
  flowcrete: finishesCategory,
}

// Ignore branding variations, but keep model numbers and variant names (e.g. Select vs Classic).
function productKey({brand, name}) {
  const model = name.toLowerCase()
    .replace(/\b(myk|laticrete|spectralock)\b/g, '')
    .replace(/[^a-z0-9+]/g, '')
  return brand + ':' + model
}

const existing = [...products, ...rangeProducts, ...extraProducts]
const knownModels = new Set(existing.map(productKey))
const knownSlugs = new Set(existing.map(item => item.slug))
const newProducts = extraProducts2.filter(item => {
  const key = productKey(item)
  if (knownSlugs.has(item.slug) || knownModels.has(key)) return false
  knownSlugs.add(item.slug)
  knownModels.add(key)
  return true
})

const additions = [...extraProducts, ...newProducts].map(product => ({
  ...product,
  category: categoryByBrand[product.brand],
  group: product.type,
  cardFit: ['flowcrete', 'stp-limited', 'mc-bauchemie'].includes(product.brand) ? 'cover' : 'packshot',
}))

export const allProducts = [...products, ...rangeProducts, ...additions]

const localFile = src => existsSync(path.join(process.cwd(), 'public', src))

// A local copy improves reliability. It is optional for official photo URLs.
function productPhoto({image, brand, slug}) {
  if (!image || /(?:^|[\/_.-])logo(?:s|type)?(?:[\/_.-]|$)/i.test(image)) return null
  if (image.startsWith('/products/')) {
    if (image.startsWith('/products/generic/') || image === `/products/${brand}/${brand}-tmt-bars.jpg`) return null
    return localFile(image) ? image : null
  }
  if (!URL.canParse(image)) return null
  const url = new URL(image)
  if (url.protocol !== 'https:' || url.port || !photoHosts.includes(url.hostname)) return null
  const base = `/products/${brand}/${slug}`
  const local = ['jpg','webp','avif','png','jpeg'].map(ext => base + '.' + ext).find(localFile)
  return local ?? image
}

const catalogue = allProducts.flatMap(product => {
  const image = productPhoto(product)
  return image ? [{...product, image}] : []
})
export default catalogue
