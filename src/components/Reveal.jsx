'use client'
import {useEffect, useRef} from 'react'

export default function Reveal({children,className='',delay=0,as:Tag='div'}){
 const ref=useRef(null)
 useEffect(()=>{
   if(!matchMedia('(min-width:768px) and (prefers-reduced-motion:no-preference)').matches)return
   const observer=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting)return
     observer.disconnect()
     entry.target.animate([{transform:'translateY(16px)'},{transform:'none'}],{duration:420,delay:delay*1000,easing:'ease-out'})
   })
   observer.observe(ref.current)
   return ()=>observer.disconnect()
 },[delay])
 return <Tag ref={ref} className={className}>{children}</Tag>
}
