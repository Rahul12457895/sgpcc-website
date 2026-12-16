'use client'
import {useId,useState} from 'react'
import {useForm} from 'react-hook-form'
import dynamic from 'next/dynamic'
import {ArrowUpRight,Check,Mail} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import config,{whatsappHref} from '@/content/site.config'
import {allServices as services} from '@/lib/services'

const DraftToast=dynamic(()=>import('./DraftToast'),{ssr:false})
const homeCategories=[...services,{slug:'other',title:'Other / multiple materials'}]
const rules={
 name:{validate:value=>value.trim().length>=2||'Enter your name',maxLength:100},
 city:{validate:value=>value.trim().length>=2||'Enter the project city',maxLength:80},
 phone:{validate:value=>{
  const count=value.replace(/\D/g,'').length
  return (/^\+?[\d\s().-]+$/.test(value.trim()) && count>=10 && count<=15)||'Enter a valid phone number'
 }},
 company:{required:'Enter your company',validate:v=>!!v.trim()||'Enter your company'},
 product:{validate:v=>!!v?.trim()||'Enter a product or brand'},
 email:{pattern:{value:/^[^@\s]+@[^@\s]+\.[^@\s]+$/,message:'Enter a valid email'}},
 pin:{pattern:{value:/^[1-9]\d{5}$/,message:'Enter a six-digit PIN code'},required:'Enter the delivery PIN code'},
 date:{required:'Select the required date',validate:v=>v>=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})||'Select today or a later date'},
 unit:{validate:v=>!!v?.trim()||'Enter a unit'},
 quantity:{validate:v=>Number(v)>0 && Number.isFinite(Number(v))||'Enter a positive quantity'},message:{maxLength:1200},
}

/** Prepare a draft for the user to review and send in WhatsApp. */
export default function QuoteForm({product='',city='',region='',defaultService='',compact=false,homepage=false}){
 const categories=homepage?homeCategories:services
 const formId=useId()
 const [handoff,setHandoff]=useState(''),[email,setEmail]=useState(''),[prepared,setPrepared]=useState(false)
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({defaultValues:{name:'',phone:'',city,product,region,service:defaultService,quantity:'',message:''}})
 const submit=data=>{
  if(data.website)return
  window.va?.('event',{name:'Bulk quote prepared'})
  const values={...data,name:data.name.trim(),phone:data.phone.trim(),city:data.city.trim()}
  const message=['Hi SGPCC, I need a project quotation.',`Name: ${values.name}`,`Company: ${values.company}`,`Phone: ${values.phone}`,values.email&&`Email: ${values.email}`,`Product: ${values.product}`,values.region&&`Region: ${values.region}`,`PIN: ${values.pin}`,`Required date: ${values.date}`,`Project city: ${values.city}`,`Service: ${categories.find(s=>s.slug===values.service)?.title}`,`Area / quantity: ${values.quantity} ${values.unit}`,`Requirements: ${values.message||'Please contact me.'}`].filter(Boolean).join('\n')
  const url=whatsappHref(message)
  const mail=`mailto:${config.contacts.email}?subject=${encodeURIComponent('Project Quotation | SGPCC')}&body=${encodeURIComponent(message)}`
  setHandoff(url);setEmail(mail);setPrepared(true)

  window.open(url,'_blank','noopener,noreferrer')
 }
 const fieldStyle=homepage?'field focus:ring-2 focus:ring-brand-maroon/25 focus:border-brand-maroon focus:outline-none':'field'
 const inputStyle=homepage?`${fieldStyle} h-12 py-0`:fieldStyle
 const field=(label,name,{required=false}={})=>{
  const options=name==='service'
    ? {validate:value=>categories.some(s=>s.slug===value)||(homepage?'Choose a category':'Choose a service')}
    : rules[name]
  const id=`${formId}-${name}`
  const accessibility={id,'aria-required':required||undefined,'aria-invalid':!!errors[name],'aria-describedby':errors[name]?`${id}-error`:undefined}
  return <div className="min-w-0"><label htmlFor={id} className={homepage?'block text-sm font-semibold text-ink':'text-sm font-bold text-ink'}>{label}{required&&<span aria-hidden="true"> *</span>}</label>
   {name==='service'?<select className={inputStyle} {...register(name,options)} {...accessibility}><option value="">{homepage?'Select a category':'Select a service'}</option>{categories.map(s=><option value={s.slug} key={s.slug}>{s.title}</option>)}</select>
    :name==='message'?<textarea rows={3} maxLength={1200} className={`${fieldStyle} min-h-24`} {...register(name,options)} {...accessibility} placeholder="Material grade, site conditions, delivery target…"/>
    :<input className={inputStyle} {...register(name,options)} {...accessibility} maxLength={name==='name'?100:name==='phone'?30:80} type={({phone:'tel',email:'email',date:'date'})[name]||'text'} inputMode={({phone:'tel',quantity:'decimal',pin:'numeric'})[name]} autoComplete={name==='name'?'name':name==='phone'?'tel':name==='city'?'address-level2':undefined} placeholder={({quantity:'e.g. 200',unit:'e.g. MT, bags, m²'})[name]}/>}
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
   <input type="text" hidden tabIndex={-1} autoComplete="off" {...register('website')}/>
   {field('Company','company',{required:true})}
   {field('Email (optional)','email')}
   {region&&field('Delivery region','region')}
   {field('Product or brand','product',{required:true})}
   {field('Project city','city',{required:true})}
   {field(homepage?'Category':'Service','service',{required:true})}
   {field('Delivery PIN code','pin',{required:true})}
   {field('Quantity','quantity',{required:true})}
   {field('Unit','unit',{required:true})}
   {field('Required date','date',{required:true})}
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
  {prepared&&<DraftToast/>}
  {prepared&&<div role="status" aria-live="polite" className="mt-4 rounded-xl border border-[#A4D7B8] bg-[#F2FFF6] p-4 text-sm text-ink"><p className="flex items-center gap-2 font-bold"><Check size={17} aria-hidden="true"/>Message ready to send</p><p className="mt-2">Use one of these links if WhatsApp did not open:</p><div className="mt-2 flex flex-wrap gap-4"><a href={handoff} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-bold underline">Open WhatsApp</a><a href={email} className="inline-flex min-h-11 items-center gap-1 font-bold underline"><Mail size={17} aria-hidden="true"/>Email instead</a></div></div>}
 </form>
}
