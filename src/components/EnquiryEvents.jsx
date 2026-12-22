'use client'
import {useEffect} from 'react'

export default function EnquiryEvents(){
 useEffect(()=>{
  function track(event){
   const link=event.target.closest?.('a')
   if(link?.protocol==='tel:')window.va?.('event',{name:'Phone click'})
   if(link?.hostname==='wa.me')window.va?.('event',{name:'WhatsApp click'})
  }
  document.addEventListener('click',track)
  return ()=>document.removeEventListener('click',track)
 },[])
 return null
}
