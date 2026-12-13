'use client'
import {useState} from 'react'

function trimLogo(image){
 const canvas=document.createElement('canvas')
 const width=canvas.width=Math.min(600,image.naturalWidth)
 const height=canvas.height=Math.max(1,Math.round(width*image.naturalHeight/image.naturalWidth))
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 if(!ctx) return null
 ctx.drawImage(image,0,0,width,height)
 const {data}=ctx.getImageData(0,0,width,height)
 let left=width,top=height,right=-1,bottom=-1
 for(let y=0;y<height;y++){
  for(let x=0;x<width;x++){
   const i=(y*width+x)*4
   if(data[i+3]<20||(data[i]>235&&data[i+1]>235&&data[i+2]>235)) continue
   left=Math.min(left,x)
   right=Math.max(right,x)
   top=Math.min(top,y)
   bottom=Math.max(bottom,y)
  }
 }
 if(right<left) return null
 const crop=ctx.getImageData(left,top,right-left+1,bottom-top+1)
 canvas.width=crop.width
 canvas.height=crop.height
 ctx.putImageData(crop,0,0)
 return {src:canvas.toDataURL(),ratio:crop.width/crop.height,naturalHeight:crop.height}
}

export function useTrimmedLogo(src){
 const [logo,setLogo]=useState({src,ratio:1})

 function onLoad({currentTarget:image}){
  if(logo.processed) return
  const {naturalWidth,naturalHeight}=image
  const original={src,ratio:naturalWidth/naturalHeight,naturalHeight,processed:true}
  try{
   const crop=trimLogo(image)
   setLogo(crop?{...crop,original,processed:true}:original)
  }catch{
   setLogo(original)
  }
 }

 function onError(){
  // If the crop fails, retry the original before showing the name.
  setLogo(logo.original??{src:null})
 }

 const height=`calc(var(--logo-h) / ${Math.sqrt(Math.max(0.6,logo.ratio))})`
 return {src:logo.src,height,naturalHeight:logo.naturalHeight,onLoad,onError}
}
