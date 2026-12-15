import Link from 'next/link'
import config from '@/content/site.config'
import {serviceAreas} from '@/content/service-areas'

export const regions = [
  {
    name: 'North India',
    cities: [
      'Bhiwadi', 'Neemrana', 'Khushkhera', 'Alwar', 'Jaipur', 'Manesar', 'Gurugram',
      'Delhi', 'Faridabad', 'Noida', 'Greater Noida', 'Ghaziabad', 'Sonipat–Kundli',
      'Bahadurgarh', 'Rewari–Dharuhera', 'Panipat', 'Ludhiana', 'Baddi', 'Haridwar',
      'Rudrapur', 'Lucknow', 'Kanpur',
    ],
  },
  {
    name: 'West India',
    cities: [
      'Pune', 'Chakan', 'Talegaon', 'Ranjangaon', 'Pimpri-Chinchwad', 'Mumbai',
      'Navi Mumbai', 'Bhiwandi', 'Nashik', 'Aurangabad (Waluj)', 'Nagpur', 'Ahmedabad',
      'Sanand', 'Vadodara', 'Surat', 'Vapi', 'Bharuch–Dahej', 'Rajkot', 'Goa',
    ],
  },
  {
    name: 'South India',
    cities: [
      'Chennai', 'Sriperumbudur', 'Oragadam', 'Hosur', 'Bengaluru', 'Hyderabad',
      'Sri City', 'Visakhapatnam', 'Coimbatore', 'Kochi',
    ],
  },
  {
    name: 'Central & East India',
    cities: ['Indore', 'Pithampur', 'Bhopal', 'Raipur', 'Jamshedpur', 'Kolkata', 'Bhubaneswar', 'Guwahati'],
  },
]

const officeCities = new Set(['Bhiwadi', ...config.contacts.offices.map(({city}) => city.split(',')[0])])
const locationPages = new Map(serviceAreas.map(({name, slug}) => [
  name === 'Delhi NCR' ? 'Delhi' : name, `/locations/${slug}`,
]))

export default function SupplyAreas() {
  return <div id="service-areas" className="border-t-2 border-[#F4C20D] bg-[#22254E] py-14 text-white sm:py-20">
    <div className="container-responsive">
      <div className="text-center">
        <p className="type-overline text-[#F4C20D]">Pan-India supply network</p>
        <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight">Supplying India&apos;s major industrial hubs</h2>
        <p className="mt-3 leading-7 text-slate-200">Bulk building materials delivered to factories, warehouses, industrial parks and commercial projects across India.</p>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.5fr_1fr_1fr]">
        {regions.map(({name, cities}) => <div key={name}>
          <h3 className="border-b border-white/20 pb-3 text-sm font-bold uppercase tracking-widest text-[#F9DB69]">{name}</h3>
          <ul className={`mt-4 gap-4 text-[0.9375rem] leading-8 text-slate-200 ${cities.length > 10 ? 'columns-2' : ''}`}>
            {cities.map(city => {
              const href = locationPages.get(city)
              return <li key={city} className="break-inside-avoid">
                {officeCities.has(city) && <span aria-hidden="true" className="mr-2 inline-block size-1.5 rounded-full bg-[#F4C20D] align-middle"/>}
                {href ? <Link href={href} className="font-semibold text-white decoration-[#F4C20D] underline-offset-4 hover:underline focus-visible:underline">{city}</Link> : city}
              </li>
            })}
          </ul>
        </div>)}
      </div>
      <p className="mt-10 text-center text-sm leading-7 text-slate-200">
        …and project sites anywhere in India. Tell us your site location and we&apos;ll confirm delivery.{' '}
        <Link href="/#quote" className="inline-block font-bold text-[#F9DB69] underline-offset-4 hover:underline sm:ml-2">Request a quote →</Link>
      </p>
    </div>
  </div>
}
