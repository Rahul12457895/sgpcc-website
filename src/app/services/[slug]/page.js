import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import config from '@/content/site.config'
import { getService, allServices } from '@/content/services'
import StockImage from '@/components/ui/StockImage'
import QuoteSection from '@/components/QuoteSection'

export const dynamicParams = false

export function generateStaticParams() { return allServices.map((service) => ({slug:service.slug})) }
export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  const {seoTitle:title,seoDescription:description,image,imageAlt}=s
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
  const jsonLd = [
    {'@context':'https://schema.org','@type':'Service','@id':`${pageUrl}#service`,name:service.title,description:service.shortDescription,url:pageUrl,provider:{'@id':`${config.siteUrl}/#business`},areaServed:{'@type':'Country',name:'India'}},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:config.siteUrl},{'@type':'ListItem',position:2,name:'Services',item:`${config.siteUrl}/#products`},{'@type':'ListItem',position:3,name:service.title,item:pageUrl}]},
  ]
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}}/><section className="bg-[#142333] text-white"><div className="container-responsive grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-20"><div><nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/" className="underline">Home</Link> / <Link href="/#products" className="underline">Services</Link> / {service.title}</nav><p className="mt-8 text-xs font-extrabold uppercase tracking-widest text-amber-300">B2B project supply</p><h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{service.title}</h1><p className="mt-5 text-lg leading-8 text-slate-200">{service.shortDescription}</p>
    {service.plywoodOptions && (
      <dl aria-label="Shuttering plywood options" className="mt-6 grid gap-3 sm:grid-cols-2">
        {service.plywoodOptions.map(({name, weightKg}) => (
          <div key={name} className="flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3">
            <dt className="font-bold">{name}</dt>
            <dd className="whitespace-nowrap text-lg font-extrabold text-amber-300">{weightKg} kg</dd>
          </div>
        ))}
      </dl>
    )}
    <div className="mt-8 flex flex-wrap gap-3"><a href="#quote" className="btn-primary">Request a quote <ArrowUpRight size={17}/></a><Link href="/#products" className="btn-dark"><ArrowLeft size={17}/> All services</Link></div></div><StockImage image={{src:service.image,alt:service.imageAlt}} priority className="aspect-[5/4] rounded-2xl" sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc(50vw - 48px), 100vw"/></div></section><section className="section-pad bg-white"><div className="container-responsive max-w-5xl"><p className="eyebrow">Specify your requirement</p><h2 className="section-title">Send us your project details</h2>{service.plywoodOptions ? (
      <p className="body-copy mt-5">For a plywood quote, include the product name, sheet size, thickness and number of sheets. If you need both options, list the quantity for each. Tell us your delivery city and when you need the order.</p>
    ) : <><p className="body-copy mt-5">For an accurate quotation, share your product specification or manufacturer preference, estimated area or quantity, delivery city and required date. Availability, suitability, lead times and pricing are confirmed per enquiry.</p><p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-slate-700">Have a bill of quantities or a preferred product? Include the grade, size and brand in your enquiry so our team can confirm availability and suitable options.</p></>}</div></section><QuoteSection defaultService={service.slug}/>
    <nav aria-labelledby="other-categories" className="container-responsive py-10">
      <h2 id="other-categories" className="type-h3 font-extrabold text-ink">Other categories</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {allServices.filter(s=>s.slug!==service.slug).map(s=>
          <li key={s.slug}><Link href={s.href} className="font-semibold text-brand-maroon hover:underline">{s.title}</Link></li>
        )}
      </ul>
      <div className="mt-6 flex flex-wrap gap-5 border-t border-brand-border pt-5 font-bold text-brand-maroon">
        <Link href="/#partners" className="hover:underline">Our brands</Link>
        <Link href="/#quote" className="hover:underline">Request a quote</Link>
      </div>
    </nav>
  </>
}
