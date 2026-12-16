import Link from 'next/link'
import {buying} from '@/content/purchasing'
import {catalogue} from '@/lib/catalogue'
import {publishedCities} from '@/content/cities'

function Values({title,rows}){
 if(!rows?.length)return null
 return <section>
  <h2 className="type-h3 mb-4 font-extrabold">{title}</h2>
  <table className="w-full table-fixed text-left text-sm leading-6 sm:text-base">
   <tbody>{rows.map(([label,value,method])=><tr key={label} className="border-b border-brand-border align-top">
    <th scope="row" className="w-2/5 py-3 pr-4">{label}</th>
    <td className="py-3 [overflow-wrap:anywhere]">{value}{method&&<span className="block text-sm text-slate-copy">{method}</span>}</td>
   </tr>)}</tbody>
  </table>
 </section>
}
// Keep legacy range URLs as entry points to verified model pages.
const rangeModels={
 'mc-grouts':['mc-bauchemie-emcekrete'],
 'mc-admixtures':['mc-bauchemie-mc-powerflow-2239'],
 'mc-waterproofing':['mc-bauchemie-mc-proof-one'],
 'stp-admixtures':['shaliplast-'],
 'stp-grouts':['shaligrout-'],
 'stp-flooring':['shalifloor-'],
 'flowcrete-flowfresh':['flowcrete-flowfresh-'],
 'flowcrete-deckshield':['flowcrete-deckshield-', 'flowcrete-deckcoat-'],
 'flowcrete-industrial-flooring':['flowcrete-flowcoat-', 'flowcrete-flowfresh-'],
 'flowcrete-commercial-flooring':['flowcrete-mond-co-', 'flowcrete-flowfast-'],
 'flowcrete-flowfast-mma':['flowcrete-flowfast-'],
 'flowcrete-isocrete-screeds':['flowcrete-isocrete-', 'flowcrete-flowcem'],
 'flowcrete-mondeco-terrazzo':['flowcrete-mond-co-'],
 'flowcrete-flowchem-ve':['flowcrete-flowchem-'],
}

export default function ProductGuide({product}){
 const {name,category,uses,specifications,coverage,steps,limits,benefits,datasheetUrl,officialSourceUrl,sourceCheckedOn,faqs}=product
 const models=rangeModels[product.slug]
 const options=models?catalogue.filter(p=>p.brand===product.brand && models.some(prefix=>p.slug.startsWith(prefix))):[]
 const [,details,question,answer]=buying[category]
 const questions=faqs??[[question,answer],['What should I check before ordering '+name+'?', 'Match the quotation to your approved specification and confirm the order unit, tax, freight and unloading arrangement in writing.']]
 const hubs=publishedCities.filter(h=>h.categories.includes(category)||category==='industrial-flooring'&&['manesar','chakan','neemrana','pune'].includes(h.slug)).slice(0,5)
 return <>

  <section>
   <h2 className="type-h3 font-extrabold">Uses</h2>
   <ul className="mt-3 list-disc space-y-1 pl-5">{uses.map(use=><li key={use}>{use}</li>)}</ul>
   {benefits&&<p className="mt-4">{benefits}</p>}
  </section>
  {options.length>0&&<section>
   <h2 className="type-h3 font-extrabold">Compare products in this range</h2>
   <ul className="mt-5 grid gap-4 sm:grid-cols-2">
    {options.map(p=><li key={p.href} className="rounded-xl border border-brand-border p-5">
     <Link className="font-bold text-brand-maroon underline" href={p.href}>{p.name}</Link>
     <p className="mt-2 leading-6">{p.description}</p>
    </li>)}
   </ul>
  </section>}
  <Values title="Product specifications" rows={specifications}/>
  <Values title="Coverage and quantities" rows={coverage}/>
  {product.coverageNote&&<p>{product.coverageNote}</p>}
  {steps?.length>0&&<section><h2 className="type-h3 font-extrabold">Application overview</h2><ol className="mt-3 list-decimal space-y-2 pl-5">{steps.map(step=><li key={step}>{step}</li>)}</ol></section>}
  {limits&&<p className="rounded-xl border-l-4 border-brand-yellow bg-amber-50 p-5">{limits}</p>}
  <section>
   <h2 className="type-h3 font-extrabold">What to send for a bulk quote</h2>
   <p className="mt-3 max-w-3xl leading-7">For {name}, include the {product.quoteDetails || details}. Send the site city, PIN code, required date and unloading arrangements.</p>
   <a className="mt-3 inline-block font-bold text-brand-maroon underline" href="#bulk-quote">Prepare your enquiry →</a>
  </section>
  {(officialSourceUrl||datasheetUrl)&&<section>
   <h2 className="type-h3 font-extrabold">Manufacturer information</h2>
   <div className="my-3 flex flex-wrap gap-5 font-bold text-brand-maroon underline">
    {officialSourceUrl&&officialSourceUrl!==datasheetUrl&&<a href={officialSourceUrl}>Official product information</a>}
    {datasheetUrl&&<a href={datasheetUrl}>Official data sheet (PDF)</a>}
   </div>
   <p className="text-sm text-slate-copy">Checked {sourceCheckedOn}. Confirm the current India edition and safety guidance before use.</p>
  </section>}
  <section>
   <h2 className="type-h3 mb-3 font-extrabold">Questions about {name}</h2>
   {questions.map(([q,a])=><details key={q} className="border-b border-brand-border py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 max-w-3xl leading-7">{a}</p></details>)}
  </section>
  <nav aria-label="Delivery enquiries" className="flex flex-wrap gap-4 font-semibold text-brand-maroon">
   <Link href="/industrial-supply-india">Industrial supply across India →</Link>
   {hubs.map(h=><Link key={h.slug} href={'/supply/'+h.slug}>{h.name} enquiries</Link>)}
  </nav>
 </>
}
