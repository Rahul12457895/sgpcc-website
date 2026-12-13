'use client'
import {useTrimmedLogo} from '@/lib/useTrimmedLogo'
import Image from 'next/image'

const clients=[
 ['adani','Adani'],
 ['tafe','TAFE'],
 ['borosil','Borosil'],
 ['lenskart','Lenskart'],
 ['indigo-paints','Indigo Paints'],
 ['unibic','Unibic'],
 ['ecr-buildtech','ECR Buildtech'],
 ['nri-group','NRI Group'],
 ['teemage-precast','Teemage Precast'],
 ['epack-prefab','Epack Prefab'],
 ['ashiana','Ashiana'],
 ['bharat-constructions','Bharat Constructions'],
 ['pisl','PISL'],
 ['yankit','Yankit'],
 ['gbpl','G.B.P.L.'],
 ['sescon-builders','Sescon Builders'],
 ['survi-projects','Survi Projects'],
 ['rajendra-mittal-constructions','Rajendra Mittal Constructions'],
 ['kamaliya-buildtech','Kamaliya Buildtech'],
 ['bps-structures','BPS Structures'],
 ['bp-construction','BP Construction'],
 ['aloz','Aloz'],
 ['nitigya-buildcon','Nitigya Buildcon'],
 ['rr-infra-projects','RR Infra Projects'],
 ['sticon-construction','Sticon Construction'],
 ['parsons-nutritionals','Parsons Nutritionals'],
 ['royal-construction','Royal Construction'],
 ['sky-dream-project','Sky Dream Project'],
 ['sns-infra','SNS Infra'],
 ['ssr-builders','SSR Builders'],
 ['sun-builders','Sun Builders'],
 ['classic-construction','Classic Construction'],
 ['dk','DK'],
 ['motamax-india','Motamax India'],
]

function ClientLogo({file,name}){
 const {src,height,naturalHeight,onLoad,onError}=useTrimmedLogo(`/clients/${file}.png`)
 return <li className="flex h-20 items-center justify-center rounded-xl border border-[#E7E0CF] bg-white sm:h-24">
  {src
   ? <span className="relative block w-[78%] [--logo-h:40px] sm:[--logo-h:46px]"
      style={{height,maxHeight:naturalHeight}}>
      <Image src={src} alt={`${name} – SGPCC client`} fill unoptimized loading="lazy"
       sizes="(min-width: 1280px) 150px, (min-width: 1024px) 13vw, (min-width: 768px) 19vw, (min-width: 640px) 26vw, 39vw"
       className="object-contain [image-rendering:auto]"
       onLoad={onLoad} onError={onError}/>
     </span>
   : <span className="px-2 text-center text-sm font-bold leading-tight text-ink">{name}</span>}
 </li>
}

export default function Clients(){
 return <section id="clients" aria-labelledby="clients-title" className="section-pad bg-canvas text-ink">
  <div className="container-responsive">
   <p className="type-overline text-brand-maroon">Clients</p>
   <h2 id="clients-title" className="section-title">Our Trusted Clients</h2>
   <p className="body-copy mt-4 max-w-2xl">Builders, contractors and industry leaders across India rely on SGPCC for project supply.</p>
   <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
    {clients.map(([file,name])=><ClientLogo key={file} file={file} name={name}/>)}
   </ul>
   <p className="mt-6 text-center text-sm font-medium text-[#46546C]">&amp; many more across India.</p>
  </div>
 </section>
}
