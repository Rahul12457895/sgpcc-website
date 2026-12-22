import Link from 'next/link'
import {notFound} from 'next/navigation'
import {regions} from '@/content/regions'
import {Areas,DeliveryGuide,SupplyIntro,supplyMeta} from '@/components/SupplyDirectory'
import {getService} from '@/lib/services'
import {catalogue} from '@/lib/catalogue'

export const dynamicParams=false
export function generateStaticParams(){return regions.map(r=>({state:r.slug}))}
const heading=r=>'Bulk Building Materials Supplier in '+r.name
async function lookup(params){
 const {state}=await params
 return regions.find(r=>r.slug===state)??notFound()
}
export async function generateMetadata({params}){
 const r=await lookup(params)
 return supplyMeta(heading(r),r.intro,'/supply/state/'+r.slug)
}
export default async function Region({params}){
 const region=await lookup(params)
 return <>
  <SupplyIntro region={region} title={heading(region)}>{region.intro}</SupplyIntro>
  <section className="container-responsive py-12">
   <h2 className="type-h3 font-extrabold">Industrial areas for delivery enquiries</h2>
   <Areas region={region}/>
   <p className="mt-5 max-w-3xl leading-7">{region.industry} <a className="font-semibold text-brand-maroon underline" href={region.source}>Industry source</a></p>
   <div className="mt-8 grid gap-5 sm:grid-cols-2">{region.choices.map(([slug,reason])=>{
    const service=getService(slug)
    const product=catalogue.find(p=>p.category===slug && p.brand!=='ultratech')
    return <div key={slug} className="rounded-2xl border border-brand-border bg-white p-6">
     <h2 className="text-xl font-bold"><Link href={service.href}>{service.title} →</Link></h2>
     <p className="my-3 leading-7">{reason}</p>
     {product&&<Link className="font-semibold text-brand-maroon underline" href={product.href}>{product.name}</Link>}
    </div>
   })}</div>
  </section>
  <DeliveryGuide/>
 </>
}
