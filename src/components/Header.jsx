'use client'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {ChevronDown,Menu,X,ArrowUpRight,Phone} from 'lucide-react'
import config from '@/content/site.config'
import BrandLinks from './BrandLinks'
import CategoryPhoto from './CategoryPhoto'
import {SearchButton,SearchOverlay} from './ProductSearch'
import {buildingMaterials as services,categoryGroups} from '@/lib/services'

const flooringUrl=process.env.NEXT_PUBLIC_FLOORING_URL?.trim() || config.flooringUrl

function FlooringLink({mobile=false}){
 const style=mobile?'mobile-link w-full gap-1':'nav-link whitespace-nowrap gap-1'
 const label=<>SGPCC Flooring <ArrowUpRight size={16} aria-hidden="true"/></>
 return flooringUrl
  ? <a className={style} href={flooringUrl} target="_blank" rel="noopener noreferrer">{label}</a>
  : <button type="button" disabled title="Flooring website coming soon" className={style+' cursor-default opacity-70 after:hidden hover:text-ink hover:bg-transparent'}>{label}</button>
}

export default function Header(){
 const pathname=usePathname()
 useEffect(()=>{
  if(pathname!=='/') return
  let frame
  function scrollToSection(id,smooth){
   cancelAnimationFrame(frame)
   const deadline=performance.now()+1000
   function scroll(){
    // The outgoing category page can still have its own #quote while Home streams in.
    const home=document.getElementById('locations')?.closest('main')
    const target=home?.querySelector('#'+CSS.escape(id))
    if(target?.getClientRects().length){
     const animate=smooth&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches
     target.scrollIntoView({behavior:animate?'smooth':'instant',block:'start'})
    }else if(performance.now()<deadline){
     frame=requestAnimationFrame(scroll)
    }
   }
   frame=requestAnimationFrame(scroll)
  }

  function followHash(){
   // Recover links already bookmarked with multiple fragments.
   const id=window.location.hash.split('#').at(-1)
   if(!id) return
   if(window.location.hash!=='#'+id) history.replaceState(null,'','/#'+id)
   scrollToSection(id,false)
  }
  function onSectionClick(event){
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return
   const link=event.target.closest('a[href^="/#"]')
   if(!link||link.target==='_blank'||!link.hash) return
   event.preventDefault()
   history.replaceState(null,'','/'+link.hash)
   scrollToSection(link.hash.slice(1),true)
  }

  followHash()
  window.addEventListener('hashchange',followHash)
  // Handle homepage fragments before Next Link starts a second navigation.
  document.addEventListener('click',onSectionClick,true)
  return()=>{
   cancelAnimationFrame(frame)
   window.removeEventListener('hashchange',followHash)
   document.removeEventListener('click',onSectionClick,true)
  }
 },[pathname])
 return <><HeaderNavigation key={pathname}/><SearchOverlay key={pathname+'search'}/></>
}

function CategoryMenu({close}){
 return <div className="grid gap-4 lg:grid-cols-3">
  {categoryGroups.map(group=><div key={group}>
   <p className="px-2 py-3 text-xs font-bold uppercase tracking-wide text-brand-maroon">{group}</p>
   {services.filter(s=>s.section===group).map(s=>
    <Link href={s.href} key={s.slug} onClick={close} className="group flex min-h-12 items-center gap-2 rounded-xl p-2 text-sm font-semibold leading-snug text-ink hover:bg-amber-50">
     <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white"><CategoryPhoto service={s} variant="menu"/></span><span className="min-w-0 whitespace-normal">{s.title}</span>
    </Link>)}
  </div>)}
 </div>
}

function HeaderNavigation(){
 const [open,setOpen]=useState(false),[servicesOpen,setServicesOpen]=useState(false)
 const headerRef=useRef(null),servicesRef=useRef(null),servicesButtonRef=useRef(null),mobileButtonRef=useRef(null)
 const close=()=>{setOpen(false);setServicesOpen(false)}
 useEffect(()=>{
  const onPointerDown=e=>{
   if(!headerRef.current?.contains(e.target)){setOpen(false);setServicesOpen(false)}
   else if(!servicesRef.current?.contains(e.target)&&!headerRef.current?.querySelector('#mobile-nav')?.contains(e.target)){setServicesOpen(false)}
  }
  const onKey=e=>{
   if(e.key==='Escape'){
    if(open)mobileButtonRef.current?.focus()
    else if(servicesOpen)servicesButtonRef.current?.focus()
    setOpen(false);setServicesOpen(false)
   }
  }
  document.addEventListener('pointerdown',onPointerDown)
  document.addEventListener('focusin',onPointerDown)
  document.addEventListener('keydown',onKey)
  return()=>{
   document.removeEventListener('pointerdown',onPointerDown)
   document.removeEventListener('focusin',onPointerDown)
   document.removeEventListener('keydown',onKey)
  }
 },[open,servicesOpen])
 useEffect(()=>{
  const breakpoint=window.matchMedia('(min-width: 1024px)')
  const onChange=()=>{setOpen(false);setServicesOpen(false)}
  breakpoint.addEventListener('change',onChange)
  return()=>breakpoint.removeEventListener('change',onChange)
 },[])
 return <><a href="#main-content" className="skip-link">Skip to main content</a>
 <header ref={headerRef} className="sticky top-0 z-50 border-b border-brand-border bg-[#FBFAF7]/95 backdrop-blur-lg"><div className="rainbow-divider" aria-hidden="true"/>
 <div className="container-responsive flex h-[74px] items-center justify-between gap-3">
 <Link href="/" onClick={close} aria-label="SGPCC Building Materials home" className="flex min-w-0 items-center gap-2.5 rounded-lg"><Image src={config.company.logo} alt="SGPCC Building Materials logo" unoptimized loading="eager" width={512} height={512} className="h-12 w-12 shrink-0 object-contain"/><span className="leading-tight"><strong className="block text-lg font-extrabold tracking-tight text-ink">SGPCC</strong><span className="hidden min-[390px]:block text-[11px] font-medium text-slate-copy">Building Materials</span></span></Link>
 <nav className="hidden shrink-0 items-center whitespace-nowrap lg:flex xl:gap-2" aria-label="Main navigation">
 <Link className="nav-link" href="/" onClick={close}>Home</Link>
 <div ref={servicesRef}>
 <button ref={servicesButtonRef} type="button" className="nav-link cursor-pointer gap-1" onClick={()=>setServicesOpen(v=>!v)} aria-expanded={servicesOpen} aria-controls="desktop-services">Products <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-200 motion-reduce:transition-none ${servicesOpen?'rotate-180':''}`}/></button>
 {servicesOpen&&<div id="desktop-services" key="desktop-services" className="absolute left-1/2 top-full z-50 max-h-[calc(100dvh-100px)] w-[950px] max-w-[calc(100vw-2rem)] origin-top -translate-x-1/2 overflow-x-hidden overflow-y-auto overscroll-contain whitespace-normal rounded-2xl border border-brand-border bg-white p-3 shadow-xl">
 <CategoryMenu close={close}/>
 <BrandLinks close={close}/>
 <Link href="/#products" onClick={close} className="mt-2 flex min-h-11 items-center justify-between border-t border-brand-border px-3 py-3 text-sm font-bold text-brand-maroon">All building materials <ArrowUpRight size={17} aria-hidden="true"/></Link>
 </div>}</div>
 <FlooringLink/>
 <Link className="nav-link" href="/#partners" onClick={close}>Brands</Link><Link className="nav-link" href="/#locations" onClick={close}>Locations</Link><Link className="nav-link" href="/#contact" onClick={close}>Contact</Link><SearchButton/><Link href="/#quote" onClick={close} className="btn-primary shrink-0">Request quote <ArrowUpRight size={17}/></Link></nav>
 <div className="flex shrink-0 gap-1 lg:hidden"><SearchButton/><a href={`tel:${config.contacts.phones[0].number.replace(/\s/g,'')}`} className="icon-button border border-brand-border" aria-label="Call SGPCC sales"><Phone size={19}/></a><button ref={mobileButtonRef} aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Close menu':'Open menu'} onClick={()=>{setOpen(v=>!v);setServicesOpen(false)}} type="button" className="icon-button border border-brand-border">{open?<X size={23}/>:<Menu size={23}/>}</button></div></div>
 {open&&<div key="mobile-nav" className="absolute inset-x-0 top-full overflow-hidden shadow-xl lg:hidden">
 <nav id="mobile-nav" aria-label="Mobile navigation" className="max-h-[calc(100dvh-158px)] overflow-y-auto overscroll-contain border-t border-brand-border bg-white px-4 pb-8 pt-3">
 <Link onClick={close} className="mobile-link" href="/">Home</Link><button type="button" onClick={()=>setServicesOpen(v=>!v)} aria-expanded={servicesOpen} aria-controls="mobile-services" className="mobile-link flex w-full items-center justify-between">Products <ChevronDown size={17} aria-hidden="true" className={`transition-transform duration-200 motion-reduce:transition-none ${servicesOpen?'rotate-180':''}`}/></button>
 {servicesOpen&&<div id="mobile-services" key="mobile-services" className="ml-2 overflow-hidden border-l-2 border-brand-yellow pl-2 sm:pl-3">
 <CategoryMenu close={close}/>
 <BrandLinks close={close}/><Link href="/#products" onClick={close} className="mobile-link justify-between text-sm text-brand-maroon">All building materials <ArrowUpRight size={17} aria-hidden="true"/></Link>
 </div>}<FlooringLink mobile/><Link href="/#partners" onClick={close} className="mobile-link">Building material brands</Link><Link href="/#locations" onClick={close} className="mobile-link">Our locations</Link><Link href="/#contact" onClick={close} className="mobile-link">Contact</Link><Link href="/#quote" onClick={close} className="btn-primary mt-3 w-full">Request quote <ArrowUpRight size={17}/></Link>
 </nav></div>}</header></>
}
