import Image from 'next/image'

const sizes = {
  hero: '(min-width:1280px) 550px, (min-width:1024px) 45vw, 95vw',
  card: '(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw',
  menu: '48px',
}
const padding = {hero:'p-4', card:'p-3', menu:'p-1'}

export default function CategoryPhoto({service, variant='hero'}) {
  const pack = ['cement','tile-adhesives','wall-finishes','pipes-plumbing'].includes(service.slug)
  const fit = pack ? 'bg-white object-contain '+padding[variant] : 'object-cover'
  // Category photos are served from stable local paths. Keeping them unoptimized
  // avoids a broken card when a Vercel Image Optimization quota is exhausted.
  return <Image fill unoptimized priority={variant==='hero'} quality={85} sizes={sizes[variant]}
    src={service.image} alt={variant==='menu' ? '' : service.imageAlt}
    className={fit+(variant==='hero' ? '' : ' motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]')}/>
}
