import {photoHosts} from './src/content/photo-hosts.mjs'

const categoryRedirects = {
  'cement-rmc-wall-finishes': 'cement-rmc',
  'wall-putty-primers-finishes': 'wall-finishes-flooring',
  'steel-fibres': 'tmt-steel-rcc-accessories',
  'rcc-accessories-joint-systems': 'tmt-steel-rcc-accessories',
  'shuttering-plywood': 'shuttering-plywood-pinewood',
  'insulation': 'shuttering-plywood-pinewood',
  'construction-chemicals': 'construction-chemicals-waterproofing',
  'waterproofing-roofing': 'construction-chemicals-waterproofing',
  'industrial-flooring-floor-treatment': 'wall-finishes-flooring',
  'flooring': 'wall-finishes-flooring',
  'tile-adhesives-grouts-stone': 'wall-finishes-flooring',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{
    formats:['image/avif','image/webp'],
    qualities:[75,85],
    remotePatterns:photoHosts.map(hostname=>({protocol:'https', hostname, port:''})),
  },
  async redirects(){
    return [
      {source:'/brands/ultratech-cement',destination:'/brands/ultratech',statusCode:301},
      ...Object.entries(categoryRedirects).map(([from,to])=>({
        source: `/services/${from}`,
        destination: `/services/${to}`,
        statusCode: 301,
      })),
      {source:'/:path*',has:[{type:'host',value:'sgpcc.in'}],destination:'https://www.sgpcc.in/:path*',permanent:true},
    ]
  },
}
export default nextConfig
