import {supplyDescription} from '../content/supply-seo'
/** Canonical service source for navigation, cards, metadata and category treatments. */
export const FLOORING_PATH = '/epoxy-pu-uncrete-flooring'
export type ServiceIcon = 'Truck' | 'Layers3' | 'FlaskConical' | 'Blocks' | 'PanelsTopLeft' | 'Grid2X2' | 'Thermometer'
export type Service = {
  plywoodOptions?: { name: string; weightKg: number }[];
  category: string; title: string; slug: string; shortDescription: string; icon: ServiceIcon;
  seoTitle: string; seoDescription: string; imageAlt: string;
  image: string; href: string; section: string; hue: string;
}
export const categoryGroups = ['Structure', 'Construction Chemicals', 'Finishes & Plumbing']

function category(section:number, slug:string, title:string, shortDescription:string, image:string, icon:ServiceIcon):Service {
  return {
    slug, title, category:slug, section:categoryGroups[section], shortDescription, icon,
    href:'/categories/'+slug, image, imageAlt:title+' – SGPCC supply',
    hue:['#444791','#A1282F','#20766D'][section],
    seoTitle:title+' Supplier & Dealer in India | SGPCC',
    seoDescription:supplyDescription(title+' from SGPCC. '+shortDescription),
  }
}

export const services: Service[] = [
  category(0,'cement','Cement','Compare OPC, PPC, PSC and white cement for structural work, masonry and finishes.','/products/ultratech/ultratech-opc-53.jpg','Blocks'),
  category(0,'ready-mix-concrete','Ready Mix Concrete (RMC)','Choose ready-mix concrete for slabs, foundations and specialist pours. Plant coverage depends on site location.','/images/categories/ultratech-rmc.png','Truck'),
  category(0,'tmt-steel','TMT Steel Bars','Order reinforcement bars by grade and diameter, along with binding wire and steel mesh.','/images/categories/jsw-rebars.webp','Layers3'),
  category(0,'steel-fibre','Steel Fibre & Rebar Couplers','Explore steel fibre reinforcement and prefabricated links for industrial slabs and concrete structures.','/products/bekaert/bekaert-dramix-precast.jpg','Layers3'),
  {...category(0,'shuttering-plywood','Shuttering Plywood','Ask for film-faced shuttering plywood in standard sizes for concrete formwork.','/images/categories/shuttering-plywood.webp','PanelsTopLeft'),
    plywoodOptions:[{name:'Beyond Pro',weightKg:30},{name:'Beyond Pro Max',weightKg:34}]},
  category(0,'pinewood','Imported Pinewood (New Zealand)','Specify the section, length and quantity of imported pinewood required for your site.','/images/categories/pinewood.webp','PanelsTopLeft'),
  category(1,'waterproofing','Waterproofing','Protect foundations, roofs and wet areas with membranes, coatings, crystalline systems and underlay sheets.','/products/stp-limited/stp-waterproofing-membranes.jpg','FlaskConical'),
  category(1,'admixtures-curing','Concrete Admixtures, Curing & Shuttering Oil','Control workability, setting time and moisture retention with admixtures, curing compounds and release agents.','/products/mc-bauchemie/mc-admixtures.jpg','FlaskConical'),
  category(1,'industrial-flooring','Industrial Flooring','Specify epoxy, PU, floor hardeners, screeds and protective systems for factories, warehouses and car parks.','/images/categories/bekaert-floor.jpg','Grid2X2'),
  category(1,'grouts-repair','Grouts, Repair & Bonding','Source non-shrink grouts, repair mortars, bonding agents and injection systems for concrete repairs.','/products/stp-limited/stp-grouts.jpg','Blocks'),
  category(1,'sealants-joints','Sealants & Expansion Joints','Seal movement and construction joints with sealants, waterbars, filler boards, tapes and backer rods.','/products/mc-bauchemie/mc-joints-sealants.jpg','Layers3'),
  category(1,'tile-adhesives','Tile Adhesives, Grouts & Stone Care','Find adhesives, tile grouts, surface cleaners and protective sealers for ceramic tiles and natural stone.','/products/mapei/mapei-kerapoxy.png','Grid2X2'),
  category(2,'wall-finishes','Wall Putty, Plaster & Finishes','Prepare and finish walls with white cement putty, plaster additives, primers and textures.','/products/birla-white/birla-white-wall-putty.jpg','PanelsTopLeft'),
  category(2,'pipes-plumbing','Pipes, Plumbing & Drainage','Select pipe systems, fittings, chambers, tanks and conduits for water supply, drainage and utilities.','/images/categories/finolex-pipes.png','Blocks'),
]
export const buildingMaterials = services
export const allServices = services
export const flooringTypes = [
  {title:'Epoxy flooring',id:'epoxy',image:'warehouse',use:'Warehouse floors and cleanable industrial workspaces.'},
  {title:'PU flooring',id:'pu',image:'foodPlant',use:'Production areas requiring system-specific flexibility and resistance.'},
  {title:'PU-cementitious / Uncrete',id:'uncrete',image:'heavyDuty',use:'Wet processing, cold storage and demanding washdown zones.'},
]
export function getService(slug:string) {return allServices.find(s => s.slug===slug)}
