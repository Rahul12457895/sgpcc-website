'use client'

import {useEffect, useRef, useState} from 'react'
import dynamic from 'next/dynamic'
import {usePlayback} from '@/lib/usePlayback'
import Image from 'next/image'
import Link from 'next/link'
import {ChevronLeft, ChevronRight, Pause, Play, Search} from 'lucide-react'
import MoreProductLinks from '@/components/MoreProductLinks'
import BrandLogo from '@/components/BrandLogo'
import {SizeRange, SizeEnquiry} from '@/components/ProductSizes'
import {whatsappHref} from '@/content/site.config'
import s from './brand.module.css'

const OrbitController=dynamic(()=>import('./OrbitController'),{ssr:false})
const desktop = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'

export function Orbit({items}) {
  const stage = useRef(null)
  const ring = useRef(null)
  const [paused,setPaused]=useState(false)
  const [enhanced,setEnhanced]=useState(false)
  const [front,setFront]=useState(0)
  const fan=items.length<4
  const step=360/items.length

  useEffect(()=>{
    if(fan)return
    const media=matchMedia(desktop)
    let frame
    function update(){
      cancelAnimationFrame(frame)
      if(!media.matches){
        setEnhanced(false)
        setFront(0)
        ring.current.scrollLeft=0
        return
      }
      frame=requestAnimationFrame(()=>{
        frame=requestAnimationFrame(()=>setEnhanced(true))
      })
    }
    update()
    media.addEventListener('change',update)
    return ()=>{cancelAnimationFrame(frame);media.removeEventListener('change',update)}
  },[fan])

  function advance(delta){
    if(fan)return setFront(i=>(i+delta+items.length)%items.length)
    if(enhanced)return stage.current.dispatchEvent(new CustomEvent('orbit-step',{detail:delta}))
    const track=ring.current
    const stride=track.children[1].offsetLeft-track.children[0].offsetLeft
    track.scrollLeft=((Math.round(track.scrollLeft/stride)+delta+items.length)%items.length)*stride
  }
  return <section ref={stage} className={fan?s.stage+' '+s.fan:s.stage} aria-label="Featured products"
    onKeyDown={e=>{
      if(items.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault()
        advance(e.key==='ArrowLeft'?-1:1)
      }
    }}
    >
    {enhanced && <OrbitController stage={stage} ring={ring} paused={paused} count={items.length} onFront={setFront}/>}
    <div className={s.ring} ref={ring} onScroll={e=>{
      if(fan || enhanced)return
      const track=e.currentTarget
      const stride=track.children[1].offsetLeft-track.children[0].offsetLeft
      if(stride)setFront(Math.max(0,Math.min(items.length-1,Math.round(track.scrollLeft/stride))))
    }} onDragStart={e=>e.preventDefault()}>
      {items.map(({image,href,name},i)=>
        <Link href={href} prefetch={false} key={href} aria-label={name}
          data-front={i===front?'':undefined} style={{'--position':step*i+'deg',
            '--side':items.length===2?i-.5:i===front?0:(i-front+items.length)%items.length===1?1:-1}}>
          <Image src={image} alt={name} fill sizes="240px" priority={i===0} draggable={false} className="object-contain p-[10px]"/>
        </Link>)}
    </div>
    <p className={s.caption}>{items[front].name}</p>
    {items.length>1 && <div className={s.controls}>
      <button aria-label="Previous product" onClick={()=>advance(-1)}><ChevronLeft/></button>
      <button aria-label={paused?'Play rotation':'Pause rotation'} onClick={()=>setPaused(!paused)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
      <button aria-label="Next product" onClick={()=>advance(1)}><ChevronRight/></button>
    </div>}
  </section>
}

function Product({item}) {
  return <article className="group relative flex min-w-0 flex-col rounded-2xl border border-[#E7E0CF] bg-white transition hover:border-brand-maroon hover:shadow-lg motion-safe:hover:-translate-y-1">
    <div className="relative h-[170px] overflow-hidden rounded-t-2xl bg-white">
      <Image src={item.image} alt={item.name+' – supplied by SGPCC'} fill sizes="(min-width:1280px) 285px, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain p-3 transition-transform motion-safe:group-hover:scale-[1.04]"/>
    </div>
    <div className="flex flex-1 flex-col p-[18px]">
      <h3 className="text-lg font-bold leading-tight"><Link prefetch={false} className="after:absolute after:inset-0" href={item.href}>{item.name}</Link></h3>
      <p className="mt-2 mb-3 line-clamp-2 text-sm text-slate-600">{item.description}</p>
      <div className="mt-auto"><SizeRange product={item}/></div>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <a className="inline-flex min-h-11 items-center font-bold text-brand-maroon hover:underline" target="_blank" rel="noopener noreferrer"
          aria-label={'Get quote for '+item.name} href={whatsappHref('Hi SGPCC, I need a quote for '+item.quoteName+'.')}>Get quote ↗</a>
        <SizeEnquiry product={item}/>
      </div>
    </div>
  </article>
}

export function BrandProducts({name,items,categories}){
  const [cat,setCat]=useState('')
  const [query,setQuery]=useState('')
  const [all,setAll]=useState(false)
  useEffect(()=>{
    function read(){
      const slug=new URLSearchParams(location.search).get('cat')
      setCat(categories.some(c=>c.slug===slug)?slug:'')
      setAll(false)
    }
    read()
    window.addEventListener('popstate',read)
    return ()=>window.removeEventListener('popstate',read)
  },[categories])
  function returnToGrid(){
    const grid=document.getElementById('brand-products')
    if(grid.getBoundingClientRect().top<0) grid.scrollIntoView({block:'start'})
  }
  function select(slug){
    const url=new URL(location.href)
    if(slug) url.searchParams.set('cat',slug)
    else url.searchParams.delete('cat')
    window.history.replaceState(null,'',url)
    setCat(slug)
    setAll(false)
    returnToGrid()
  }
  const filtered=items.filter(p=>(!cat||p.category===cat) && [p.name,p.type,p.description,p.packs,...(p.keywords??[])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const placeholder='Search '+name+' products'
  return <section aria-labelledby="catalogue-title">
    <div className="sticky top-[78px] z-20 border-b border-brand-border bg-white shadow-sm">
      <div className="container-responsive flex flex-col gap-2 py-3 lg:flex-row lg:items-center lg:gap-5">
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1" aria-label="Product categories" role="group">
          {[{slug:'',title:'All'},...categories].map(({slug,title})=>
            <button key={slug} aria-pressed={slug===cat} onClick={()=>select(slug)}
              className="min-h-11 shrink-0 cursor-pointer rounded-full border border-brand-border px-4 text-sm font-semibold hover:border-ink aria-pressed:border-transparent aria-pressed:bg-[var(--dark)] aria-pressed:text-white">
              {title} ({slug?items.filter(i=>i.category===slug).length:items.length})
            </button>)}
        </div>
        <label className="flex h-11 items-center gap-2 rounded-xl border border-brand-border px-3 focus-within:ring-2 focus-within:ring-ink lg:w-72">
          <Search size={17}/><input className="min-w-0 flex-1 outline-none" type="search" aria-label={placeholder} placeholder={placeholder} value={query} onChange={e=>{setQuery(e.target.value);setAll(false);returnToGrid()}}/>
        </label>
      </div>
    </div>
    <div className="container-responsive pt-10">
      <h2 id="catalogue-title" className="type-h3 mb-6 font-extrabold">{categories.find(c=>c.slug===cat)?.title??'All products'}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(all?filtered:filtered.slice(0,12)).map(item=><Product key={item.slug} item={item}/>)}
      </div>
      {!all&&<MoreProductLinks items={filtered}/>}
      {!filtered.length && <p role="status">No matching products. Try another category or search term.</p>}
      {!all && filtered.length>12 && <button className="mx-auto mt-8 block cursor-pointer rounded-xl bg-ink px-6 py-3 font-bold text-white" onClick={()=>setAll(true)}>Show all {filtered.length}</button>}
    </div>
  </section>
}

export function PeerStrip({brands}){
  const strip=useRef(null)
  const active=usePlayback(strip)
  useEffect(()=>{
    if(!active)return
    const el=strip.current
    let direction=1
    const timer=setInterval(()=>{
      if(el.matches(':hover,:focus-within,:active') || el.scrollWidth<=el.clientWidth)return
      if(el.scrollLeft+el.clientWidth>=el.scrollWidth-1)direction=-1
      if(el.scrollLeft<=0)direction=1
      el.scrollLeft+=direction
    },40)
    return ()=>clearInterval(timer)
  },[active])
  return <section className="container-responsive py-14">
    <h2 className="type-h3 mb-6 font-extrabold">Other brands in this category</h2>
    <div ref={strip} className="flex gap-4 overflow-x-auto pb-3">
      {brands.map(brand=><Link key={brand.href} href={brand.href} prefetch={false} title={brand.name}
        className="flex h-[104px] w-48 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white hover:border-brand-maroon">
        <BrandLogo brand={brand} badge/>
      </Link>)}
    </div>
  </section>
}
