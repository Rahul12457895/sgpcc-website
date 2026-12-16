import {regions} from '../src/content/regions'
import {buying} from '../src/content/purchasing'
import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import products, {allProducts} from '../src/content/products'
import {existsSync} from 'node:fs'
import {brands} from '../src/content/brands'
import {cities,publishedCities} from '../src/content/cities'
import {projects,publishedProjects} from '../src/content/projects'
import {allServices} from '../src/lib/services'
import {serviceAreas} from '../src/content/service-areas'

declare global { interface Window { __opened: string[] } }

const routes=['/',...allServices.map(s=>s.href),...serviceAreas.map(a=>`/locations/${a.slug}`)]
const templates=['/','/epoxy-pu-uncrete-flooring','/categories/cement','/locations/bhiwadi']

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
    await expect(page).toHaveTitle(buying[service.slug][0]+' | SGPCC')
    expect(buying[service.slug][0]).not.toContain('Dealer')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',service.seoDescription)
    await expect(page.locator('nav[aria-labelledby="other-categories"] a[href^="/categories/"]')).toHaveCount(allServices.length-1)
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
 await expect(panel.locator('a')).toHaveCount(allServices.length+brands.length+1)
 await expect(panel.getByText('Industrial Flooring',{exact:true})).toHaveCount(1)
 if(!process.env.NEXT_PUBLIC_FLOORING_URL)await expect(page.getByRole('button',{name:'SGPCC Flooring',exact:true})).toBeDisabled()
 await expect(panel.locator('a img[sizes="48px"]')).toHaveCount(allServices.length)
 await page.locator('h1').click({position:{x:10,y:10}});await expect(panel).toHaveCount(0)
 await toggle.focus();await page.keyboard.press('Enter');await expect(panel).toBeVisible()
 await page.keyboard.press('Escape');await expect(panel).toHaveCount(0);await expect(toggle).toBeFocused()
 await toggle.click();await page.locator('header').getByRole('link',{name:'Brands',exact:true}).focus();await expect(panel).toHaveCount(0)
 await toggle.click();await panel.getByRole('link',{name:'All building materials',exact:true}).click();await expect(panel).toHaveCount(0)
})

async function checkProductsMenu(panel:import('@playwright/test').Locator){
 const labels=panel.locator('a[href^="/categories/"] > span:last-child')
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
   await expect(page.locator('#mobile-services a img[sizes="48px"]')).toHaveCount(allServices.length)
   await checkProductsMenu(page.locator('#mobile-services'))
   await page.locator('#mobile-services').getByRole('link',{name:'TMT Steel Bars',exact:true}).click()
   await expect(page).toHaveURL(/\/categories\/tmt-steel$/)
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
 await form.getByRole('combobox',{name:/^Service/}).selectOption('cement')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('alert')).toHaveCount(8)
 await expect(form.getByLabel('Your name')).toBeFocused()
 await expect(form.getByLabel('Your name')).toHaveAttribute('aria-describedby',/.+-error/)
 await form.getByLabel('Your name').fill('QA Test')
 await form.getByLabel('Company').fill('QA')
 await form.getByLabel('Product or brand').fill('OPC')
 await form.getByLabel('Delivery PIN code').fill('301019')
 await form.getByLabel('Quantity').fill('200')
 await form.getByLabel('Unit').fill('bags')
 await form.getByLabel('Required date').fill('2099-12-20')
 await form.getByLabel('Phone number').fill('letters1234567890')
 await form.getByLabel('Project city').fill('Bhiwadi')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('alert')).toHaveText('Enter a valid phone number')
 await form.getByLabel('Phone number').fill('+91 9876543210')
 await form.getByLabel('Additional requirements').fill('QA draft only')
 await form.getByRole('button',{name:'Continue with WhatsApp'}).click()
 await expect(form.getByRole('status')).toContainText('Message ready to send')
 const href=await form.getByRole('link',{name:'Open WhatsApp',exact:true}).getAttribute('href')
 expect(new URL(href).searchParams.get('text')).toContain('Service: Cement')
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

test('desktop brand catalogue orbit rotates, pauses and links directly to products',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.setViewportSize({width:1440,height:950})
 await page.goto('/brands/ultratech')
 const region=page.getByRole('region',{name:'Featured products'})
 const front=region.locator('a[data-front]')
 await expect(front).toHaveAttribute('href','/products/ultratech-opc-53')
 await region.getByRole('button',{name:'Pause rotation'}).click()
 await region.getByRole('button',{name:'Next product'}).click()
 await expect(front).toHaveAttribute('href','/products/ultratech-super')
 await region.getByRole('button',{name:'Previous product'}).click()
 await expect(front).toHaveAttribute('href','/products/ultratech-opc-53')
 await front.click()
 await expect(page).toHaveURL(/products\/ultratech-opc-53$/)
})

test('brand catalogue copy is visible before hydration',async({browser,baseURL})=>{
 const page=await browser.newPage({javaScriptEnabled:false,baseURL})
 await page.goto('/brands/sika')
 await expect(page.locator('h1')).toHaveCSS('opacity','1')
 await expect(page.getByRole('link',{name:'Get Sika quote on WhatsApp'})).toBeVisible()
 await page.close()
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
 expect((await sitemap.text()).match(/<loc>/g)).toHaveLength(routes.length+brands.length+products.length+publishedCities.length+regions.length+3+publishedProjects.length+Number(publishedProjects.length>0))
 const robots=await request.get('/robots.txt');expect(await robots.text()).toContain('Sitemap: https://www.sgpcc.in/sitemap.xml')
 const manifest=await (await request.get('/manifest.webmanifest')).json()
 for(const icon of manifest.icons){const response=await request.get(icon.src);expect(response.status(),icon.src).toBe(200);expect(response.headers()['content-type']).toContain('image/png')}
 const response=await page.goto('/missing-qa-page');expect(response.status()).toBe(404)
 await expect(page.locator('h1')).toContainText("This page isn't in our catalogue.")
 await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content',/noindex/)
})

test('fourteen product categories stay consistent across the homepage and enquiry pages',async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.goto('/')
 const titles=allServices.map(s=>s.title)
 expect(titles).toHaveLength(14)
 await page.getByRole('button',{name:'Products',exact:true}).click()
 for(const section of ['#desktop-services','nav[aria-label="Quick product categories"]','footer']){
  const links=page.locator(section+' a[href^="/categories/"]')
  await expect(links).toHaveText(titles)
  expect(await links.evaluateAll(items=>items.map(a=>a.getAttribute('href')))).toEqual(allServices.map(s=>s.href))
 }
 await page.keyboard.press('Escape')
 await expect(page.locator('#quote select option:not([value=""])')).toHaveText([...titles,'Other / multiple materials'])
 await expect(page.getByText('Product Categories',{exact:true}).locator('..').locator('.tabular-nums')).toHaveText('14')
 await expect(page.locator('#products h4')).toHaveText(titles)
 const cards=page.locator('#products a[href^="/categories/"]')
 for(const [i,s] of allServices.entries()){
  const card=cards.nth(i)
  await expect(card).toHaveCSS('opacity','1')
  await expect(card).toHaveAttribute('href',s.href)
  await expect(card).toContainText(s.shortDescription)
  const count=products.filter(p=>p.category===s.slug).length
  await expect(card).toContainText(count ? count+' products' : 'On enquiry')
  await card.scrollIntoViewIfNeeded()
  await expect.poll(()=>card.locator('img').first().evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0)
 }
 for(const [width,columns] of [[390,1],[768,2],[1024,3],[1279,3],[1280,4],[1440,4]]){
  await page.setViewportSize({width,height:900})
  const boxes=await cards.evaluateAll(items=>items.map(a=>a.getBoundingClientRect().toJSON()))
  expect(new Set(boxes.map(box=>box.x)).size).toBe(columns)
  for(const box of boxes)expect(box.height).toBe(330)
 }
 for(const service of allServices){
  await page.goto(service.href)
  await expect(page.locator('h1')).toHaveText(service.title)
  await expect(page.locator('main').getByText(service.shortDescription,{exact:true}).first()).toBeVisible()
  await expect(page.locator('#bulk-quote form select')).toHaveValue(service.slug)
  const quote=await page.locator('#quote a[href*="wa.me"]').getAttribute('href')
  expect(new URL(quote!).searchParams.get('text')).toContain(service.title)
  await expect(page.locator('main nav[aria-label="Breadcrumb"] a')).toHaveText(['Home','Products'])
  await expect(page.locator('main article')).toHaveCount(Math.min(12,products.filter(p=>p.category===service.slug).length))
 }
})

test('homepage quote validates and prepares a multi-material WhatsApp draft',async({page})=>{
 await page.goto('/#quote')
 await page.evaluate(()=>{window.__opened=[];window.open=url=>{window.__opened.push(String(url));return null}})
 const form=page.getByRole('form',{name:'Project quotation enquiry'})
 const submit=form.getByRole('button',{name:'Continue on WhatsApp'})
 await submit.click()
 await expect(form.getByRole('alert')).toHaveCount(10)
 await expect(form.getByLabel('Name')).toBeFocused()
 await form.getByLabel('Name').fill('QA Test')
 await form.getByLabel('Phone').fill('+91 9876543210')
 await form.getByLabel('Project city').fill('Pune')
 await form.getByLabel('Category').selectOption({label:'Other / multiple materials'})
 await form.getByLabel('Company').fill('QA')
 await form.getByLabel('Delivery PIN code').fill('411001')
 await form.getByLabel('Product or brand').fill('Cement')
 await form.getByLabel('Unit').fill('MT')
 await form.getByLabel('Required date').fill('2099-12-20')
 await form.getByLabel('Quantity').fill('200')
 await form.getByLabel('Additional requirements').fill('Cement & steel')
 await submit.click()
 const link=form.getByRole('link',{name:'Open WhatsApp'})
 await expect(link).toBeVisible()
 const href=await link.getAttribute('href')
 expect(await page.evaluate(()=>window.__opened)).toEqual([href])
 expect(new URL(href).searchParams.get('text')).toBe([
  'Hi SGPCC, I need a project quotation.', 'Name: QA Test', 'Company: QA', 'Phone: +91 9876543210', 'Product: Cement', 'PIN: 411001', 'Required date: 2099-12-20',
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
   await page.goto('/categories/pipes-plumbing')
   await clickSection(id)
   await clickSection(id==='partners'?'locations':'partners')
  }
  await page.goto('/categories/pipes-plumbing')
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
  await page.goto('/categories/cement')
  const brand=catalogue.locator('h3 a[href="/brands/ultratech"]')
  const names=products.filter(p=>p.brand==='ultratech').map(p=>p.name)
  expect(names.length).toBeGreaterThan(0)
  await brand.click()
  await expect(page).toHaveURL(/\/brands\/ultratech$/)
  await expect(page.getByRole('heading',{level:1})).toHaveText('UltraTech Cement')
  const viewer=page.getByRole('region',{name:'Featured products'})
  await expect(viewer.getByRole('link')).toHaveCount(7)
  const second=viewer.getByRole('link').nth(1)
  await viewer.getByRole('button',{name:'Next product'}).click()
  await expect(second).toBeInViewport({ratio:.9})
  await expect(second).toHaveAttribute('data-front','')
  await page.keyboard.press('ArrowLeft')
  await expect(viewer.getByRole('link',{name:names[0]})).toBeInViewport({ratio:.9})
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
 for(const {name,slug,seoName,categoryImage,metaDescription} of products){
  const path='/products/'+slug
  const url='https://www.sgpcc.in'+path
  expect(sitemap).toContain('<loc>'+url+'</loc>')
  const response=await page.goto(path,{waitUntil:'domcontentloaded'})
  expect(response?.status()).toBe(200)
  const title=await page.title()
  const description=await page.locator('meta[name="description"]').getAttribute('content')
  expect(title).toBe((seoName||name)+' Bulk Supplier in India | SGPCC')
  expect(description).toContain(metaDescription||'supply across India')
  expect(description).not.toContain('authorised dealer')
  titles.add(title)
  descriptions.add(description!)
  await expect(page.locator('h1')).toHaveText(name)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',url)
  const data=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>JSON.parse(n.textContent!)))
  const product=data.find(item=>item['@type']==='Product')
  expect(product).toMatchObject({sku:slug,name,url,offers:{'@type':'Offer',areaServed:{'@type':'Country',name:'India'}}})
  if(categoryImage)expect(product.image).toBeUndefined()
  else expect(Array.isArray(product.image)?product.image[0]:product.image).toBe(await page.locator('meta[property="og:image"]').first().getAttribute('content'))
  expect(data.find(item=>item['@type']==='BreadcrumbList').itemListElement).toHaveLength(5)
 }
 expect(titles.size).toBe(products.length)
 expect(descriptions.size).toBe(products.length)
})

test('steel catalogue connects Bekaert and supports size-wise enquiries',async({page})=>{
 await page.goto('/categories/steel-fibre')
 await expect(page.locator('main a[href="/brands/bekaert"]')).toBeVisible()
 await page.goto('/categories/tmt-steel')
 await page.locator('main a[href="/brands/jsw"]').click()
 await page.locator('article h3 a[href="/products/jsw-neosteel-550d"]').click()
 await expect(page.locator('table').first().locator('td')).toHaveText(['8 mm','10 mm','12 mm','16 mm','20 mm','25 mm','32 mm'])
 const link=await page.getByRole('link',{name:'Size-wise enquiry'}).first().getAttribute('href')
 expect(new URL(link!).searchParams.get('text')).toBe('Hi SGPCC, I need JSW Neosteel 550D – sizes: ___, quantity: ___ MT')
 await page.goto('/brands/bekaert')
 await expect(page.getByRole('link',{name:'Part of our Steel Fibre & Rebar Couplers range →'})).toHaveAttribute('href','/categories/steel-fibre')
 await expect(page.locator('main a[href="/brands/tata-tiscon"]')).toBeVisible()
})

for (const width of [375,1440]) {
 test(`${width}px: catalogue filters, breadcrumbs and product links`, async({page})=>{
  await page.setViewportSize({width,height:900})
  await page.goto('/categories/tmt-steel')
  const grid=page.locator('section[aria-labelledby="catalogue-title"]')
  await expect(grid.locator('article')).toHaveCount(12)
  await grid.getByRole('button',{name:/^Show all/}).click()
  await expect(grid.locator('article')).toHaveCount(products.filter(p=>p.category==='tmt-steel').length)
  await page.getByRole('button',{name:'Filter by JSW',exact:true}).click()
  await expect(grid.locator('article')).toHaveCount(6)
  await expect(page.getByRole('link',{name:'View brand page →'})).toHaveAttribute('href','/brands/jsw')
  await page.getByRole('button',{name:'All brands',exact:true}).click()
  await expect(grid.locator('article')).toHaveCount(12)
  await grid.getByRole('button',{name:/^Show all/}).click()
  await expect(grid.locator('article')).toHaveCount(products.filter(p=>p.category==='tmt-steel').length)
  await page.goto('/categories/cement')
  await page.getByRole('button',{name:'Filter by UltraTech Cement'}).click()
  await page.getByRole('link',{name:'View brand page →'}).click()
  await expect(page).toHaveURL(/\/brands\/ultratech$/)
  await grid.getByRole('heading',{name:'UltraTech OPC 53 Grade'}).getByRole('link').click()
  await expect(page).toHaveURL(/\/products\/ultratech-opc-53$/)
  const trail=page.getByRole('navigation',{name:'Breadcrumb'})
  await expect(trail.getByRole('link')).toHaveText(['Home','Products','Cement','UltraTech Cement'])
  await expect(trail.locator('[aria-current=page]')).toHaveText(['UltraTech OPC 53 Grade'])
  await trail.getByRole('link',{name:'Cement',exact:true}).click()
  await expect(page).toHaveURL(/\/categories\/cement$/)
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
  await page.getByRole('button',{name:/^Show all \d+$/}).click()
  await expect(images).toHaveCount(products.filter(p=>p.brand==='sika').length)
  await images.evaluateAll(async nodes=>{
   await Promise.all(nodes.map(node=>{
    const img=node as HTMLImageElement
    img.loading='eager'
    return img.decode()
   }))
  })
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  for(const slug of ['gspl','prime-gold']){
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
  const cards=page.locator('#products a img[sizes^="(min-width:1280px) 25vw"]')
  await expect(cards).toHaveCount(allServices.length)
  for(const image of await cards.all()){
   await image.scrollIntoViewIfNeeded()
   await image.evaluate((img:HTMLImageElement)=>img.decode())
   await expect(image).toHaveCSS('height','150px')
   await expect(image).toHaveAttribute('src',/q=85/)
  }
  const tile=page.locator('#partners a[href="/brands/sika"]')
  const height=await tile.evaluate(el=>el.clientHeight)
  for(const brand of brands){
   const response=await page.goto(brand.href,{waitUntil:'domcontentloaded'})
   expect(response?.status(),brand.name).toBe(200)
   await expect(page).toHaveTitle(brand.name+' Bulk Supplier in India | SGPCC')
   await expect(page.locator('h1')).toHaveText(brand.name)
   await expect(page.locator('h1 + p')).toHaveText('Bulk Supply & Project Quote')
   const items=products.filter(product=>product.brand===brand.slug)
   if(items.length>12){
    await expect(page.locator('main article')).toHaveCount(12)
    await page.getByRole('button',{name:/^Show all \d+$/}).click()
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
   const categories=new Set(allProducts.filter(p=>p.brand===brand.slug).map(p=>p.category))
   const others=brands.filter(b=>b.slug!==brand.slug && allProducts.some(p=>p.brand===b.slug && categories.has(p.category)))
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
 const extraProducts=products
 const routes=new Map<string,typeof extraProducts>()
 for(const item of extraProducts){
  const category=item.category
  for(const route of ['/brands/'+item.brand,'/categories/'+category]){
   if(!routes.has(route)) routes.set(route,[])
   routes.get(route)!.push(item)
  }
 }
 for(const [route,items] of routes){
  await page.goto(route)
  if(items.length>12) await page.getByRole('button',{name:/^Show all \d+$/}).click()
  for(const item of items){
   const card=page.locator('main article').filter({has:page.locator('a[href="/products/'+item.slug+'"]')})
   await expect(card).toHaveCount(1)
   await expect(card).toContainText(item.name)
   if('packs' in item && item.packs) await expect(card).toContainText(item.packs)
   const photo=card.locator('img')
   await expect(photo).toHaveCSS('object-fit','contain')
   await expect(photo.locator('..')).toHaveCSS('background-color','rgb(255, 255, 255)')
   await photo.evaluate(async (img:HTMLImageElement)=>{img.loading='eager';await img.decode()})
  }
 }
})

for(const width of [375,1440]){
 test(width+'px catalogue category filters persist, search and reset the preview',async({page})=>{
  await page.setViewportSize({width,height:900})
  await page.goto('/brands/mapei')
  const grid=page.locator('section[aria-labelledby="catalogue-title"]')
  const cards=grid.locator('article')
  await expect(cards).toHaveCount(12)
  await grid.getByRole('button',{name:'Show all'}).click()
  await expect(cards).toHaveCount(56)
  const category=allServices.find(s=>s.slug==='tile-adhesives')!
  const chip=grid.getByRole('button',{name:category.title})
  await chip.click()
  await expect(chip).toHaveAttribute('aria-pressed','true')
  await expect(page).toHaveURL(/cat=tile-adhesives/)
  await page.reload()
  await expect(chip).toHaveAttribute('aria-pressed','true')
  const matching=products.filter(p=>p.brand==='mapei' && p.category===category.slug)
  await expect(cards).toHaveCount(Math.min(12,matching.length))
  const search=grid.getByRole('searchbox')
  await search.fill(matching[0].name)
  await expect(cards.first()).toContainText(matching[0].name)
  await search.fill('does-not-exist')
  await expect(cards).toHaveCount(0)
  await search.clear()
  await grid.getByRole('button',{name:/^All \(/}).click()
  await expect(page).toHaveURL(/brands\/mapei$/)
  await expect(cards).toHaveCount(12)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 })
}

test('catalogue Silpaulin gallery, waterproofing placement and sitemap',async({page,request})=>{
 const path='/products/supreme-silpaulin-construction-sheet'
 const sitemap=await (await request.get('/sitemap.xml')).text()
 expect(sitemap.split('<loc>https://www.sgpcc.in'+path+'</loc>')).toHaveLength(2)
 await page.goto('/categories/waterproofing')
 await page.getByRole('button',{name:'Filter by Supreme',exact:true}).click()
 await page.locator('article h4 a[href="'+path+'"]').click()
 const slides=page.locator('main img[aria-hidden=false]')
 await expect(slides.first()).toHaveAttribute('alt',/photo 1/)
 await page.getByRole('button',{name:'Next photo'}).click()
 await expect(slides.first()).toHaveAttribute('alt',/photo 2/)
 await page.getByRole('button',{name:'Photo thumbnail 1'}).click()
 await expect(slides.first()).toHaveAttribute('alt',/photo 1/)
 await page.goto('/products/ultratech-opc-53')
 await expect(page.getByRole('button',{name:'Next photo'})).toHaveCount(0)
})

test('catalogue search with keyboard, fuzzy matching and size filters',async({page})=>{
 await page.goto('/')
 await page.keyboard.press('/')
 const input=page.locator('dialog input')
 await input.fill('waterprofing')
 await expect(page.locator('dialog')).toContainText('Waterproofing')
 await input.fill('TMT 12mm')
 await expect(page.locator('dialog')).toContainText('Tata Tiscon')
 await input.press('ArrowDown')
 await input.press('Enter')
 await expect(page).toHaveURL(/\/products\//)
 await page.keyboard.press('Control+k')
 await input.fill('tile adhesive')
 await page.getByText('See all results →').click()
 await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/)
 await page.getByLabel('Brand',{exact:true}).selectOption({label:'Mapei'})
 await expect(page.locator('main h3').first()).toContainText('Mapei')
})

test('clients and enquiry-only brands have accurate labels', async({page})=>{
 await page.goto('/')
 await expect(page.locator('#clients img')).toHaveCount(0)
 await expect(page.locator('#partners a[href="/brands/gspl"]')).toContainText('Ask for range')
 await expect(page.locator('#partners a[href="/brands/sgpcc-group-plywood"]')).toContainText('2 products')
 await expect(page.locator('#partners')).not.toContainText(/\b0 products/)
})

test('project publication controls routes, listings and sitemap entries',async({page,request})=>{
 const sitemap=await (await request.get('/sitemap.xml')).text()
 await page.goto('/projects')
 await expect(page.locator('main h1')).toHaveCount(1)
 for(const project of projects){
  const path='/projects/'+project.slug
  const response=await request.get(path)
  expect(response.status()).toBe(project.draft?404:200)
  expect(sitemap.includes(path+'</loc>')).toBe(!project.draft)
  await expect(page.locator('main a[href="'+path+'"]')).toHaveCount(project.draft?0:1)
 }
})

test('national coverage, offices and city publication',async({page,request})=>{
 const sitemap=await (await request.get('/sitemap.xml')).text()
 await page.goto('/')
 await expect(page).toHaveTitle('Bulk Building Materials Supplier in India | SGPCC')
 const business=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>
  nodes.map(n=>JSON.parse(n.textContent!)).find(data=>data['@id']==='https://www.sgpcc.in/#business'))
 expect(business.areaServed).toEqual({'@type':'Country',name:'India'})
 expect(business.department.map(office=>office.address.addressLocality).sort()).toEqual(['Bhiwadi','Delhi','Pune'])
 for(const office of business.department){
  expect(office['@type']).toBe('LocalBusiness')
  expect(office.address.postalCode).toMatch(/^\d{6}$/)
 }
 const links=page.getByRole('navigation',{name:'We supply across India'}).locator('a')
 await expect(links).toHaveText(publishedCities.map(h=>h.name))
 await page.setViewportSize({width:375,height:812})
 for(const city of cities){
  const path='/supply/'+city.slug
  expect(sitemap.includes(path+'</loc>')).toBe(!city.draft)
  const response=await page.goto(path,{waitUntil:'domcontentloaded'})
  expect(response?.status()).toBe(city.draft?404:200)
  if(city.draft)continue
  await expect(page.locator('h1')).toHaveText('Building Materials Supplier in '+city.name)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://www.sgpcc.in'+path)
  const materialLinks=page.locator('main a[href^="/categories/"]:has(h3)')
  const expected=new Set(city.categories)
  if(city.slug==='bhiwadi')for(const slug of ['cement','ready-mix-concrete','tmt-steel','shuttering-plywood','waterproofing'])expected.add(slug)
  if(['chakan','neemrana','pune','manesar'].includes(city.slug))for(const slug of ['industrial-flooring','grouts-repair'])expected.add(slug)
  await expect(materialLinks).toHaveCount(expected.size)
  for(const slug of expected)await expect(page.locator('main a[href="/categories/'+slug+'"]:has(h3)')).toHaveCount(1)
  await expect(page.locator('main h3')).toHaveCount(expected.size+4)
  for(const slug of city.brands)await expect(page.locator('main a[href="/brands/'+slug+'"]').first()).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
 }
 expect((await request.get('/supply/unknown-hub')).status()).toBe(404)
})

test('mobile defers search, limits results and avoids continuous motion',async({page})=>{
 await page.setViewportSize({width:375,height:812})
 await page.emulateMedia({reducedMotion:'no-preference'})
 const requests:string[]=[]
 page.on('request',r=>requests.push(r.url()))
 for(const path of ['/','/brands/sika','/categories/waterproofing','/products/ultratech-opc-53']){
  await page.goto(path)
  expect(requests.some(url=>url.includes('/api/catalogue'))).toBe(false)
  expect(await page.locator('main img:not([loading=lazy]):not([src*="/partners-trimmed/"])').count()).toBeLessThanOrEqual(1)
  expect(await page.evaluate(()=>document.getAnimations().filter(a=>a.effect?.getTiming().iterations===Infinity && a.playState==='running').length)).toBe(0)
 }
 await page.goto('/search')
 expect(requests.some(url=>url.includes('/api/catalogue'))).toBe(false)
 const response=page.waitForResponse(r=>new URL(r.url()).pathname==='/api/catalogue')
 await page.getByRole('searchbox',{name:'Search catalogue'}).focus()
 expect(Object.keys((await (await response).json())[0]).sort()).toEqual(['brand','category','name','slug','thumb'])
 await expect(page.locator('main h3')).toHaveCount(12)
 await page.getByRole('button',{name:'Show more'}).click()
 await expect(page.locator('main h3')).toHaveCount(24)
})

test('brand wall and navigation share one order across filters and widths',async({page})=>{
 const hrefs=(root:string)=>page.locator(root+' a[href^="/brands/"]').evaluateAll(links=>links.map(a=>a.getAttribute('href')))
 const ordered=brands.map(b=>b.href)
 expect(brands.map(b=>b.order)).toEqual(brands.map((_,i)=>i+1))
 await page.goto('/')
 expect(await hrefs('#partners')).toEqual(ordered)
 expect(await hrefs('footer details')).toEqual(ordered)
 await page.getByRole('button',{name:'Products',exact:true}).click()
 expect(await hrefs('#desktop-services details')).toEqual(ordered)
 await page.keyboard.press('Escape')
 for(const [width,cols] of [[390,3],[768,4],[1024,5],[1280,7]]){
  await page.setViewportSize({width,height:800})
  const grid=page.locator('#partners ul')
  expect(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(cols)
  expect(await grid.locator('a').evaluateAll(tiles=>tiles.every(t=>t.clientHeight===102 && t.scrollWidth<=t.clientWidth))).toBe(true)
 }
 for(const service of allServices){
  await page.locator('#partners').getByRole('tab',{name:service.title,exact:true}).click()
  const allowed=new Set(allProducts.filter(p=>p.category===service.slug).map(p=>p.brand))
  expect(await hrefs('#partners')).toEqual(brands.filter(b=>allowed.has(b.slug)).map(b=>b.href))
 }
 await page.goto('/brands')
 expect(await hrefs('main')).toEqual(ordered)
})

for(const width of [360,768,1440]){
 test(width+'px bulk procurement pages and region forms',async({page})=>{
  await page.setViewportSize({width,height:900})
  for(const route of ['/','/industrial-supply-india','/categories/industrial-flooring','/brands/sika','/products/sika-chapdur-in','/supply/manesar',...regions.map(r=>'/supply/state/'+r.slug)]){
   await page.goto(route,{waitUntil:'domcontentloaded'})
   await expect(page.getByRole('heading',{name:'Bulk supply for projects across India',exact:true})).toHaveCount(1)
   await expect(page.locator('h1')).toHaveCount(1)
   const region=regions.find(r=>route.endsWith('/state/'+r.slug))
   if(region){
    for(const area of region.areas)await expect(page.locator('main')).toContainText(area)
    const toggle=page.locator('#bulk-quote summary')
    await toggle.focus()
    await toggle.press('Enter')
    await expect(page.getByLabel('Delivery region')).toHaveValue(region.name)
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),route).toBeLessThanOrEqual(width)
  }
 })
}
