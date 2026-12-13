import config from '@/content/site.config'
import { buildingMaterials, FLOORING_PATH } from '@/lib/services'
import {serviceAreas} from '@/content/service-areas'
export default function sitemap() {
  return [
    { url: config.siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${config.siteUrl}${FLOORING_PATH}`, changeFrequency: 'monthly', priority: 0.9 },
    ...serviceAreas.map(area => ({url: `${config.siteUrl}/locations/${area.slug}`, changeFrequency: 'monthly', priority: 0.7})),
    ...buildingMaterials.map((service)=>({url:`${config.siteUrl}${service.href}`,changeFrequency:'monthly',priority:0.65})),
  ]
}
