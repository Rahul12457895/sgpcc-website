import {redirect} from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {publishedProjects} from '@/content/projects'

const title = 'Building material supply projects'
const description = 'Explore materials, brands and supply locations for SGPCC projects across India.'

export const metadata = {
  title, description,
  alternates: {canonical: '/projects'},
  openGraph: {title, description, url: '/projects', images: ['/og-image.png']},
  robots: {index: publishedProjects.length > 0, follow: true},
}

export default function ProjectsPage() {
  if(!publishedProjects.length)redirect('/industrial-supply-india')
  return <>
    <header className="hero-warm border-b border-brand-border py-14 sm:py-20">
      <div className="container-responsive">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-copy">
          <Link className="underline" href="/">Home</Link> / Projects
        </nav>
        <p className="eyebrow mt-8">Projects</p>
        <h1 className="section-title">{title}</h1>
        {!publishedProjects.length && <div className="mt-6">
          <p className="body-copy">Project details will appear here once published.</p>
          <Link className="btn-primary mt-6" href="/#products">Explore building materials →</Link>
        </div>}
      </div>
    </header>
    {publishedProjects.length > 0 && <ul className="container-responsive grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
      {publishedProjects.map(project => {
        const photo = project.photos?.[0]
        return <li key={project.slug}>
          <Link href={'/projects/'+project.slug} className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-white hover:border-brand-maroon">
            {photo && <div className="relative aspect-[4/3]">
              <Image fill src={photo.src} alt={photo.alt} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover"/>
            </div>}
            <div className="p-6">
              <p className="type-overline text-brand-maroon">{project.industry}</p>
              <h2 className="mt-2 text-xl font-bold text-ink">{project.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{project.city} · {project.year}</p>
              <p className="body-copy mt-4">{project.description}</p>
            </div>
          </Link>
        </li>
      })}
    </ul>}
  </>
}
