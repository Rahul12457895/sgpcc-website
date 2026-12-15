import bundleAnalyzer from '@next/bundle-analyzer'
import {photoHosts} from './src/content/photo-hosts.mjs'

const categoryRedirects = {
  'cement-rmc': 'cement',
  'tmt-steel-rcc-accessories': 'tmt-steel',
  'shuttering-plywood-pinewood': 'shuttering-plywood',
  'pipes-plumbing': 'pipes-plumbing',
  'construction-chemicals-waterproofing': 'waterproofing',
  'wall-finishes-flooring': 'wall-finishes',

  'cement-rmc-wall-finishes': 'cement',
  'wall-putty-primers-finishes': 'wall-finishes',
  'steel-fibres': 'steel-fibre',
  'rcc-accessories-joint-systems': 'tmt-steel',
  'shuttering-plywood': 'shuttering-plywood',
  'insulation': 'shuttering-plywood',
  'construction-chemicals': 'waterproofing',
  'waterproofing-roofing': 'waterproofing',
  'industrial-flooring-floor-treatment': 'industrial-flooring',
  'flooring': 'industrial-flooring',
  'tile-adhesives-grouts-stone': 'tile-adhesives',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{
    formats:['image/avif','image/webp'],
    minimumCacheTTL:30*24*60*60,
    qualities:[75,85,90],
    remotePatterns:photoHosts.map(hostname=>({protocol:'https', hostname, port:''})),
  },
  async redirects(){
    return [
      {source:'/brands/ultratech-cement',destination:'/brands/ultratech',statusCode:301},
      ...Object.entries(categoryRedirects).map(([from,to])=>({
        source: `/services/${from}`,
        destination: `/categories/${to}`,
        statusCode: 301,
      })),
      {source:'/:path*',has:[{type:'host',value:'sgpcc.in'}],destination:'https://www.sgpcc.in/:path*',permanent:true},
    ]
  },
}
export default bundleAnalyzer({
  enabled:process.env.ANALYZE==='true',openAnalyzer:false,analyzerMode:'json',
})(nextConfig)
