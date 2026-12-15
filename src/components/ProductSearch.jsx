'use client'
import {filterOptions} from '@/content/brands'
import {useEffect,useMemo,useRef,useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {LogoImage} from './BrandLogo'
import {useRouter} from 'next/navigation'
import {Search,X} from 'lucide-react'
const groups=['Products','Brands','Categories']
let pending
async function loadJSON(url){
 const response=await fetch(url)
 if(!response.ok) throw Error('Catalogue unavailable')
 return response.json()
}
async function createIndex(){
 const [{createSearch},rows,aliases]=await Promise.all([
  import('@/lib/search-index'),loadJSON('/api/catalogue'),loadJSON('/api/catalogue/terms'),
 ])
 return {search:createSearch(rows,aliases)}
}
function useIndex(enabled){
 const [items,setItems]=useState(null)
 const [failed,setFailed]=useState(false)
 useEffect(()=>{
  if(!enabled)return
  let active=true
  pending??=createIndex().catch(error=>{pending=null;throw error})
  pending.then(data=>{if(active){setFailed(false);setItems(data)}}).catch(()=>{if(active)setFailed(true)})
  return ()=>{active=false}
 },[enabled])
 return {items,failed}
}

function useResults(items,q){
 return useMemo(()=>items ? items.search(q) : [[],[],[]],[items,q])
}

function Result({item}){
 return <>
  <span className="relative flex size-14 shrink-0 items-center justify-center rounded-lg bg-white">{item.href.startsWith("/brands/") ? <LogoImage src={item.image} name={item.name} alt="" height="48px" className="max-w-12"/> : <Image fill quality={90} sizes="56px" src={item.image} alt="" className="object-contain p-1"/>}</span>
  <span className="min-w-0 font-bold text-ink">{item.name}
   {item.brand&&<span className="block text-xs font-normal text-slate-600">{item.brand} · {item.category}</span>}
  </span>
 </>
}

export function SearchOverlay(){
 const dialog=useRef(null)
 const input=useRef(null)
 const [open,setOpen]=useState(false)
 const [q,setQ]=useState('')
 const [selected,select]=useState(-1)
 const router=useRouter()
 const {items,failed}=useIndex(open)
 const results=useResults(open?items:null,q)
 const lists=results.map(list=>list.slice(0,8))
 const flat=lists.flat()
 const href='/search?q='+encodeURIComponent(q.trim())
 useEffect(()=>{
  function show(e){
   setQ(e.detail?.query||'');select(-1);setOpen(true)
   dialog.current.showModal()
   input.current.focus()
  }
  function shortcut(e){
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k' ||
     (e.key==='/'&&!e.target.closest('input,textarea,select,[contenteditable]'))){
    e.preventDefault();show(e)
   }
  }
  window.addEventListener('open-search',show)
  window.addEventListener('keydown',shortcut)
  return ()=>{window.removeEventListener('open-search',show);window.removeEventListener('keydown',shortcut)}
 },[])
 const close=()=>dialog.current.close()
 function keyDown(e){
  if(e.key==='Enter'){
   e.preventDefault();close();router.push(flat[selected]?.href||href)
  }
  if(!q.trim()||!flat.length||!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const next=e.key==='ArrowDown'?(selected+1)%flat.length:selected<=0?flat.length-1:selected-1
  select(next)
  document.getElementById('match-'+next)?.scrollIntoView({block:'nearest'})
 }
 return <dialog ref={dialog} onClose={()=>setOpen(false)} aria-label="Search catalogue"
   onClick={e=>{if(e.target===dialog.current)close()}}
   className="fixed inset-x-0 top-[6dvh] mx-auto w-[94vw] max-w-2xl rounded-3xl bg-white text-ink shadow-2xl backdrop:bg-[#101939]/70">
  <div className="flex max-h-[86dvh] flex-col">
   <div className="flex items-center gap-3 border-b border-brand-border px-4 py-3">
    <Search size={22}/><input ref={input} type="search" aria-label="Search products, brands and categories"
     aria-activedescendant={selected>=0?`match-${selected}`:undefined} placeholder="Search products, brands and categories" value={q} onChange={e=>{setQ(e.target.value);select(-1)}} onKeyDown={keyDown}
     className="h-12 min-w-0 flex-1 px-1 text-base"/>
    <button onClick={close} aria-label="Close search" className="grid size-11 cursor-pointer place-items-center"><X/></button>
   </div>
   <div className="overflow-y-auto overscroll-contain px-4">
    {failed?<p role="alert">Could not load the catalogue. Please reopen search.</p>:!q.trim()?<p className="py-6">Try tile adhesive, TMT 12mm or waterproofing.</p>:!items?<p>Loading products…</p>:!flat.length?<p className="py-6">No matches. Try another product or brand.</p>:
     lists.map((list,i)=>list.length>0&&<section key={groups[i]} className="py-3">
      <h2 className="type-overline text-brand-maroon">{groups[i]}</h2>
      {list.map(item=>{
       const id=flat.indexOf(item)
       return <Link key={item.href} id={'match-'+id} href={item.href} prefetch={false} onClick={close}
        className={'flex items-center gap-3 rounded-xl px-2 py-1 text-sm hover:bg-amber-50 '+(selected===id?'bg-amber-100':'')}><Result item={item}/></Link>
      })}
     </section>)}
   </div>
   <Link href={href} prefetch={false} onClick={close} className="bg-brand-yellow p-4 text-center font-bold">See all results →</Link>
  </div>
 </dialog>
}

export function SearchButton(){
 return <button type="button" aria-label="Search catalogue" title="Search (Ctrl + K)" onClick={()=>window.dispatchEvent(new CustomEvent('open-search'))} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink hover:bg-amber-100"><Search size={21}/></button>
}

export function SearchBar(){
 return <form action="/search" role="search" className="mt-6 flex w-full items-center rounded-2xl border border-brand-border bg-white p-1.5 shadow-sm">
  <input name="q" type="search" aria-label="Search building materials" placeholder="Search 300+ products – e.g. tile adhesive, TMT 12mm, waterproofing"
    onChange={e=>{if(e.target.value){window.dispatchEvent(new CustomEvent('open-search',{detail:{query:e.target.value}}));e.target.value=''}}}
    className="h-12 min-w-0 flex-1 px-2 text-base placeholder:text-sm"/>
  <button aria-label="Search products" className="grid size-12 cursor-pointer place-items-center rounded-xl bg-brand-yellow text-ink"><Search size={22}/></button>
 </form>
}

export function SearchPage({initial,preview}){
 const [enabled,setEnabled]=useState(false)
 const [limit,setLimit]=useState(12)
 const {items,failed}=useIndex(enabled)
 const [q,setQ]=useState(initial)
 const [brand,setBrand]=useState('')
 const [category,setCategory]=useState('')
 const live=useResults(items,q)
 const showPreview=preview && !items && initial===q
 const [products,brandsFound,categoriesFound]=showPreview ? preview.results : live
 const matches=products.filter(p=>(!brand||p.brand===brand)&&(!category||p.category===category))
 const total=showPreview?preview.total:matches.length
 const options=key=>showPreview?preview.options[key]:filterOptions(products,key)
 const filters=[['Category',category,setCategory,'category'],['Brand',brand,setBrand,'brand']]
 return <div className="container-responsive py-14 text-ink">
  <h1 className="section-title">Search results</h1>
  <form action="/search" onSubmit={e=>{e.preventDefault();window.history.replaceState(null,'','/search?q='+encodeURIComponent(q))}} className="my-7 grid gap-3 lg:grid-cols-[2fr_1fr_1fr]">
   <input type="search" name="q" aria-label="Search catalogue" placeholder="Search products" onFocus={()=>setEnabled(true)} value={q} onChange={e=>{setEnabled(true);setLimit(12);setQ(e.target.value);setBrand('');setCategory('')}} className="h-12 min-w-0 rounded-xl border border-brand-border bg-white px-4"/>
   {filters.map(([label,value,set,key])=><select key={key} aria-label={label} value={value} onFocus={()=>setEnabled(true)} onChange={e=>{setEnabled(true);setLimit(12);set(e.target.value)}} className="h-12 min-w-0 rounded-xl border border-brand-border bg-white px-3">
    <option value="">All {key==='brand'?'brands':'categories'}</option>
    {options(key).map(name=><option key={name}>{name}</option>)}
   </select>)}
  </form>
  {q&&!brand&&!category&&[brandsFound,categoriesFound].map((list,i)=>list.length>0&&<div className="mb-6" key={i}>
   <h2 className="mb-2 font-bold">{groups[i+1]}</h2>
   <div className="flex flex-wrap gap-2">{list.map(item=><Link className="inline-flex min-h-11 items-center rounded-full border border-brand-border bg-white px-4 text-sm hover:border-brand-maroon" key={item.href} href={item.href}>{item.name}</Link>)}</div>
  </div>)}
  <h2 className="mb-4 text-xl font-bold" aria-live="polite">{failed?'Catalogue unavailable':showPreview||items?total+' products':enabled?'Loading products…':'Search by product, brand or category'}</h2>
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(0,limit).map(item=>
   <Link href={item.href} prefetch={false} key={item.href} className="rounded-2xl border border-brand-border bg-white p-5 hover:border-brand-maroon">
    <div className="relative aspect-[4/3]"><Image fill quality={90} src={item.image} alt={item.name} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-contain p-4"/></div>
    <h3 className="font-extrabold">{item.name}</h3><p className="text-sm text-slate-600">{item.brand} · {item.category}</p>
   </Link>)}</div>
  {total>limit && <button type="button" className="mx-auto mt-8 block cursor-pointer rounded-xl bg-ink px-6 py-3 font-bold text-white" onClick={()=>{setEnabled(true);setLimit(n=>n+12)}}>Show more</button>}
 </div>
}
