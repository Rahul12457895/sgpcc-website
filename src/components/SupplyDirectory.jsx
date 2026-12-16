import Link from 'next/link'
import {areaDirectory} from '@/content/regions'
import config from '@/content/site.config'
import BulkSupply from './BulkSupply'

export function Areas({region}){
 return <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 leading-7">
  {areaDirectory.filter(a=>a.state===region.slug).map(a=><li key={a.slug}>
   {a.draft?a.name:<Link className="font-semibold text-brand-maroon underline underline-offset-4" href={'/supply/'+a.slug}>{a.name}</Link>}
  </li>)}
 </ul>
}

export function supplyMeta(title,description,path){
 const url=config.siteUrl+path
 return {title:{absolute:title+' | SGPCC'},description,alternates:{canonical:url},openGraph:{title,description,url,images:['/og-image.png']}}
}

export function SupplyIntro({region,title,children}){
 const links=[['Home','/'],['Industrial supply in India','/industrial-supply-india']]
 if(region)links.push([region.name,'/supply/state/'+region.slug])
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:links.map(([name,path],i)=>({'@type':'ListItem',name,item:config.siteUrl+path,position:i+1}))}
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumbs)}}/>
  <section className="bg-[#101939] py-14 text-white">
   <div className="container-responsive">
    <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-200">{links.map(([name,path],i)=>i===links.length-1?name:<span key={path}><Link className="underline" href={path}>{name}</Link> / </span>)}</nav>
    <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{children}</p>
   </div>
  </section>
  <BulkSupply region={region?.name}/>
 </>
}

export function DeliveryGuide(){
 return <section className="container-responsive pb-14">
  <h2 className="type-h3 font-extrabold">From material schedule to site delivery</h2>
  <ol className="mt-5 grid gap-5 leading-7 sm:grid-cols-3">
   <li><strong>1. Specify the order.</strong> Send the grade, approved alternatives, quantity with units and dates for each lot. We check availability before quoting.</li>
   <li><strong>2. Confirm freight.</strong> Supply the gate PIN code, vehicle limits and available lifting equipment. Agree on unloading responsibility, freight and the delivery window with the team.</li>
   <li><strong>3. Check the invoice.</strong> Send the registered buyer name, billing address, GSTIN if registered and ship-to address. Confirm the site contact and purchase order reference.</li>
  </ol>
 </section>
}
