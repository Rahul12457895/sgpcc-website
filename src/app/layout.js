import {Source_Sans_3,Manrope,Noto_Sans_Devanagari} from 'next/font/google'
import config, {branchName} from '@/content/site.config'
import {regions} from '@/components/SupplyAreas'
import {buildingMaterials as services} from '@/lib/services'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MobileActions from '@/components/MobileActions'
import MotionProvider from '@/components/MotionProvider'
import {Toaster} from 'sonner'
import './globals.css'
const bodyFont=Source_Sans_3({subsets:['latin'],variable:'--font-body',display:'swap'})
const headingFont=Manrope({subsets:['latin'],variable:'--font-display',display:'swap'})
const devanagari=Noto_Sans_Devanagari({subsets:['devanagari','latin'],variable:'--font-devanagari',display:'swap'})
export const viewport={width:'device-width',initialScale:1,themeColor:'#22254E'}
// TODO: Insert real Search Console verification code once verified.
export const metadata={metadataBase:new URL(config.siteUrl),title:{default:config.seo.title,template:`%s | ${config.company.shortName}`},description:config.seo.description,alternates:{canonical:'/'},openGraph:{type:'website',locale:'en_IN',url:config.siteUrl,title:config.seo.title,description:config.seo.description,siteName:config.company.brand,images:[{url:'/og-image.png',width:1200,height:630,alt:'SGPCC Building Materials'}]},twitter:{card:'summary_large_image',images:['/og-image.png']},robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large'}},icons:{icon:'/favicon.ico',apple:'/apple-touch-icon.png'},manifest:'/manifest.webmanifest'}
const {company,contacts,siteUrl}=config
const businessSchema={
 '@context':'https://schema.org',
 '@type':['Organization','LocalBusiness'],
 '@id':`${siteUrl}/#business`,
 name:company.name,
 legalName:company.name,
 alternateName:company.brand,
 foundingDate:'1999',
 url:siteUrl,
 logo:`${siteUrl}${company.logo}`,
 image:`${siteUrl}/og-image.png`,
 description:company.about,
 email:contacts.email,
 telephone:contacts.phones[0].number,
 address:{
  '@type':'PostalAddress',name:contacts.address,streetAddress:contacts.streetAddress,addressLocality:'Bhiwadi',
  addressRegion:'Rajasthan',postalCode:contacts.postalCode,addressCountry:'IN',
 },
 geo:{'@type':'GeoCoordinates',latitude:contacts.lat,longitude:contacts.lng},
 department:contacts.offices.map(({city,lines,label})=>{
  const [locality,region]=city.split(', ')
  return {
   '@type':'Organization',name:branchName({city,label}),
   address:{
    '@type':'PostalAddress',name:lines.join(', '),streetAddress:lines.slice(0,-1).join(', '),
    addressLocality:locality,addressRegion:region??locality,
    postalCode:lines.at(-1).split(' - ').at(-1),addressCountry:'IN',
   },
  }
 }),
 brand:config.partners.map(({name})=>({'@type':'Brand',name})),
 contactPoint:contacts.phones.map(p=>({'@type':'ContactPoint',telephone:p.number,contactType:p.label,areaServed:'IN',availableLanguage:['en','hi']})),
 areaServed:[
  {'@type':'Country',name:'India'},
  ...Array.from(new Set(regions.flatMap(region=>region.cities)), name=>({'@type':'City',name})),
 ],
 hasOfferCatalog:{'@type':'OfferCatalog',name:'Building materials',itemListElement:services.map(s=>({'@type':'OfferCatalog',name:s.title,description:s.shortDescription}))},
}
export default function RootLayout({children}){return <html lang="en-IN"><body className={`${bodyFont.variable} ${headingFont.variable} ${devanagari.variable} bg-canvas text-ink antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(businessSchema).replace(/</g,'\\u003c')}}/><MotionProvider><Header/><main id="main-content" className="min-h-[calc(100vh-76px)]">{children}</main><Footer/><MobileActions/><Toaster richColors closeButton position="top-right"/></MotionProvider></body></html>}
