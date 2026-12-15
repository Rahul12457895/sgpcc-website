'use client'
import Image from 'next/image'
import {useTrimmedLogo} from '@/lib/useTrimmedLogo'

export default function BrandLogo({brand, priority=false, badge=false}){
 const {src,height,onLoad,onError}=useTrimmedLogo(brand.logo)
 return src
  ?<span className="relative block w-[85%]"
    style={{height:badge ? '75%' : height}}>
    <Image src={src} alt={`${brand.name} logo`} fill unoptimized priority={priority}
      sizes="(min-width: 1280px) 198px, (min-width: 1024px) 17vw, (min-width: 640px) 28vw, 42vw"
      className="object-contain" onLoad={onLoad} onError={onError}/>
   </span>
  :<span className="px-3 text-center text-sm font-bold leading-tight text-ink">{brand.name}</span>
}
