import Link from 'next/link'
import BrandGrid from '@/components/BrandGrid'
import config from '@/content/site.config'
import {buildingMaterials} from '@/lib/services'

export const metadata = {
  title: {absolute: 'Building Material Brands by Category | SGPCC'},
  description: 'Explore SGPCC’s authorised building material brands by category and request a project quote for supply across India.',
  alternates: {canonical: config.siteUrl + '/brands'},
}

export default function BrandsPage() {
  return <>
    <header className="bg-[#142333] py-12 text-white sm:py-16">
      <div className="container-responsive">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/" className="underline">Home</Link> / Brands</nav>
        <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">Building material brands</h1>
      </div>
    </header>
    <div className="container-responsive space-y-10 py-12">
      {buildingMaterials.map(service => (
        <BrandGrid key={service.slug} category={service.category}
          heading={<Link href={service.href} className="hover:text-brand-maroon">{service.title} →</Link>}/>
      ))}
    </div>
  </>
}
