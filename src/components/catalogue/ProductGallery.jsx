'use client'

import {useEffect,useRef,useState} from 'react'
import {usePlayback} from '@/lib/usePlayback'
import Image from 'next/image'
import {ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react'

export default function ProductGallery({product}){
 const {name,images}=product
 const [index,setIndex]=useState(0)
 const [paused,setPaused]=useState(false)
 const [hover,setHover]=useState(false)
 const [touch,setTouch]=useState(false)
 const start=useRef(null)
 const panel=useRef(null)
 const active=usePlayback(panel)
 const count=images.length
 const step=delta=>setIndex(i=>(i+count+delta)%count)
 useEffect(()=>{
  if(!active || count<2 || hover || touch || paused) return
  const timer=setTimeout(()=>setIndex(i=>(i+1)%count),4000)
  return ()=>clearTimeout(timer)
 },[active,count,index,paused,hover,touch])
 return <div ref={panel} className="min-w-0 w-full" role="group" aria-label={name+' photos'}
  onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)}
  onTouchStart={e=>{start.current=e.touches[0].clientX;setTouch(true)}}
  onTouchCancel={()=>setTouch(false)}
  onTouchEnd={e=>{
   const dx=e.changedTouches[0].clientX-start.current
   if(Math.abs(dx)>45) step(dx<0?1:-1)
   setTouch(false)
  }}>
  <div className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-3xl bg-white shadow-xl">
   {images.map((src,i)=><Image key={src} fill src={src} priority={i===0} quality={90}
     sizes="(min-width:1280px) 580px, (min-width:1024px) 46vw, 100vw"
     alt={product.categoryImage ? 'Illustrative category photo' : name+' – supplied by SGPCC, photo '+(i+1)} aria-hidden={i!==index}
     className={'object-contain p-4 motion-safe:transition-opacity '+(i===index?'opacity-100':'opacity-0')}/>)}
  </div>
  {count>1 && <>
   <div className="flex items-center justify-center gap-1 text-white">
    <button className="cursor-pointer p-3" aria-label="Previous photo" onClick={()=>step(-1)}><ChevronLeft/></button>
    {images.map((src,i)=><button key={src} aria-label={'Show photo '+(i+1)} aria-pressed={i===index} onClick={()=>setIndex(i)} className="grid size-11 cursor-pointer place-items-center">
      <span className={'size-2.5 rounded-full '+(i===index?'bg-brand-yellow':'bg-white/50')}/>
    </button>)}
    <button className="cursor-pointer p-3" aria-label="Next photo" onClick={()=>step(1)}><ChevronRight/></button>
    <button className="hidden cursor-pointer p-3 md:motion-safe:block" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>{paused?<Play size={20}/>:<Pause size={20}/>}</button>
   </div>
   <div className="flex flex-wrap justify-center gap-2">
    {images.map((src,i)=><button key={src} aria-label={'Photo thumbnail '+(i+1)} aria-pressed={index===i} onClick={()=>setIndex(i)}
      className={'relative h-14 w-20 cursor-pointer rounded-lg border-2 bg-white '+(index===i?'border-brand-yellow':'border-transparent')}>
      <Image fill sizes="80px" alt="" className="object-contain p-1" src={src}/>
    </button>)}
   </div>
  </>}
 </div>
}
