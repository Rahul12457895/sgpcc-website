import Link from 'next/link'
import {regions} from '@/content/regions'
import {Areas,DeliveryGuide,SupplyIntro,supplyMeta} from '@/components/SupplyDirectory'
import {buildingMaterials} from '@/lib/services'

const title='Bulk Building Materials Supply to Industrial Areas Across India'
export const metadata=supplyMeta(title,'Explore industrial supply regions and request project quotes for cement, steel, timber, flooring, waterproofing and plumbing.','/industrial-supply-india')
export default function India(){
 return <>
  <SupplyIntro title={title}>Plan one purchase across structure, concrete, finishes and services. Split quantities by receiving site so our team can check freight and material availability for each location.</SupplyIntro>
  <div className="container-responsive py-12">
   <h2 className="type-h3 font-extrabold">Materials by work package</h2>
   <div className="my-6 flex flex-wrap gap-3">{buildingMaterials.map(s=><Link key={s.slug} className="btn-secondary" href={s.href}>{s.title}</Link>)}</div>
   <div className="grid gap-5 sm:grid-cols-2">{regions.map(region=><section key={region.slug} className="rounded-2xl border border-brand-border bg-white p-6">
    <h2 className="text-xl font-bold"><Link href={'/supply/state/'+region.slug}>{region.name} →</Link></h2>
    <Areas region={region}/>
   </section>)}</div>
  </div>
  <DeliveryGuide/>
 </>
}
