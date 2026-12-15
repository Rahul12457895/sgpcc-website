'use client'

import Link from 'next/link'
import {useState} from 'react'
import BrandLogo from '@/components/BrandLogo'
import {Cards} from './Experience'
import BrandTiles from './BrandTiles'

function BrandGroups({groups, nested}) {
  const Heading = nested ? 'h4' : 'h3'
  return groups.map(entries => {
    const {partner} = entries[0]
    return <div key={partner.slug} className="mt-7">
      <Heading className="mb-4 text-xl font-extrabold text-ink sm:text-2xl">
        <Link href={partner.href} className="inline-flex items-center gap-4 hover:text-brand-maroon">
          <span aria-hidden="true" className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white">
            <BrandLogo brand={partner} badge/>
          </span>
          {partner.name}
        </Link>
      </Heading>
      <Cards items={entries} headingLevel={nested ? 'h5' : 'h4'}/>
    </div>
  })
}

export default function CategoryProducts({items}) {
  const [selected, setSelected] = useState(null)
  const grouped = Object.groupBy(items,item=>item.brand)
  const brands = Object.values(grouped).map(group=>group[0].partner)
  const active = brands.find(b=>b.slug===selected)
  const visible = active ? grouped[selected] : items
  const steel = items.some(item=>item.type==='steel-fibre')
  const sections = Object.groupBy(visible, item => {
    if (steel) return item.type === 'steel-fibre' ? 'Steel Fibre (Bekaert)' : 'TMT Steel & RCC Accessories'
    return item.section || ''
  })
  return <>
    <section id="brand-filter">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="type-h3 font-extrabold text-ink">Filter by brand</h2>
        <button type="button" className="min-h-11 cursor-pointer font-bold text-brand-maroon disabled:text-slate-500" disabled={!active} onClick={()=>setSelected(null)}>All brands</button>
      </div>
      <BrandTiles brands={brands} selected={selected} onSelect={setSelected}/>
      {active && <div aria-live="polite" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-2 font-bold text-ink">
        {active.name} · {grouped[selected].length} {grouped[selected].length===1?'product':'products'}
        <Link className="inline-flex min-h-11 items-center text-brand-maroon hover:underline" href={active.href}>View brand page →</Link>
      </div>}
    </section>
    <section aria-labelledby="catalogue-title" className="mt-12">
      <h2 id="catalogue-title" className="text-3xl font-extrabold text-ink sm:text-4xl">Products in this category</h2>
      {Object.entries(sections).map(([heading, entries]) => {
        const groups = Object.values(Object.groupBy(entries, item => item.brand))
        if (!heading) return <BrandGroups key="brands" groups={groups}/>
        return <section key={heading} className="mt-9">
          <h3 className="border-b border-brand-border pb-4 text-2xl font-extrabold text-brand-maroon">{heading}</h3>
          <BrandGroups groups={groups} nested/>
        </section>
      })}
    </section>
  </>
}
