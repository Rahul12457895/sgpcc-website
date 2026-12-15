import {filterOptions} from '@/content/brands'
import {SearchPage} from '@/components/ProductSearch'

export const metadata={title:'Search building materials',robots:{index:false,follow:true}}

let search
async function firstPage(query){
  if(!query)return null
  const [{createSearch},{rows,aliases}]=await Promise.all([import('@/lib/search-index'),import('@/lib/search-data')])
  search??=createSearch(rows,aliases)
  const [products,brands,categories]=search(query)
  const options=key=>filterOptions(products,key)
  return {
    results:[products.slice(0,12),brands,categories],
    total:products.length,
    options:{brand:options('brand'),category:options('category')},
  }
}

export default async function Search({searchParams}){
  const {q} = await searchParams
  const initial=typeof q==='string'?q.trim():''
  return <SearchPage key={initial} initial={initial} preview={await firstPage(initial)}/>
}
