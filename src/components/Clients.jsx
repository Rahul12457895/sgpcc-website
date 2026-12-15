'use client'
import {LogoImage} from './BrandLogo'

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
 return <li title={name} className="group flex h-20 flex-col items-center justify-center rounded-xl border border-[#E7E0CF] bg-white sm:h-24">
  <LogoImage src={`/clients-trimmed/${file}.png`} name={name} alt={`${name} – SGPCC building materials client`}
    className="max-w-[78%] group-hover:max-h-9 sm:group-hover:max-h-11 [--logo-h:40px] sm:[--logo-h:46px]"/>
  <span className="sr-only group-hover:not-sr-only group-hover:mt-1 group-hover:px-2 text-center text-xs font-semibold leading-tight text-slate-600">{name}</span>
 </li>
}

export default function Clients(){
 return <section id="clients" aria-labelledby="clients-title" className="section-pad bg-canvas text-ink">
  <div className="container-responsive">
   <p className="type-overline text-brand-maroon">Clients</p>
   <h2 id="clients-title" className="section-title">Our Trusted Clients</h2>
   <p className="body-copy mt-4 max-w-2xl">Builders, contractors and industry leaders across India rely on SGPCC for project supply.</p>
   <p className="mt-4 max-w-4xl text-sm leading-6 text-[#46546C]">
    <strong className="mr-2 font-bold text-ink">Industries we supply</strong>
    Cement &amp; infrastructure, FMCG &amp; food, Glass &amp; consumer goods, Paints, Automotive &amp; tractors, Real estate &amp; builders, Precast &amp; prefab.
   </p>
   <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
    {clients.map(([file,name])=><ClientLogo key={file} file={file} name={name}/>)}
   </ul>
   <p className="mt-6 text-center text-sm font-medium text-[#46546C]">&amp; many more across India.</p>
  </div>
 </section>
}
