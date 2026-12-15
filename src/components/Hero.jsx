import {brands} from '@/content/brands'
import Link from 'next/link'
import {BadgeCheck,Phone,ArrowUpRight,Truck,Layers3,FlaskConical,PanelsTopLeft} from 'lucide-react'
import config from '@/content/site.config'
import {buildingMaterials as services} from '@/lib/services'
import WhatsAppButton from '@/components/WhatsAppButton'
import Image from 'next/image'

const chips=[
 {label:'Cement',Icon:Truck,at:'left-1 top-2 sm:-left-3 sm:top-5',delay:0},
 {label:'TMT Steel',Icon:Layers3,at:'right-1 top-3 sm:-right-4 sm:top-6',delay:.3},
 {label:'Shuttering Plywood',Icon:PanelsTopLeft,at:'left-0 bottom-3 sm:-left-3 sm:bottom-4',delay:.6},
 {label:'Construction Chemicals',Icon:FlaskConical,at:'right-0 bottom-12 min-[380px]:bottom-3 sm:-right-4 sm:bottom-4',delay:.9}
]

// Brands shown in the hero. Names must match `name` in src/content/site.config.js exactly.
const HERO_BRANDS=['UltraTech Cement','Sika','Fosroc','Pidilite','Bekaert']
const heroBrands=config.partners.filter(p=>HERO_BRANDS.includes(p.name)).map(p=>brands.find(b=>b.name===p.name))
const moreBrands=config.partners.length-heroBrands.length

export default function Hero(){return <section className="hero-warm relative isolate overflow-hidden border-b border-[#F1E7BB]">
<div className="brand-pattern pointer-events-none absolute inset-0 opacity-45" aria-hidden="true"/>
<div className="container-responsive relative grid items-center gap-7 sm:gap-10 pb-12 pt-6 [@media(max-height:640px)_and_(max-width:500px)]:pt-3 sm:pt-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-16">
<div className="min-w-0 [container-type:inline-size]">

{/* 1. Badge – now multi-brand */}
<p className="type-overline max-sm:tracking-[0.08em] [@media(max-height:640px)_and_(max-width:500px)]:py-1 inline-flex items-center gap-2 rounded-full border border-[#E4D597] bg-white/80 px-3 py-2 text-ink"><BadgeCheck size={17} aria-hidden="true"/> Authorised dealer of {config.partnerBrandMinimum}+ brands · Bhiwadi, Rajasthan</p>

<h1 className="text-[min(9.5cqw,3.85rem)] leading-[1.09] tracking-[-0.04em] mt-4 [@media(max-height:640px)_and_(max-width:500px)]:mt-2 sm:mt-7 max-w-3xl font-extrabold text-ink">Building Materials<br/>for <span className="text-brand-maroon">Industrial &amp;<br/>Commercial Projects</span></h1>

<p className="mt-3 sm:mt-6 max-w-xl text-base leading-6 [@media(max-height:640px)_and_(max-width:500px)]:text-sm [@media(max-height:640px)_and_(max-width:500px)]:leading-5 sm:leading-8 text-[#46546C] sm:text-lg">SGPCC Building Materials supplies <strong>cement</strong>, <strong>TMT steel</strong>, <strong>shuttering plywood</strong>, <strong>pinewood</strong>, <strong>pipes</strong>, <strong>construction chemicals</strong> and <strong>waterproofing materials</strong> for industrial and commercial projects across India.</p>

{/* 3. Buttons – unchanged */}
<div className="mt-4 sm:mt-7 flex flex-col gap-2 sm:gap-3 sm:flex-row sm:flex-wrap"><WhatsAppButton service="Building Materials"/><a className="btn-secondary border-[#777BA7]" href={`tel:${config.contacts.phones[0].number.replace(/\s/g,'')}`}><Phone size={18}/> Call Sales</a></div>
<Link href="/#products" className="mt-1 sm:mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-brand-maroon underline decoration-2 underline-offset-4 hover:text-ink">Explore Building Materials <ArrowUpRight size={17}/></Link>

{/* 2. Brand logo row – replaces the old "Authorized dealer / 15+ brands / Pan-India" text row */}
<div className="mt-4 sm:mt-9 border-t border-[#E3DAB5] pt-5">
<p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#46546C]">Authorised dealer for</p>
<ul className="flex flex-wrap items-center gap-2 sm:gap-3">
{heroBrands.map(b=><li key={b.name}><Link href={b.href} className="flex h-12 w-24 items-center justify-center rounded-lg border border-[#E3DAB5] bg-white p-2 sm:h-14 sm:w-28">
<span className="relative block h-8 w-full sm:h-10">
 <Image src={b.logo} alt={`${b.name} logo`} sizes="(min-width: 640px) 94px, 78px" fill className="object-contain"/>
</span></Link></li>)}
{moreBrands>0&&<li><Link href="/#partners" className="inline-flex min-h-11 items-center px-1 text-sm font-extrabold text-brand-maroon underline decoration-2 underline-offset-4 hover:text-ink">+{moreBrands} more brands</Link></li>}
</ul>
</div>

</div>
<div className="relative min-w-0 px-3 pt-10 pb-20 min-[380px]:pb-10 sm:px-7 sm:py-12 lg:px-1"><div className="pointer-events-none absolute inset-0 rotate-[7deg] rounded-[3rem] border-2 border-[#B7B1D8]" aria-hidden="true"/><div className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white shadow-[0_24px_85px_rgba(34,37,78,.17)]"><Image src="/cover_image_2.png" alt="Cement bags, TMT steel bars, shuttering plywood, pipes and construction chemicals" width={1536} height={1024} priority className="w-full h-auto object-contain" sizes="(min-width: 1280px) 514px, (min-width: 1024px) 42vw, 90vw"/></div>{chips.map(({label,Icon,at,delay})=><div key={label} style={{animationDelay:`${delay}s`}} className={`hero-chip absolute ${at} flex items-center gap-1.5 rounded-xl border border-white/80 bg-white px-2 py-2 text-xs sm:gap-2 sm:px-3 sm:py-2.5 font-bold text-ink shadow-lg sm:text-sm`}><Icon size={18} className="text-brand-maroon"/>{label}</div>)}</div>
</div>
<div className="container-responsive relative pb-8"><nav aria-label="Quick product categories" className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2">{services.map(s=><Link key={s.slug} href={s.href} className="flex min-h-11 shrink-0 snap-start items-center rounded-full border border-[#D5D2BC] bg-white/90 px-4 text-xs font-bold text-ink transition hover:border-brand-maroon hover:shadow-sm sm:text-sm">{s.title}</Link>)}</nav></div>
</section>}
