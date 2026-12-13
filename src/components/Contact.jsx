'use client'
import {useEffect, useRef, useState} from 'react'
import SupplyAreas from './SupplyAreas'
import dynamic from 'next/dynamic'
import {MapPin} from 'lucide-react'
import config, {branchName, whatsappHref} from '@/content/site.config'
import {directionsHref} from '@/lib/maps'

const OfficesMap = dynamic(() => import('./OfficesMap'), {ssr: false})
const {contacts, company} = config
const offices = [
  {
    city: 'Bhiwadi', state: 'Rajasthan · Head Office', label: 'Head Office', head: true,
    title: company.name, address: contacts.address, gstin: contacts.gstin,
    lines: contacts.address.split(/, (?=Samriddhi|Bhiwadi|Rajasthan)/),
    lat: contacts.lat, lng: contacts.lng,
  },
  ...contacts.offices.map(office => {
    const [city, state = city] = office.city.split(', ')
    return {...office, city, state, title: branchName(office), address: office.lines.join(', ')}
  }),
]

function PhoneLink({phone}) {
  return <a className="whitespace-nowrap tabular-nums hover:underline" href={`tel:${phone.number.replace(/\s/g, '')}`}
    aria-label={`${phone.label}: ${phone.number}`}>{phone.number}</a>
}

function HeadOfficeLinks() {
  const [sales, ...otherPhones] = contacts.phones
  return <div className="mt-3 text-sm font-semibold text-ink">
    <div className="flex flex-wrap items-center gap-x-3">
      <PhoneLink phone={sales}/>
      <a className="text-[#075E54] hover:underline" target="_blank" rel="noopener noreferrer"
        href={whatsappHref('Hello SGPCC, I would like to enquire about project materials.')}>WhatsApp</a>
    </div>
    <details className="mt-2 text-slate-copy">
      <summary className="cursor-pointer">More contact options</summary>
      <div className="mt-2 flex flex-col items-start gap-2">
        {otherPhones.map(phone => <PhoneLink key={phone.number} phone={phone}/>)}
        <a href={`mailto:${contacts.email}`} className="hover:underline">Email Us</a>
      </div>
    </details>
  </div>
}

function OfficeCard({office}) {
  const {head, state, city, label, title, lines, address, gstin} = office
  return <article className={`flex h-full min-w-0 flex-col rounded-2xl border-t-[3px] bg-white p-5 shadow-[0_6px_24px_rgba(34,37,78,0.07)] xl:p-6 ${head ? 'border-brand-yellow' : 'border-transparent'}`}>
    <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-ink">{state}</h3>
    <p className="mt-2 text-sm text-slate-500">{label}</p>
    <address className="mt-4 text-sm not-italic leading-6 text-slate-copy" aria-label={title}>
      {lines.map(line => <span key={line} className="block">{line}</span>)}
    </address>
    {gstin && <p className="mt-3 text-xs text-slate-500">GSTIN: {gstin}</p>}
    {head && <HeadOfficeLinks/>}
    <a href={directionsHref(address)} target="_blank" rel="noopener noreferrer"
      aria-label={`Get directions to the ${head ? 'Bhiwadi head office' : city + ' branch office'} (opens Google Maps in a new tab)`}
      className="mt-auto self-start pt-5 text-sm font-bold text-brand-maroon hover:underline">
      Get directions <span aria-hidden="true">→</span>
    </a>
  </article>
}

function MapPanel() {
  const panel = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setVisible(true)
    })
    observer.observe(panel.current)
    return () => observer.disconnect()
  }, [])

  return <div className="mt-10">
    <h3 className="flex items-center justify-center gap-2 text-center text-xl font-extrabold text-ink sm:text-2xl">
      <MapPin size={22} className="text-brand-maroon" aria-hidden="true"/>Find Us — All Locations
    </h3>
    <div ref={panel} id="office-map-panel" className="relative isolate mx-auto mt-5 h-[260px] w-full max-w-[560px] rounded-2xl bg-[#EFF3F8] sm:h-[360px]">
      {visible && <OfficesMap markers={offices}/>}
    </div>
    <div id="office-map-credits" className="flex flex-wrap items-center justify-center gap-x-2 text-xs text-slate-copy">
      <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a>
      <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">© OpenMapTiles</a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a>
    </div>
    <p className="text-center text-xs text-slate-copy">Markers show approximate city locations. Use Get directions for the full office address.</p>
  </div>
}

export default function Contact() {
  return <section id="locations" className="bg-canvas" aria-labelledby="contact-title">
    <div className="container-responsive py-12 sm:py-16">
      <h2 className="text-center text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight text-ink" id="contact-title">Our Offices</h2>
      <p className="body-copy mx-auto mt-3 max-w-2xl text-center">Head office in Bhiwadi with branches in Gurugram, Pune and Delhi – supplying factories, warehouses and commercial projects across India.</p>
      <div id="contact" className="mt-8 grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-4">
        {offices.map(office => <OfficeCard key={office.city} office={office}/>)}
      </div>
      <MapPanel/>
    </div>
    <SupplyAreas/>
  </section>
}
