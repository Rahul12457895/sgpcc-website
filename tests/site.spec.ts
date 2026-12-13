import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {allServices} from '../src/lib/services'
import {serviceAreas} from '../src/content/service-areas'

declare global { interface Window { __opened: string[] } }

const routes=['/',...allServices.map(s=>s.href),...serviceAreas.map(a=>`/locations/${a.slug}`)]
const templates=['/','/epoxy-pu-uncrete-flooring','/services/cement-rmc-wall-finishes','/locations/bhiwadi']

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
   await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content',`https://www.sgpcc.in${service?.image??'/og-image.png'}`)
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
    await expect(page.locator('header a').filter({hasText:'Request quote'})).toHaveAttribute('href','#quote')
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
 await page.locator('h1').click();await expect(panel).toHaveCount(0)
 await toggle.focus();await page.keyboard.press('Enter');await expect(panel).toBeVisible()
 await page.keyboard.press('Escape');await expect(panel).toHaveCount(0);await expect(toggle).toBeFocused()
 await toggle.click();await page.getByRole('link',{name:'Brands',exact:true}).focus();await expect(panel).toHaveCount(0)
 await toggle.click();await panel.getByRole('link',{name:'All building materials',exact:true}).click();await expect(panel).toHaveCount(0)
})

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
   await page.locator('#mobile-services').getByRole('link',{name:'TMT Steel & RCC Accessories',exact:true}).click()
   await expect(page).toHaveURL(/\/services\/tmt-steel-rcc-accessories$/)
   await expect(nav).toHaveCount(0)
  }else{
   await page.getByRole('button',{name:'Products',exact:true}).click()
   const bounds=await page.locator('#desktop-services').boundingBox()
   expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(width)
  }
  await page.setViewportSize({width:width<1024?1440:390,height:700})
  await expect(page.locator('#mobile-nav')).toHaveCount(0);await expect(page.locator('#desktop-services')).toHaveCount(0)
 })
}

test('quotation validates fields, prepares a draft and refreshes after edits',async({page})=>{
 await page.goto('/services/cement-rmc#quote')
 await page.evaluate(()=>{window.__opened=[];window.open=url=>{window.__opened.push(url);return null}})
 const form=page.getByRole('form',{name:'Project quotation enquiry'})
 await expect(form.getByRole('combobox',{name:/^Service/})).toHaveValue('cement-rmc-wall-finishes')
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
 expect(new URL(href).searchParams.get('text')).toContain('Service: Cement, RMC & Wall Finishes')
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
  await expect.poll(()=>card.locator('img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0)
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
  await expect(page.getByText(service.shortDescription,{exact:true})).toBeVisible()
  await expect(page.locator('#quote select')).toHaveValue(service.slug)
 }
})

test('homepage quote validates and prepares a multi-material WhatsApp draft',async({page})=>{
 await page.goto('/#quote')
 await page.evaluate(()=>{window.__opened=[];window.open=url=>{window.__opened.push(url);return null}})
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
