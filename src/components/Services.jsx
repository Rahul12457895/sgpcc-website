import {buildingMaterials,categoryGroups} from '@/lib/services'
import ServiceCard from '@/components/ServiceCard'

export default function Services(){
 return <section id="products" className="bg-canvas pt-8 pb-[var(--space-section)]" aria-labelledby="services-title">
  <div className="container-responsive">
   <p className="eyebrow">What we supply</p>
   <h2 id="services-title" className="section-title">Building material categories</h2>
   <p className="body-copy mt-4 max-w-2xl">Choose a material and share your specifications, quantities and delivery location.</p>
   {categoryGroups.map(group=><div key={group} className="mt-10">
    <h3 className="type-overline mb-4 text-brand-maroon">{group}</h3>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
     {buildingMaterials.filter(s=>s.section===group).map(service=><ServiceCard key={service.slug} service={service} home/>)}
    </div>
   </div>)}
   <p className="mt-6 text-xs text-slate-600">Reference photos via Wikimedia Commons · <a className="underline" href="https://commons.wikimedia.org/wiki/File:Plywood_panels_for_new_construction.jpg">Plywood by Downtowngal</a> · <a className="underline" href="https://commons.wikimedia.org/wiki/File:Stack_of_wooden_planks_-_close-up_02.jpg">Timber by David r jenkins</a> · Resized under <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
  </div>
 </section>
}
