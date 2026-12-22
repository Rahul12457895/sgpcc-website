import BrandLinks from './BrandLinks'
import {publishedCities} from '@/content/cities'
import Link from 'next/link'
import Image from 'next/image'
import {ArrowUpRight, Mail, MapPin, Phone} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import config, {whatsappHref} from '@/content/site.config'
import {serviceAreas} from '@/content/service-areas'
import {buildingMaterials as services} from '@/lib/services'

const {company, contacts} = config
const flooringUrl = process.env.NEXT_PUBLIC_FLOORING_URL?.trim() || config.flooringUrl
const companyLinks = [
  ['Home', '/'],
  ['Brands', '/#partners'],
  ['Industries', '/#clients'],
  ['Supply regions', '/industrial-supply-india'],
  ['Locations', '/#locations'],
  ['Industrial areas', '/#service-areas'],
]
const headOffice = serviceAreas.find(area => area.office === 'head')
const offices = [
  {city: headOffice.name, state: headOffice.region, slug: headOffice.slug, head: true},
  ...contacts.offices.map(office => {
    const [city, state = city] = office.city.split(', ')
    return {city, state, slug: serviceAreas.find(area => area.office === office.city)?.slug}
  }),
]
const phoneLabels = {
  'Sales Enquiries': 'Sales',
  'Customer Support': 'Customer support',
  'Project Enquiries': 'Projects',
}
const heading = 'mb-4 text-base font-extrabold text-white'
const link = 'transition-colors hover:text-[#F9DB69] focus-visible:text-[#F9DB69]'

function FooterContact() {
  return <div>
    <h3 className={heading}>Contact</h3>
    <address className="space-y-3 not-italic">
      {contacts.phones.map(({number, label}) =>
        <a key={number} href={`tel:${number.replace(/\s/g, '')}`} className={`flex items-start gap-2.5 ${link}`}>
          <Phone size={15} className="mt-0.5 shrink-0 text-[#F9DB69]" aria-hidden="true"/>
          <span className="flex flex-1 flex-wrap justify-between gap-x-2 lg:max-xl:text-xs">
            <span>{phoneLabels[label] ?? label}</span>
            <span className="whitespace-nowrap font-semibold tabular-nums">{number}</span>
          </span>
        </a>
      )}
      <a href={`mailto:${contacts.email}`} className={`flex items-center gap-2.5 ${link}`}>
        <Mail size={15} className="shrink-0 text-[#F9DB69]" aria-hidden="true"/>{contacts.email}
      </a>
      <a href={whatsappHref('Hi SGPCC, I need a quote for Building Materials.')} target="_blank" rel="noopener noreferrer"
        className={`flex items-center gap-2.5 ${link}`}>
        <FaWhatsapp size={16} className="shrink-0 text-[#F9DB69]" aria-hidden="true"/>WhatsApp
      </a>
      <p className="flex items-start gap-2.5 pt-1 text-xs leading-5 text-slate-300">
        <MapPin size={15} className="mt-0.5 shrink-0 text-[#F9DB69]" aria-hidden="true"/>{contacts.address}
      </p>
    </address>
  </div>
}

export default function Footer() {
  return <footer className="border-t-2 border-[#F4C20D] bg-[#171A39] pt-14 pb-8 text-sm leading-5 text-slate-200">
    <h2 className="sr-only">Footer</h2>
    <div className="container-responsive">
      <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_.8fr_.85fr_1.35fr] xl:gap-x-10">
        <div>
          <Link href="/" className={`inline-flex items-center gap-3 text-xl font-extrabold leading-tight text-white ${link}`}>
            <Image src={company.logo} alt={`${company.brand} logo`} unoptimized loading="lazy" width={512} height={512}
              className="size-12 shrink-0 rounded-xl bg-white object-contain"/>
            <span className="leading-tight">{company.shortName}{' '}
              <span className="mt-0.5 block text-sm font-semibold">{company.brand.replace(company.shortName, '').trim()}</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm leading-6 text-slate-300">Project supply from {config.partnerBrandMinimum}+ building material brands, serving industrial and commercial projects across India.</p>
          <p className="mt-5 inline-flex rounded-lg border border-[#F9DB69]/25 bg-[#F9DB69]/5 px-3 py-1.5 text-xs font-semibold text-[#F9DB69]">Bulk enquiries welcome</p>
        </div>

        <nav aria-label="Footer products">
          <h3 className={heading}>Products</h3>
          <ul className="space-y-3">
            {services.map(service => <li key={service.slug}>
              <Link href={service.href} className={link}>{service.title}</Link>
            </li>)}
          </ul>
        </nav>

        <nav aria-label="Footer company links">
          <h3 className={heading}>Company</h3>
          <ul className="space-y-3">
            {companyLinks.map(([label, href]) => <li key={href}><Link href={href} className={link}>{label}</Link></li>)}
            <li>
              {flooringUrl
                ? <a className={`inline-flex items-center gap-1 ${link}`} href={flooringUrl} target="_blank" rel="noopener noreferrer">
                    SGPCC Flooring <ArrowUpRight size={14} aria-hidden="true"/>
                  </a>
                : <span aria-disabled="true" className="text-slate-400" title="Flooring website coming soon">SGPCC Flooring</span>}
            </li>
            <li><Link href="/#quote" className={link}>Request a quote</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className={heading}>Locations</h3>
          <ul className="space-y-4">
            {offices.map(({city, state, slug, head}) => <li key={city}>
              {slug ? <Link href={`/locations/${slug}`} className={`font-semibold ${link}`}>{city}</Link> : city}
              {head && <span className="text-xs"> (Head Office)</span>}
              <span className="mt-0.5 block text-xs text-slate-400">{state}</span>
            </li>)}
          </ul>
        </div>

        <FooterContact/>
      </div>
      <Link href="/industrial-supply-india" className="mt-6 inline-block font-bold text-brand-yellow">Industrial supply across India →</Link>
      <BrandLinks dark/>
      {publishedCities.length>0 && <nav aria-labelledby="supply-cities" className="mt-9 border-t border-white/15 pt-6">
        <h3 id="supply-cities" className="text-base font-extrabold text-white">We supply across India</h3>
        <ul className="mt-3 flex flex-wrap gap-x-5">
          {publishedCities.map(city=><li key={city.slug}>
            <Link href={'/supply/'+city.slug} prefetch={false} className={'inline-flex min-h-11 items-center '+link}>{city.name}</Link>
          </li>)}
        </ul>
      </nav>}
      <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 pb-[calc(4rem+env(safe-area-inset-bottom))] text-xs leading-5 text-slate-300 lg:flex-row lg:items-center lg:justify-between lg:gap-5 lg:pr-44 lg:pb-0">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
          <span>GSTIN: {contacts.gstin}</span>
          <a href="#main-content" className={`inline-flex w-fit items-center gap-1.5 font-semibold text-white ${link}`}>Back to top ↑</a>
        </div>
      </div>
    </div>
  </footer>
}
