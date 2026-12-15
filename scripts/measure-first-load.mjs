// Route HTML scripts, excluding legacy nomodule and deferred imports. Compress each file independently.
import {readFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const root='.next/static/chunks/'
const sizes=new Map(readdirSync(root,{recursive:true}).filter(file=>file.endsWith('.js')).map(file=>{
 const buffer=readFileSync(root+file)
 return [file,gzipSync(buffer).length]
}))
for(const [segment,pages] of [['home',['index']],...['brands','categories','products'].map(route=>[route,readdirSync('.next/server/app/'+route).filter(f=>f.endsWith('.html')).map(f=>route+'/'+f.slice(0,-5))])]){
 const totals=pages.map(page=>{
  const html=readFileSync('.next/server/app/'+page+'.html','utf8')
  const files=new Set([...html.matchAll(/<script\b[^>]*\bsrc="\/_next\/static\/chunks\/([^"?]+\.js)[^>]*>/gi)].filter(([tag])=>!/nomodule/i.test(tag)).map(match=>match[1]))
  if(!files.size)throw Error('No scripts on '+page)
  return [...files].reduce((sum,file)=>sum+sizes.get(file),0)
 })
 console.log(segment,pages.length,'routes',Math.min(...totals),Math.max(...totals),'gzip bytes')
}
console.log('Largest browser chunks (gzip bytes)',[...sizes].sort((a,b)=>b[1]-a[1]).slice(0,5))
