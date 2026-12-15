/** Canonical service source for navigation, cards, metadata and category treatments. */
export const FLOORING_PATH = '/epoxy-pu-uncrete-flooring'
export type ServiceIcon = 'Truck' | 'Layers3' | 'FlaskConical' | 'Blocks' | 'PanelsTopLeft' | 'Grid2X2' | 'Thermometer'
export type Service = {
  plywoodOptions?: { name: string; weightKg: number }[];
  category: string; title: string; slug: string; shortDescription: string; icon: ServiceIcon;
  seoTitle: string; seoDescription: string; imageAlt: string;
  image: string; href: string; brands: string; hue: string;
}
export const services: Service[] = [
  {
    // Photo source: https://www.ultratechcement.com/content/ultratechcement/in/en/home/for-infrastructure/infrastructure-solution/ready-mixed-concrete/_jcr_content/root/container/container/container/container_814229299/teaser.coreimg.png/1786966531716/rmc-truck-adjust-1.png
    category:'cement', title:'Cement & RMC', slug:'cement-rmc',
    shortDescription:'OPC, PPC, PSC, ready-mix concrete and dry-mix products.',
    seoTitle:'Cement & RMC Supplier in Bhiwadi | SGPCC',
    seoDescription:'Order UltraTech OPC, PPC, PSC, ready-mix concrete and dry-mix products for bulk projects in Bhiwadi, Gurugram, Delhi NCR & Pune. Get a quote from SGPCC.',
    imageAlt:'UltraTech ready-mix concrete truck – SGPCC supply',
    brands:'UltraTech', image:'/images/categories/ultratech-rmc.png',
    href:'/services/cement-rmc', icon:'Truck', hue:'#FCA512',
  },
  {
    // Photo source: https://www.jswneosteel.in/wp-content/uploads/2025/12/prod-banner-JSW-neosteel-550D.webp
    category:'steel', title:'TMT Steel & RCC Accessories', slug:'tmt-steel-rcc-accessories',
    shortDescription:'TMT bars from all primary and secondary brands, binding wire, steel fibre, cover blocks and RCC accessories.',
    seoTitle:'TMT Steel & RCC Accessories Dealer in Bhiwadi | SGPCC',
    seoDescription:'Get Tata Tiscon, JSW and Jindal Panther TMT bars, Bekaert steel fibres and RCC accessories for projects in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'TMT steel bars – SGPCC supply',
    brands:'Tata Tiscon · JSW · Jindal Panther · Bekaert', image:'/images/categories/jsw-rebars.webp',
    href:'/services/tmt-steel-rcc-accessories', icon:'Layers3', hue:'#444791',
  },
  {
    category:'plywood', title:'Shuttering Plywood & Pinewood', slug:'shuttering-plywood-pinewood',
    shortDescription:'Film-faced shuttering plywood in both sizes and New Zealand imported pinewood in all sizes.',
    seoTitle:'Shuttering Plywood & Pinewood Supplier | SGPCC',
    seoDescription:'Source film-faced shuttering plywood from SGPCC Group Plywood and imported New Zealand pinewood for projects in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'Film-faced shuttering plywood – SGPCC supply',
    brands:'SGPCC Group Plywood', image:'/images/categories/sgpcc-plywood.jpg',
    href:'/services/shuttering-plywood-pinewood', icon:'PanelsTopLeft', hue:'#A1282F',
    plywoodOptions: [
      {name:'Beyond Pro', weightKg:30},
      {name:'Beyond Pro Max', weightKg:34},
    ],
  },
  {
    category:'pipes', title:'Pipes & Plumbing', slug:'pipes-plumbing',
    shortDescription:'CPVC, UPVC and SWR pipes and fittings for project plumbing.',
    seoTitle:'Pipes & Plumbing Supplier in Bhiwadi | SGPCC',
    seoDescription:'Order Finolex and Supreme CPVC, UPVC and SWR pipes and fittings for project plumbing in Bhiwadi, Gurugram, Delhi NCR & Pune. Get a bulk quote from SGPCC.',
    imageAlt:'Finolex pipes and fittings – SGPCC supply',
    brands:'Finolex · Supreme', image:'/images/categories/finolex-pipes.png',
    href:'/services/pipes-plumbing', icon:'Blocks', hue:'#32B088',
  },
  {
    // Photo source: https://dynamicmedia.sika.com/adobe/assets/urn:aaid:aem:5ce2e032-c364-4c9b-b3cd-1c50dbb16bb8/as/in-SikaTop-107-Seal-Plus-IN--High-7kg-24-24-01654667.jpg
    category:'chemicals', title:'Construction Chemicals & Waterproofing', slug:'construction-chemicals-waterproofing',
    shortDescription:'Admixtures, repair mortars, grouts, sealants, waterproofing, roofing and damp-proofing systems.',
    seoTitle:'Construction Chemicals & Waterproofing | SGPCC',
    seoDescription:'Buy Sika, Fosroc, Pidilite, MC-Bauchemie, Kryton and STP construction chemicals and waterproofing products in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'SikaTop-107 Seal Plus waterproofing coating – SGPCC supply',
    brands:'Sika · Fosroc · Pidilite · MC-Bauchemie · Kryton · STP', image:'/products/sika/sika-107-seal-plus.avif',
    href:'/services/construction-chemicals-waterproofing', icon:'FlaskConical', hue:'#C82668',
  },
  {
    // Photo source: https://bekaert.scene7.com/is/image/bekaert/Content_subpage_applications_choosing_the_right_floor?wid=1600
    category:'flooring', title:'Wall Finishes & Flooring', slug:'wall-finishes-flooring',
    shortDescription:'White cement, wall putty, primers, textures, epoxy and PU flooring, floor hardeners, tile adhesives and grouts.',
    seoTitle:'Wall Finishes & Flooring | SGPCC',
    seoDescription:'Order Birla White wall finishes and Flowcrete, Mapei, Cipy and MYK Laticrete flooring products for sites in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'Finished industrial concrete floor – SGPCC supply',
    brands:'Birla White · Flowcrete · Mapei · Cipy · MYK Laticrete', image:'/images/categories/bekaert-floor.jpg',
    href:'/services/wall-finishes-flooring', icon:'Grid2X2', hue:'#11AA34',
  },
]
export const buildingMaterials = services
export const allServices = services
export const flooringTypes = [
  {title:'Epoxy flooring',id:'epoxy',image:'warehouse',use:'Warehouse floors and cleanable industrial workspaces.'},
  {title:'PU flooring',id:'pu',image:'foodPlant',use:'Production areas requiring system-specific flexibility and resistance.'},
  {title:'PU-cementitious / Uncrete',id:'uncrete',image:'heavyDuty',use:'Wet processing, cold storage and demanding washdown zones.'},
]
export function getService(slug:string) {return allServices.find(s => s.slug===slug)}
