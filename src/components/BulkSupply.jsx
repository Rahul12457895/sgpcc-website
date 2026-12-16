import QuoteForm from './QuoteForm'
import {whatsappHref} from '@/content/site.config'

export default function BulkSupply({product='',city='',region='',category='',home=false}){
 const message=['Hi SGPCC, I need a bulk quote',product&&'for '+product,city&&'in '+city,region&&'in '+region].filter(Boolean).join(' ')+'.'
 return <section className="border-y border-[#E7E0CF] bg-[#fff9e9] py-7 text-ink">
  <div className="container-responsive">
   <h2 className="text-2xl font-extrabold tracking-tight">Bulk supply for projects across India</h2>
   <p className="mt-2 max-w-3xl leading-6 text-slate-copy">For factories, contractors, builders and EPC companies. Share your product, quantity and site location for a project quote with GST invoice.</p>
   <div className="relative mt-4">
    <a className="inline-flex min-h-12 items-center rounded-xl bg-[#075E54] px-5 font-bold text-white sm:absolute sm:left-48" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">WhatsApp sales</a>
    {home?<a className="btn-primary max-sm:ml-1" href="#quote">Get bulk quote</a>:
     <details id="bulk-quote" className="max-sm:mt-2">
      <summary className="btn-primary w-fit cursor-pointer">Get bulk quote</summary>
      <div className="mt-5 max-w-3xl"><QuoteForm homepage product={product} city={city} region={region} defaultService={category}/></div>
     </details>}
   </div>
  </div>
 </section>
}
