import Link from 'next/link'
import {brands} from '@/content/brands'

export default function BrandLinks({close, dark=false}) {
  return <details className={dark ? 'mt-6 border-t border-white/15 pt-3' : 'mt-2 border-t border-brand-border px-3'}>
    <summary className="cursor-pointer py-3 text-sm font-bold">Browse by brand</summary>
    <ul className="grid grid-cols-2 gap-x-4 text-sm sm:grid-cols-3 lg:grid-cols-5">
      {brands.map(brand=><li key={brand.slug}>
        <Link href={brand.href} prefetch={false} onClick={close}
          className={'inline-flex min-h-11 items-center '+(dark?'hover:text-brand-yellow':'hover:text-brand-maroon')}>
          {brand.name}
        </Link>
      </li>)}
    </ul>
  </details>
}
