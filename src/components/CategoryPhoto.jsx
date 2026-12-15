import {existsSync} from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import {brands} from '@/content/brands'

export function hasCategoryPhoto(service) {
  return service.category !== 'plywood' || existsSync(path.join(process.cwd(), 'public', service.image))
}

export default function CategoryPhoto({service, card=false}) {
  const missing = !hasCategoryPhoto(service)
  if (missing && !card) return null
  const logo = missing && brands.find(brand => brand.slug === 'sgpcc-group-plywood')
  const fit = logo ? 'bg-[#faf9f6] object-contain p-[12%]'
    : ['chemicals','pipes'].includes(service.category) ? 'bg-white object-contain'
    : service.category === 'cement' ? 'object-cover object-[73%_center]'
    : 'object-cover'
  return <Image fill quality={85} sizes="(max-width:768px) 100vw, 33vw"
    src={logo ? logo.logo : service.image} alt={logo ? logo.name + ' logo' : service.imageAlt}
    className={fit}/>
}
