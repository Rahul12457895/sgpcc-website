import Link from 'next/link'
import {notFound} from 'next/navigation'
import BrandGrid from '@/components/BrandGrid'
import Hero, {CTAStrip} from '@/components/catalogue/Hero'
import {Cards} from '@/components/catalogue/Experience'
import ProductListSchema from '@/components/catalogue/ProductListSchema'
import config from '@/content/site.config'
import {catalogue, brandsForType, displayItem} from '@/lib/catalogue'

export const dynamicParams = false
export function generateStaticParams() {
  return catalogue.map(({slug}) => ({slug}))
}

async function getProduct(params) {
  const {slug} = await params
  const product = catalogue.find(p => p.slug === slug)
  if (!product) notFound()
  return product
}

function productDescription({name, partner, uses}) {
  const label = name.startsWith(partner.name.split(' ')[0]) ? name : partner.name + ' ' + name
  const start = `Order ${label} from SGPCC, an authorised dealer.`
  const use = uses[0].replace(/^[A-Z][a-z]/, match => match.toLowerCase())
  const base = `${start} Suitable for ${use}.`
  const endings = [
    'Request bulk pricing and delivery details for your project site across India.',
    'Request a bulk quote and delivery details for your project.',
    'Get a bulk quote for your project site.',
    'Get a project quote.',
    '',
  ]
  return endings.map(end => (base + ' ' + end).trim()).find(text => text.length <= 160)
    ?? `${label} for ${use}. Request pricing from SGPCC, an authorised dealer.`
}

export async function generateMetadata({params}) {
  const product = await getProduct(params)
  const {name, partner, image, href} = product
  const title = product.seoTitle ?? [' Dealer in Bhiwadi, Delhi NCR & Pune | SGPCC', ' Dealer in Bhiwadi & Delhi NCR | SGPCC',
    ' Dealer in Bhiwadi | SGPCC', ' Dealer | SGPCC', ' | SGPCC', '']
    .map(suffix => name + suffix).find(value => value.length <= 60) ?? name.slice(0,60)
  const description = productDescription(product)
  const url = config.siteUrl + href
  const photo = new URL(image, config.siteUrl).href
  return {
    title:{absolute:title}, description, keywords:product.keywords, alternates:{canonical:url},
    openGraph:{type:'website', title, description, url, images:[{url:photo, alt:name + ' – supplied by SGPCC'}]},
    twitter:{card:'summary_large_image', title, description, images:[photo]},
  }
}

export default async function ProductPage({params}) {
  const product = await getProduct(params)
  const {name, slug, description, href, partner, service, image, group, type} = product
  const url = config.siteUrl + href
  const schema = {
      '@context':'https://schema.org', '@type':'Product', '@id':url+'#product',
      name, description, url, sku:slug, category:service.title,
      brand:{'@type':'Brand', name:partner.name},
      ...(product.keywords && {keywords:product.keywords}),
      ...(product.packs && {additionalProperty:{'@type':'PropertyValue', name:'Pack sizes', value:product.packs}}),
      manufacturer:{'@type':'Organization', name:partner.name, url:partner.url},
      image:new URL(image, config.siteUrl).href,
  }
  const related = catalogue.filter(p => p.brand === product.brand && p.slug !== slug)
    .sort((a,b) => Number(b.group === group) - Number(a.group === group)).slice(0,3).map(displayItem)

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <Hero service={service} brand={partner} product={product} items={[displayItem(product)]}/>
    <div id="product-range" className="container-responsive space-y-12 py-12 text-ink sm:py-16">
      <nav aria-label="Product range" className="flex flex-wrap gap-x-8 gap-y-4 rounded-2xl border border-brand-border bg-white p-6">
          <Link className="font-bold text-brand-maroon hover:underline" href={partner.href}>All {partner.name} products →</Link>
          <Link className="font-bold text-brand-maroon hover:underline" href={service.href}>{service.title} →</Link>
          {partner.note && <p className="text-sm leading-6 text-slate-600">{partner.note}</p>}
      </nav>
      {related.length>0 && <section>
        <ProductListSchema items={related} heading="Related products"/>
        <h2 className="mb-5 text-3xl font-extrabold">Related products</h2>
        <Cards items={related}/>
      </section>}
      <BrandGrid category={partner.category} exclude={partner.slug} heading="Other brands for this product type"
        allowed={brandsForType(type ?? product.category)}/>
    </div>
    <CTAStrip subject={product.quoteName}/>
  </>
}
