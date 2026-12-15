import Link from 'next/link'
import {catalogue, brandDirectory} from '@/lib/catalogue'
import BrandLogo from './BrandLogo'
import CategoryPhoto from './CategoryPhoto'

export default function ServiceCard({service, home=false}){
 const products=catalogue.filter(p=>p.category===service.slug)
 const brands=brandDirectory.filter(b=>b.categories.includes(service.slug))
 const Heading=home?'h4':'h3'
 return <Link href={service.href} title={service.title}
   className="group flex h-full min-h-[330px] min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E7E0CF] bg-white transition-all duration-200 hover:border-brand-maroon hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
  <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
   <CategoryPhoto service={service} variant="card"/>
  </div>
  <div className="flex min-w-0 flex-1 flex-col p-[18px]">
   <Heading className="min-h-[2.5em] line-clamp-2 text-[18px] font-semibold leading-[1.25] text-ink">{service.title}</Heading>
   <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#46546C]">{service.shortDescription}</p>
   <div className="mt-auto flex items-center justify-between gap-2 pt-4">
    <span className="shrink-0 whitespace-nowrap text-[13px] font-semibold text-brand-maroon">{products.length ? `${products.length} products` : 'On enquiry'}</span>
    <div className="@container flex min-w-0 flex-1 items-center justify-end gap-2">
     {brands.slice(0,3).map((brand,i)=>(
      <span key={brand.slug} className={`min-w-0 max-w-[72px] flex-1 motion-safe:transition-transform motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 ${
       i===2 ? 'hidden @min-[184px]:block' : i===1 ? 'hidden @min-[128px]:block' : ''
      }`}>
       <BrandLogo brand={brand} compact/>
      </span>
     ))}
     {brands.length>1 && <span className="shrink-0 text-xs font-semibold text-slate-600 @min-[128px]:hidden">+{brands.length-1}</span>}
     {brands.length>2 && <span className="hidden shrink-0 text-xs font-semibold text-slate-600 @min-[128px]:block @min-[184px]:hidden">+{brands.length-2}</span>}
     {brands.length>3 && <span className="hidden shrink-0 text-xs font-semibold text-slate-600 @min-[184px]:block">+{brands.length-3}</span>}
    </div>
   </div>
  </div>
 </Link>
}
