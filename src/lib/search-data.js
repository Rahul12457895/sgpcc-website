// Server-only projection. Avoid importing the catalogue from interactive components.
import {catalogue} from './catalogue'

export const rows=catalogue.map(({name,slug,image,partner,service})=>({
  name,slug,brand:partner.name,category:service.title,thumb:image,
}))

// Keep size and synonym searches without shipping entire product descriptions.
export const aliases=Object.fromEntries(catalogue.flatMap(({slug,sizes,keywords,type,group})=>{
  const terms=[type||group,...(keywords??[]),...(sizes??[]).map(size=>size.replace(/\s/g,''))].filter(Boolean)
  return terms.length ? [[slug,terms]] : []
}))
