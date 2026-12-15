'use client'
import {useEffect} from 'react'
import {Toaster, toast} from 'sonner'

export default function DraftToast(){
  useEffect(()=>{
    toast.info('WhatsApp draft prepared. Please press Send in WhatsApp.',{id:'quote',duration:5000})
  },[])
  return <Toaster richColors closeButton position="top-right"/>
}
