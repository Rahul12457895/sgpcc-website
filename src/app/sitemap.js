import {regions} from '@/content/regions'
import {publishedCities} from '@/content/cities'
import {publishedProjects} from '@/content/projects'
import products from '@/content/products'
import {brands} from '@/content/brands'
import config from '@/content/site.config'
import { buildingMaterials, FLOORING_PATH } from '@/lib/services'
import {serviceAreas} from '@/content/service-areas'
export default function sitemap() {
  return [
    { url: config.siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${config.siteUrl}${FLOORING_PATH}`, changeFrequency: 'monthly', priority: 0.9 },
    {url: `${config.siteUrl}/brands`, changeFrequency: 'monthly', priority: 0.7},
    ...(publishedProjects.length ? [{url: config.siteUrl + '/projects', changeFrequency: 'monthly', priority: 0.7}] : []),
    ...publishedProjects.map(project => ({url: config.siteUrl + '/projects/' + project.slug, changeFrequency: 'monthly', priority: 0.6})),
    ...products.map(p => ({url: config.siteUrl + '/products/' + p.slug, changeFrequency: 'monthly', priority: 0.6})),
    ...brands.map(brand => ({url: config.siteUrl + brand.href, changeFrequency: 'monthly', priority: 0.6})),
    {url:config.siteUrl+'/industrial-supply-india'},
    ...regions.map(r=>({url:config.siteUrl+'/supply/state/'+r.slug})),
    ...publishedCities.map(city=>({url:config.siteUrl+'/supply/'+city.slug, changeFrequency:'monthly', priority:0.7})),
    ...serviceAreas.map(area => ({url: `${config.siteUrl}/locations/${area.slug}`, changeFrequency: 'monthly', priority: 0.7})),
    ...buildingMaterials.map((service)=>({url:`${config.siteUrl}${service.href}`,changeFrequency:'monthly',priority:0.65})),
  ]
}
