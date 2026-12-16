import config from '@/content/site.config'

export default function WhySGPCC(){

 const points=[
  ['Project coordination', 'Supplying projects from Bhiwadi to sites across India.'],
  ['Genuine, invoiced material', 'GST invoices on every order.'],
  [`${config.partnerBrandMinimum}+ brands, one quote`, 'Compare approved brands side by side in a single quotation.'],
  ['Technical support', 'Help choosing the right grade, product or system for your site conditions.'],
  ['Direct-to-site delivery', 'Dispatch coordinated with your team, scheduled to your work plan.'],
 ]
 return <section id="why-sgpcc" aria-labelledby="why-sgpcc-title" className="section-pad bg-[#22254E] text-white">
  <div className="container-responsive">
   <p className="type-overline text-[#F4C20D]">Why SGPCC</p>
   <h2 id="why-sgpcc-title" className="mt-3 text-[clamp(1.85rem,3.2vw,3rem)] font-extrabold leading-[1.14]">Why project teams choose SGPCC</h2>
   <ol className="mt-9 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
    {points.map(([title,description],i)=>
     <li key={title} className="border-t border-white/20 pt-4">
      <span aria-hidden="true" className="type-overline tabular-nums text-[#F4C20D]">{String(i+1).padStart(2,'0')}</span>
      <h3 className="mt-2 text-xl font-extrabold">{title}</h3>
      <p className="mt-2 leading-7 text-[#D7DEEF]">{description}</p>
     </li>
    )}
   </ol>
   <div id="clients" className="mt-10 border-t border-white/20 pt-7">
    <h3 className="text-xl font-bold">Enquiries by industry</h3>
    <p className="mt-3 max-w-4xl leading-7 text-slate-200">For infrastructure, food, glass, consumer goods, paint, automotive, real estate and precast projects, include any approved brands or site-specific material restrictions with your enquiry.</p>
   </div>
  </div>
 </section>
}
