'use client'

import {useEffect, useRef, useState, useSyncExternalStore} from 'react'
import Link from 'next/link'
import {SizeRange, SizeEnquiry} from '@/components/ProductSizes'
import {ArrowLeft, ArrowRight, ChevronDown, Pause, Play} from 'lucide-react'
import {AnimatePresence, motion, useIsPresent, useSpring} from 'motion/react'
import {FaWhatsapp} from 'react-icons/fa'
import {whatsappHref} from '@/content/site.config'
import Image from 'next/image'
import s from './catalogue.module.css'

const spring = {stiffness:190, damping:26}
const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeMotion(notify) {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

// Keep the initial Motion transforms identical on the server and during hydration.
function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false)
}

function Tilt({children, limit=12, className}) {
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  function move(e) {
    if (e.pointerType !== 'mouse' || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const angle = n => Math.max(-1, Math.min(1, 2*n-1)) * limit
    rotateX.set(-angle((e.clientY-rect.top)/rect.height))
    rotateY.set(angle((e.clientX-rect.left)/rect.width))
  }
  function reset() {
    rotateX.set(0)
    rotateY.set(0)
  }
  return <div className={className} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
    <motion.div className={s.tilt} style={{transformPerspective:1000, rotateX, rotateY}}>
      {children}
    </motion.div>
  </div>
}

function Art({product, sizes, priority=false, decorative=false, fallback}) {
  const [failed, setFailed] = useState(false)
  if (failed && fallback) return <div className="absolute inset-0 overflow-hidden rounded-full">{fallback}</div>
  const alt = decorative ? '' : product.name + ' – supplied by SGPCC'
  return <Image fill src={product.image} alt={alt} priority={priority} sizes={sizes}
    className={product.imageFit === 'cover' ? 'pointer-events-none object-cover' : 'pointer-events-none object-contain'} draggable={false} onError={fallback ? ()=>setFailed(true) : undefined}/>
}

export function Presentation({items, mode, children, fallback}) {
  const target = mode === 'brand' ? '#featured-products' : mode === 'category' ? '#brand-filter' : '#product-range'
  // Autoplay stays independent of the visitor's selection in the detailed viewer.
  const [selected, setSelected] = useState(0)
  if (!items.length) return <section className={s.hero}>
    <div className={`container-responsive ${s.layout} ${fallback ? '' : s.enquiryOnly}`}>
      {children}
      {fallback && <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white">{fallback}</div>}
    </div>
  </section>
  return <>
    <section className={s.hero}>
      <div className={`container-responsive ${s.layout}`}>
        {children}
        <RingCarousel items={items} mode={mode} fallback={fallback} onSelect={setSelected}/>
      </div>
      <a className={s.explore} href={target}>{mode === 'product' ? 'Explore the range' : 'Explore products'} <ChevronDown aria-hidden size={17}/></a>
    </section>
    {mode === 'brand' && <Showcase items={items} index={selected} setIndex={setSelected}/>}
  </>
}

function RingCarousel({items, mode, onSelect, fallback}) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()
  const product = items[index]
  const brand = product.partner
  const category = mode === 'category'
  const href = category ? product.href : mode === 'brand' ? '#featured-products' : brand.href
  const count = items.length

  useEffect(() => {
    if (count < 2 || hovered || paused || focused) return
    const timer = setTimeout(() => setIndex((index + 1) % count), reduced ? 5000 : 3500)
    return () => clearTimeout(timer)
  }, [count, index, hovered, paused, focused, reduced])

  return <div className={s.rotator} role="group" aria-label={category ? 'Category products' : 'Brand products'} aria-roledescription="carousel">
    <div className={s.stage}
      onPointerEnter={e=>{if (e.pointerType==='mouse') setHovered(true)}}
      onPointerLeave={()=>setHovered(false)}>
      <div className={s.innerRing}/>
      <div className={s.outerRing} aria-hidden="true"><i/><i/><i/><i/></div>
      <div className={s.disc}/>
      <div className={s.shadow}/>
      <Link className={s.openProduct} href={href} prefetch={false} aria-label={mode === 'product' ? 'View ' + brand.name : 'View ' + product.name}
        onFocus={e=>setFocused(e.currentTarget.matches(':focus-visible'))} onBlur={()=>setFocused(false)}
        onClick={()=>onSelect(index)}>
        <Tilt className={s.heroTilt}>
          <div className={s.flight}>
            <AnimatePresence initial={false}>
              <motion.div key={product.slug} className={s.turn} aria-hidden="true"
                initial={reduced ? {opacity:0} : {opacity:0, rotateY:-60, x:'15%', scale:.87}}
                animate={{opacity:1, rotateY:0, x:'0%', scale:1}}
                exit={reduced ? {opacity:0} : {opacity:0, rotateY:60, x:'-15%', scale:.87}}
                transition={reduced ? {duration:.35} : {type:'spring', stiffness:105, damping:19, opacity:{duration:.32}}}>
                <div className={s.float} data-product={product.slug}>
                  <Art product={product} fallback={fallback} priority={index===0} sizes="(min-width:1024px) 460px, 280px"/>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tilt>
      </Link>
    </div>
    <div className={s.caption} aria-live={paused ? 'polite' : 'off'}>
      <AnimatePresence initial={false}>
        <motion.div key={product.slug} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.28}}>
          {category ? <strong><span className={s.captionBrand}>{brand.name}</span> · {product.name}</strong>
            : <><span>{product.group}</span><strong>{product.name}</strong></>}
        </motion.div>
      </AnimatePresence>
    </div>
    {count>1 && <div className={s.controls}>
      <div className={s.dots}>
        {items.map((item,i)=><button key={item.slug} aria-label={'Show ' + item.name} title={item.name}
          aria-pressed={i===index} onClick={()=>setIndex(i)}/>)}
      </div>
      <button className={s.pause} aria-label={paused ? 'Play product carousel' : 'Pause product carousel'}
        onClick={()=>setPaused(value=>!value)}>
        {paused ? <Play size={13}/> : <Pause size={13}/>}
      </button>
    </div>}
  </div>
}

function Quote({product, featured=false}) {
  const name = product.quoteName ?? product.name
  return <a className={featured ? 'btn-primary' : s.quote}
    aria-label={featured ? undefined : 'Get quote for ' + product.name}
    target="_blank" rel="noopener noreferrer" href={whatsappHref('Hi SGPCC, I need a quote for ' + name + '.')}>
    <FaWhatsapp size={19} aria-hidden="true"/>{featured ? 'Get quote for this product' : 'Get quote'}
  </a>
}

export function Uses({uses}) {
  if (!uses.length) return null
  return <div className="mt-5">
    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">Typical uses</p>
    <ul className="flex flex-wrap gap-1.5">
      {uses.map(use => <li key={use} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{use}</li>)}
    </ul>
  </div>
}

function ProductLink({product, children}) {
  return <Link href={product.href} className="hover:underline">{children}</Link>
}

function ProductDetails({current}) {
  const present = useIsPresent()
  return <motion.div inert={!present} aria-hidden={!present} className="col-start-1 row-start-1 self-center"
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0, pointerEvents:'none'}} transition={{duration:.2}}>
    <p className="type-overline text-brand-maroon">{current.group}</p>
    <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"><ProductLink product={current}>{current.name}</ProductLink></h2>
    <SizeRange product={current}/>
    <p className="mt-4 leading-7 text-[#46546C]">{current.description}</p>
    <Uses uses={current.uses}/>
    <div className="mt-7 flex flex-wrap items-baseline gap-x-3"><Quote product={current} featured/><SizeEnquiry product={current}/></div>
  </motion.div>
}

function Showcase({items, index, setIndex}) {
  const start = useRef(null)
  const strip = useRef(null)
  const reduced = useReducedMotion()
  const count = items.length
  const current = items[index]
  const wrap = i => (i + count) % count
  function select(i) {
    const next = wrap(i)
    setIndex(next)
  }
  useEffect(() => {
    const row = strip.current
    if (!row) return
    const thumb = row.children[index]
    row.scrollTo({left:thumb.offsetLeft - (row.clientWidth-thumb.offsetWidth)/2, behavior: reduced ? 'instant' : 'smooth'})
  }, [index, reduced])
  function keyDown(e) {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    const next = wrap(index + (e.key === 'ArrowRight' ? 1 : -1))
    select(next)
    if (strip.current?.contains(e.target)) strip.current.children[next].focus({preventScroll:true})
  }
  function swipe(e) {
    const touch = e.changedTouches[0]
    if (!start.current) return
    const dx = touch.clientX-start.current.clientX
    const dy = touch.clientY-start.current.clientY
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) select(index + (dx<0 ? 1 : -1))
    start.current = null
  }
  return <section id="featured-products" aria-label="Featured products" aria-roledescription="carousel" tabIndex={0} onKeyDown={keyDown}
    className="border-b border-brand-border bg-white py-12 text-ink sm:py-16">
    <div className="container-responsive">
      <div className="grid items-center gap-7 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <div className={s.viewer} onTouchStart={e=>{start.current=e.touches[0]}} onTouchEnd={swipe}>
            <AnimatePresence initial={false}>{items.map((item,i) => {
              const side = i===index ? 0 : i===wrap(index-1) ? -1 : i===wrap(index+1) ? 1 : null
              if (side===null) return null
              return <motion.div key={item.slug} className={s.slide}
                initial={reduced ? false : {opacity:0, x:(side || 1)*67+'%', rotateY:-(side || 1)*35, scale:.72}}
                style={{zIndex:side ? 1 : 2}}
                animate={{x:side*67+'%', rotateY:reduced ? 0 : -side*35, scale:side ? .72 : 1, opacity:side ? .48 : 1}}
                transition={reduced ? {duration:0} : {type:'spring', ...spring}}>
                {side!==0 && <button tabIndex={-1} aria-label={'Preview ' + item.name} className="absolute inset-0 z-10 cursor-pointer" onClick={()=>select(i)}/>}
                <Tilt className={s.frame} limit={side ? 0 : 12}>
                  <div className={s.photo} aria-hidden={!!side}>
                    <Art product={item} decorative={!!side} sizes="(min-width:768px) 360px, 55vw"/>
                  </div>
                </Tilt>
              </motion.div>
            })}</AnimatePresence>
          </div>
          {count>1 && <div className="mt-3 flex items-center justify-center gap-6">
            <button className={s.arrow} aria-label="Previous product" onClick={()=>select(index-1)}><ArrowLeft size={19}/></button>
            <span className="text-sm font-bold tabular-nums">{String(index+1).padStart(2,'0')} <span className="mx-1 text-slate-400">/</span> {count}</span>
            <button className={s.arrow} aria-label="Next product" onClick={()=>select(index+1)}><ArrowRight size={19}/></button>
          </div>}
        </div>
        <div className="grid" aria-live="polite" aria-atomic="true">
          <AnimatePresence initial={false}>
            <ProductDetails key={current.slug} current={current}/>
          </AnimatePresence>
        </div>
      </div>
      {count>1 && <div ref={strip} className={s.strip} role="group" aria-label="Select a product">
        {items.map((item,i)=><button key={item.slug} onClick={()=>select(i)} aria-pressed={index===i} aria-label={item.name} title={item.name}>
          <Art product={item} decorative sizes="70px"/>
        </button>)}
      </div>}
    </div>
  </section>
}

export function ProductCard({item, i, Heading='h3'}) {
  const reduced = useReducedMotion()
  return <motion.article initial={{opacity:0, y:reduced ? 0 : 22}}
    whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px 60px'}}
    transition={{duration:.38,delay:reduced ? 0 : (i%3)*.09}}>
    <Tilt limit={8} className={s.card}>
      <ProductLink product={item}><div className={s.cardArt} data-fit={item.imageFit ?? item.cardFit}>
        <Art product={item} sizes="(min-width:1280px) 390px, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"/>
      </div></ProductLink>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-xl font-extrabold leading-tight text-ink"><ProductLink product={item}>{item.name}</ProductLink></Heading>
        <SizeRange product={item}/>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#46546C]" title={item.description}>{item.description}</p>
        <Uses uses={item.uses}/>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2 pt-5"><Quote product={item}/><SizeEnquiry product={item}/></div>
      </div>
    </Tilt>
  </motion.article>
}

export function Cards({items, headingLevel}) {
  return <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item,i) => <ProductCard key={item.slug} item={item} i={i} Heading={headingLevel}/>)}
  </div>
}

const previewCount = 12

// Combine related technical types for browsing, preserving the specific type on each record.
const typeGroups = [
  [/tile adhesive/i, 'Tile adhesive'],
  [/adhesive|bonding|sbr/i, 'Adhesive & bonding'],
  [/cleaner|haze remover/i, 'Cleaner'],
  [/sealer|enhancer|protector/i, 'Surface care'],
  [/grout/i, 'Grout'],
  [/admixture|silica fume|retarder|expanding agent|cement additive/i, 'Admixture'],
  [/waterproof|membrane|bituminous|waterbar|sealing tapes|leak repair/i, 'Waterproofing'],
  [/sealant|joint|foam/i, 'Joints & sealants'],
  [/floor|screed|levelling/i, 'Flooring'],
  [/repair|injection|structural|rebar|rust|rapid-setting/i, 'Repair'],
  [/primer|curing/i, 'Primers & curing'],
]

function filterType({type, group}) {
  return typeGroups.find(([pattern]) => pattern.test(type || group))?.[1] ?? group
}

export function ProductGrid({items}) {
  const [active, setActive] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const large = items.length > previewCount
  const types = large ? [...new Set(items.map(filterType))] : []
  const matches = active === 'All' ? items : items.filter(item => filterType(item) === active)
  const visible = expanded ? matches : matches.slice(0, previewCount)

  return <section aria-labelledby="catalogue-title">
    <h2 id="catalogue-title" className="scroll-mt-24 text-3xl font-extrabold text-ink sm:text-4xl">All products</h2>
    {large && <div role="group" aria-label="Filter by product type" className="mt-6 flex flex-wrap gap-2">
      {['All', ...types].map(type => <button key={type} type="button" aria-pressed={active === type}
        onClick={() => {setActive(type); setExpanded(false)}}
        className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${active === type
          ? 'border-brand-maroon bg-brand-maroon text-white'
          : 'border-brand-border bg-white text-ink hover:border-brand-maroon'}`}>
        {type}
      </button>)}
    </div>}
    {large && <p className="mt-4 text-sm text-slate-600" role="status">Showing {visible.length} of {matches.length} products</p>}
    {Object.entries(Object.groupBy(visible, large ? filterType : item=>item.group)).map(([group, entries])=>
      <div key={group} className="mt-9">
        <h3 className="mb-5 flex items-center gap-3 text-xl font-extrabold text-ink after:h-px after:flex-1 after:bg-brand-border sm:text-2xl">{group}</h3>
        <Cards items={entries}/>
      </div>)}
    {visible.length < matches.length && <div className="mt-8 text-center">
      <button type="button" onClick={() => setExpanded(true)}
        className="min-h-12 rounded-xl bg-brand-yellow px-7 font-extrabold text-ink hover:brightness-95">Show all</button>
    </div>}
  </section>
}
