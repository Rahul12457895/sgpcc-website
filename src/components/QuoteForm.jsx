'use client'
import {useId,useState} from 'react'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {z} from 'zod'
import {toast} from 'sonner'
import {ArrowUpRight,Check,Mail} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import config,{whatsappHref} from '@/content/site.config'
import {allServices as services} from '@/lib/services'

const homeCategories=[...services,{slug:'other',title:'Other / multiple materials'}]
const schema=z.object({
 name:z.string().trim().min(2,'Enter your name').max(100,'Use 100 characters or fewer'),
 phone:z.string().trim().refine(s=>/^\+?[\d\s().-]+$/.test(s)&&s.replace(/\D/g,'').length>=10&&s.replace(/\D/g,'').length<=15,'Enter a valid phone number'),
 city:z.string().trim().min(2,'Enter the project city').max(80,'Use 80 characters or fewer'),
 service:z.string().refine(value=>services.some(service=>service.slug===value),'Choose a service'),
 quantity:z.string().max(80,'Use 80 characters or fewer').optional(),
 message:z.string().max(1200,'Use 1,200 characters or fewer').optional(),
})
const homeSchema=schema.extend({
 service:z.string().refine(value=>homeCategories.some(category=>category.slug===value),'Choose a category'),
})

/** Prepare a draft for the user to review and send in WhatsApp. */
export default function QuoteForm({defaultService='',compact=false,homepage=false}){
 const categories=homepage?homeCategories:services
 const formId=useId()
 const [handoff,setHandoff]=useState(''),[email,setEmail]=useState(''),[prepared,setPrepared]=useState(false)
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({resolver:zodResolver(homepage?homeSchema:schema),defaultValues:{name:'',phone:'',city:'',service:defaultService,quantity:'',message:''}})
 const submit=values=>{
  const message=['Hi SGPCC, I need a project quotation.',`Name: ${values.name}`,`Phone: ${values.phone}`,`Project city: ${values.city}`,`Service: ${categories.find(s=>s.slug===values.service)?.title}`,`Area / quantity: ${values.quantity||'Not specified'}`,`Requirements: ${values.message||'Please contact me.'}`].join('\n')
  const url=whatsappHref(message)
  const mail=`mailto:${config.contacts.email}?subject=${encodeURIComponent('Project Quotation | SGPCC')}&body=${encodeURIComponent(message)}`
  setHandoff(url);setEmail(mail);setPrepared(true)
  toast.info('WhatsApp draft prepared. Please press Send in WhatsApp.',{duration:5000})
  window.open(url,'_blank','noopener,noreferrer')
 }
 const fieldStyle=homepage?'field focus:ring-2 focus:ring-brand-maroon/25 focus:border-brand-maroon focus:outline-none':'field'
 const inputStyle=homepage?`${fieldStyle} h-12 py-0`:fieldStyle
 const field=(label,name,{required=false}={})=>{
  const id=`${formId}-${name}`
  const accessibility={id,'aria-required':required||undefined,'aria-invalid':!!errors[name],'aria-describedby':errors[name]?`${id}-error`:undefined}
  return <div className="min-w-0"><label htmlFor={id} className={homepage?'block text-sm font-semibold text-ink':'text-sm font-bold text-ink'}>{label}{required&&<span aria-hidden="true"> *</span>}</label>
   {name==='service'?<select className={inputStyle} {...register(name)} {...accessibility}><option value="">{homepage?'Select a category':'Select a service'}</option>{categories.map(s=><option value={s.slug} key={s.slug}>{s.title}</option>)}</select>
    :name==='message'?<textarea rows={3} maxLength={1200} className={`${fieldStyle} min-h-24`} {...register(name)} {...accessibility} placeholder="Material grade, site conditions, delivery target…"/>
    :<input className={inputStyle} {...register(name)} {...accessibility} maxLength={name==='name'?100:name==='phone'?30:80} type={name==='phone'?'tel':'text'} inputMode={name==='phone'?'tel':undefined} autoComplete={name==='name'?'name':name==='phone'?'tel':name==='city'?'address-level2':undefined} placeholder={name==='quantity'?(homepage?'e.g. 200 MT or 20,000 sq ft':'e.g. 20,000 sq ft or 200 MT'):undefined}/>}
   {errors[name]&&<span id={`${id}-error`} role="alert" className="mt-1 block text-xs font-semibold text-[#A62232]">{String(errors[name]?.message)}</span>}
  </div>
 }
 return <form noValidate onSubmit={handleSubmit(submit)} onChange={()=>{if(prepared)setPrepared(false)}} aria-label="Project quotation enquiry" className={homepage?'min-w-0 rounded-3xl bg-white p-6 text-ink shadow-[0_20px_65px_rgba(6,11,42,0.22)] sm:p-8':`card min-w-0 ${compact?'p-5 sm:p-6':'p-5 sm:p-8'}`}>
  {homepage?<div>
   <h3 className="type-h3 font-extrabold text-ink">Project enquiry</h3>
   <p className="mt-1 text-sm text-slate-copy">Fields marked * are required</p>
  </div>:<>
   <p className="eyebrow">Project enquiry</p><h3 className="type-h3 mt-2 font-extrabold text-ink">Request a quotation</h3><p className="mt-2 text-sm leading-6 text-slate-copy">Provide the essentials. WhatsApp will open with a prepared message for you to send. Fields marked * are required.</p>
  </>}
  <div className="mt-5 grid gap-4 sm:grid-cols-2">
   {field(homepage?'Name':'Your name','name',{required:true})}
   {field(homepage?'Phone':'Phone number','phone',{required:true})}
   {field('Project city','city',{required:true})}
   {field(homepage?'Category':'Service','service',{required:true})}
   <div className="sm:col-span-2">{field(homepage?'Quantity':'Approx. area (sq ft) / quantity','quantity')}</div>
   <div className="sm:col-span-2">{field('Additional requirements','message')}</div>
  </div>
  <button disabled={isSubmitting} type="submit" className="btn-whatsapp mt-5 w-full disabled:opacity-50">
   <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-white"><FaWhatsapp size={18} aria-hidden="true"/></span>
   <span>{isSubmitting?'Preparing…':homepage?'Continue on WhatsApp':'Continue with WhatsApp'}</span>
   {!homepage&&<ArrowUpRight size={17} className="shrink-0" aria-hidden="true"/>}
  </button>
  {homepage
   ? <p className="mt-3 text-balance text-center text-sm leading-5 text-slate-copy">WhatsApp opens with your enquiry ready – just press Send.</p>
   : <p className="mt-3 text-xs leading-5 text-slate-copy">Review your enquiry and press <strong>Send</strong> in WhatsApp to share it with our team.</p>}
  {prepared&&<div role="status" aria-live="polite" className="mt-4 rounded-xl border border-[#A4D7B8] bg-[#F2FFF6] p-4 text-sm text-ink"><p className="flex items-center gap-2 font-bold"><Check size={17} aria-hidden="true"/>Message ready to send</p><p className="mt-2">Use one of these links if WhatsApp did not open:</p><div className="mt-2 flex flex-wrap gap-4"><a href={handoff} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-bold underline">Open WhatsApp</a><a href={email} className="inline-flex min-h-11 items-center gap-1 font-bold underline"><Mail size={17} aria-hidden="true"/>Email instead</a></div></div>}
 </form>
}
