'use client'

import {useEffect, useState} from 'react'

export const motionMedia = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

// Only run a loop while its element is on screen and the browser tab is active.
export function usePlayback(ref, query = motionMedia) {
  const [active, setActive] = useState(false)
  useEffect(() => {
    const media = matchMedia(query)
    let visible = false
    function update() {
      setActive(visible && !document.hidden && media.matches)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(ref.current)
    document.addEventListener('visibilitychange', update)
    media.addEventListener('change', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      media.removeEventListener('change', update)
    }
  }, [ref, query])
  return active
}
