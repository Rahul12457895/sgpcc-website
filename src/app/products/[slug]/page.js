import {supplyDescription, productOffer} from '@/content/supply-seo'
import BulkSupply from '@/components/BulkSupply'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import ProductGuide from '@/components/ProductGuide'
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

export async function generateMetadata({params}) {
  const product = await getProduct(params)
  const {name, image, href} = product
  const title = (product.seoName || name)+' Bulk Supplier in India | SGPCC'
  const description = product.metaDescription || supplyDescription(`Request a bulk quote for ${name} from SGPCC.`)
  const url = config.siteUrl + href
  const photo = new URL(image, config.siteUrl).href
  return {
    title:{absolute:title}, description, keywords:product.keywords, alternates:{canonical:url},
    openGraph:{type:'website', title, description, url, images:[{url:photo, alt:product.categoryImage ? product.service.title : name + ' – supplied by SGPCC'}]},
    twitter:{card:'summary_large_image', title, description, images:[photo]},
  }
}

export default async function ProductPage({params}) {
  const product = await getProduct(params)
  const {name, slug, description, href, partner, service, image, group, type} = product
  const url = config.siteUrl + href
  const schema = {
      '@context':'https://schema.org', '@type':'Product', '@id':url+'#product',
      name, description, url, offers:productOffer(config.siteUrl, href), sku:slug, category:service.title,
      brand:{'@type':'Brand', name:partner.name},
      ...(product.keywords && {keywords:product.keywords}),
      ...(product.packs && {additionalProperty:{'@type':'PropertyValue', name:'Pack sizes', value:product.packs}}),
      manufacturer:{'@type':'Organization', name:partner.name, url:partner.url},
      image:product.categoryImage ? undefined : product.images.length>1 ? product.images.map(src=>new URL(src, config.siteUrl).href) : new URL(image, config.siteUrl).href,
  }
  const related = catalogue.filter(p => p.slug !== slug && (p.category === product.category || p.brand===product.brand))
    .sort((a,b) => Number(b.brand === product.brand) - Number(a.brand === product.brand) || Number(b.group === group) - Number(a.group === group)).slice(0,3).map(displayItem)

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <Hero service={service} brand={partner} product={product} items={[displayItem(product)]}/>
    <BulkSupply product={product.quoteName} category={product.category}/>
    <div id="product-range" className="container-responsive space-y-12 py-12 text-ink sm:py-16">
      <ProductGuide product={product}/>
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
      <BrandGrid category={product.category} exclude={partner.slug} heading="Other brands for this product type"
        allowed={brandsForType(type ?? product.category)}/>
    </div>
    <CTAStrip subject={product.quoteName}/>
  </>
}
