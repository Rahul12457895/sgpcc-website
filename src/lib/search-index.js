import Fuse from 'fuse.js'
import {brands} from '@/content/brands'
import {buildingMaterials} from '@/lib/services'

const categories=buildingMaterials.map(s=>({name:s.title,href:s.href,image:s.image,description:s.shortDescription}))
const makers=brands.map(b=>({name:b.name,href:b.href,image:b.logo}))
const fields=['name','brand','category','keywords','description']

export function createSearch(rows,aliases){
  const products=rows.map(({thumb,...row})=>({...row,image:thumb,href:'/products/'+row.slug,keywords:aliases[row.slug]}))
  const lists=[products,makers,categories]
  const indexes=lists.map(list=>new Fuse(list,{
    keys:fields.map(name=>({name,weight:name==='name'?4:name==='brand'?2:1})),
    threshold:.32,ignoreLocation:true,ignoreFieldNorm:true,
  }))
  return q=>{
    const query=q.trim().replace(/(\d)\s+mm/gi,'$1mm')
    if(!query)return lists
    const terms=[...new Set(query.split(/\s+/).slice(0,12))]
    const expression={$and:terms.map(term=>({$or:fields.map(key=>({[key]:term}))}))}
    const results=indexes.map(index=>index.search(expression).map(result=>result.item))
    const matchingBrands=new Set(results[1])
    results[1]=makers.filter(brand=>matchingBrands.has(brand))
    return results
  }
}
