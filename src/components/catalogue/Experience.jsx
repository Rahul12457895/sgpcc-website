'use client'

import Link from 'next/link'
import ProductGallery from './ProductGallery'
import {SizeRange, SizeEnquiry} from '@/components/ProductSizes'
import {ChevronDown} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import {whatsappHref} from '@/content/site.config'
import Image from 'next/image'
import s from './catalogue.module.css'

export function Presentation({product, children, fallback}) {
  return <section className={s.hero}>
    <div className={'container-responsive '+s.layout}>
      {children}
      {product ? <ProductGallery product={product}/> :
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white">{fallback}</div>}
    </div>
    <a className={s.explore} href={product?'#product-range':'#brand-filter'}>
      {product?'Explore the range':'Explore products'} <ChevronDown aria-hidden size={17}/>
    </a>
  </section>
}

function Quote({product}) {
  return <a className={s.quote} aria-label={'Get quote for ' + product.name}
    target="_blank" rel="noopener noreferrer" href={whatsappHref('Hi SGPCC, I need a quote for ' + (product.quoteName??product.name) + '.')}>
    <FaWhatsapp size={19} aria-hidden="true"/>Get quote
  </a>
}

export function Uses({uses}) {
  if (!uses.length) return null
  return <div className="mt-5">
    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">Typical uses</p>
    <ul className="flex flex-wrap gap-1.5">
      {uses.map(use => <li key={use} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{use}</li>)}
    </ul>
  </div>
}

function ProductLink({product, children}) {
  return <Link prefetch={false} href={product.href} className="hover:underline">{children}</Link>
}

function ProductCard({item, Heading='h3'}) {
  function tilt(event) {
    if(event.pointerType!=='mouse' || !matchMedia('(min-width:768px) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return
    const box=event.currentTarget.getBoundingClientRect()
    const x=(event.clientX-box.left)/box.width-.5
    const y=(event.clientY-box.top)/box.height-.5
    event.currentTarget.firstElementChild.style.transform='perspective(1000px) rotateX('+(-16*y)+'deg) rotateY('+(16*x)+'deg)'
  }
  return <article className={s.card} onPointerMove={tilt} onPointerLeave={e=>{e.currentTarget.firstElementChild.style.transform=''}}>
    <div className={s.tilt}>
      <ProductLink product={item}><div className={s.cardArt}>
        <Image fill quality={90} src={item.image} alt={item.categoryImage ? item.categoryTitle : item.name+" – supplied by SGPCC"} sizes="(min-width:1280px) 390px, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"/>
      </div></ProductLink>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-xl font-extrabold leading-tight text-ink"><ProductLink product={item}>{item.name}</ProductLink></Heading>
        {item.categoryImage&&<p className="text-sm text-slate-copy">Category photo · Availability confirmed on enquiry</p>}
        <SizeRange product={item}/>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#46546C]" title={item.description}>{item.description}</p>
        <Uses uses={item.uses}/>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2 pt-5"><Quote product={item}/><SizeEnquiry product={item}/></div>
      </div>
    </div>
  </article>
}

export function Cards({items, headingLevel}) {
  return <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(item => <ProductCard key={item.slug} item={item} Heading={headingLevel}/>)}
  </div>
}
