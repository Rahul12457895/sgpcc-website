import Link from 'next/link'
import {ArrowRight, ArrowUpRight, ClipboardList, MessageSquareText, PackageCheck, Truck} from 'lucide-react'

const steps = [
  {title: 'Share Your Requirement', text: 'Tell us your project location, required materials, specifications and quantities.', icon: MessageSquareText},
  {title: 'Technical & Product Review', text: 'We review the brand, grade, specifications and project requirements.', icon: ClipboardList},
  {title: 'Get Your Best Quote', text: 'Receive a project-based quotation with pricing, availability and delivery terms.', icon: PackageCheck},
  {title: 'Supply to Your Site', text: 'We coordinate material dispatch and delivery according to agreed terms.', icon: Truck},
]

const heading = 'From Enquiry to Site Supply'
const howTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: heading,
  step: steps.map(({title, text}, i) => ({
    '@type': 'HowToStep', position: i + 1, name: title, text,
  })),
}

export default function HowItWorks() {
  return <section className="bg-white py-12 sm:py-16" aria-labelledby="process-title">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(howTo).replace(/</g, '\\u003c')}}/>
    <div className="container-responsive">
      <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">A Straightforward Process</p>
          <h2 id="process-title" className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight text-ink">{heading}</h2>
          <p className="mt-1 text-sm text-slate-copy">For Industrial and Commercial Project Enquiries</p>
        </div>
        <Link href="/#quote" className="btn-primary">Request a Bulk Quote <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => <li key={step.title} className="relative">
          <article className="card h-full rounded-2xl p-5 [container-type:inline-size]">
            <div className="-mr-2 flex items-center gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F9EFCB] text-ink">
                <step.icon size={21} strokeWidth={1.75} aria-hidden="true"/>
              </span>
              <div>
                <span className="block text-xs font-bold tabular-nums text-brand-maroon">0{i + 1}</span>
                <h3 className="text-lg font-extrabold leading-tight tracking-tighter text-ink [font-size:clamp(0.75rem,calc((100cqw-2.5rem)/11.65),1.125rem)]" style={{fontFamily: "var(--font-body)"}}>{step.title}</h3>
              </div>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-copy lg:max-xl:tracking-tight lg:max-[1100px]:-mx-2 lg:max-xl:[font-size:clamp(0.75rem,5.95cqw,0.875rem)]">{step.text}</p>
          </article>
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-brand-yellow text-ink lg:flex"><ArrowRight size={12}/></span>}
        </li>)}
      </ol>
    </div>
  </section>
}
