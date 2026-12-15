import config from '@/content/site.config'

export default function ProductListSchema({items, heading}) {
  if (!items.length) return null
  const list = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: heading,
    itemListElement: items.map(({name, partner, description, image, href}, index) => ({
      '@type': 'ListItem', position: index + 1, url: config.siteUrl + href,
      item: {
        '@type': 'Product', url: config.siteUrl + href, name, description, brand: {'@type': 'Brand', name: partner.name},
        image: new URL(image, config.siteUrl).href,
      },
    })),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(list).replace(/</g, '\\u003c')}}/>
}
