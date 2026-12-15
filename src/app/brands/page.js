import {supplyDescription} from '@/content/supply-seo'
import Link from 'next/link'
import {BrandWall} from '@/components/Dealerships'
import {brandDirectory} from '@/lib/catalogue'
import config from '@/content/site.config'
import {buildingMaterials} from '@/lib/services'

export const metadata = {
  title: {absolute: 'Building Material Brands by Category | SGPCC'},
  description: supplyDescription('Explore building material brands by category and request a project quote from SGPCC.'),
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
    <div className="container-responsive pb-12">
      <BrandWall brands={brandDirectory}/>
      <nav aria-label="Product categories" className="mt-8 flex flex-wrap gap-x-5">
        {buildingMaterials.map(service=>
          <Link key={service.slug} href={service.href} className="inline-flex min-h-11 items-center text-sm font-bold hover:text-brand-maroon">{service.title} →</Link>)}
      </nav>
    </div>
  </>
}
