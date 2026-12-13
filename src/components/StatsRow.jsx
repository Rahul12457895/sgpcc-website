'use client'
import {useEffect,useRef,useState} from 'react'
import {Boxes,Handshake,MapPinned,CalendarCheck,Building2} from 'lucide-react'
import config from '@/content/site.config'
import {buildingMaterials} from '@/lib/services'

// ---- Edit these numbers here ----
const FOUNDED_YEAR=1999
const CLIENTS=30          // shown as "30+"
// ---------------------------------

const offices=((config.offices??config.contacts?.offices)?.length??3)+1 // branches + head office

const stats=[
 {value:new Date().getFullYear()-FOUNDED_YEAR,suffix:'+',label:'Years in Business',note:`Supplying projects since ${FOUNDED_YEAR}`,Icon:CalendarCheck,
  card:'border-[#EBC7CD] to-[#FBEAED]',bar:'#9A1B2F',iconBg:'#F8DDE2',iconColor:'#7A1526'},
 {value:buildingMaterials.length,suffix:'',label:'Product Categories',note:'Cement to industrial flooring',Icon:Boxes,
  card:'border-[#E8D394] to-[#FFF3CB]',bar:'#C18A00',iconBg:'#FFF1B8',iconColor:'#825600'},
 {value:config.partnerBrandMinimum,suffix:'+',label:'Authorised Brands',note:'Direct dealerships, certificates on request',Icon:Handshake,
  card:'border-[#D6D0ED] to-[#EFEDF9]',bar:'#444791',iconBg:'#E9E6F7',iconColor:'#444791'},
 {value:CLIENTS,suffix:'+',label:'Trusted Clients',note:'Builders, contractors and industry',Icon:Building2,
  card:'border-[#C7DAEE] to-[#E8F1FA]',bar:'#1F5E9C',iconBg:'#DCEAF7',iconColor:'#174A7C'},
 {value:offices,suffix:'',label:'Offices',note:'Bhiwadi · Gurugram · Pune · Delhi',Icon:MapPinned,
  card:'border-[#C9E1D5] to-[#E9F4EF]',bar:'#247B58',iconBg:'#DDF0E5',iconColor:'#17633C'},
]

function CountUp({to}){
 const ref=useRef(null)
 const [n,setN]=useState(to)
 useEffect(()=>{
  const el=ref.current
  if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  setN(0)
  let raf
  const io=new IntersectionObserver(([e])=>{
   if(!e.isIntersecting)return
   io.disconnect()
   const start=performance.now(),dur=1200
   const tick=t=>{const p=Math.min(1,(t-start)/dur);setN(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(tick)}
   raf=requestAnimationFrame(tick)
  },{threshold:.4})
  io.observe(el)
  return ()=>{io.disconnect();cancelAnimationFrame(raf)}
 },[to])
 return <span ref={ref} className="tabular-nums">{n}</span>
}

export default function StatsRow(){return <section className="bg-canvas text-ink" aria-labelledby="stats-title">
<h2 id="stats-title" className="sr-only">SGPCC at a glance</h2>
<div className="container-responsive grid grid-cols-2 gap-2.5 py-7 sm:grid-cols-3 sm:gap-5 sm:py-10 lg:grid-cols-5">
{stats.map(({value,suffix,label,note,Icon,card,bar,iconBg,iconColor},i)=>
<div key={label} className={`group relative isolate overflow-hidden rounded-2xl border bg-linear-to-br from-white px-2.5 pb-4 pt-5 shadow-[0_6px_24px_rgba(34,37,78,.05)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(34,37,78,.10)] sm:rounded-3xl sm:p-6 ${card} ${i===stats.length-1?'max-sm:col-span-2':''}`}>
 <div className="absolute inset-x-5 top-0 h-[3px] rounded-b-full sm:inset-x-7" style={{backgroundColor:bar}}/>
 <Icon aria-hidden="true" className="pointer-events-none absolute -right-5 -top-4 -z-10 hidden h-32 w-32 -rotate-12 opacity-[.045] sm:block"/>
 <div className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left">
  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/80 shadow-[0_3px_8px_rgba(34,37,78,.04)] sm:h-12 sm:w-12 sm:rounded-2xl" style={{backgroundColor:iconBg,color:iconColor}}><Icon size={22} aria-hidden="true"/></span>
  <div className="min-w-0">
   <p className="text-[clamp(2rem,3.2vw,3rem)] font-extrabold leading-none tracking-tight"><CountUp to={value}/>{suffix}</p>
   <h3 className="mt-2 [font-family:inherit] tracking-normal text-xs font-bold leading-4 text-ink sm:text-sm sm:leading-5 lg:text-base">{label}</h3>
  </div>
 </div>
 <p className="relative mt-5 hidden border-t border-ink/10 pt-3 text-xs font-medium text-slate-copy sm:block">{note}</p>
</div>)}
</div>
</section>}