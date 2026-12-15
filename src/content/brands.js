import config from './site.config'

// Keep the homepage display order and use the configured logos and official URLs.
const catalogue = [
  { order: 1, slug: 'ultratech', color: '#F4C400', colorDark: '#1B1B1B', name: 'UltraTech Cement', category: 'cement', note: 'Authorised non-trade dealer – availability and RMC plant serviceability confirmed per project.' },
  { order: 2, slug: 'sika', color: '#E30613', colorDark: '#7A0A10', accent: '#FFC800', name: 'Sika', category: 'chemicals' },
  { order: 3, slug: 'fosroc', color: '#E2231A', colorDark: '#671410', name: 'Fosroc', category: 'chemicals' },
  { order: 4, slug: 'pidilite', color: '#0054A6', colorDark: '#032B57', name: 'Pidilite', category: 'chemicals' },
  { order: 5, slug: 'supreme', color: '#E31E24', colorDark: '#680D17', name: 'Supreme', category: 'pipes' },
  { order: 6, slug: 'bekaert', color: '#0047BA', colorDark: '#072965', name: 'Bekaert', category: 'steel' },
  { order: 7, slug: 'mapei', color: '#0065B3', colorDark: '#07365D', name: 'Mapei', category: 'flooring' },
  { order: 8, slug: 'mc-bauchemie', color: '#003B7A', colorDark: '#09234A', name: 'MC-Bauchemie', category: 'chemicals' },
  { order: 9, slug: 'myk-laticrete', color: '#1D3B8B', colorDark: '#102051', name: 'MYK Laticrete', category: 'flooring' },
  { order: 10, slug: 'flowcrete', color: '#D0021B', colorDark: '#640815', name: 'Flowcrete', category: 'flooring' },
  { order: 11, slug: 'stp-limited', color: '#C8102E', colorDark: '#5C091D', name: 'STP Limited', category: 'chemicals' },
  { order: 12, slug: 'cipy', color: '#2E3192', colorDark: '#17194D', name: 'Cipy', category: 'flooring' },
  { order: 13, slug: 'kryton', color: '#F7A600', colorDark: '#583805', name: 'Kryton', category: 'chemicals' },
  { order: 14, slug: 'tata-tiscon', color: '#1E4B9B', colorDark: '#102950', name: 'Tata Tiscon', category: 'steel' },
  { order: 15, slug: 'jsw', color: '#E4002B', colorDark: '#650B20', name: 'JSW', category: 'steel' },
  { order: 16, slug: 'jindal-panther', color: '#F37021', colorDark: '#692909', name: 'Jindal Panther', category: 'steel' },
  { order: 17, slug: 'kamdhenu', color: '#ED1C24', colorDark: '#760A10', name: 'Kamdhenu', category: 'steel' },
  { order: 18, slug: 'rathi', color: '#C1121F', colorDark: '#630C16', name: 'Rathi', category: 'steel' },
  { order: 19, slug: 'rapid', color: '#D71920', colorDark: '#640F16', name: 'Rapid', category: 'steel' },
  { order: 20, slug: 'prime-gold', color: '#B8860B', colorDark: '#503508', name: 'Prime Gold', category: 'steel' },
  { order: 21, slug: 'gspl', color: '#1C3F94', colorDark: '#0D2152', name: 'GSPL', category: 'steel' },
  { order: 22, slug: 'kalika-steel', color: '#003DA5', colorDark: '#082458', name: 'Kalika Steel', category: 'steel' },
  { order: 23, slug: 'finolex', color: '#FFD400', colorDark: '#0B3D91', name: 'Finolex', category: 'pipes' },
  { order: 24, slug: 'birla-white', color: '#0072BC', colorDark: '#063A63', name: 'Birla White', category: 'flooring' },
  { order: 25, slug: 'sgpcc-group-plywood', color: '#7B2D8E', colorDark: '#3B1749', name: 'SGPCC Group Plywood', category: 'plywood' },
]

export const brands = catalogue.sort((a,b)=>a.order-b.order).map(brand => {
  const partner = config.partners.find(p => p.name === brand.name)
  if (!partner) throw new Error('Unknown partner: ' + brand.name)
  return { ...partner, ...brand, href: '/brands/' + brand.slug }
})

export function filterOptions(products, key) {
  const values = new Set(products.map(p=>p[key]))
  return key === 'brand' ? brands.map(b=>b.name).filter(name=>values.has(name)) : [...values].sort()
}
