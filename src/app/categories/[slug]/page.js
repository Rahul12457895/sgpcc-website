import {brandDirectory as brands} from '@/lib/catalogue'
import {allProducts} from '@/content/products'
import BulkSupply from '@/components/BulkSupply'
import {buying} from '@/content/purchasing'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import config from '@/content/site.config'
import {getService, allServices} from '@/lib/services'
import {catalogue, displayItem} from '@/lib/catalogue'
import Hero, {CTAStrip} from '@/components/catalogue/Hero'
import CategoryProducts from '@/components/catalogue/CategoryProducts'
import ProductListSchema from '@/components/catalogue/ProductListSchema'
import ServiceCard from '@/components/ServiceCard'
import CategoryPhoto from '@/components/CategoryPhoto'

export const dynamicParams = false

export function generateStaticParams() { return allServices.map((service) => ({slug:service.slug})) }
export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  const title=buying[slug][0]+' | SGPCC'
  const description=s.seoDescription
  const image = s.image
  const imageAlt = s.imageAlt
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
    .filter(item => item.category === slug)
    .sort((a,b)=>a.partner.order-b.partner.order)
    .map(displayItem)
  const enquiries = allProducts.filter(p=>p.category===slug && !p.image)
    .map(p=>({...p,partner:brands.find(b=>b.slug===p.brand)}))
    .sort((a,b)=>a.partner.order-b.partner.order)
  const schema = {
    '@context':'https://schema.org', '@type':'CollectionPage', '@id':pageUrl+'#service',
    name:service.title, description:service.shortDescription, url:pageUrl,
    publisher:{'@id':config.siteUrl+'/#business'}, areaServed:{'@type':'Country',name:'India'},
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <ProductListSchema items={items} heading="Products in this category"/>
    <Hero service={service} items={items} fallback={<CategoryPhoto service={service}/>}/>
    <BulkSupply product={service.title} category={slug}/>
    <div className="container-responsive py-12 sm:py-16">
      <section className="mb-10 max-w-3xl">
        <h2 className="type-h3 font-bold">{buying[slug][0]}</h2>
        <p className="my-3 leading-7">For a comparable quotation, include the {buying[slug][1]}.</p>
        <p className="leading-7">{buying[slug][3]}</p>
        <Link href="/industrial-supply-india" className="mt-3 inline-block font-bold text-brand-maroon underline">Check industrial supply regions →</Link>
      </section>
      <CategoryProducts key={slug} items={items} enquiries={enquiries}/>
    </div>
    <CTAStrip subject={service.title}/>
    <nav aria-labelledby="other-categories" className="container-responsive py-12 sm:py-16">
      <h2 id="other-categories" className="mb-6 text-3xl font-extrabold text-ink">Other categories</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allServices.filter(s=>s.slug!==slug).map(s=><ServiceCard key={s.slug} service={s}/>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-5 font-bold text-brand-maroon">
        <Link href="/#partners" className="hover:underline">Our brands</Link>
        <Link href="/#quote" className="hover:underline">Request a quote</Link>
      </div>
    </nav>
  </>
}
