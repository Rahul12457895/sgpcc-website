import {productOffer} from '@/content/supply-seo'
import config from '@/content/site.config'

export default function ProductListSchema({items, heading}) {

  const list = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: heading,
    itemListElement: items.map(({name, partner, description, image, categoryImage, href}, index) => ({
      '@type': 'ListItem', position: index + 1, url: config.siteUrl + href,
      item: {
        '@type': 'Product', url: config.siteUrl + href, name, description, brand: {'@type': 'Brand', name: partner.name},
        image: categoryImage ? undefined : new URL(image, config.siteUrl).href, offers: productOffer(config.siteUrl, href),
      },
    })),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(list).replace(/</g, '\\u003c')}}/>
}
