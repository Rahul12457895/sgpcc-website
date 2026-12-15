import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import products, {allProducts} from '../src/content/products'
import {existsSync} from 'node:fs'
import {brands} from '../src/content/brands'
import {allServices} from '../src/lib/services'
import {serviceAreas} from '../src/content/service-areas'

declare global { interface Window { __opened: string[] } }

const routes=['/',...allServices.map(s=>s.href),...serviceAreas.map(a=>`/locations/${a.slug}`)]
const templates=['/','/epoxy-pu-uncrete-flooring','/services/cement-rmc','/locations/bhiwadi']

for(const width of [390,1440]){
 for(const path of routes){
  test(`${width}px ${path}: page, SEO, anchors and layout`,async({page})=>{
   await page.setViewportSize({width,height:900})
   const errors=[]
   page.on('pageerror',error=>errors.push(error.message))
   const response=await page.goto(path)
   expect(response.status()).toBe(200)
   await expect(page.locator('h1')).toHaveCount(1)
   await expect(page.locator('h1')).toBeVisible()
   await expect(page.locator('title')).not.toBeEmpty()
   await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/.{40,}/)
   const canonical=await page.locator('link[rel="canonical"]').getAttribute('href')
   expect(new URL(canonical).href).toBe(new URL(path,'https://www.sgpcc.in').href)
   const service=allServices.find(s=>s.href===path)
   await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content',`https://www.sgpcc.in${service && existsSync('public'+service.image) ? service.image : '/og-image.png'}`)
   if(service){
    await expect(page).toHaveTitle(service.seoTitle)
    expect(service.seoTitle.length).toBeLessThan(60)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/^.{140,160}$/)
    await expect(page.locator('nav[aria-labelledby="other-categories"] a[href^="/services/"]')).toHaveCount(5)
   }
   await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content',/width=device-width/)
   const issues=await page.evaluate(()=>{
    const ids=[...document.querySelectorAll('[id]')].map(el=>el.id)
    const anchors=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1))))
    const schema=[...document.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent))
    return {duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),anchors,schemaCount:schema.length,width:document.documentElement.scrollWidth}
   })
   expect(issues.duplicates).toEqual([])
   expect(issues.anchors).toEqual([])
   expect(issues.schemaCount).toBeGreaterThan(0)
   expect(issues.width).toBeLessThanOrEqual(width)
   await expect(page.locator('main')).not.toContainText('[TODO:')
   if(path.startsWith('/locations/')){
    await expect(page.locator('header a').filter({hasText:'Request quote'})).toHaveAttribute('href','/#quote')
    if(width<1024)await expect(page.getByRole('navigation',{name:'Quick contact actions'}).getByRole('link',{name:'Get Quote'})).toHaveAttribute('href','#quote')
   }
   expect(errors).toEqual([])
  })
 }
 for(const path of templates){
  test(`${width}px ${path}: accessibility`,async({page})=>{
   await page.setViewportSize({width,height:900})
   await page.goto(path)
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
   expect(result.violations).toEqual([])
  })
 }
}

test('desktop services closes outside, with Escape, focus and same-page links',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/')
 const toggle=page.getByRole('button',{name:'Products',exact:true}),panel=page.locator('#desktop-services')
 await toggle.click();await expect(toggle).toHaveAttribute('aria-expanded','true')
 await expect(panel.locator('a')).toHaveCount(7)
 await expect(panel.getByText('Industrial Flooring',{exact:true})).toHaveCount(0)
 if(!process.env.NEXT_PUBLIC_FLOORING_URL)await expect(page.getByRole('button',{name:'SGPCC Flooring',exact:true})).toBeDisabled()
 await expect(panel.locator('a svg')).toHaveCount(7)
 await page.locator('h1').click({position:{x:10,y:10}});await expect(panel).toHaveCount(0)
 await toggle.focus();await page.keyboard.press('Enter');await expect(panel).toBeVisible()
 await page.keyboard.press('Escape');await expect(panel).toHaveCount(0);await expect(toggle).toBeFocused()
 await toggle.click();await page.locator('header').getByRole('link',{name:'Brands',exact:true}).focus();await expect(panel).toHaveCount(0)
 await toggle.click();await panel.getByRole('link',{name:'All building materials',exact:true}).click();await expect(panel).toHaveCount(0)
})

async function checkProductsMenu(panel:import('@playwright/test').Locator){
 const labels=panel.locator('a[href^="/services/"] > span:last-child')
 await expect(labels).toHaveText(allServices.map(s=>s.title))
 await expect(panel.getByRole('link',{name:'All building materials'})).toHaveAttribute('href','/#products')
 expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
 expect(await labels.evaluateAll(items=>items.every(item=>
  item.scrollWidth<=item.clientWidth && item.clientHeight<=Math.ceil(2*parseFloat(getComputedStyle(item).lineHeight))
 ))).toBe(true)
}

for(const width of [320,390,768,1024,1440]){
 test(`${width}px: menu fits screen and follows viewport changes`,async({page})=>{
  await page.setViewportSize({width,height:700});await page.goto('/')
  if(width<1024){
   await page.getByRole('button',{name:'Open menu',exact:true}).click()
   await page.getByRole('button',{name:'Products',exact:true}).click()
   const nav=page.locator('#mobile-nav'),bounds=await nav.boundingBox()
   expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.width).toBeLessThanOrEqual(width)
   expect(bounds.y+bounds.height).toBeLessThanOrEqual(622)
   if(!process.env.NEXT_PUBLIC_FLOORING_URL)await expect(nav.getByRole('button',{name:'SGPCC Flooring',exact:true})).toBeDisabled()
   await expect(page.locator('#mobile-services a svg')).toHaveCount(7)
   await checkProductsMenu(page.locator('#mobile-services'))
   await page.locator('#mobile-services').getByRole('link',{name:'TMT Steel & RCC Accessories',exact:true}).click()
   await expect(page).toHaveURL(/\/services\/tmt-steel-rcc-accessories$/)
   await expect(nav).toHaveCount(0)
  }else{
   await page.getByRole('button',{name:'Products',exact:true}).click()
   await checkProductsMenu(page.locator('#desktop-services'))
   const bounds=await page.locator('#desktop-services').boundingBox()
   expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(width)
  }
  await page.setViewportSize({width:width<1024?1440:390,height:700})
  await expect(page.locator('#mobile-nav')).toHaveCount(0);await expect(page.locator('#desktop-services')).toHaveCount(0)
 })
}

test('quotation validates fields, prepares a draft and refreshes after edits',async({page})=>{
 await page.goto('/locations/bhiwadi#quote')
 await page.evaluate(()=>{window.__opened=[];window.open=url=>{window.__opened.push(String(url));return null}})
 const form=page.getByRole('form',{name:'Project quotation enquiry'})
 await form.getByRole('combobox',{name:/^Service/}).selectOption('cement-rmc')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('alert')).toHaveCount(3)
 await expect(form.getByLabel('Your name')).toBeFocused()
 await expect(form.getByLabel('Your name')).toHaveAttribute('aria-describedby',/.+-error/)
 await form.getByLabel('Your name').fill('QA Test')
 await form.getByLabel('Phone number').fill('letters1234567890')
 await form.getByLabel('Project city').fill('Bhiwadi')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('alert')).toHaveText('Enter a valid phone number')
 await form.getByLabel('Phone number').fill('+91 9876543210')
 await form.getByLabel('Additional requirements').fill('QA draft only')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('status')).toContainText('Message ready to send')
 const href=await form.getByRole('link',{name:'Open WhatsApp',exact:true}).getAttribute('href')
 expect(new URL(href).searchParams.get('text')).toContain('Service: Cement & RMC')
 expect(new URL(href).searchParams.get('text')).toContain('Project city: Bhiwadi')
 expect(await page.evaluate(()=>window.__opened)).toEqual([href])
 await expect(form.getByRole('link',{name:'Email instead'})).toHaveAttribute('href',/^mailto:info@sgpcc.in\?/)
 await form.getByLabel('Project city').fill('Pune');await expect(form.getByRole('status')).toHaveCount(0)
})

test('FAQ opens and closes',async({page})=>{
 await page.goto('/')
 const question=page.locator('#home-faq button').first()
 await question.click();await expect(question).toHaveAttribute('aria-expanded','true')
 await expect(page.locator('#home-faq-answer-0')).toBeVisible()
 await question.click();await expect(page.locator('#home-faq-answer-0')).toHaveCount(0)
})

test('gallery keyboard, backdrop dismissal and focus restoration',async({page})=>{
 await page.goto('/epoxy-pu-uncrete-flooring')
 const opener=page.getByRole('button',{name:'Open Warehouse flooring visual in gallery'})
 await opener.click();const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible()
 await page.keyboard.press('ArrowRight');await expect(dialog).toContainText('2 of 5')
 await page.keyboard.press('ArrowLeft');await expect(dialog).toContainText('1 of 5')
 await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(opener).toBeFocused()
 await opener.click();await page.mouse.click(1,1);await expect(dialog).not.toBeVisible()
})

test('carousel controls',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Next UltraTech Photo'}).click()
 await expect(page.getByRole('button',{name:'Show UltraTech Photo 2'})).toHaveAttribute('aria-current','true')
 await page.getByRole('button',{name:'Previous UltraTech Photo'}).click()
 await expect(page.getByRole('button',{name:'Show UltraTech Photo 1'})).toHaveAttribute('aria-current','true')
})

test('office map loads on scroll and directions survive a map outage',async({page})=>{
 await page.route('https://tiles.openfreemap.org/styles/bright',route=>route.abort())
 await page.goto('/')
 const panel=page.locator('#office-map-panel')
 await expect(panel.locator('canvas')).toHaveCount(0)
 await panel.scrollIntoViewIfNeeded()
 await expect(panel.getByRole('status')).toBeVisible()
 await expect(page.getByRole('link',{name:'Get directions to the Bhiwadi head office (opens Google Maps in a new tab)'})).toHaveAttribute('href',/google\.com\/maps/)
})

test('sitemap, robots, manifest icons and 404',async({page,request})=>{
 const sitemap=await request.get('/sitemap.xml');expect(sitemap.status()).toBe(200)
 expect((await sitemap.text()).match(/<loc>/g)).toHaveLength(routes.length)
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Sitemap: https://www.sgpcc.in/sitemap.xml')
 const manifest=await (await request.get('/manifest.webmanifest')).json()
 for(const icon of manifest.icons){const response=await request.get(icon.src);expect(response.status(),icon.src).toBe(200);expect(response.headers()['content-type']).toContain('image/png')}
 const response=await page.goto('/missing-qa-page');expect(response.status()).toBe(404)
 await expect(page.locator('h1')).toContainText("This page isn't in our catalogue.")
 await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content',/noindex/)
})

test('six product categories stay consistent across the homepage and enquiry pages',async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.goto('/')
 const titles=allServices.map(s=>s.title)
 expect(titles).toHaveLength(6)
 await page.getByRole('button',{name:'Products',exact:true}).click()
 for(const section of ['#desktop-services','nav[aria-label="Quick product categories"]','footer']){
  const links=page.locator(section+' a[href^="/services/"]')
  await expect(links).toHaveText(titles)
  expect(await links.evaluateAll(items=>items.map(a=>a.getAttribute('href')))).toEqual(allServices.map(s=>s.href))
 }
 await page.keyboard.press('Escape')
 await expect(page.locator('#quote select option:not([value=""])')).toHaveText([...titles,'Other / multiple materials'])
 await expect(page.getByText('Product Categories',{exact:true}).locator('..').locator('.tabular-nums')).toHaveText('6')
 await expect(page.locator('#products h3')).toHaveText(titles)
 const cards=page.locator('#products a')
 for(const [i,s] of allServices.entries()){
  const card=cards.nth(i)
  await expect(card).toHaveCSS('opacity','1')
  await expect(card).toHaveAttribute('href',s.href)
  await expect(card).toContainText(s.shortDescription)
  await expect(card).toContainText(s.brands)
  await card.scrollIntoViewIfNeeded()
  await expect.poll(()=>card.locator('img').evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0)
 }
 for(const [width,columns] of [[390,1],[768,2],[1440,3]]){
  await page.setViewportSize({width,height:900})
  const boxes=await cards.evaluateAll(items=>items.map(a=>a.getBoundingClientRect().toJSON()))
  expect(new Set(boxes.map(box=>box.x)).size).toBe(columns)
  for(const box of boxes)expect(box.height).toBe(boxes.find(other=>other.y===box.y).height)
 }
 for(const service of allServices){
  await page.goto(service.href)
  await expect(page.locator('h1')).toHaveText(service.title)
  await expect(page.locator('main').getByText(service.shortDescription,{exact:true}).first()).toBeVisible()
  await expect(page.locator('main form')).toHaveCount(0)
  const quote=await page.locator('#quote a[href*="wa.me"]').getAttribute('href')
  expect(new URL(quote!).searchParams.get('text')).toContain(service.title)
  await expect(page.locator('main nav[aria-label="Breadcrumb"] a')).toHaveText(['Home','Products'])
  await expect(page.locator('main article')).toHaveCount(products.filter(p=>p.category===service.slug || ('additionalSections' in p && p.additionalSections[service.slug])).length)
 }
})

test('homepage quote validates and prepares a multi-material WhatsApp draft',async({page})=>{
 await page.goto('/#quote')
 await page.evaluate(()=>{window.__opened=[];window.open=url=>{window.__opened.push(String(url));return null}})
 const form=page.getByRole('form',{name:'Project quotation enquiry'})
 const submit=form.getByRole('button',{name:'Continue on WhatsApp'})
 await submit.click()
 await expect(form.getByRole('alert')).toHaveCount(4)
 await expect(form.getByLabel('Name')).toBeFocused()
 await form.getByLabel('Name').fill('QA Test')
 await form.getByLabel('Phone').fill('+91 9876543210')
 await form.getByLabel('Project city').fill('Pune')
 await form.getByLabel('Category').selectOption({label:'Other / multiple materials'})
 await form.getByLabel('Quantity').fill('200 MT')
 await form.getByLabel('Additional requirements').fill('Cement & steel')
 await submit.click()
 const link=form.getByRole('link',{name:'Open WhatsApp'})
 await expect(link).toBeVisible()
 const href=await link.getAttribute('href')
 expect(await page.evaluate(()=>window.__opened)).toEqual([href])
 expect(new URL(href).searchParams.get('text')).toBe([
  'Hi SGPCC, I need a project quotation.', 'Name: QA Test', 'Phone: +91 9876543210',
  'Project city: Pune', 'Service: Other / multiple materials', 'Area / quantity: 200 MT',
  'Requirements: Cement & steel',
 ].join('\n'))
 await form.getByLabel('Quantity').fill('300 MT')
 await expect(link).toHaveCount(0)
})

for(const width of [375,1440]){
 test(`${width}px: homepage section links replace hashes and clear the sticky header`,async({page})=>{
  await page.setViewportSize({width,height:812})
  const mobile=width<1024
  const header=page.locator(mobile?'#mobile-nav':'header nav[aria-label="Main navigation"]')
  async function checkTarget(id:string){
   await expect(page).toHaveURL(new RegExp('/#'+id+'$'))
   await expect(page.locator('#mobile-nav')).toHaveCount(0)
   await expect.poll(()=>page.evaluate(target=>{
    const section=document.querySelector('main:has(#locations) #'+target)
    const header=document.querySelector('header')
    return section&&header?Math.abs(section.getBoundingClientRect().top-header.getBoundingClientRect().bottom-16):Infinity
   },id)).toBeLessThan(2)
  }
  async function clickSection(id:string){
   if(mobile)await page.getByRole('button',{name:'Open menu'}).click()
   await header.locator(`a[href="/#${id}"]`).click()
   await checkTarget(id)
  }
  await page.goto('/')
  for(const id of ['locations','partners','quote','contact'])await clickSection(id)
  for(const id of ['contact','partners','locations','quote']){
   await page.goto('/services/pipes-plumbing')
   await clickSection(id)
   await clickSection(id==='partners'?'locations':'partners')
  }
  await page.goto('/services/pipes-plumbing')
  for(const id of ['clients','service-areas','partners']){
   await page.locator(`footer a[href="/#${id}"]`).click()
   await checkTarget(id)
  }
 })
}

for(const width of [375,1440]){
 test(`${width}px: UltraTech product catalogue and quote links`,async({page})=>{
  await page.setViewportSize({width,height:900})
  const catalogue=page.locator('section[aria-labelledby="catalogue-title"]')
  await page.goto('/services/cement-rmc')
  const brand=catalogue.locator('h3 a[href="/brands/ultratech"]')
  const names=await catalogue.locator('h4').allTextContents()
  expect(names.length).toBeGreaterThan(0)
  await brand.click()
  await expect(page).toHaveURL(/\/brands\/ultratech$/)
  await expect(page.getByRole('heading',{level:1})).toHaveText('UltraTech Cement')
  const viewer=page.getByRole('region',{name:'Featured products'})
  await viewer.getByRole('button',{name:'Next product'}).click()
  await expect(viewer.getByRole('heading',{level:2})).toHaveText([names[1]])
  await page.keyboard.press('ArrowLeft')
  await expect(viewer.getByRole('heading',{level:2})).toHaveText([names[0]])
  await viewer.getByRole('button',{name:names.at(-1),exact:true}).click()
  await expect(viewer.getByRole('heading',{level:2})).toHaveText([names.at(-1)])
  await expect(catalogue.locator('h2')).toHaveText('All products')
  await expect(catalogue.locator('article')).toHaveCount(12)
  await catalogue.getByRole('button',{name:'Show all'}).click()
  expect((await catalogue.locator('article h3').allTextContents()).sort()).toEqual(names.sort())
  for(const card of await catalogue.locator('article').all()){
   const name=await card.locator('h3').textContent()
   const href=await card.getByRole('link',{name:'Get quote for '+name}).getAttribute('href')
   expect(new URL(href).searchParams.get('text')).toBe('Hi SGPCC, I need a quote for '+name+'.')
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 })
}

test('product pages have unique metadata, product schema and sitemap links',async({page,request})=>{
 test.setTimeout(90000)
 const sitemap=await (await request.get('/sitemap.xml')).text()
 const titles=new Set<string>(), descriptions=new Set<string>()
 for(const {name,slug} of products){
  const path='/products/'+slug
  const url='https://www.sgpcc.in'+path
  expect(sitemap).toContain('<loc>'+url+'</loc>')
  const response=await page.goto(path,{waitUntil:'domcontentloaded'})
  expect(response?.status()).toBe(200)
  const title=await page.title()
  const description=await page.locator('meta[name="description"]').getAttribute('content')
  const record=products.find(item=>item.slug===slug)!
  if('seoTitle' in record) expect(title).toBe(record.seoTitle)
  else expect(title.startsWith(name)).toBeTruthy()
  expect(title.length).toBeLessThanOrEqual(60)
  expect(description).toMatch(/^.{140,160}$/)
  expect(description).toContain('authorised dealer')
  titles.add(title)
  descriptions.add(description!)
  await expect(page.locator('h1')).toHaveText(name)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',url)
  const data=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>JSON.parse(n.textContent!)))
  const product=data.find(item=>item['@type']==='Product')
  expect(product).toMatchObject({sku:slug,name,url})
  expect(product.image).toBe(await page.locator('meta[property="og:image"]').first().getAttribute('content'))
  expect(data.find(item=>item['@type']==='BreadcrumbList').itemListElement).toHaveLength(5)
 }
 expect(titles.size).toBe(products.length)
 expect(descriptions.size).toBe(products.length)
})

test('steel catalogue connects Bekaert and supports size-wise enquiries',async({page})=>{
 await page.goto('/services/tmt-steel-rcc-accessories')
 await expect(page.locator('main a[href="/brands/bekaert"]')).toBeVisible()
 await page.locator('main a[href="/brands/jsw"]').click()
 await expect(page.locator('main a[href="/brands/bekaert"]')).toBeVisible()
 await page.locator('article h3 a[href="/products/jsw-neosteel-550d"]').click()
 await expect(page.locator('table td')).toHaveText(['8 mm','10 mm','12 mm','16 mm','20 mm','25 mm','32 mm'])
 const link=await page.getByRole('link',{name:'Size-wise enquiry'}).first().getAttribute('href')
 expect(new URL(link!).searchParams.get('text')).toBe('Hi SGPCC, I need JSW Neosteel 550D – sizes: ___, quantity: ___ MT')
 await page.goto('/brands/bekaert')
 await expect(page.getByRole('link',{name:'Related: TMT Steel & RCC range →'})).toHaveAttribute('href','/services/tmt-steel-rcc-accessories')
 await expect(page.locator('main a[href="/brands/jsw"]')).toBeVisible()
})

for (const width of [375,1440]) {
 test(`${width}px: catalogue filters, breadcrumbs and product links`, async({page})=>{
  await page.setViewportSize({width,height:900})
  await page.goto('/services/tmt-steel-rcc-accessories')
  const grid=page.locator('section[aria-labelledby="catalogue-title"]')
  await expect(grid.locator('article')).toHaveCount(products.filter(p=>p.category==='tmt-steel-rcc-accessories').length)
  await page.getByRole('button',{name:'Filter by JSW',exact:true}).click()
  await expect(grid.locator('article')).toHaveCount(6)
  await expect(page.getByRole('link',{name:'View brand page →'})).toHaveAttribute('href','/brands/jsw')
  await page.getByRole('button',{name:'All brands',exact:true}).click()
  await expect(grid.locator('article')).toHaveCount(products.filter(p=>p.category==='tmt-steel-rcc-accessories').length)
  await page.goto('/services/cement-rmc')
  await page.getByRole('button',{name:'Filter by UltraTech Cement'}).click()
  await page.getByRole('link',{name:'View brand page →'}).click()
  await expect(page).toHaveURL(/\/brands\/ultratech$/)
  await grid.getByRole('heading',{name:'UltraTech OPC 53 Grade'}).getByRole('link').click()
  await expect(page).toHaveURL(/\/products\/ultratech-opc-53$/)
  const trail=page.getByRole('navigation',{name:'Breadcrumb'})
  await expect(trail.getByRole('link')).toHaveText(['Home','Products','Cement & RMC','UltraTech Cement'])
  await expect(trail.locator('[aria-current=page]')).toHaveText('UltraTech OPC 53 Grade')
  await trail.getByRole('link',{name:'Cement & RMC'}).click()
  await expect(page).toHaveURL(/\/services\/cement-rmc$/)
 })
}

test('catalogue product names and descriptions are unique',()=>{
 for(const field of ['name','description'] as const) {
  const values=products.map(product=>product[field].trim().toLowerCase())
  expect(new Set(values).size).toBe(products.length)
 }
 for(const product of products) {
  expect(product.uses.length).toBeGreaterThan(0)
  expect(product.image).not.toContain('/partners/')
 }
})

test('catalogue publishes photographed products and excludes image-free records from the sitemap',async({request})=>{
 const sitemap=await (await request.get('/sitemap.xml')).text()
 const visible=new Set(products.map(p=>p.slug))
 for(const brand of ['ultratech','jindal-panther','bekaert','kamdhenu','tata-tiscon']){
  const originals=allProducts.filter(p=>p.brand===brand)
  expect(originals.every(p=>visible.has(p.slug))).toBe(true)
 }
 for(const product of allProducts){
  if('hidden' in product && product.hidden){
   expect(visible.has(product.slug)).toBe(false)
   expect(sitemap).not.toContain('/products/'+product.slug+'</loc>')
  } else {
   expect(visible.has(product.slug),product.slug).toBe(true)
  }
 }
 for(const product of products){
  const photo=await request.get(product.image)
  expect(photo.status(),product.slug).toBe(200)
  expect(photo.headers()['content-type']).toMatch(/^image\/(png|webp|jpeg|avif)/)
 }
 expect((await request.get('/products/sika-ucrete-ud-200')).status()).toBe(404)
})

for(const width of [375,1440]){
 test(`${width}px catalogue Sika photos and enquiry-only brands`,async({page})=>{
  await page.setViewportSize({width,height:850})
  await page.goto('/brands/sika')
  const images=page.locator('main article img')
  await expect(images).toHaveCount(12)
  await page.getByRole('button',{name:'Show all',exact:true}).click()
  await expect(images).toHaveCount(products.filter(p=>p.brand==='sika').length)
  await images.evaluateAll(async nodes=>{
   await Promise.all(nodes.map(node=>{
    const img=node as HTMLImageElement
    img.loading='eager'
    return img.decode()
   }))
  })
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  for(const slug of ['cipy','sgpcc-group-plywood']){
   await page.goto('/brands/'+slug)
   await expect(page.getByText('Full product range available – ask our team',{exact:true})).toBeVisible()
   await expect(page.locator('main section').first().locator('a[href^="tel:"]')).toBeVisible()
   await expect(page.locator('main section').first().locator('a[href*="wa.me"]')).toBeVisible()
   await expect(page.locator('main article, #featured-products, #catalogue-title')).toHaveCount(0)
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
 })
}

for(const width of [375,1440]){
 test(`${width}px catalogue category photos and all brand peers`,async({page})=>{
  test.setTimeout(120000)
  await page.setViewportSize({width,height:900})
  await page.goto('/')
  const cards=page.locator('#products a img')
  await expect(cards).toHaveCount(allServices.length)
  for(const image of await cards.all()){
   await image.scrollIntoViewIfNeeded()
   await image.evaluate((img:HTMLImageElement)=>img.decode())
   await expect(image).toHaveAttribute('sizes','(max-width:768px) 100vw, 33vw')
   await expect(image).toHaveAttribute('src',/q=85/)
  }
  const tile=page.locator('#partners a[href="/brands/sika"]')
  const height=await tile.evaluate(el=>el.clientHeight)
  for(const brand of brands){
   const response=await page.goto(brand.href,{waitUntil:'domcontentloaded'})
   expect(response?.status(),brand.name).toBe(200)
   const items=products.filter(product=>product.brand===brand.slug)
   if(items.length>12){
    await expect(page.locator('main article')).toHaveCount(12)
    await page.getByRole('button',{name:'Show all',exact:true}).click()
   }
   await expect(page.locator('main article')).toHaveCount(items.length)
   const list=page.locator('section[aria-labelledby="enquiry-products"]')
   if(!items.length){
    const names=allProducts.filter(product=>product.brand===brand.slug).map(product=>product.name)
    await expect(list.locator('li span')).toHaveText(names)
    await expect(list.locator('img')).toHaveCount(0)
    const links=await list.locator('li a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')))
    expect(links).toHaveLength(names.length)
    links.forEach((href,i)=>{
     const url=new URL(href!)
     expect(url.hostname).toBe('wa.me')
     expect(url.searchParams.get('text')).toContain(names[i])
    })
   }else await expect(list).toHaveCount(0)
   const others=brands.filter(b=>b.category===brand.category && b.slug!==brand.slug)
   const section=page.locator('main section').filter({has:page.getByRole('heading',{name:'Other brands in this category',exact:true})})
   await expect(section).toHaveCount(others.length?1:0)
   const links=section.locator('a')
   expect(await links.evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href'))),brand.name).toEqual(others.map(b=>b.href))
   if(others.length)expect(await links.first().evaluate(el=>el.clientHeight)).toBe(height)
   await page.locator('main img').evaluateAll(async images=>{
    await Promise.all(images.map(async node=>{
     const img=node as HTMLImageElement
     img.loading='eager'
     try {await img.decode()} catch {await img.decode()}
    }))
   })
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),brand.name).toBeLessThanOrEqual(width)
  }
 })
}

test('catalogue additions appear on both brand and category pages with the correct photo treatment',async({page})=>{
 test.setTimeout(90000)
 const extraProducts=products.filter(p=>'cardFit' in p)
 const routes=new Map<string,typeof extraProducts>()
 for(const item of extraProducts){
  const category=['mapei','flowcrete','myk-laticrete'].includes(item.brand)?'wall-finishes-flooring':'construction-chemicals-waterproofing'
  for(const route of ['/brands/'+item.brand,'/services/'+category]){
   if(!routes.has(route)) routes.set(route,[])
   routes.get(route)!.push(item)
  }
 }
 for(const [route,items] of routes){
  await page.goto(route)
  if(route.startsWith('/brands/') && products.filter(p=>p.brand===items[0].brand).length>12) await page.getByRole('button',{name:'Show all',exact:true}).click()
  for(const item of items){
   const card=page.locator('main article').filter({has:page.locator('a[href="/products/'+item.slug+'"]')})
   await expect(card).toHaveCount(1)
   await expect(card).toContainText(item.name)
   if('packs' in item && item.packs) await expect(card).toContainText(item.packs)
   const photo=card.locator('img')
   const packshot=!['flowcrete','stp-limited','mc-bauchemie'].includes(item.brand)
   await expect(photo).toHaveCSS('object-fit',packshot?'contain':'cover')
   if(packshot) await expect(photo.locator('..')).toHaveCSS('background-color','rgb(255, 255, 255)')
   await photo.evaluate(async (img:HTMLImageElement)=>{img.loading='eager';await img.decode()})
  }
 }
})

for(const width of [375,1440]){
 test(width+'px catalogue type filters reset the preview and preserve distinct models',async({page})=>{
  await page.setViewportSize({width,height:900})
  await page.goto('/brands/mapei')
  const grid=page.locator('section[aria-labelledby="catalogue-title"]')
  const cards=grid.locator('article')
  await expect(cards).toHaveCount(12)
  await grid.getByRole('button',{name:'Show all'}).click()
  await expect(cards).toHaveCount(56)
  for(const type of ['Grout','Tile adhesive','Admixture','Waterproofing']){
   const chip=grid.getByRole('button',{name:type,exact:true})
   await chip.click()
   await expect(chip).toHaveAttribute('aria-pressed','true')
   const names=products.filter(p=>p.brand==='mapei' && 'type' in p && p.type===type)
   for(const item of names) await expect(cards.filter({hasText:item.name}).first()).toBeAttached()
   expect(await cards.count()).toBeLessThanOrEqual(12)
  }
  await grid.getByRole('button',{name:'All',exact:true}).click()
  await expect(cards).toHaveCount(12)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 })
}

test('catalogue Silpaulin has one product URL across both categories',async({page,request})=>{
 const path='/products/supreme-silpaulin-construction-sheet'
 const url='https://www.sgpcc.in'+path
 const sitemap=await (await request.get('/sitemap.xml')).text()
 expect(sitemap.split('<loc>'+url+'</loc>')).toHaveLength(2)
 for(const width of [375,1440]){
  await page.setViewportSize({width,height:850})
  for(const category of ['pipes-plumbing','construction-chemicals-waterproofing']){
   await page.goto('/services/'+category)
   const card=page.locator('main article').filter({has:page.locator('a[href="'+path+'"]')})
   await expect(card).toHaveCount(1)
   await page.getByRole('button',{name:'Filter by Supreme',exact:true}).click()
   await expect(card.locator('img')).toHaveCSS('object-fit','cover')
   await card.locator('img').evaluate(async (img:HTMLImageElement)=>{img.loading='eager';await img.decode()})
   if(category==='construction-chemicals-waterproofing'){
    await expect(page.locator('main article')).toHaveCount(1)
    await expect(page.getByRole('heading',{name:'Underlay & Membranes',level:3})).toBeVisible()
   }
  }
  await page.goto(path)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',url)
  await expect(page.locator('main nav[aria-label="Breadcrumb"] a[href="/services/pipes-plumbing"]')).toHaveCount(1)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 }
})
