import { useEffect, useRef } from 'react'
import { isCoarse, prefersReduced } from '../hooks/useEnv'
interface P { x: number; y: number; vx: number; vy: number; r: number; d: number; big: boolean; rot: number }
export default function Background() {
  const cv = useRef<HTMLCanvasElement>(null), glow = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const c = cv.current!, ctx = c.getContext('2d')!
    const coarse = isCoarse(), still = prefersReduced(), dpr = Math.min(devicePixelRatio, 1.5)
    let w = 0, h = 0, raf = 0
    const m = { x: -999, y: -999, gx: 0, gy: 0 }
    const ps: P[] = Array.from({ length: coarse ? 30 : 70 }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, r: Math.random() * 1.3 + 0.5, d: Math.random() * 0.8 + 0.2, big: i < (coarse ? 3 : 6), rot: Math.random() * 3 }))
    let init = false
    const resize = () => {
      w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ps.forEach(p => { if (!init) { p.x *= w; p.y *= h } else { p.x = Math.min(p.x, w); p.y = Math.min(p.y, h) } }); init = true
    }
    const mv = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const px = (m.x - w / 2) * 0.01, py = (m.y - h / 2) * 0.01
      for (const p of ps) {
        if (!still) {
          const dx = p.x - m.x, dy = p.y - m.y, dist = Math.hypot(dx, dy) || 1
          if (dist < 150) { const f = (150 - dist) / 150; p.vx += (dx / dist) * f * 1.1; p.vy += (dy / dist) * f * 1.1 }
          p.vx *= 0.92; p.vy *= 0.92
          p.x += p.vx + 0.08 * p.d; p.y += p.vy - 0.12 * p.d; p.rot += 0.003
          if (p.x > w + 30) p.x = -30; if (p.y < -30) p.y = h + 30
        }
        const X = p.x + px * p.d * 6, Y = p.y + py * p.d * 6
        if (p.big) { ctx.save(); ctx.translate(X, Y); ctx.rotate(p.rot); const s = 10 + p.d * 14; ctx.strokeStyle = 'rgba(139,120,255,.22)'; ctx.strokeRect(-s / 2, -s / 2, s, s); ctx.restore() }
        else { ctx.fillStyle = `hsla(${190 + p.d * 160},95%,75%,${0.35 + p.d * 0.5})`; ctx.beginPath(); ctx.arc(X, Y, p.r, 0, 6.283); ctx.fill() }
      }
      m.gx += (m.x - m.gx) * 0.12; m.gy += (m.y - m.gy) * 0.12
      if (glow.current) glow.current.style.transform = `translate(${m.gx - 250}px,${m.gy - 250}px)`
      raf = requestAnimationFrame(draw)
    }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw) }
    resize(); addEventListener('resize', resize); addEventListener('pointermove', mv, { passive: true }); document.addEventListener('visibilitychange', vis); raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', mv); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090618]">
      {[['#6d28d9','-20%','-10%'],['#db2777','35%','60%'],['#0891b2','65%','-15%']].map(([c,t,l],i)=><div key={c} className="aurora" style={{ background:c, top:t, left:l, animationDelay:`${-i*6}s` }} />)}
      <div className="grid-bg absolute inset-0" />
      <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      <div ref={glow} className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full opacity-70" style={{ background: 'radial-gradient(circle,rgba(91,124,255,.16),rgba(139,92,246,.06) 45%,transparent 70%)', willChange: 'transform' }} />
    </div>
  )
}
