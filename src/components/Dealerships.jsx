'use client'
import {useState} from 'react'
import BrandTiles from './catalogue/BrandTiles'
import {buildingMaterials} from '@/lib/services'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'

const TABS=[['all','All brands'], ...buildingMaterials.map(s=>[s.slug,s.title])]

export function BrandWall({brands}){
 const [tab,setTab]=useState('all')
 const shown=tab==='all'?brands:brands.filter(b=>b.categories.includes(tab))
 return <>
  {/* Category tabs */}
  <div role="tablist" aria-label="Filter brands by category" className="mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
   {TABS.map(([key,label])=>{
    const active=tab===key
    return <button key={key} type="button" role="tab" aria-selected={active} onClick={()=>setTab(key)}
     className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm transition ${active?'border-ink bg-ink font-bold text-white':'border-[#D8D0BC] bg-white font-semibold text-ink hover:border-ink'}`}>
     {label}{key==='all'&&<span className="ml-1.5 opacity-70">{brands.length}</span>}
    </button>})}
  </div>

  {/* Logo wall */}
  <div className="mt-4"><BrandTiles counts brands={shown}/></div>

 </>
}

export default function Dealerships({brands}){
 return <section id="partners" className="bg-canvas pt-12 pb-8 text-ink sm:pt-16">
 <div className="container-responsive">

  <p className="type-overline text-brand-maroon">Manufacturers &amp; product brands</p>
  <h2 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">Authorised Dealers &amp; Distributors</h2>
  <p className="mt-4 max-w-2xl text-base leading-7 text-[#46546C] sm:text-lg">{brands.length} leading manufacturers, one supplier. Every brand below is supplied under an authorised dealership or distributorship.</p>

  <BrandWall brands={brands}/>

  <p className="mt-5 text-center text-[15px] leading-6 text-[#46546C]">
   Plus all primary &amp; secondary TMT brands, New Zealand imported pinewood in all sizes and more.{' '}
   <Link href="/#quote" className="inline-flex items-center gap-1 font-extrabold text-brand-maroon underline decoration-2 underline-offset-4 hover:text-ink">Need a brand not listed? Ask our team <ArrowUpRight size={16} aria-hidden="true"/></Link>
  </p>

 </div>
 </section>
}
