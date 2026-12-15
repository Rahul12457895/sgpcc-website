import Link from 'next/link'
import {notFound} from 'next/navigation'
import {catalogue, displayItem} from '@/lib/catalogue'
import Hero, {CTAStrip} from '@/components/catalogue/Hero'
import {ProductGrid} from '@/components/catalogue/Experience'
import ProductListSchema from '@/components/catalogue/ProductListSchema'
import BrandGrid from '@/components/BrandGrid'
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
  const {name, slug, href, logo} = await getBrand(params)
  const fullTitle = `${name} Dealer in Bhiwadi, Delhi NCR & Pune | SGPCC`
  const title = fullTitle.length < 60 ? fullTitle : `${name} Dealer – Bhiwadi, NCR & Pune | SGPCC`
  const examples = catalogue.filter(p=>p.brand===slug).slice(0,2).map(p=>p.name)
  const description = examples.length
    ? `SGPCC is an authorised dealer for ${name}. Products include ${examples.join(' and ')}.`
    : `Contact SGPCC, an authorised ${name} dealer, for the full range, project pricing and delivery from Bhiwadi, Gurugram, Pune and Delhi.`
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
  const {name, category, note, url} = brand
  const service = buildingMaterials.find(s => s.category === category)
  const items = catalogue.filter(item=>item.brand===brand.slug).map(displayItem)
  const fibre = brand.slug === 'bekaert'
  return <>
    <ProductListSchema items={items} heading="All products"/>
    <Hero brand={brand} service={service} items={items}/>
    <div className="container-responsive py-12 sm:py-16">
      {items.length ? <ProductGrid items={items}/> : <EnquiryList brand={brand}/>}
      {note && <p className="mt-8 rounded-xl border-l-4 border-brand-yellow bg-amber-50 p-5 text-sm leading-6 text-slate-700">{note}</p>}
      <Link href={service.href} className="mt-6 inline-block font-bold text-brand-maroon hover:underline">{fibre ? 'Related: TMT Steel & RCC range →' : 'Part of our ' + service.title + ' range →'}</Link>
      <div className="mt-12 empty:hidden">
        <BrandGrid category={category} exclude={brand.slug} heading="Other brands in this category"/>
      </div>
    </div>
    <CTAStrip brand={brand} subject={name}/>
    {url && <div className="container-responsive py-6"><a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 underline underline-offset-4 hover:text-brand-maroon">Visit {name} official website</a></div>}
  </>
}
