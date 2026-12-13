import {Check,Mail,Phone} from 'lucide-react'
import config from '@/content/site.config'
import WhatsAppButton from '@/components/WhatsAppButton'
import QuoteForm from '@/components/QuoteForm'
import {getService} from '@/lib/services'

const trustPoints=[
 `Authorised dealer of ${config.partnerBrandMinimum}+ brands`,
 'GST invoice on every order',
 'Supplying projects since 1999',
]
const phoneLabels=['Sales','Customer support','Projects']

function HomeQuote({id}){
 return <section id={id} aria-labelledby={`${id}-title`}
  className="border-t-2 border-[#F4C20D] bg-[#22254E] bg-[radial-gradient(ellipse_at_75%_50%,rgba(112,123,222,0.22),transparent_62%)] py-14 text-white sm:py-20">
  <div className="container-responsive grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12 xl:gap-16">
   <div className="contents lg:block">
    <div>
     <p className="type-overline text-[#F9DB69]">Request a quote</p>
     <h2 id={`${id}-title`} className="type-h2 mt-3 text-balance font-extrabold">Tell us what your site needs</h2>
     <p className="mt-4 leading-7 text-slate-200">Share the material, quantity and site location – we reply with brand options, pricing and delivery terms.</p>
    </div>
    <div className="order-last lg:mt-7">
     <ul className="space-y-3">
      {trustPoints.map(point=><li key={point} className="flex items-center gap-3 font-semibold">
       <Check size={18} strokeWidth={2.5} className="shrink-0 text-[#F9DB69]" aria-hidden="true"/>{point}
      </li>)}
     </ul>
     <address className="mt-7 border-t border-white/20 pt-5 text-sm not-italic">
      {config.contacts.phones.map(({number},i)=>
       <a key={number} href={`tel:${number.replace(/\s/g,'')}`} className="flex min-h-11 flex-wrap items-center gap-x-2 hover:underline">
        <Phone size={16} aria-hidden="true" className="text-[#F9DB69]"/>
        <span className="text-slate-200">{phoneLabels[i]}</span>
        <span className="ml-auto font-bold tabular-nums">{number}</span>
       </a>
      )}
      <a href={`mailto:${config.contacts.email}`} className="flex min-h-11 items-center gap-2 hover:underline">
       <Mail size={16} aria-hidden="true" className="text-[#F9DB69]"/>
       <span className="text-slate-200">Email</span>
       <span className="ml-auto font-bold">{config.contacts.email}</span>
      </a>
     </address>
    </div>
   </div>
   <QuoteForm homepage/>
  </div>
 </section>
}

export default function QuoteSection({id='quote',homepage=false,defaultService='',heading='Ready to discuss your next project?',description='Send the material category, quantity and project location. Our team will review your requirements.'}){
 if(homepage) return <HomeQuote id={id}/>
 const category=defaultService==='flooring'?'industrial-flooring-floor-treatment':defaultService
 return <section id={id} aria-labelledby={`${id}-title`} className="brand-pattern relative section-pad bg-[#22254E]"><div className="absolute inset-0 bg-[#22254E]/95" aria-hidden="true"/><div className="container-responsive relative grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16"><div className="text-white"><p className="type-overline text-[#F9DB69]">Your next step</p><h2 id={`${id}-title`} className="type-h2 mt-3 font-extrabold">{heading}</h2><p className="mt-5 text-base leading-8 text-[#E5E7F1]">{description}</p><div className="mt-7 flex flex-wrap gap-3"><WhatsAppButton service={defaultService==='flooring'?'Industrial Flooring':getService(category)?.title || 'Building Materials'}/><a className="btn-dark" href={`tel:${config.contacts.phones[0].number.replace(/\s/g,'')}`}><Phone size={18}/>Call sales</a></div><p className="mt-8 text-sm leading-7 text-[#E5E7F1]">Product availability, pricing and delivery timings are confirmed in the quotation.</p><ul className="mt-4 space-y-1 text-sm text-[#E5E7F1]">{config.contacts.phones.map(p=><li key={p.number}><a href={`tel:${p.number.replace(/\s/g,'')}`} className="tabular-nums underline underline-offset-2 hover:text-white">{p.number}</a> · {p.label}</li>)}</ul></div><QuoteForm defaultService={category}/></div></section>}
