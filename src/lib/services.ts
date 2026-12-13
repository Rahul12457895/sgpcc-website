/** Canonical service source for navigation, cards, metadata and category treatments. */
export const FLOORING_PATH = '/epoxy-pu-uncrete-flooring'
export type ServiceIcon = 'Truck' | 'Layers3' | 'FlaskConical' | 'Blocks' | 'PanelsTopLeft' | 'Grid2X2' | 'Thermometer'
export type Service = {
  plywoodOptions?: { name: string; weightKg: number }[];
  title: string; slug: string; shortDescription: string; icon: ServiceIcon;
  seoTitle: string; seoDescription: string; imageAlt: string;
  image: string; href: string; brands: string; hue: string;
}
export const services: Service[] = [
  {
    title:'Cement, RMC & Wall Finishes', slug:'cement-rmc-wall-finishes',
    shortDescription:'OPC, PPC, ready-mix concrete, dry mix, white cement, wall putty and primers.',
    seoTitle:'Cement, RMC & Wall Finishes Supplier in Bhiwadi | SGPCC',
    seoDescription:'Order UltraTech cement and RMC, Birla White cement, wall putty and primers for bulk projects in Bhiwadi, Gurugram, Delhi NCR & Pune. Get a quote from SGPCC.',
    imageAlt:'UltraTech ready-mix concrete truck – SGPCC supply',
    brands:'UltraTech · Birla White', image:'/images/categories/cement.jpg',
    href:'/services/cement-rmc-wall-finishes', icon:'Truck', hue:'#FCA512',
  },
  {
    title:'TMT Steel & RCC Accessories', slug:'tmt-steel-rcc-accessories',
    shortDescription:'TMT bars from all primary and secondary brands, binding wire, steel fibre, cover blocks and RCC accessories.',
    seoTitle:'TMT Steel & RCC Accessories Dealer in Bhiwadi | SGPCC',
    seoDescription:'Get Tata Tiscon, JSW and Jindal Panther TMT bars, Bekaert steel fibres and RCC accessories for projects in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'TMT steel bars – SGPCC supply',
    brands:'Tata Tiscon · JSW · Jindal Panther · Bekaert', image:'/images/categories/tmt-steel.jpg',
    href:'/services/tmt-steel-rcc-accessories', icon:'Layers3', hue:'#444791',
  },
  {
    title:'Shuttering Plywood, Pinewood & Site Materials', slug:'shuttering-plywood-pinewood',
    shortDescription:'Film-faced shuttering plywood in both sizes and New Zealand imported pinewood in all sizes.',
    seoTitle:'Shuttering Plywood & Pinewood Supplier | SGPCC',
    seoDescription:'Source film-faced shuttering plywood from SGPCC Group Plywood and imported New Zealand pinewood for projects in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'Film-faced shuttering plywood – SGPCC supply',
    brands:'SGPCC Group Plywood', image:'/images/categories/plywood.jpg',
    href:'/services/shuttering-plywood-pinewood', icon:'PanelsTopLeft', hue:'#A1282F',
    plywoodOptions: [
      {name:'Beyond Pro', weightKg:30},
      {name:'Beyond Pro Max', weightKg:34},
    ],
  },
  {
    title:'Pipes & Plumbing', slug:'pipes-plumbing',
    shortDescription:'CPVC, UPVC and SWR pipes and fittings for project plumbing.',
    seoTitle:'Pipes & Plumbing Supplier in Bhiwadi | SGPCC',
    seoDescription:'Order Finolex and Supreme CPVC, UPVC and SWR pipes and fittings for project plumbing in Bhiwadi, Gurugram, Delhi NCR & Pune. Get a bulk quote from SGPCC.',
    imageAlt:'Finolex pipes and fittings – SGPCC supply',
    brands:'Finolex · Supreme', image:'/images/categories/finolex-pipes.png',
    href:'/services/pipes-plumbing', icon:'Blocks', hue:'#32B088',
  },
  {
    title:'Construction Chemicals & Waterproofing', slug:'construction-chemicals-waterproofing',
    shortDescription:'Admixtures, repair mortars, grouts, sealants, waterproofing, roofing and damp-proofing systems.',
    seoTitle:'Construction Chemicals & Waterproofing | SGPCC',
    seoDescription:'Buy Sika, Fosroc, Pidilite, MC-Bauchemie, Kryton and STP construction chemicals and waterproofing products in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'Construction chemicals and waterproofing products – SGPCC supply',
    brands:'Sika · Fosroc · Pidilite · MC-Bauchemie · Kryton · STP', image:'/images/categories/chemicals.png',
    href:'/services/construction-chemicals-waterproofing', icon:'FlaskConical', hue:'#C82668',
  },
  {
    title:'Industrial Flooring & Floor Treatment', slug:'industrial-flooring-floor-treatment',
    shortDescription:'Epoxy and PU flooring, floor hardeners, tile adhesives and grouts.',
    seoTitle:'Industrial Flooring & Floor Treatment | SGPCC',
    seoDescription:'Source Flowcrete, Mapei, Cipy and MYK Laticrete flooring products, hardeners, adhesives and grouts for sites in Bhiwadi, Gurugram, Delhi NCR & Pune.',
    imageAlt:'Power trowel finishing an industrial concrete floor',
    brands:'Flowcrete · Mapei · Cipy · MYK Laticrete', image:'/images/categories/floor-treatment.png',
    href:'/services/industrial-flooring-floor-treatment', icon:'Grid2X2', hue:'#11AA34',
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
