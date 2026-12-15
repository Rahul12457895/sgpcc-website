import products from '@/content/products'
import {brands} from '@/content/brands'
import {getService} from '@/lib/services'

// Accept both the catalogue's short keys and full service slugs.
const categorySlugs = {
  'tmt-steel': 'tmt-steel-rcc-accessories',
  plywood: 'shuttering-plywood-pinewood',
  pipes: 'pipes-plumbing',
  chemicals: 'construction-chemicals-waterproofing',
  'finishes-flooring': 'wall-finishes-flooring',
}

export const catalogue = products.map(product => {
  const partner = brands.find(b => b.slug === product.brand)
  const service = getService(categorySlugs[product.category] ?? product.category)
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
  const {slug, name, href, logo} = partner
  delete item.source
  return {...item, partner:{slug, name, href, logo}}
}
