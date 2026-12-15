import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import sharp from 'sharp'

// Static page generation only. Different catalogue URLs can contain the same photo.
export async function heroPhotos(items) {
  const unique = new Map()
  for (const item of items) {
    if (!unique.has(item.image)) unique.set(item.image,item)
  }
  const candidates = await Promise.all([...unique.values()].map(async item => {
    let key = item.image
    let packshot = false
    let banner = /banner|lifestyle|overview|application|ready-mix/i.test(item.slug+' '+item.image)
    if (item.image.startsWith('/products/')) {
      const bytes = await readFile('public'+item.image)
      key = createHash('sha256').update(bytes).digest('hex')
      const photo = sharp(bytes)
      const {width,height} = await photo.metadata()
      // Prioritise isolated products with white or transparent backgrounds.
      const sample = await photo.resize(16,16,{fit:'fill'}).ensureAlpha().raw().toBuffer()
      let plain = 0
      for (let i=0;i<sample.length;i+=4) {
        if (sample[i+3]<30 || Math.min(sample[i],sample[i+1],sample[i+2])>235) plain++
      }
      packshot = plain > 80
      banner ||= width > height * 1.35
    }
    return {item,key,rank:banner ? 2 : packshot ? 0 : 1}
  }))
  const seen = new Set()
  return candidates.sort((a,b)=>a.rank-b.rank)
    .filter(({key})=>{
      if (seen.has(key)) return false
      seen.add(key)
      return true
    }).slice(0,7).map(({item})=>item)
}
