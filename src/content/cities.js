// City centres from GeoNames IN (CC BY 4.0). Office pins in site.config are approximate.
// Set draft: true on any hub that is not ready for publication.
import config from './site.config'

const hubs = [
  {
    slug:'bhiwadi', name:'Bhiwadi', state:'Rajasthan', centre:[28.21024,76.86056],
    areas:['Bhiwadi Industrial Area','Chopanki','Khushkhera'],
    intro:'A factory extension in Bhiwadi can involve two separate orders. The civil team needs steel and cement at the new bay, while the maintenance team needs floor repairs inside the running plant.',
    categories:['cement','tmt-steel','industrial-flooring','grouts-repair'], brands:['ultratech','tata-tiscon','sika','fosroc'],
    faq:[
      ['Can I split one Bhiwadi enquiry between two factory gates?','Label each quantity with its gate, receiving contact and unloading requirements. Ask for the freight split before placing the order.'],
      ['What should I send for a Chopanki floor repair?','Mark the damaged bays on a floor plan and include photos of joints, traffic routes and the shutdown window.'],
      ['Does a Khushkhera concrete pour need a separate booking?','Yes. Give the pour location, concrete grade and cubic metres so plant coverage and truck spacing can be checked.'],
    ],
  },
  {
    slug:'neemrana', name:'Neemrana', state:'Rajasthan', centre:[27.99193,76.38543],
    areas:['Japanese Zone, Majrakath','RIICO Industrial Area','EPIP Neemrana'],
    intro:'For a production line installation in Neemrana, separate the foundation pour from the machine base grouting. The two packages often have different approval dates, receiving teams and storage needs.',
    categories:['grouts-repair','admixtures-curing','tmt-steel'], brands:['fosroc','sika','jsw'],
    faq:[
      ['What helps with Japanese Zone gate clearance?','Send the plot number, contractor name and the plant’s vehicle pass requirements before a vehicle is arranged.'],
      ['How do I request quotations for machine bases at EPIP?','Attach the approved grout specification, base dimensions and number of installations. Flag any materials that must arrive before the equipment.'],
      ['Can I compare approved makes for a RIICO project?','List the approved brands against each bill item. We can separate compliant quotes from alternatives awaiting consultant approval.'],
    ],
  },
  {
    slug:'alwar', name:'Alwar', state:'Rajasthan', centre:[27.56246,76.625],
    areas:['Matsya Industrial Area (MIA)','MIA Extension','Agro Food Park'],
    intro:'For an Alwar processing facility, price wet production rooms separately from dry storage. A floor exposed to frequent washing needs a different product review from a warehouse aisle carrying pallets.',
    categories:['industrial-flooring','waterproofing','pipes-plumbing'], brands:['flowcrete','sika','finolex'],
    faq:[
      ['What details matter for an Agro Food Park wash area?','Include the wash temperature, cleaning agents and floor area. Attach any surface or hygiene approvals specified for the room.'],
      ['How should MIA drainage fittings be counted?','Break the list down by pipe diameter, fitting type and room so the site team can check each delivery against its drawings.'],
      ['Can the MIA Extension order include roof work?','Send a separate roof measurement with the existing surface and leak locations. This keeps roof quantities distinct from production floor materials.'],
    ],
  },
  {
    slug:'jaipur', name:'Jaipur', state:'Rajasthan', centre:[26.91962,75.78781],
    areas:['Sitapura','Vishwakarma Industrial Area','Malviya Industrial Area'],
    intro:'Jaipur fit-outs often move from a sample room to several finished floors. Record the approved tile, joint colour and wall finish before requesting quantities for the remaining rooms.',
    categories:['tile-adhesives','wall-finishes','waterproofing'], brands:['mapei','myk-laticrete','birla-white','pidilite'],
    faq:[
      ['What should a Sitapura showroom tile schedule include?','Note the tile dimensions, backing, surface and whether the installation is on a wall or floor. Send separate areas for the entrance and display bays.'],
      ['Can I request the same grout shade for several Jaipur floors?','Include the approved shade code and total quantity so batch availability can be checked together.'],
      ['How do I plan deliveries to a working unit in Vishwakarma?','Tell us which entrance accepts trucks and when production traffic clears. Identify any materials that must go to an off-site store.'],
    ],
  },
  {
    slug:'gurugram', name:'Gurugram', state:'Haryana', centre:[28.4601,77.02635],
    areas:['Udyog Vihar','Sector 37 Industrial Area'],
    intro:'For a Gurugram commercial build, group purchases by tower and floor. Keep reinforcement for structural work separate from basement waterproofing and the later plumbing installation.',
    categories:['tmt-steel','shuttering-plywood','waterproofing','pipes-plumbing'], brands:['tata-tiscon','sgpcc-group-plywood','kryton','supreme'],
    faq:[
      ['Can I quote two Gurugram towers from one steel schedule?','Yes. Show diameter and tonnage by tower, then list the release dates for each slab.'],
      ['What matters for basement work in Sector 37?','Identify the slab, retaining walls and construction joints on the drawing. State whether the request is for a new pour or remedial work.'],
      ['How do I handle limited storage in Udyog Vihar?','Give the maximum quantity that can be received at once and the service lift timings for smaller packs. Ask for a phased freight estimate.'],
    ],
  },
  {
    slug:'manesar', name:'Manesar', state:'Haryana', centre:[28.35311,76.94036],
    areas:['IMT Manesar','IMT Manesar Sector 8'],
    intro:'An IMT Manesar production shutdown leaves little room for missing repair materials. Build the order around the equipment move, the maintenance window and the date forklifts return to the bay.',
    categories:['industrial-flooring','grouts-repair','sealants-joints'], brands:['cipy','fosroc','sika'],
    faq:[
      ['How should an IMT workshop describe forklift aisle damage?','Send the width and length of each affected lane, close-ups of worn joints and the normal wheel loads if known.'],
      ['Can machine grout and joint sealant be quoted separately for Sector 8?','Yes. Identify the baseplate reference for each grout line and joint dimensions for the sealant lines.'],
      ['When should I request material for a Manesar shutdown?','Share the planned isolation and restart times as soon as maintenance approves them. Allow for the specified curing period when planning the work.'],
    ],
  },
  {
    slug:'delhi', name:'Delhi', state:'Delhi NCR', centre:[28.65195,77.23149],
    areas:['Okhla','Bawana','Narela'],
    intro:'A single Delhi refurbishment contract may cover units at opposite ends of the city. Split the order by address before comparing freight, especially when the receiving lanes suit different vehicle sizes.',
    categories:['wall-finishes','tile-adhesives','pipes-plumbing'], brands:['birla-white','myk-laticrete','finolex'],
    faq:[
      ['What access details help for an Okhla renovation?','Specify the phase, lane, gate width and space for unloading. Include the building manager’s permitted delivery slot.'],
      ['Can Bawana and Narela share one purchase enquiry?','Yes. Provide quantities for each unit so we can check separate dispatches against a multi-stop option.'],
      ['How should I flag access restrictions in Delhi?','Share current gate permissions and vehicle restrictions with the Delhi team. Include a gate contact for the driver.'],
    ],
  },
  {
    slug:'noida', name:'Noida', state:'Uttar Pradesh', centre:[28.58,77.33],
    areas:['Sector 63','Sector 65','Sector 80'],
    intro:'For a Noida office or electronics fit-out, distinguish occupied floors from areas still under construction. The site team can then match deliveries to service lifts, clean storage and room handovers.',
    categories:['industrial-flooring','tile-adhesives','pipes-plumbing'], brands:['flowcrete','mapei','supreme'],
    faq:[
      ['What if a Sector 63 drawing calls for an antistatic floor?','Send the consultant’s electrical performance requirement and system reference. A standard epoxy quote does not establish antistatic performance.'],
      ['Can I order plumbing materials by floor for Sector 65?','Provide a riser schedule and fittings list by level. Mention the maximum pipe length the service lift can accept.'],
      ['How do I quote a Sector 80 lobby separately from the workshop?','Give the lobby tile schedule and workshop floor specification as two packages, with the handover date for each.'],
    ],
  },
  {
    slug:'greater-noida', name:'Greater Noida', state:'Uttar Pradesh', centre:[28.49615,77.53601],
    areas:['Surajpur','Kasna','Ecotech industrial sectors'],
    intro:'For a large warehouse in Greater Noida, mark the pour sequence on the slab plan. Reinforcement, concrete additives and joint materials can then be priced against the bays where they will be used.',
    categories:['steel-fibre','admixtures-curing','sealants-joints'], brands:['bekaert','sika','fosroc'],
    faq:[
      ['What should I include for a Surajpur fibre enquiry?','Send the engineer-approved fibre type, dosage and concrete volume per bay. Include the planned pour sequence.'],
      ['How can I avoid confusion between Ecotech sites?','Give the full Ecotech sector, plot number and map pin for the goods entrance. Keep the billing address in a separate field.'],
      ['Can I request a joint material schedule for a Kasna warehouse?','Supply the joint layout, lengths, widths and approved detail for the dock and internal slabs separately.'],
    ],
  },
  {
    slug:'faridabad', name:'Faridabad', state:'Haryana', centre:[28.41124,77.31316],
    areas:['IMT Faridabad','Sector 24','Sector 25'],
    intro:'For a Faridabad engineering unit adding a machine pit, the excavation, new concrete and reinstatement of the surrounding floor are distinct purchases. Mark the boundary of each on the shop drawing.',
    categories:['tmt-steel','waterproofing','grouts-repair'], brands:['jsw','kryton','fosroc'],
    faq:[
      ['How should I specify pit waterproofing at IMT Faridabad?','Include the pit depth, construction joint details and any evidence of water ingress. Identify whether concrete has already been poured.'],
      ['Can I request repair mortar for a Sector 24 loading bay?','Send the repair area and depth range with photographs of broken edges. List any existing product approval from the plant.'],
      ['What if a Sector 25 fabrication unit has no space for long bars?','Tell us the maximum unloading length and attach the approved cutting schedule. We can check supply options against those limits.'],
    ],
  },
  {
    slug:'sonipat', name:'Sonipat', state:'Haryana', centre:[28.99478,77.01937],
    areas:['Kundli','Rai','Barhi'],
    intro:'Kundli, Rai and Barhi are separate receiving points. For a contractor working across the Sonipat corridor, a plot-wise order helps compare the cost of individual loads with consolidated procurement.',
    categories:['cement','steel-fibre','industrial-flooring'], brands:['ultratech','bekaert','flowcrete'],
    faq:[
      ['Which address should I give for a Kundli warehouse?','Use the estate phase and goods gate pin. A Sonipat billing address alone does not identify the receiving warehouse.'],
      ['How do I price a Rai cold store floor?','Separate the loading apron from the temperature-controlled rooms. Provide the operating temperatures and consultant-approved build-up for each zone.'],
      ['Can a Barhi site receive cement in stages?','Include daily consumption and dry storage capacity. Ask the team to check suitable load sizes and freight for each release.'],
    ],
  },
  {
    slug:'pune', name:'Pune', state:'Maharashtra', centre:[18.51957,73.85535],
    areas:['Bhosari Industrial Area','Pimpri-Chinchwad'],
    intro:'The Pune branch in Moshi handles enquiries for factory maintenance and new construction. For a plant upgrade, separate the workshop coating schedule from structural repairs around columns and loading doors.',
    categories:['industrial-flooring','grouts-repair','admixtures-curing'], brands:['cipy','flowcrete','mc-bauchemie'],
    faq:[
      ['Where should I direct a Bhosari maintenance enquiry?','Send it to the sales team with the Bhosari plot number and request coordination through the Moshi office.'],
      ['Can I compare floor coatings for a Pimpri assembly line?','Include the current coating, operating loads and cleaning routine. Ask for a comparison against the plant’s approved finish.'],
      ['What if the Pune repair is planned for a weekend?','State the last working shift and planned reopening time. Identify the materials needed before the maintenance team mobilises.'],
    ],
  },
  {
    slug:'chakan', name:'Chakan', state:'Maharashtra', centre:[18.76059,73.86351],
    areas:['Chakan MIDC Phase I','Phase II','Phase III','Phase IV'],
    intro:'An automotive supplier in Chakan may have a materials gate and a separate entrance for installation contractors. Mark the freight entrance on the order and distinguish assembly bays from dispatch aisles.',
    categories:['industrial-flooring','sealants-joints','steel-fibre'], brands:['bekaert','sika','flowcrete'],
    faq:[
      ['Is a Chakan MIDC plot number enough for dispatch?','Include the phase from I to IV, the plot number and receiving gate. Confirm whether an advance vehicle registration is needed.'],
      ['How do I quote joints between Chakan assembly bays?','Share the joint schedule and identify crossings used by trolleys or forklifts. Specify the sealant system shown on the approved drawing.'],
      ['Can the Moshi team quote fibres for a new dispatch hall?','Yes. Provide the specified fibre model and tonnage by pour. Mark any bays that have different engineer-approved designs.'],
    ],
  },
  {
    slug:'mumbai', name:'Mumbai', state:'Maharashtra', centre:[19.07283,72.88261],
    areas:['Marol Industrial Estate','Andheri East','SEEPZ'],
    intro:'For Mumbai retrofits, unloading space and vertical access can determine how much material a site can accept. Price the work by floor and identify which packs must move through a goods lift.',
    categories:['waterproofing','sealants-joints','pipes-plumbing'], brands:['pidilite','stp-limited','supreme','finolex'],
    faq:[
      ['What information helps with a Marol terrace enquiry?','Include the terrace area, existing finish, number of outlets and details of any previous treatment. Attach photographs around parapets and drains.'],
      ['How do I plan pipe deliveries to Andheri East?','Check the loading area and lift dimensions before specifying pipe lengths. Share the longest length that can reach the work floor.'],
      ['Can a delivery be arranged inside SEEPZ?','Send the unit’s entry procedure and the approved receiving contact. Vehicle and document requirements must be confirmed with the consignee first.'],
    ],
  },
  {
    slug:'ahmedabad', name:'Ahmedabad', state:'Gujarat', centre:[23.02579,72.58727],
    areas:['Vatva GIDC','Naroda GIDC'],
    intro:'For Vatva and Naroda plant work, divide the material list by exposure. Floors near process equipment, outdoor yards and dry packing rooms may need separate coating and joint specifications.',
    categories:['industrial-flooring','sealants-joints','grouts-repair'], brands:['sika','fosroc','cipy'],
    faq:[
      ['What should a Vatva process floor enquiry include?','List substances that may contact the floor, their concentrations and expected contact times. Include the plant’s approved chemical resistance requirements.'],
      ['Can a Naroda repair order include equipment grout?','Yes. Keep the baseplate grout and concrete patch repairs on separate lines with dimensions and pack requirements for each.'],
      ['Will my Ahmedabad order travel from Pune?','The nearest office is a coordination point. The actual dispatch source depends on the approved make, stock position, load size and freight.'],
    ],
  },
  {
    slug:'indore', name:'Indore', state:'Madhya Pradesh', centre:[22.71792,75.8333],
    areas:['Sanwer Road Industrial Area','Pologround','Palda'],
    intro:'For an Indore distribution facility, split materials between the yard, loading dock and internal racking aisles. Each part can have a different pour date and handover sequence.',
    categories:['steel-fibre','admixtures-curing','industrial-flooring'], brands:['bekaert','mc-bauchemie','sika'],
    faq:[
      ['How do I identify a Sanwer Road delivery point?','Include the industrial sector letter, plot number and junction nearest the goods entrance. Indicate whether trailers can turn inside the site.'],
      ['What helps price a Pologround floor refurbishment?','Mark the existing floor finish, damaged patches and racking that will stay in place. Give usable work areas for each phase.'],
      ['Can I request separate admixture pricing for Palda yard pours?','Provide the mix design reference, approved admixture and planned volume by pour. State whether the batching plant or the project site will receive it.'],
    ],
  },
  {
    slug:'ludhiana', name:'Ludhiana', state:'Punjab', centre:[30.91204,75.85379],
    areas:['Focal Point','Industrial Area A','RK Road'],
    intro:'For a Ludhiana workshop expansion, distinguish steel for the new structure from materials for existing machinery foundations. Heavy loads and small repair packs can require different unloading arrangements.',
    categories:['tmt-steel','grouts-repair','industrial-flooring'], brands:['jindal-panther','tata-tiscon','fosroc','flowcrete'],
    faq:[
      ['What details are needed for a Focal Point steel delivery?','State the phase and plot, the required bar lengths and the unloading equipment available. Include the tonnage for each diameter.'],
      ['Can I request flooring for an Industrial Area A machine shop?','Describe oil exposure and the current floor condition, including any previous coating. Attach the specified finish and production restart date.'],
      ['How can I compare landed costs for RK Road?','Ask for material charges and freight to the named gate separately. Identify any smaller follow-up loads so the comparison covers the whole order.'],
    ],
  },
]

const offices = [{city:'Bhiwadi',lat:config.contacts.lat,lng:config.contacts.lng}, ...config.contacts.offices.filter(o=>!o.city.startsWith("Gurugram"))]
function nearestOffice([lat,lng]) {
  const rad = Math.PI / 180
  return offices.map(office => {
    const a = Math.sin((lat-office.lat)*rad/2)**2 +
      Math.cos(lat*rad)*Math.cos(office.lat*rad)*Math.sin((lng-office.lng)*rad/2)**2
    return {name:office.city.split(',')[0], km:Math.round(12742*Math.asin(Math.sqrt(a)))}
  }).sort((a,b)=>a.km-b.km)[0]
}

export const cities = hubs.map(hub=>{
  const complete = hub.intro && hub.centre?.length===2 && hub.areas?.length &&
    hub.categories?.length && hub.brands?.length && hub.faq?.length===3 &&
    hub.faq.every(([question,answer])=>question && answer)
  return {...hub, office:complete ? nearestOffice(hub.centre) : null, draft:Boolean(hub.draft || !complete)}
})
export const publishedCities = cities.filter(city=>!city.draft)
