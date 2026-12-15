import BrandGrid from '@/components/BrandGrid'
import {brands} from '@/content/brands'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import config from '@/content/site.config'
import {getService, allServices} from '@/lib/services'
import {catalogue, displayItem} from '@/lib/catalogue'
import Hero, {CTAStrip} from '@/components/catalogue/Hero'
import CategoryProducts from '@/components/catalogue/CategoryProducts'
import ProductListSchema from '@/components/catalogue/ProductListSchema'
import ServiceCard from '@/components/ServiceCard'
import CategoryPhoto, {hasCategoryPhoto} from '@/components/CategoryPhoto'

export const dynamicParams = false

export function generateStaticParams() { return allServices.map((service) => ({slug:service.slug})) }
export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  const {seoTitle:title,seoDescription:description}=s
  const image = hasCategoryPhoto(s) ? s.image : '/og-image.png'
  const imageAlt = hasCategoryPhoto(s) ? s.imageAlt : 'SGPCC Building Materials'
  const url = `${config.siteUrl}${s.href}`
  return {
    title:{absolute:title}, description, alternates:{canonical:url},
    openGraph:{type:'website',title,description,url,images:[{url:image,alt:imageAlt}]},
    twitter:{card:'summary_large_image',title,description,images:[image]},
  }
}
export default async function ServicePage({ params }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  const pageUrl = `${config.siteUrl}${service.href}`
  const items = catalogue
    .filter(item => item.service.slug === slug || item.additionalSections?.[slug])
    .map(item => ({...displayItem(item), section: item.additionalSections?.[slug]}))
  const enquiryBrands = new Set(brands.filter(b=>b.category===service.category &&
    !items.some(item=>item.brand===b.slug)).map(b=>b.slug))
  const schema = {
    '@context':'https://schema.org', '@type':'Service', '@id':pageUrl+'#service',
    name:service.title, description:service.shortDescription, url:pageUrl,
    provider:{'@id':config.siteUrl+'/#business'}, areaServed:{'@type':'Country',name:'India'},
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <ProductListSchema items={items} heading="Products in this category"/>
    <Hero service={service} items={items} fallback={hasCategoryPhoto(service) ? <CategoryPhoto service={service}/> : null}/>
    <div className="container-responsive py-12 sm:py-16">
      {items.length>0 && <CategoryProducts key={slug} items={items}/>}
      {enquiryBrands.size>0 && <div className={items.length ? 'mt-12' : undefined}>
        <BrandGrid category={service.category} allowed={enquiryBrands} heading="Brands available on enquiry"/>
      </div>}
    </div>
    <CTAStrip subject={service.title}/>
    <nav aria-labelledby="other-categories" className="container-responsive py-12 sm:py-16">
      <h2 id="other-categories" className="mb-6 text-3xl font-extrabold text-ink">Other categories</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {allServices.filter(s=>s.slug!==slug).map(s=><ServiceCard key={s.slug} service={s}/>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-5 font-bold text-brand-maroon">
        <Link href="/#partners" className="hover:underline">Our brands</Link>
        <Link href="/#quote" className="hover:underline">Request a quote</Link>
      </div>
    </nav>
  </>
}
