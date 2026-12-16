import Link from 'next/link'

// Keep the complete range reachable in HTML without mounting offscreen photo galleries.
export default function MoreProductLinks({items}){
 if(items.length<=12)return null
 return <details className="mt-6 rounded-xl border border-brand-border bg-white p-4">
  <summary className="cursor-pointer font-bold">More products by name ({items.length-12})</summary>
  <ul className="mt-4 grid gap-3 sm:grid-cols-2">{items.slice(12).map(p=><li key={p.slug}>
   <Link href={p.href} prefetch={false} className="font-semibold text-brand-maroon underline">{p.name}</Link>
   <p className="text-sm text-slate-copy">{p.description}</p>
  </li>)}</ul>
 </details>
}
