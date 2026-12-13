import { buildingMaterials } from '@/lib/services'
export { FLOORING_PATH, allServices, flooringTypes, getService } from '@/lib/services'

// The separate flooring page filters its related links by these original IDs.
const flooringRelatedIds = {
  'cement-rmc-wall-finishes': 'cement-rmc',
  'tmt-steel-rcc-accessories': 'steel-fibres',
  'construction-chemicals-waterproofing': 'construction-chemicals',
}
export const services = buildingMaterials.map(service => ({
  ...service, slug: flooringRelatedIds[service.slug] ?? service.slug,
}))
