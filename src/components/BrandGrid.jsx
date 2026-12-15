import {brandDirectory as brands} from '@/lib/catalogue'
import BrandTiles from './catalogue/BrandTiles'

export default function BrandGrid({category, exclude, heading, allowed}) {
  const items = brands.filter(b => b.categories.includes(category) && b.slug !== exclude && (!allowed || allowed.has(b.slug)))
  if (!items.length) return null
  return <section>
    <h2 className="type-h3 mb-5 font-extrabold text-ink">{heading}</h2>
    <BrandTiles brands={items}/>
  </section>
}
