'use client'
import {useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'motion/react'
import {ChevronDown,Phone} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import config,{whatsappHref} from '@/content/site.config'

function SalesCard(){
 const phone=config.contacts.phones[0].number.replace(/\s/g,'')
 const whatsapp=whatsappHref('Hi SGPCC, I have a question about building materials.')
 return <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
  <h3 className="text-xl font-extrabold">Still have a question?</h3>
  <p className="mt-1 text-slate-200">Talk to our sales team directly.</p>
  <div className="mt-4 flex flex-wrap gap-3">
   <a href={`tel:${phone}`} className="btn-dark flex-auto"><Phone size={18} aria-hidden="true"/>Call sales</a>
   <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-auto">
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#075E54] text-white"><FaWhatsapp size={20} aria-hidden="true"/></span>
    WhatsApp
   </a>
  </div>
 </div>
}

export default function FAQ({items,id='faq',title='Frequently asked questions',description='Useful answers before you enquire.',dark=false}){
 const [active,setActive]=useState(-1);const reduce=useReducedMotion()
 const home=id==='home-faq'
 const background=home&&dark?'bg-[#22254E] text-white':dark?'bg-canvas':'bg-white'
 return <section id={id} aria-labelledby={`${id}-heading`} className={`section-pad ${background}`}>
  <div className="container-responsive grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
   <div className={home?'lg:sticky lg:top-28 lg:self-start':undefined}>
    <p className={home&&dark?'type-overline text-[#F4C20D]':'eyebrow'}>Answers at a glance</p>
    <h2 id={`${id}-heading`} className={home&&dark?'mt-3 text-[clamp(1.85rem,3.2vw,3rem)] font-extrabold leading-[1.14]':'section-title'}>{title}</h2>
    <p className={home&&dark?'mt-4 leading-7 text-slate-200':'body-copy mt-4'}>{description}</p>
    {home&&<SalesCard/>}
   </div>
   <div className="space-y-3">{items.map((item,i)=><div key={item.q} className="card overflow-hidden"><h3><button type="button" className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-5 text-left text-lg leading-7 font-semibold text-ink" aria-expanded={active===i} aria-controls={`${id}-answer-${i}`} id={`${id}-q-${i}`} onClick={()=>setActive(v=>v===i?-1:i)}>{item.q}<ChevronDown size={20} className={`shrink-0 text-brand-maroon transition-transform ${active===i?'rotate-180':''}`}/></button></h3><AnimatePresence initial={false}>{active===i&&<motion.div id={`${id}-answer-${i}`} role="region" aria-labelledby={`${id}-q-${i}`} initial={reduce?false:{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={reduce?{opacity:0}:{height:0,opacity:0}} transition={{duration:.23}} className="overflow-hidden"><p className="px-5 pb-5 text-lg leading-8 text-slate-copy">{item.a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>
}
