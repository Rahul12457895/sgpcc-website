'use client'

import {useEffect, useRef} from 'react'
import {usePlayback} from '@/lib/usePlayback'

// Enhance the existing swipe links in place so the first image never remounts.
export default function OrbitController({stage,ring,paused,count,onFront}) {
  const active=usePlayback(stage)
  const angle=useRef(0)
  useEffect(()=>{
    const el=stage.current
    const track=ring.current
    const cards=Array.from(track.children)
    const step=360/count
    let drag, moved, frame, last, previous
    function draw(){
      track.style.setProperty('--spin',angle.current+'deg')
      const front=((Math.round(-angle.current/step)%count)+count)%count
      if(front!==previous){previous=front;onFront(front)}
      cards.forEach((card,i)=>{
        const radians=(angle.current+i*step)*Math.PI/180
        const depth=Math.cos(radians)
        card.style.setProperty('--tilt',Math.sin(radians)*27+'deg')
        card.style.setProperty('--scale',.9+.25*depth)
        card.style.setProperty('--light',.71+.29*depth)
      })
    }
    function tick(time){
      angle.current-=Math.min(64,time-(last??time))*.008
      last=time
      draw()
      frame=requestAnimationFrame(tick)
    }
    function resume(){
      cancelAnimationFrame(frame)
      last=null
      if(active && !paused && !drag && count>1 && !el.matches(':hover,:focus-within'))
        frame=requestAnimationFrame(tick)
    }
    function advance({detail:delta}){
      angle.current=(Math.round(angle.current/step)-delta)*step
      draw()
    }
    const events=new AbortController()
    function on(type,fn,capture=false){
      el.addEventListener(type,fn,{capture,signal:events.signal})
    }
    on('orbit-step',advance)
    on('pointerenter',resume)
    on('pointerleave',()=>{
      el.style.removeProperty('--pan')
      el.style.removeProperty('--pitch')
      resume()
    })
    on('focusin',e=>{
      const i=cards.indexOf(e.target)
      if(i>=0 && e.target.matches(':focus-visible')){
        angle.current=-i*step
        draw()
      }
      resume()
    })
    on('focusout',()=>queueMicrotask(()=>{if(!events.signal.aborted)resume()}))
    on('pointerdown',e=>{
      moved=false
      if(e.button!==0 || !track.contains(e.target))return
      e.target.setPointerCapture(e.pointerId)
      drag={start:e.clientX,angle:angle.current}
      resume()
    })
    on('pointermove',e=>{
      const rect=el.getBoundingClientRect()
      const tilt=f=>Math.max(-6,Math.min(6,(f-.5)*12))+'deg'
      el.style.setProperty('--pan',tilt((e.clientX-rect.left)/rect.width))
      el.style.setProperty('--pitch',tilt(1-(e.clientY-rect.top)/rect.height))
      if(!drag)return
      const dx=e.clientX-drag.start
      if(Math.abs(dx)>5)moved=true
      if(moved){angle.current=drag.angle+dx*.35;draw()}
    })
    on('lostpointercapture',()=>{drag=null;resume()})
    on('click',e=>{if(moved && e.detail && track.contains(e.target)){e.preventDefault();e.stopPropagation()}},true)
    draw()
    resume()
    return ()=>{
      cancelAnimationFrame(frame)
      events.abort()
    }
  },[active,paused,stage,ring,count,onFront])
  return null
}
