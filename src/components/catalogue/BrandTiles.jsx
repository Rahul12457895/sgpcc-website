import Link from 'next/link'
import BrandLogo from '@/components/BrandLogo'

export default function BrandTiles({brands, selected, onSelect}) {
  const style = 'flex w-full items-center justify-center rounded-xl border bg-white transition-colors'
  const filterGrid = 'grid grid-cols-[repeat(auto-fit,120px)] gap-3 sm:grid-cols-[repeat(auto-fit,160px)] lg:max-w-[1020px]'
  return <ul className={onSelect ? filterGrid : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"}>
    {brands.map(brand => {
      const logo = <BrandLogo brand={brand} badge={Boolean(onSelect)}/>
      const active = brand.slug === selected
      return <li key={brand.slug}>
        {onSelect ? <button type="button" aria-label={'Filter by ' + brand.name} aria-pressed={active}
          onClick={()=>onSelect(active ? null : brand.slug)}
          className={`${style} h-16 cursor-pointer sm:h-20 [&>span]:max-h-10 ${active ? 'border-[#F4C20D] ring-1 ring-[#F4C20D]' : 'border-brand-border hover:border-brand-maroon'}`}>{logo}</button>
          : <Link href={brand.href} title={brand.name} className={style+' h-24 border-[#E7E0CF] hover:border-brand-maroon sm:h-28 [--logo-h:52px] sm:[--logo-h:62px]'}>{logo}</Link>}
      </li>
    })}
  </ul>
}
