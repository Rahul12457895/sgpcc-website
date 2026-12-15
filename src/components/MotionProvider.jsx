'use client'

import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

// CSS loops start paused, including during server rendering.
export default function MotionProvider({children}) {
  const path = usePathname()
  useEffect(() => {
    const visible = new Set()
    function update() {
      for (const node of visible) node.toggleAttribute('data-playing', !document.hidden)
    }
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) visible.add(target)
        else {
          visible.delete(target)
          target.removeAttribute('data-playing')
        }
      }
      update()
    })
    document.querySelectorAll('[data-loop]').forEach(node => observer.observe(node))
    document.addEventListener('visibilitychange', update)
    return () => {
      document.removeEventListener('visibilitychange', update)
      observer.disconnect()
      visible.forEach(node => node.removeAttribute('data-playing'))
    }
  }, [path])
  return children
}
