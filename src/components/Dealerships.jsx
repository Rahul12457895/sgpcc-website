'use client'
import {useState} from 'react'
import Image from 'next/image'
import {useTrimmedLogo} from '@/lib/useTrimmedLogo'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import config from '@/content/site.config'

// Order shown on the wall (biggest names first) and each brand's category.
// Names must match `name` in src/content/site.config.js (partners list) exactly.
const BRANDS=[
 ['UltraTech Cement','cement'],
 ['Tata Tiscon','steel'],
 ['JSW','steel'],
 ['Jindal Panther','steel'],
 ['Sika','chemicals'],
 ['Fosroc','chemicals'],
 ['Pidilite','chemicals'],
 ['Finolex','pipes'],
 ['Supreme','pipes'],
 ['Bekaert','steel'],
 ['Birla White','cement'],
 ['Mapei','flooring'],
 ['MYK Laticrete','flooring'],
 ['Flowcrete','flooring'],
 ['MC-Bauchemie','chemicals'],
 ['Kryton','chemicals'],
 ['STP Limited','chemicals'],
 ['Cipy','flooring'],
 ['SGPCC Group Plywood','plywood'],
 ['GSPL','steel'],
 ['Rathi','steel'],
 ['Rapid','steel'],
 ['Kamdhenu','steel'],
 ['Prime Gold','steel'],
 ['Kalika Steel','steel'],
]

const TABS=[
 ['all','All brands'],
 ['cement','Cement & Wall Finishes'],
 ['steel','TMT & Steel'],
 ['plywood','Plywood & Pinewood'],
 ['pipes','Pipes'],
 ['chemicals','Chemicals & Waterproofing'],
 ['flooring','Flooring'],
]

const byName=Object.fromEntries((config.partners??[]).map(p=>[p.name,p]))
const brands=BRANDS.map(([name,cat])=>({...(byName[name]??{name}),cat}))

function Logo({b}){
 const {src,height,onLoad,onError}=useTrimmedLogo(b.logo)
 const box='flex h-24 items-center justify-center rounded-xl border border-[#E7E0CF] bg-white transition-colors hover:border-brand-maroon sm:h-28'
 const inner=src
  ?<span className="relative block w-[85%] [--logo-h:52px] sm:[--logo-h:62px]"
    style={{height}}>
    <Image src={src} alt={`${b.name} logo`} fill unoptimized loading="lazy"
      sizes="(min-width: 1280px) 198px, (min-width: 1024px) 17vw, (min-width: 640px) 28vw, 42vw"
      className="object-contain" onLoad={onLoad} onError={onError}/>
   </span>
  :<span className="px-3 text-center text-sm font-bold leading-tight text-ink">{b.name}</span>
 return b.url
  ?<a href={b.url} target="_blank" rel="noopener noreferrer" title={b.name} className={box}>{inner}</a>
  :<div className={box} title={b.name}>{inner}</div>
}

export default function Dealerships(){
 const [tab,setTab]=useState('all')
 const shown=tab==='all'?brands:brands.filter(b=>b.cat===tab)
 return <section id="partners" className="scroll-mt-24 bg-canvas py-16 text-ink sm:py-24">
 <div className="container-responsive">

  <p className="type-overline text-brand-maroon">Manufacturers &amp; product brands</p>
  <h2 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">Authorised Dealers &amp; Distributors</h2>
  <p className="mt-4 max-w-2xl text-base leading-7 text-[#46546C] sm:text-lg">{brands.length} leading manufacturers, one supplier. Every brand below is supplied under an authorised dealership or distributorship.</p>

  {/* Category tabs */}
  <div role="tablist" aria-label="Filter brands by category" className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
   {TABS.map(([key,label])=>{
    const active=tab===key
    return <button key={key} type="button" role="tab" aria-selected={active} onClick={()=>setTab(key)}
     className={`min-h-11 shrink-0 rounded-full border px-4 text-sm transition ${active?'border-ink bg-ink font-bold text-white':'border-[#D8D0BC] bg-white font-semibold text-ink hover:border-ink'}`}>
     {label}{key==='all'&&<span className="ml-1.5 opacity-70">{brands.length}</span>}
    </button>})}
  </div>

  {/* Logo wall */}
  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
   {shown.map(b=><Logo key={b.name} b={b}/>)}
  </div>

  <p className="mt-6 text-center text-sm leading-6 text-[#46546C] sm:text-base">
   Plus all primary &amp; secondary TMT brands, New Zealand imported pinewood in all sizes and more.{' '}
   <Link href="#quote" className="inline-flex items-center gap-1 font-extrabold text-brand-maroon underline decoration-2 underline-offset-4 hover:text-ink">Need a brand not listed? Ask our team <ArrowUpRight size={16} aria-hidden="true"/></Link>
  </p>

 </div>
 </section>
}
