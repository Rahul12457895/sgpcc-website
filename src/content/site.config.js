import {supplyDescription} from './supply-seo'
/** Central source of truth for domain, navigation, business contacts and links. */
export { FLOORING_PATH } from './services'

const config = {
  siteUrl: 'https://www.sgpcc.in',
  flooringUrl: 'https://sgpccflooring.in/',
  company: {
    name: 'Shree Ganesh Plywood & Construction Chemicals',
    shortName: 'SGPCC',
    brand: 'SGPCC Building Materials',
    tagline: 'Building Materials for Industrial & Commercial Projects',
    about: 'We supply and trade building materials for industrial, commercial and construction projects across India.',
    logo: '/logo.png',
  },
  contacts: {
    address: 'Ground Floor & First Floor, Khasra No. 770/684, Alwar Bypass Road, Samriddhi Raymond Showroom, Saidpur, Bhiwadi, Khairthal Tijara, Rajasthan - 301019',
    streetAddress: 'Ground Floor & First Floor, Khasra No. 770/684, Alwar Bypass Road, Samriddhi Raymond Showroom, Saidpur',
    postalCode: '301019',
    gstin: '08ADAFS2300N1Z6',
    // TODO: Replace approximate map markers with verified office pin coordinates.
    lat: 28.21,
    lng: 76.8296,
    phones: [
      { label: 'Sales Enquiries', number: '+91 9610963333' },
      { label: 'Customer Support', number: '+91 9610961111' },
      { label: 'Project Enquiries', number: '+91 9610962222' },
    ],
    email: 'info@sgpcc.in',
    whatsapp: '919610963333',
    offices: [
      { city: 'Gurugram, Haryana', label: 'Service area · No walk-ins', lines: ['3rd Floor, D-304, Tower-D', 'Anantraj Maceo, Sector-91', 'Gurugram, Haryana - 122505'], gstin: '06ADAFS2300N1ZA', lat: 28.4595, lng: 77.0266 },
      { city: 'Pune, Maharashtra', label: 'Branch Office', lines: ['Gat No. 97, Flat No. 504, Building No. 04', 'Woodsville Phase-1, Borhadewadi, Moshi', 'Pune, Maharashtra - 412105'], gstin: '27ADAFS2300N1Z6', lat: 18.698, lng: 73.8375 },
      { city: 'Delhi', label: 'Branch Office', lines: ['A-1161, 2nd Floor', 'Mayur Vihar Phase-III', 'Delhi - 110096'], lat: 28.6096, lng: 77.2953 },
    ],
  },
  partnerBrandMinimum: 25,
  partners: [
    { name: 'UltraTech Cement', logo: '/partners-trimmed/ultratech.png', url: 'https://www.ultratechcement.com/' },
    { name: 'Pidilite', logo: '/partners-trimmed/pidilite.png', url: 'https://www.pidilite.com/' },
    { name: 'Sika', logo: '/partners-trimmed/sika.png', url: 'https://www.sika.com/' },
    { name: 'Fosroc', logo: '/partners-trimmed/fosroc.png', url: 'https://www.fosroc.com/' },
    { name: 'Flowcrete', logo: '/partners-trimmed/flowcrete-group.png', url: 'https://www.flowcrete.in/' },
    { name: 'MC-Bauchemie', logo: '/partners-trimmed/mc.png', url: 'https://www.mc-bauchemie.in/' },
    { name: 'Mapei', logo: '/partners-trimmed/mapei.png', url: 'https://www.mapei.com/' },
    { name: 'Supreme', logo: '/partners-trimmed/supreme.png', url: 'https://www.supreme.co.in/' },
    { name: 'STP Limited', logo: '/partners-trimmed/stp.png', url: 'https://stpltd.com/' },
    { name: 'Kryton', logo: '/partners-trimmed/kryton.png', url: 'https://www.kryton.in/' },
    { name: 'Birla White', logo: '/partners-trimmed/birla-white.png', url: 'https://www.birlawhite.com/en' },
    { name: 'Bekaert', logo: '/partners-trimmed/bekaert.png', url: 'https://www.bekaert.com/en/' },
    { name: 'Cipy', logo: '/partners-trimmed/cipy.png', url: 'https://www.drcipy.com/' },
    { name: 'MYK Laticrete', logo: '/partners-trimmed/myk-laticrete.png', url: 'https://myklaticrete.com/' },
    { name: 'Tata Tiscon', logo: '/partners-trimmed/tata-tiscon.png', url: 'https://www.tatatiscon.co.in/' },
    { name: 'JSW', logo: '/partners-trimmed/jsw.png', url: 'https://www.jsw.in/' },
    { name: 'Jindal Panther', logo: '/partners-trimmed/jindal-panther.png', url: 'https://www.jindalpanther.com/' },
    { name: 'GSPL', logo: '/partners-trimmed/gspl.png' },
    { name: 'Rathi', logo: '/partners-trimmed/rathi.png' },
    { name: 'Rapid', logo: '/partners-trimmed/rapid.png' },
    { name: 'Kamdhenu', logo: '/partners-trimmed/kamdhenu.png', url: 'https://www.kamdhenulimited.com/' },
    { name: 'Prime Gold', logo: '/partners-trimmed/prime-gold.png' },
    { name: 'Kalika Steel', logo: '/partners-trimmed/kalika.png' },
    { name: 'SGPCC Group Plywood', logo: '/partners-trimmed/sgpcc-plywood.png' },
    { name: 'Finolex', logo: '/partners-trimmed/finolex.png', url: 'https://www.finolexpipes.com/' },
  ],
  cta: {
    heading: 'Tell us what your project needs.',
    sub: 'Send your city, material list and approximate quantity for a project-specific quotation.',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#products' },
    { label: 'Partners', href: '/#partners' },
    { label: 'Contact', href: '/#contact' },
  ],
  seo: {
    title: 'Bulk Building Materials Supplier in India | SGPCC',
    description: supplyDescription('Compare building materials from 25 brands for industrial and commercial projects.'),
  },
}

export function branchName({city, label}) {
  return `${config.company.shortName} ${city.split(',')[0]} ${label}`
}

export function whatsappHref(message = '') {
  return `https://wa.me/${config.contacts.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export default config
