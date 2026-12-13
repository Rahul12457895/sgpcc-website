import Image from 'next/image'
import Link from 'next/link'

export default function ServiceCard({service}){
 return <Link href={service.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E0CF] bg-white transition-colors hover:border-brand-maroon">
  <div className="relative aspect-[4/3] w-full">
   <Image src={service.image} alt={service.imageAlt} loading="lazy" fill className="object-cover"
    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"/>
  </div>
  <div className="flex flex-1 flex-col p-5">
   <h3 className="text-xl font-extrabold leading-tight text-ink">{service.title}</h3>
   <p className="mt-2 text-sm leading-5 text-[#46546C]">{service.shortDescription}</p>
   <p className="mt-3 pb-5 text-xs font-semibold leading-5 text-brand-maroon">{service.brands}</p>
   <span className="mt-auto text-sm font-bold text-brand-maroon group-hover:underline">View &amp; enquire →</span>
  </div>
 </Link>
}
