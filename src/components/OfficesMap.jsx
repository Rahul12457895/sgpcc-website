'use client'
import {useEffect, useRef} from 'react'
import {Map as OfficeMap, LngLatBounds, Marker, NavigationControl, Popup} from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import {directionsHref} from '@/lib/maps'

// Separate the three neighbouring NCR labels without moving their coordinates.
const anchors = {Delhi: 'bottom-left', Gurugram: 'right', Bhiwadi: 'top-left', Pune: 'bottom-left'}

function englishLabels(_, style) {
  for (const layer of style.layers) {
    const field = layer.layout?.['text-field']
    if (field && JSON.stringify(field).includes('name')) {
      layer.layout['text-field'] = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], '']
    }
  }
  return style
}

function officeMarker(office) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'cursor-pointer rounded-full border-2 border-white bg-[#22254E] px-2.5 py-1 text-xs font-bold text-white shadow-md hover:bg-brand-maroon'
  button.textContent = office.city
  button.setAttribute('aria-label', `${office.city} ${office.label}, approximate city location`)

  const content = document.createElement('div')
  const title = document.createElement('strong')
  title.textContent = office.title
  const address = document.createElement('p')
  address.textContent = office.address
  const link = document.createElement('a')
  link.href = directionsHref(office.address)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.className = 'font-bold text-brand-maroon underline'
  link.textContent = 'Get directions'
  content.append(title, address, link)

  return new Marker({element: button, anchor: anchors[office.city]})
    .setLngLat([office.lng, office.lat])
    .setPopup(new Popup({offset: 16, maxWidth: '220px'}).setDOMContent(content))
}

export default function OfficesMap({markers}) {
  const container = useRef(null)
  const notice = useRef(null)

  useEffect(() => {
    const bounds = new LngLatBounds()
    markers.forEach(({lng, lat}) => bounds.extend([lng, lat]))
    const fit = () => ({
      padding: container.current.clientWidth < 640
        ? {top: 44, bottom: 60, left: 58, right: 58}
        : {top: 34, bottom: 26, left: 68, right: 68},
      maxZoom: 9,
    })
    let map
    try {
      map = new OfficeMap({
        container: container.current, bounds, fitBoundsOptions: fit(),
        scrollZoom: false, dragRotate: false, pitchWithRotate: false, maxZoom: 15,
      })
    } catch {
      notice.current.hidden = false
      return
    }
    map.on('error', () => {
      if (!map.getStyle()?.sources?.openmaptiles) notice.current.hidden = false
    })
    map.setStyle('https://tiles.openfreemap.org/styles/bright', {transformStyle: englishLabels})
    map.addControl(new NavigationControl({showCompass: false}))
    map.once('click', () => map.scrollZoom.enable())
    const pins = markers.map(office => officeMarker(office).addTo(map))
    map.on('resize', () => map.fitBounds(bounds, {...fit(), duration: 0}))
    return () => {
      pins.forEach(pin => pin.remove())
      map.remove()
    }
  }, [markers])

  return <>
    <div ref={container} className="h-full w-full" role="region" aria-label="Overview map of office cities"/>
    <p hidden ref={notice} role="status" className="absolute inset-x-4 bottom-6 rounded-xl bg-white p-3 text-sm text-slate-copy shadow">
      The overview map could not load. Use Get directions on an office card to open Google Maps.
    </p>
  </>
}
