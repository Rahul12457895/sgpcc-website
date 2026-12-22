import products, {allProducts} from '@/content/products'
import {brands} from '@/content/brands'
import {getService} from '@/lib/services'

export const brandDirectory = brands.map(brand => {
  const records = allProducts.filter(p=>p.brand===brand.slug)
  const categories = [...new Set(records.map(p=>p.category))]
  const count = products.filter(p=>p.brand===brand.slug).length
  const enquiryCount = records.length - count
  return {...brand, categories, count, enquiryCount}
})

export const catalogue = products.map(product => {
  const partner = brands.find(b => b.slug === product.brand)
  const service = getService(product.category)
  if (!partner || !service) throw new Error('Unknown brand or category for ' + product.slug)
  return {
    ...product, partner, service,
    quoteName: product.brand === 'sgpcc-group-plywood' ? partner.name + ' ' + product.name : product.name,
    href: '/products/' + product.slug,
  }
})

export function brandsForType(type) {
  return new Set(catalogue.filter(p => (p.type ?? p.category) === type).map(p => p.brand))
}

// Send only the fields used by the interactive cards and carousels.
export function displayItem({service, partner, ...item}) {
  const {slug, name, href, logo, order} = partner
  for(const key of ['source','specifications','steps','coverage','limits','benefits','faqs','officialSourceUrl','datasheetUrl','sourceCheckedOn'])delete item[key]
  return {...item, categoryTitle:service.title, partner:{slug, name, href, logo, order}}
}
