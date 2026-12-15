import Image from 'next/image'
import {images} from '@/lib/images'

export default function StockImage({name,image,priority=false,className='',sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}){
 const record=image ?? images[name]
 if(!record?.src) return null
 return <div className={`relative overflow-hidden ${className}`}>
   <Image src={record.src} alt={record.alt} fill sizes={sizes} priority={priority}
     className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.025]"/>
 </div>
}
