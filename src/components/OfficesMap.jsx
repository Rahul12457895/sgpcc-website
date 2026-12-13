'use client'
import {useEffect, useRef} from 'react'
import {Map as OfficeMap, LngLatBounds, Marker, NavigationControl, Popup} from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import {directionsHref} from '@/lib/maps'

// Separate the three neighbouring NCR labels without moving their coordinates.
const markerPositions = {
  Delhi: {anchor: 'bottom-left', offset: [4, 12]},
  Gurugram: {anchor: 'right', offset: [-4, 0]},
  Bhiwadi: {anchor: 'top-left', offset: [4, 12]},
  Pune: {anchor: 'center'},
}

function englishLabels(_, style) {
  for (const layer of style.layers) {
    const field = layer.layout?.['text-field']
    if (field && JSON.stringify(field).includes('name')) {
      const name = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], '']
      // Our own markers label the offices at overview zoom levels.
      layer.layout['text-field'] = layer['source-layer'] === 'place'
        ? ['step', ['zoom'], ['match', name, ['New Delhi', ...Object.keys(markerPositions)], '', name], 8, name]
        : name
    }
  }
  return style
}

function officeMarker(office) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'group flex h-11 min-w-11 cursor-pointer items-center justify-center'
  const label = document.createElement('span')
  label.className = 'rounded-full border-2 border-white bg-[#22254E] px-2.5 py-1 text-[13px] font-bold text-white shadow-md group-hover:bg-brand-maroon'
  label.textContent = office.city
  button.append(label)
  button.setAttribute('aria-label', `${office.city} ${office.label}, approximate city location`)

  const content = document.createElement('div')
  const title = document.createElement('strong')
  title.textContent = office.head ? `${office.city} — ${office.label}` : office.title
  const link = document.createElement('a')
  link.href = directionsHref(office.address)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.className = 'font-bold text-brand-maroon underline'
  link.textContent = 'Get directions'
  content.className = 'flex flex-col pr-7 text-sm'
  content.append(title, link)

  return new Marker({element: button, ...markerPositions[office.city]})
    .setLngLat([office.lng, office.lat])
    .setPopup(new Popup({offset: 16, maxWidth: '220px'}).setDOMContent(content))
}

export default function OfficesMap({markers}) {
  const container = useRef(null)
  const notice = useRef(null)

  useEffect(() => {
    const bounds = new LngLatBounds()
    markers.forEach(({lng, lat}) => bounds.extend([lng, lat]))
    const fit = {padding: 40, maxZoom: 7, duration: 0}
    let map
    try {
      map = new OfficeMap({
        container: container.current, center: bounds.getCenter(), attributionControl: false,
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
    const fitOffices = () => map.fitBounds(bounds, fit)
    fitOffices()
    map.on('resize', fitOffices)
    return () => {
      pins.forEach(pin => pin.remove())
      map.remove()
    }
  }, [markers])

  return <>
    <div ref={container} className="h-full w-full overflow-hidden rounded-2xl border border-brand-border bg-[#EFF3F8]" role="region" aria-label="Overview map of office cities"/>
    <p hidden ref={notice} role="status" className="absolute inset-x-4 bottom-6 rounded-xl bg-white p-3 text-sm text-slate-copy shadow">
      The overview map could not load. Use Get directions on an office card to open Google Maps.
    </p>
  </>
}
