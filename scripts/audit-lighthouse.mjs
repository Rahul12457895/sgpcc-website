import lighthouse from 'lighthouse'
import * as chromeLauncher from 'chrome-launcher'
import fs from 'node:fs/promises'

// Run against an optimized production server, separately from builds/browser tests.
const base=process.env.QA_BASE_URL||'http://localhost:3002'
const routes=(process.env.QA_LIGHTHOUSE_ROUTES||'/,/epoxy-pu-uncrete-flooring,/services/cement-rmc,/locations/bhiwadi').split(',')
const output='artifacts/audit'
await fs.mkdir(output,{recursive:true})
const summary=[]
const chrome=await chromeLauncher.launch({chromeFlags:['--headless','--disable-gpu']})
try {
 for(const path of routes){
  const name=path==='/'?'home':path.replace(/^\//,'').replaceAll('/','-')
  const result=await lighthouse(new URL(path,base).href,{port:chrome.port,output:['json','html'],onlyCategories:['performance','accessibility','best-practices','seo']})
  if(!result||result.lhr.runtimeError)throw new Error(result?.lhr.runtimeError?.message||'Lighthouse did not return a result')
  await fs.writeFile(`${output}/${name}-mobile.json`,result.report[0])
  await fs.writeFile(`${output}/${name}-mobile.html`,result.report[1])
  const {lhr}=result
  const row={path,scores:Object.fromEntries(Object.entries(lhr.categories).map(([key,value])=>[key,Math.round(value.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'].map(key=>[key,lhr.audits[key].displayValue])),warnings:lhr.runWarnings,issues:Object.values(lhr.audits).filter(a=>a.score!==null&&a.score<1).map(a=>({id:a.id,title:a.title,displayValue:a.displayValue}))}
  summary.push(row)
  await fs.writeFile(`${output}/lighthouse-summary.json`,JSON.stringify(summary,null,2))
  console.log(JSON.stringify(row,null,2))
 }
}finally{await chrome.kill()}
