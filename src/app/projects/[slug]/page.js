import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import config from '@/content/site.config'
import {publishedProjects} from '@/content/projects'
import {brands} from '@/content/brands'
import {catalogue} from '@/lib/catalogue'
import {getService} from '@/lib/services'

export const dynamicParams = false

export function generateStaticParams() {
  return publishedProjects.map(({slug}) => ({slug}))
}

async function getProject(params) {
  const {slug} = await params
  const project = publishedProjects.find(item => item.slug === slug)
  if (!project) notFound()
  return project
}

function resolveMaterial(material) {
  const product = material.product && catalogue.find(item => item.slug === material.product)
  const category = product?.service ?? getService(material.category)
  const brand = product?.partner ?? brands.find(item => item.slug === material.brand)
  if (!category || (material.product && !product) || (material.brand && !brand)) {
    throw new Error('Unknown project material: ' + JSON.stringify(material))
  }
  return {product, category, brand}
}

export async function generateMetadata({params}) {
  const {title, slug, description, photos} = await getProject(params)
  const url = '/projects/' + slug
  return {
    title, description, alternates: {canonical: url},
    openGraph: {title, description, url, images: [photos?.[0]?.src ?? '/og-image.png']},
  }
}

export default async function ProjectPage({params}) {
  const {slug, title, industry, city, client, year, description, materials, photos = []} = await getProject(params)
  const url = config.siteUrl + '/projects/' + slug
  const location = {'@type':'Place', name:city}
  const crumbs = [['Home',config.siteUrl], ['Projects',config.siteUrl+'/projects'], [title,url]]
  const schema = [
    {
      '@context':'https://schema.org', '@type':'CreativeWork', name:title, description, url,
      author:{'@id':config.siteUrl+'/#business'},
      about:{'@type':'Project', name:title, description, location},
      contentLocation:location,
      ...(photos.length && {image:photos.map(photo => new URL(photo.src,config.siteUrl).href)}),
    },
    {
      '@context':'https://schema.org', '@type':'BreadcrumbList',
      itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item})),
    },
  ]
  return <article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <header className="hero-warm border-b border-brand-border py-14 sm:py-20">
      <div className="container-responsive">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-copy">
          <Link href="/" className="underline">Home</Link> / <Link href="/projects" className="underline">Projects</Link> / <span aria-current="page">{title}</span>
        </nav>
        <p className="eyebrow mt-8">{title} · {year}</p>
        <h1 className="section-title max-w-4xl">Building materials supply for {industry} project in {city}</h1>
        {client && <p className="mt-5 font-semibold text-ink">Client · {client}</p>}
        <p className="body-copy mt-5 max-w-3xl">{description}</p>
      </div>
    </header>
    <div className="container-responsive py-12">
      <h2 className="type-h3 font-extrabold text-ink">Materials supplied</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {materials.map(resolveMaterial).map(({product,category,brand})=>
          <li key={product?.slug ?? category.slug+'-'+brand?.slug} className="rounded-2xl border border-brand-border bg-white p-5">
            {product && <Link className="mb-3 block text-lg font-bold text-ink hover:underline" href={product.href}>{product.name}</Link>}
            <Link href={category.href} className="font-semibold text-brand-maroon hover:underline">{category.title}</Link>
            {brand && <> · <Link href={brand.href} className="font-semibold text-brand-maroon hover:underline">{brand.name}</Link></>}
          </li>)}
      </ul>
      {photos.length > 0 && <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {photos.map(photo=><div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image fill src={photo.src} alt={photo.alt} className="object-cover" sizes="(min-width:640px) 50vw, 100vw"/>
        </div>)}
      </div>}
    </div>
  </article>
}
