import { mkdir, readdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

// Run from the project root after adding or replacing a logo.
const dimensions = {}
for (const folder of ['partners', 'clients']) {
  const output = '/' + folder + '-trimmed'
  await mkdir('public' + output, { recursive: true })
  for (const file of (await readdir('public/' + folder)).sort()) {
    if (file.startsWith('.')) continue
    const source = sharp('public/' + folder + '/' + file)
    const { data, info: { width, height } } = await source.clone()
      .toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    let left = width, top = height, right = -1, bottom = -1
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4
        if (data[i+3] < 20 || (data[i] > 235 && data[i+1] > 235 && data[i+2] > 235)) continue
        left = Math.min(left, x)
        right = Math.max(right, x)
        top = Math.min(top, y)
        bottom = Math.max(bottom, y)
      }
    }
    if (right < left) throw new Error('No visible artwork in ' + file)
    const path = output + '/' + file
    const result = await source.extract({ left, top, width: right-left+1, height: bottom-top+1 })
      .png().toFile('public' + path)
    dimensions[path] = [result.width, result.height]
  }
}
await writeFile('src/content/logo-dimensions.json', JSON.stringify(dimensions, null, 2) + '\n')
console.log('Trimmed', Object.keys(dimensions).length, 'logos')
