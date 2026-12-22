'use client'

import {whatsappHref} from '@/content/site.config'
import Link from 'next/link'
import {useState} from 'react'
import MoreProductLinks from '@/components/MoreProductLinks'
import BrandLogo from '@/components/BrandLogo'
import {Cards} from './Experience'
import BrandTiles from './BrandTiles'

function BrandGroups({groups}) {
  return groups.map(entries => {
    const {partner} = entries[0]
    return <div key={partner.slug} className="mt-7">
      <h3 className="mb-4 text-xl font-extrabold text-ink sm:text-2xl">
        <Link href={partner.href} className="inline-flex items-center gap-4 hover:text-brand-maroon">
          <span aria-hidden="true" className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white">
            <BrandLogo brand={partner} badge/>
          </span>
          {partner.name}
        </Link>
      </h3>
      <Cards items={entries} headingLevel="h4"/>
    </div>
  })
}

export default function CategoryProducts({items, enquiries}) {
  const [selected, setSelected] = useState(null)
  const [expanded, setExpanded] = useState(false)
  function selectBrand(slug) {
    setSelected(slug)
    setExpanded(false)
  }
  const grouped = Object.groupBy([...items,...enquiries],item=>item.brand)
  const brands = Object.values(grouped).map(group=>group[0].partner).sort((a,b)=>a.order-b.order)
  const active = brands.find(b=>b.slug===selected)
  const visible = active ? items.filter(item=>item.brand===selected) : items
  return <>
    <section id="brand-filter">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="type-h3 font-extrabold text-ink">Filter by brand</h2>
        <button type="button" className="min-h-11 cursor-pointer font-bold text-brand-maroon disabled:text-slate-500" disabled={!active} onClick={()=>selectBrand(null)}>All brands</button>
      </div>
      <BrandTiles brands={brands} selected={selected} onSelect={selectBrand}/>
      {active && <div aria-live="polite" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-2 font-bold text-ink">
        {active.name} · {grouped[selected].length} {grouped[selected].length===1?'product':'products'}
        <Link className="inline-flex min-h-11 items-center text-brand-maroon hover:underline" href={active.href}>View brand page →</Link>
      </div>}
    </section>
    <section aria-labelledby="catalogue-title" className="mt-12">
      <h2 id="catalogue-title" className="text-3xl font-extrabold text-ink sm:text-4xl">Products in this category</h2>
      <BrandGroups groups={Object.values(Object.groupBy(expanded ? visible : visible.slice(0,12),item=>item.brand))}/>
      {!expanded&&<MoreProductLinks items={visible}/>}
      {!expanded && visible.length>12 && <button type="button" onClick={()=>setExpanded(true)}
        className="mx-auto mt-8 block cursor-pointer rounded-xl bg-ink px-6 py-3 font-bold text-white">Show all {visible.length}</button>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {enquiries.filter(p=>!active || p.brand===selected).map(p=>
          <div key={p.slug} className="rounded-2xl border border-brand-border bg-white p-5">
            <Link href={p.partner.href} className="text-sm font-bold text-brand-maroon">{p.partner.name}</Link>
            <h3 className="my-2 font-bold">{p.name}</h3>
            <a className="inline-flex min-h-11 items-center font-semibold underline" href={whatsappHref('Hi SGPCC, I need a quote for '+p.name+'.')}>Available on enquiry →</a>
          </div>)}
      </div>
    </section>
  </>
}
