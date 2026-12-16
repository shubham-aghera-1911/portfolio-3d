import { useEffect, useRef } from 'react'
import { isCoarse } from '../hooks/useEnv'
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (isCoarse()) return
    document.documentElement.classList.add('no-cursor')
    let x = -100, y = -100, rx = -100, ry = -100, s = 1, hover = false, raf = 0
    const mv = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      hover = !!(e.target as Element | null)?.closest?.('a,button,input,textarea,[data-hover]')
      if (dot.current) dot.current.style.opacity = ring.current!.style.opacity = '1'
    }
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16; s += ((hover ? 1.9 : 1) - s) * 0.15
      if (dot.current && ring.current) {
        dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${hover ? 0.5 : 1})`
        ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${s})`
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', mv); raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf); document.documentElement.classList.remove('no-cursor') }
  }, [])
  return (<>
    <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-white opacity-0" />
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[99] h-9 w-9 rounded-full border border-white/30 opacity-0" />
  </>)
}
