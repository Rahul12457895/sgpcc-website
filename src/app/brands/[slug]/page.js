import {supplyDescription} from '@/content/supply-seo'
import BulkSupply from '@/components/BulkSupply'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {brandDirectory, catalogue, displayItem} from '@/lib/catalogue'
import {Breadcrumb} from '@/components/catalogue/Hero'
import {LogoImage} from '@/components/BrandLogo'
import {heroPhotos} from './heroPhotos'
import {BadgeCheck, Truck, Headset, Tags, Phone, ArrowDown} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import {Orbit, BrandProducts, PeerStrip} from './BrandExperience'
import s from './brand.module.css'
import ProductListSchema from '@/components/catalogue/ProductListSchema'
import {brands} from '@/content/brands'
import config, {whatsappHref} from '@/content/site.config'
import {allProducts} from '@/content/products'
import {buildingMaterials} from '@/lib/services'

export const dynamicParams = false

export function generateStaticParams() {
  return brands.map(({slug}) => ({slug}))
}

async function getBrand(params) {
  const {slug} = await params
  const brand = brands.find(b => b.slug === slug)
  if (!brand) notFound()
  return brand
}

export async function generateMetadata({params}) {
  const {name, href, logo} = await getBrand(params)
  const title = `${name} Bulk Supplier in India | SGPCC`
  const description = supplyDescription(`Request bulk pricing from SGPCC for ${name}.`)
  const url = config.siteUrl + href
  return {
    title: {absolute: title}, description, alternates: {canonical: url},
    openGraph: {type: 'website', title, description, url, images: [{url: config.siteUrl + logo, alt: name + ' logo'}]},
    twitter: {card: 'summary', title, description, images: [logo]},
  }
}

function EnquiryList({brand}) {
  const products = allProducts.filter(product => product.brand === brand.slug)
  if (!products.length) return null
  return <section aria-labelledby="enquiry-products">
    <h2 id="enquiry-products" className="type-h3 font-extrabold text-ink">Products available on enquiry</h2>
    <ul className="mt-5 divide-y divide-brand-border rounded-2xl border border-brand-border bg-white px-5 sm:px-7">
      {products.map(product => {
        const subject = product.name.startsWith(brand.name) ? product.name : brand.name + ' – ' + product.name
        return <li key={product.slug} className="flex items-center justify-between gap-4 py-3">
          <span className="font-semibold text-ink">{product.name}</span>
          <a className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-brand-yellow px-4 text-sm font-bold text-ink hover:brightness-95"
            href={whatsappHref('Hi SGPCC, I need a quote for ' + subject + '.')}
            target="_blank" rel="noopener noreferrer" aria-label={'Get quote for ' + product.name}>
            Get quote
          </a>
        </li>
      })}
    </ul>
  </section>
}

export default async function BrandPage({params}) {
  const brand = await getBrand(params)
  const {name, note, url} = brand
  const {categories} = brandDirectory.find(b=>b.slug===brand.slug)
  const ranges = categories.map(slug=>buildingMaterials.find(service=>service.slug===slug))
  const items = catalogue.filter(item=>item.brand===brand.slug).map(displayItem)
  const photos = await heroPhotos(items.filter(item=>!item.categoryImage))
  const peers = brandDirectory.filter(b=>b.slug!==brand.slug && b.categories.some(c=>categories.includes(c)))
  const color = brand.color ?? '#22254E'
  const [r,g,b] = color.slice(1).match(/../g).map(hex=>Number.parseInt(hex,16)/255)
    .map(v=>v<=0.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
  const ink = .2126*r+.7152*g+.0722*b > .179 ? '#000' : '#fff'
  const quote = whatsappHref('Hi SGPCC, I need a quote for '+name+'.')
  const call = <a className={s.button} href={'tel:'+config.contacts.phones[0].number.replace(/\s/g,'')}><Phone size={17}/>Call sales</a>
  const total = items.length || allProducts.filter(p=>p.brand===brand.slug).length

  return <div style={{'--primary':color,'--dark':brand.colorDark ?? '#101939','--accent':brand.accent ?? '#FFD462','--contrast':ink}}>
    <ProductListSchema items={items} heading="All products"/>
    <section data-loop className={s.hero}>
      <div className={s.watermark} aria-hidden="true" style={{transform:'scale('+Math.min(1,13/name.length)+')'}}>{name}</div>
      <div className={'container-responsive relative z-10 grid items-center gap-6 py-7 lg:min-h-[560px] lg:py-4 '+(items.length?'lg:grid-cols-2':'')}>
        <div className="min-w-0 max-w-3xl">
          <Breadcrumb service={ranges[0]} brand={brand}/>
          <div className="mt-4 flex w-fit min-w-36 max-w-full p-[18px] items-center justify-center rounded-[20px] bg-white shadow-xl">
            <LogoImage src={brand.logo} name={name} alt={name+" logo"} height="56px" eager/>
          </div>
          <p className="type-overline mt-3 text-[var(--accent)]">Project procurement</p>
          <h1 className="mt-1 text-[34px] font-extrabold leading-[1.1] tracking-[-.045em] sm:text-[44px] xl:text-[56px]">{name}</h1>
          <p className="mt-2 text-[17px] font-medium leading-tight lg:text-xl">Bulk Supply &amp; Project Quote</p>
          <p className="mt-2 max-w-[520px] text-[17px] leading-snug text-white/90">Request a bulk {name} quote for your industrial or commercial project. We check availability for your site PIN code.</p>
          <div className={s.stats}>
            <span>{total} product{total===1?'':'s'}{!items.length && ' on enquiry'}</span>
            <span>{categories.length} categor{categories.length===1?'y':'ies'}</span>
            <span>Pan-India enquiries</span>
          </div>
          {!items.length && <p className="mt-2 font-semibold text-[var(--accent)]">Full product range available – ask our team</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={quote} target="_blank" rel="noopener noreferrer" className={s.button+' '+s.primary}><FaWhatsapp size={21}/>Get {name} quote on WhatsApp</a>
            <a href="#brand-products" className={s.button}>Browse products <ArrowDown size={17}/></a>
            {!items.length && call}
          </div>
        </div>
        {!!photos.length && <Orbit items={photos.map(({image,name,href})=>({image,name,href}))}/>}
      </div>
    </section>
    <BulkSupply product={name}/>
    <div id="brand-products">
      {items.length ? <BrandProducts key={brand.slug} name={name} items={items} categories={ranges.map(({title,slug})=>({title,slug}))}/>
        : <div className="container-responsive pt-12"><EnquiryList brand={brand}/></div>}
      <div className="container-responsive pb-14">
        {note && <p className="mt-8 rounded-xl border-l-4 border-brand-yellow bg-amber-50 p-5 text-sm leading-6 text-slate-700">{note}</p>}
        {ranges.map(service=><Link key={service.slug} href={service.href} className="mt-5 block font-bold text-brand-maroon hover:underline">Part of our {service.title} range →</Link>)}
      </div>
    </div>
    <section className="border-y border-brand-border bg-white py-14">
      <div className="container-responsive">
        <h2 className="type-h3 font-extrabold">Why buy {name} from SGPCC</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[BadgeCheck,'Genuine stock with GST invoice'],[Tags,'Project & bulk pricing'],[Truck,'Site delivery across NCR, Rajasthan & Pune'],[Headset,'Technical support & product selection']].map(([Icon,text])=>
            <li key={text} className="rounded-2xl bg-canvas p-6 text-lg font-bold"><Icon size={28} className="mb-4 text-[var(--dark)]"/>{text}</li>)}
        </ul>
      </div>
    </section>
    {!!peers.length && <PeerStrip brands={peers.map(({logo,href,name})=>({logo,href,name}))}/>}
    <section id="quote" className="bg-[var(--primary)] text-[var(--contrast)]">
      <div className="container-responsive flex flex-wrap items-center justify-between gap-6 py-12">
        <h2 className="type-h3 font-extrabold">Need {name} for your project?</h2>
        <div className="flex flex-wrap gap-3">
          <a href={quote} target="_blank" rel="noopener noreferrer" className={s.button+' bg-white text-ink'}><FaWhatsapp size={21}/>WhatsApp</a>
          {call}
        </div>
      </div>
    </section>
    {url && <div className="container-responsive py-6"><a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 underline underline-offset-4 hover:text-brand-maroon">Visit {name} official website</a></div>}
  </div>
}
