'use client'

import {useState} from 'react'
import Image from 'next/image'
import dimensions from '@/content/logo-dimensions.json'

export function LogoImage({src, name, alt, eager=false, height, className=''}) {
  const [failed,setFailed] = useState(false)
  if (failed || !dimensions[src]) return <span className="text-center text-xs font-bold text-ink">{name}</span>
  const [width,naturalHeight] = dimensions[src]
  // Reserve two source pixels per CSS pixel, including for small supplied originals.
  const opticalHeight = 'calc(var(--logo-h) / '+Math.sqrt(Math.max(.6,width/naturalHeight))+')'
  return <Image unoptimized src={src} width={width} height={naturalHeight} alt={alt}
    loading={eager?'eager':'lazy'} onError={()=>setFailed(true)}
    className={'block w-auto object-contain '+className}
    style={{height:'min('+ (height || opticalHeight) +', '+naturalHeight/2+'px)'}}/>
}

export default function BrandLogo({brand, priority=false, badge=false, compact=false}) {
  return <LogoImage src={brand.logo} name={brand.name} alt={brand.name+' logo'} eager={priority}
    height={compact?'24px':badge?'75%':undefined}
    className={compact?'mx-auto max-w-[min(100%,72px)]':'max-h-full max-w-[85%]'}/>
}
