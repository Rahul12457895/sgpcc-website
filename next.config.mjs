const categoryRedirects = {
  'cement-rmc': 'cement-rmc-wall-finishes',
  'wall-putty-primers-finishes': 'cement-rmc-wall-finishes',
  'steel-fibres': 'tmt-steel-rcc-accessories',
  'rcc-accessories-joint-systems': 'tmt-steel-rcc-accessories',
  'shuttering-plywood': 'shuttering-plywood-pinewood',
  'insulation': 'shuttering-plywood-pinewood',
  'construction-chemicals': 'construction-chemicals-waterproofing',
  'waterproofing-roofing': 'construction-chemicals-waterproofing',
  'flooring': 'industrial-flooring-floor-treatment',
  'tile-adhesives-grouts-stone': 'industrial-flooring-floor-treatment',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{formats:['image/avif','image/webp'],qualities:[75],remotePatterns:[]},
  async redirects(){
    return [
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
