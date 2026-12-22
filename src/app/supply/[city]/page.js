import BulkSupply from '@/components/BulkSupply'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowUpRight, Phone} from 'lucide-react'
import config from '@/content/site.config'
import {areaDirectory,regions} from '@/content/regions'
import {catalogue} from '@/lib/catalogue'
import {publishedCities} from '@/content/cities'
import {brands} from '@/content/brands'
import {supplyDescription} from '@/content/supply-seo'
import {getService} from '@/lib/services'

export const dynamicParams = false

export function generateStaticParams(){
  return publishedCities.map(({slug})=>({city:slug}))
}

async function getHub(params){
  const {city} = await params
  const hub = publishedCities.find(entry=>entry.slug===city)
  if (!hub) notFound()
  return hub
}

const heading = hub=>'Building Materials Supplier in '+hub.name
const pageUrl = hub=>config.siteUrl+'/supply/'+hub.slug

export async function generateMetadata({params}){
  const hub = await getHub(params)
  const title = heading(hub)+' | SGPCC'
  const description = supplyDescription('Request a project quote for '+hub.name+', including '+hub.areas.slice(0,2).join(' and ')+'.')
  const url = pageUrl(hub)
  return {
    title:{absolute:title}, description, alternates:{canonical:url},
    openGraph:{type:'website',title,description,url,images:['/og-image.png']},
    twitter:{card:'summary_large_image',title,description,images:['/og-image.png']},
  }
}

export default async function SupplyPage({params}){
  const hub = await getHub(params)
  const {name,office,areas,faq} = hub
  const region=regions.find(r=>r.slug===areaDirectory.find(a=>a.slug===hub.slug)?.state)
  const priority=['chakan','neemrana','pune','manesar'].includes(hub.slug)
  const categories=[...new Set([...hub.categories,...(priority?['industrial-flooring','grouts-repair']:[]),...(hub.slug==='bhiwadi'?['cement','ready-mix-concrete','tmt-steel','shuttering-plywood','waterproofing']:[])])]
  const officeSlug = office.name==='Delhi'?'delhi-ncr':office.name.toLowerCase()
  const schema = [
    {'@context':'https://schema.org','@type':'Service', name:heading(hub),url:pageUrl(hub),
      provider:{'@id':config.siteUrl+'/#business'},areaServed:{'@type':'City',name,containedInPlace:{'@type':'Country',name:'India'}},
      description:hub.intro},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:config.siteUrl},
      {'@type':'ListItem',position:2,name:'Supply network',item:config.siteUrl+'/#service-areas'},
      {'@type':'ListItem',position:3,name,item:pageUrl(hub)},
    ]},
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([question,answer])=>({
      '@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer},
    }))},
  ]
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <section className="bg-[#101939] py-12 text-white sm:py-16">
      <div className="container-responsive">
        <nav aria-label="Breadcrumb" className="mb-9 text-sm text-slate-200">
          <Link href="/" className="underline">Home</Link> / <Link href="/#service-areas" className="underline">Supply network</Link> / {name}
        </nav>
        <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <p className="type-overline text-brand-yellow">{hub.state} · Project supply</p>
            <h1 className="type-h1 mt-4 font-extrabold">{heading(hub)}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{hub.intro}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="#bulk-quote" className="btn-primary">Request a quote <ArrowUpRight size={18}/></Link>
              <a className="inline-flex min-h-11 items-center gap-2 px-2 font-bold hover:text-brand-yellow"
                href={'tel:'+config.contacts.phones[0].number.replace(/\s/g,'')}><Phone size={18}/>Call sales</a>
            </div>
          </div>
          <aside className="rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-8">
            <h2 className="text-xl font-bold">Industrial areas around {name}</h2>
            <ul className="my-4 list-disc space-y-1 pl-5 marker:text-brand-yellow">
              {areas.map(area=><li key={area}>{area}</li>)}
            </ul>
            <p className="border-t border-white/20 pt-4 text-sm text-slate-200">Nearest SGPCC office</p>
            <Link href={'/locations/'+officeSlug} className="mt-1 inline-block font-bold text-brand-yellow hover:underline">
              {office.name} {office.name==='Bhiwadi'?'head office':'branch'} →
            </Link>
            <p className="mt-2 text-sm text-slate-200">
              {office.km ? 'About '+office.km+' km in a straight line from the office map pin to '+name+' city centre.' : 'The office map pin is within 1 km of the city centre.'}
              {' '}Road distances vary by site. City coordinates from <a className="underline" href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/" className="underline">CC BY 4.0</a>).
            </p>
          </aside>
        </div>
      </div>
    </section>
    <BulkSupply city={name}/>
    <section className="container-responsive py-12 sm:py-16">
      {region&&<Link className="mb-5 inline-block font-bold text-brand-maroon underline" href={'/supply/state/'+region.slug}>Industrial supply in {region.name} →</Link>}
      {hub.slug==='manesar'&&<div className="mb-8">
       <h2 className="type-h3 font-extrabold">Bulk UltraTech Cement Supply for Manesar Projects</h2>
       <p className="mt-3 max-w-3xl">SGPCC takes bulk UltraTech cement enquiries for factories, warehouses and contractors in Manesar. Share the cement type, quantity, site PIN code and unloading details for a quote with GST invoice.</p>
       <Link href="/brands/ultratech" className="font-bold underline">Check UltraTech options</Link>
      </div>}
      {priority&&<div className="mb-8">
       <h2 className="type-h3 font-extrabold">Industrial floors and machine foundations</h2>
       <p className="mt-3 max-w-3xl">Separate fresh pours from repairs. For a fresh floor, send the bay area, pour dates and traffic duty to check <Link href="/products/sika-chapdur-in" className="font-bold underline">Sika Chapdur IN</Link>. For baseplates or repairs, include gap dimensions and the approved <Link href="/categories/grouts-repair" className="font-bold underline">grout or repair mortar</Link>.</p>
      </div>}
      <h2 className="type-h2 font-extrabold">Materials for {name} projects</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {categories.map(getService).map(service=>
          <Link key={service.slug} href={service.href} className="rounded-2xl border border-brand-border bg-white p-6 hover:border-brand-maroon">
            <h3 className="text-lg font-bold text-brand-maroon">{service.title} →</h3>
            <p className="mt-2 text-slate-copy">{service.shortDescription}</p>
          </Link>)}
      </div>
      <h2 className="type-h2 mt-12 font-extrabold">Product and brand enquiries in {name}</h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {categories.map(slug=>catalogue.find(p=>p.category===slug && p.brand!=='ultratech')).filter(Boolean).map(p=><li key={p.href}><Link className="inline-flex min-h-11 items-center font-semibold underline" href={p.href}>{p.name}</Link></li>)}
        {brands.filter(brand=>hub.brands.includes(brand.slug)).map(brand=>
          <li key={brand.slug}><Link className="inline-flex min-h-11 items-center rounded-xl border border-brand-border bg-white px-5 font-bold hover:border-brand-maroon" href={brand.href}>{brand.name} →</Link></li>)}
      </ul>
    </section>
    <section className="border-t border-brand-border bg-white py-12 sm:py-16">
      <div className="container-responsive">
        <h2 className="type-h2 font-extrabold">Ordering materials in {name}</h2>
        <div className="mt-6 grid gap-7 lg:grid-cols-3">
          {faq.map(([question,answer])=><div key={question}>
            <h3 className="text-lg font-bold">{question}</h3>
            <p className="mt-2 leading-7 text-slate-copy">{answer}</p>
          </div>)}
        </div>
      </div>
    </section>
  </>
}
