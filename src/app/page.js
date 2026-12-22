import {brandDirectory} from '@/lib/catalogue'
import './homepage.css'
import Hero from '@/components/Hero'
import StatsRow from '@/components/StatsRow'
import Dealerships from '@/components/Dealerships'
import Services from '@/components/Services'
import WhySGPCC from '@/components/WhySGPCC'
import Clients from '@/components/Clients'
import BulkSupply from '@/components/BulkSupply'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import QuoteSection from '@/components/QuoteSection'
import {publishedTestimonials} from '@/data/testimonials'
import config from '@/content/site.config'
import {homeFaqs} from '@/content/home-faqs'

// Refresh the year-based trust figure without requiring a new deployment.
export const revalidate = 86400

const realReviews=publishedTestimonials.filter(t=>t.rating&&t.quote&&t.date&&!t.date.includes('['))
const reviewLd=realReviews.length?{'@context':'https://schema.org','@type':'LocalBusiness','@id':`${config.siteUrl}/#business`,aggregateRating:{'@type':'AggregateRating',ratingValue:Number((realReviews.reduce((a,t)=>a+t.rating,0)/realReviews.length).toFixed(2)),reviewCount:realReviews.length,bestRating:5},review:realReviews.map(t=>({'@type':'Review',author:{'@type':'Person',name:t.name},datePublished:t.date,reviewBody:t.quote,reviewRating:{'@type':'Rating',ratingValue:t.rating,bestRating:5}}))}:null
const faqLd={
 '@context':'https://schema.org',
 '@type':'FAQPage',
 mainEntity:homeFaqs.map(({q,a})=>({
  '@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a},
 })),
}
export default function Home(){return <>{reviewLd&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(reviewLd).replace(/</g,'<')}}/>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqLd).replace(/</g,'\\u003c')}}/><Hero/><BulkSupply home/><StatsRow/><Dealerships brands={brandDirectory}/><Services/><WhySGPCC/><Clients/><HowItWorks/><FAQ id="home-faq" items={homeFaqs} title="Frequently Asked Questions" description="Quick answers for contractors, builders and procurement teams." dark/><Contact/><QuoteSection homepage/></>}
