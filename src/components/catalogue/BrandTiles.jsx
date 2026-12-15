import Link from 'next/link'
import BrandLogo, {LogoImage} from '@/components/BrandLogo'

export default function BrandTiles({brands, selected, onSelect, counts}) {
  if (counts) return <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
    {brands.map(brand=>{
      const label = brand.count > 1 ? brand.count+' products' : 'Ask for range'
      return <li key={brand.slug}>
        <Link href={brand.href} title={brand.name} aria-label={brand.name+' – '+label}
          style={{'--brand-color':brand.color ?? '#22254E'}}
          className="group flex h-[104px] flex-col items-center justify-center gap-2 rounded-[14px] border border-[#E7E0CF] bg-white p-[14px] transition hover:border-[var(--brand-color)] focus-visible:border-[var(--brand-color)] motion-safe:hover:-translate-y-[3px]">
          <LogoImage src={brand.logo} name={brand.name} alt={brand.name+' logo'} height="44px" className="max-w-[80%]"/>
          <span className="-mx-3 whitespace-nowrap text-xs text-slate-600 group-hover:hidden group-focus-visible:hidden">{label}</span>
          <span className="hidden text-xs font-semibold text-ink group-hover:block group-focus-visible:block">View →</span>
        </Link>
      </li>
    })}
  </ul>

  const style = 'flex w-full items-center justify-center rounded-xl border bg-white transition-colors'
  const filterGrid = 'grid grid-cols-[repeat(auto-fit,120px)] gap-3 sm:grid-cols-[repeat(auto-fit,160px)] lg:max-w-[1020px]'
  return <ul className={onSelect ? filterGrid : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"}>
    {brands.map(brand => {
      const logo = <BrandLogo brand={brand} compact/>
      const active = brand.slug === selected
      return <li key={brand.slug}>
        {onSelect ? <button type="button" aria-label={'Filter by ' + brand.name} aria-pressed={active}
          onClick={()=>onSelect(active ? null : brand.slug)}
          className={`${style} h-16 cursor-pointer sm:h-20 ${active ? 'border-[#F4C20D] ring-1 ring-[#F4C20D]' : 'border-brand-border hover:border-brand-maroon'}`}>{logo}</button>
          : <Link href={brand.href} title={brand.name} className={style+' flex-col gap-1 h-24 border-[#E7E0CF] hover:border-brand-maroon sm:h-28'}>{logo}</Link>}
      </li>
    })}
  </ul>
}
