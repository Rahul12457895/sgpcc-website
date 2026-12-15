import { buildingMaterials } from '@/lib/services'
export { FLOORING_PATH, allServices, flooringTypes, getService } from '@/lib/services'

// The separate flooring page filters its related links by these original IDs.
const flooringRelatedIds = {cement:'cement-rmc', 'steel-fibre':'steel-fibres', waterproofing:'construction-chemicals'}
export const services = buildingMaterials.map(service => ({
  ...service, slug: flooringRelatedIds[service.slug] ?? service.slug,
}))
