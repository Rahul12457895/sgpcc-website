import Link from 'next/link'
import {Boxes, CalendarDays, Layers, Phone} from 'lucide-react'
import BrandLogo from '@/components/BrandLogo'
import WhatsAppButton from '@/components/WhatsAppButton'
import {SizeEnquiry, SizeRange} from '@/components/ProductSizes'
import config from '@/content/site.config'
import {Presentation, Uses} from './Experience'
import s from './catalogue.module.css'

function Actions({subject, label='Get quote'}) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
    <WhatsAppButton service={subject} className="text-center">{label}</WhatsAppButton>
    <a href={'tel:' + config.contacts.phones[0].number.replace(/\s/g, '')} className="btn-dark">
      <Phone size={18} aria-hidden="true"/>Call sales
    </a>
  </div>
}

export function CTAStrip({brand, subject}) {
  return <section id="quote" className="border-t-2 border-brand-yellow bg-[#101939] text-white">
    <div className="container-responsive flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Need bulk {brand && brand.name + ' '}supply? <span className="block text-[#ffd453]">Get a project quote</span></h2>
      <Actions subject={subject} label="Get Quote on WhatsApp"/>
    </div>
  </section>
}

function Breadcrumb({service, brand, product}) {
  const links = [['Home','/'], ['Products','/#products'], [service.title,service.href]]
  if (brand) links.push([brand.name,brand.href])
  if (product) links.push([product.name,product.href])
  const schema = {
    '@context':'https://schema.org', '@type':'BreadcrumbList',
    itemListElement:links.map(([name,path],i) => ({
      '@type':'ListItem', name, position:i+1, item:config.siteUrl + path,
    })),
  }
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    {links.map(([name,path],i) => i===links.length-1
      ? <span key={path} aria-current="page">{name}</span>
      : <span className="inline-flex items-center gap-2" key={path}>
          <Link href={path} className="hover:underline">{name}</Link><span aria-hidden="true" className="text-slate-400">/</span>
        </span>)}
  </nav>
}

function ProductSpecs({product}) {
  return <div>
    <Uses uses={product.uses}/>
    {product.packs && <SizeRange product={product}/>}
    {product.sizes && <div className="mt-5">
      <table aria-label="Available sizes" className="w-full max-w-lg table-fixed rounded-xl bg-white/10 text-center text-sm font-bold">
        <caption className="mb-2 text-left text-xs font-bold uppercase tracking-wider">Available sizes</caption>
        <tbody><tr>{product.sizes.map(size =>
          <td key={size} className="border-r border-white/15 py-3 last:border-0">{size}</td>)}</tr></tbody>
      </table>
      <SizeEnquiry product={product}/>
    </div>}
  </div>
}

export default function Hero({service, brand, product, items, fallback}) {
  const mode = product ? 'product' : brand ? 'brand' : 'category'
  const title = product?.name ?? brand?.name ?? service.title
  const description = product?.description ?? (brand
    ? `Authorised dealer and distributor of ${brand.name} for industrial and commercial projects across India, from Bhiwadi, Gurugram, Pune and Delhi.`
    : service.shortDescription)
  const count = new Set(items.map(item=>item.brand)).size
  const eyebrow = product?.group ?? (brand ? 'Authorised Dealer' : 'Product category')
  return <Presentation key={mode + title} mode={mode} items={items} fallback={fallback}>
    <div className={s.copy}>
      <Breadcrumb service={service} brand={brand} product={product}/>
      <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:gap-6 lg:mt-9">
        {brand && !product && <div className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-[#edc870] bg-white text-ink shadow-lg shadow-black/20 lg:h-[110px] lg:w-[220px]">
          <BrandLogo brand={brand} badge priority/>
        </div>}
        <p className="type-overline text-[#ffd453]">{eyebrow}</p>
      </div>
      <h1 className={`mt-5 text-balance font-extrabold leading-[1.06] tracking-[-.05em] ${title.length>20 ? 'text-[clamp(2rem,4vw,4rem)]' : 'text-[clamp(2.7rem,5.6vw,5.5rem)]'}`}>{title}</h1>
      <p className="mt-5 max-w-xl leading-7 text-slate-200 sm:text-lg sm:leading-8">{description}</p>
      {!items.length ? <p className="mt-6 font-semibold text-[#ffd453]">Full product range available – ask our team</p> : product ? <ProductSpecs product={product}/> : <div className={s.chips}>
        <a href="#catalogue-title"><Boxes/>{items.length} {items.length===1?'product':'products'}</a>
        {brand ? <Link href={service.href}><Layers/>{items[0].type==='steel-fibre'?'Steel Fibre':service.title}</Link>
          : <a href="#brand-filter"><Layers/>{count} {count===1?'brand':'brands'}</a>}
        <span><CalendarDays/>Supplying since 1999</span>
      </div>}
      <div className="mt-8">
        <Actions subject={product?.quoteName ?? title} label={mode==='brand' ? 'Get '+title+' quote' : 'Get quote'}/>
      </div>
    </div>
  </Presentation>
}
