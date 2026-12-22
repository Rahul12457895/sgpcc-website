import EnquiryEvents from '@/components/EnquiryEvents'
import Script from 'next/script'
import {Source_Sans_3,Manrope} from 'next/font/google'
import {brands} from '@/content/brands'
import config, {branchName} from '@/content/site.config'
import {india} from '@/content/supply-seo'
import {buildingMaterials as services} from '@/lib/services'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MobileActions from '@/components/MobileActions'
import MotionProvider from '@/components/MotionProvider'
import './globals.css'
const bodyFont=Source_Sans_3({subsets:['latin'],preload:false,variable:'--font-body',display:'swap'})
const headingFont=Manrope({subsets:['latin'],variable:'--font-display',display:'swap'})
export const viewport={width:'device-width',initialScale:1,themeColor:'#22254E'}
// TODO: Insert real Search Console verification code once verified.
export const metadata={metadataBase:new URL(config.siteUrl),title:{default:config.seo.title,template:`%s | ${config.company.shortName}`},description:config.seo.description,alternates:{canonical:'/'},openGraph:{type:'website',locale:'en_IN',url:config.siteUrl,title:config.seo.title,description:config.seo.description,siteName:config.company.brand,images:[{url:'/og-image.png',width:1200,height:630,alt:'SGPCC Building Materials'}]},twitter:{card:'summary_large_image',images:['/og-image.png']},robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large'}},icons:{icon:'/favicon.ico',apple:'/apple-touch-icon.png'},manifest:'/manifest.webmanifest'}
const {company,contacts,siteUrl}=config
const headAddress={
 '@type':'PostalAddress',name:contacts.address,streetAddress:contacts.streetAddress,addressLocality:'Bhiwadi',
 addressRegion:'Rajasthan',postalCode:contacts.postalCode,addressCountry:'IN',
}
function branch(city,label,address){
 return {
  '@type':'LocalBusiness','@id':siteUrl+'/#office-'+city.toLowerCase(),
  name:branchName({city,label}),address,areaServed:india,
  parentOrganization:{'@id':siteUrl+'/#business'},
 }
}
const businessSchema={
 '@context':'https://schema.org',
 '@type':['Organization','LocalBusiness'],
 '@id':`${siteUrl}/#business`,
 name:company.name,
 legalName:company.name,
 alternateName:company.brand,

 url:siteUrl,
 logo:`${siteUrl}${company.logo}`,
 image:`${siteUrl}/og-image.png`,
 description:company.about,
 email:contacts.email,
 telephone:contacts.phones[0].number,
 address:headAddress,
 geo:{'@type':'GeoCoordinates',latitude:contacts.lat,longitude:contacts.lng},
 areaServed:india,
 department:[
  branch('Bhiwadi','Head Office',headAddress),
  ...contacts.offices.filter(o=>!o.city.startsWith("Gurugram")).map(({city,lines,label})=>{
   const [locality,region]=city.split(', ')
   return branch(locality,label,{
    '@type':'PostalAddress',name:lines.join(', '),streetAddress:lines.slice(0,-1).join(', '),
    addressLocality:locality,addressRegion:region??locality,
    postalCode:lines.at(-1).split(' - ').at(-1),addressCountry:'IN',
   })
  }),
 ],
 brand:brands.map(({name})=>({'@type':'Brand',name})),
 contactPoint:contacts.phones.map(p=>({'@type':'ContactPoint',telephone:p.number,contactType:p.label,areaServed:india,availableLanguage:['en','hi']})),
 hasOfferCatalog:{'@type':'OfferCatalog',name:'Building materials',itemListElement:services.map(s=>({'@type':'OfferCatalog',name:s.title,description:s.shortDescription}))},
}
const websiteSchema = {
 '@context':'https://schema.org','@type':'WebSite',name:'SGPCC Building Materials',url:config.siteUrl,
 potentialAction:{'@type':'SearchAction',target:'https://sgpcc.in/search?q={search_term_string}','query-input':'required name=search_term_string'},
}
export default function RootLayout({children}){return <html lang="en-IN"><body className={`${bodyFont.variable} ${headingFont.variable} bg-canvas text-ink antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(businessSchema).replace(/</g,'\\u003c')}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema)}}/><EnquiryEvents/><MotionProvider><Header/><main id="main-content" className="min-h-[calc(100vh-76px)]">{children}</main><Footer/><MobileActions/></MotionProvider>
  {/* Google Tag Manager (GTM-573GC2H9) */}
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-573GC2H9" height="0" width="0" style={{display:'none',visibility:'hidden'}}/></noscript>
  <Script id="gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});(function(d){var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=GTM-573GC2H9';d.head.appendChild(j);})(document);`}</Script>
  {process.env.VERCEL === '1' && (
    <>
      <Script src="/_vercel/insights/script.js" strategy="lazyOnload"/>
      <Script src="/_vercel/speed-insights/script.js" strategy="lazyOnload"/>
    </>
  )}
</body></html>}
