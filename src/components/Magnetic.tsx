import { useRef, type ReactNode } from 'react'
import { isCoarse, prefersReduced } from '../hooks/useEnv'
export default function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || isCoarse() || prefersReduced()) return
    const r = el.getBoundingClientRect()
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px,${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  return <div ref={ref} className="inline-block transition-transform duration-200 ease-out" onPointerMove={move} onPointerLeave={() => { if (ref.current) ref.current.style.transform = '' }}>{children}</div>
}
