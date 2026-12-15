import {whatsappHref} from '@/content/site.config'

export function SizeRange({product}) {
  const {sizes} = product
  const label = product.packs ? 'Pack sizes: ' + product.packs
    : sizes?.length ? sizes[0].replace(/ mm$/, '') + ' – ' + sizes.at(-1) : null
  if (!label) return null
  return <span className="mt-3 inline-flex w-fit rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-ink">
    {label}
  </span>
}

export function SizeEnquiry({product}) {
  if (!product.sizes?.length) return null
  return <a target="_blank" rel="noopener noreferrer"
    className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl border border-brand-border bg-white px-4 text-sm font-bold text-brand-maroon hover:border-brand-maroon"
    href={whatsappHref(`Hi SGPCC, I need ${product.name} – sizes: ___, quantity: ___ MT`)}>
    Size-wise enquiry
  </a>
}
