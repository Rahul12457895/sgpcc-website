import config from './site.config'

// Keep the homepage display order and use the configured logos and official URLs.
const catalogue = [
  { slug: 'ultratech', name: 'UltraTech Cement', category: 'cement', note: 'Authorised non-trade dealer – availability and RMC plant serviceability confirmed per project.' },
  { slug: 'tata-tiscon', name: 'Tata Tiscon', category: 'steel' },
  { slug: 'jsw', name: 'JSW', category: 'steel' },
  { slug: 'jindal-panther', name: 'Jindal Panther', category: 'steel' },
  { slug: 'sika', name: 'Sika', category: 'chemicals' },
  { slug: 'fosroc', name: 'Fosroc', category: 'chemicals' },
  { slug: 'pidilite', name: 'Pidilite', category: 'chemicals' },
  { slug: 'finolex', name: 'Finolex', category: 'pipes' },
  { slug: 'supreme', name: 'Supreme', category: 'pipes' },
  { slug: 'bekaert', name: 'Bekaert', category: 'steel' },
  { slug: 'birla-white', name: 'Birla White', category: 'flooring' },
  { slug: 'mapei', name: 'Mapei', category: 'flooring' },
  { slug: 'myk-laticrete', name: 'MYK Laticrete', category: 'flooring' },
  { slug: 'flowcrete', name: 'Flowcrete', category: 'flooring' },
  { slug: 'mc-bauchemie', name: 'MC-Bauchemie', category: 'chemicals' },
  { slug: 'kryton', name: 'Kryton', category: 'chemicals' },
  { slug: 'stp-limited', name: 'STP Limited', category: 'chemicals' },
  { slug: 'cipy', name: 'Cipy', category: 'flooring' },
  { slug: 'sgpcc-group-plywood', name: 'SGPCC Group Plywood', category: 'plywood' },
  { slug: 'gspl', name: 'GSPL', category: 'steel' },
  { slug: 'rathi', name: 'Rathi', category: 'steel' },
  { slug: 'rapid', name: 'Rapid', category: 'steel' },
  { slug: 'kamdhenu', name: 'Kamdhenu', category: 'steel' },
  { slug: 'prime-gold', name: 'Prime Gold', category: 'steel' },
  { slug: 'kalika-steel', name: 'Kalika Steel', category: 'steel' },
]

export const brands = catalogue.map(brand => {
  const partner = config.partners.find(p => p.name === brand.name)
  if (!partner) throw new Error('Unknown partner: ' + brand.name)
  return { ...partner, ...brand, href: '/brands/' + brand.slug }
})
