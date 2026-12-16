import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import gsap from 'gsap'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import { stats } from '../data/portfolio'
import { prefersReduced } from '../hooks/useEnv'
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null), inView = useInView(ref, { once: true }), [v, setV] = useState(prefersReduced() ? to : 0)
  useEffect(() => {
    if (!inView || prefersReduced()) return
    const o = { n: 0 }; const t = gsap.to(o, { n: to, duration: 1.2, ease: 'power2.out', onUpdate: () => setV(Math.round(o.n)) })
    return () => { t.kill() }
  }, [inView, to])
  return <span ref={ref}>{v}</span>
}
export default function Stats() {
  return (
    <section id="stats" className="sec !pt-0">
      <Heading eyebrow="At a glance" title="The numbers I can stand behind." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07}>
            <div className="glass h-full rounded-2xl p-6">
              <div className="font-display text-4xl font-semibold grad-text">{s.value === null ? '—' : <Count to={s.value} />}</div>
              <div className="mt-3 text-sm text-zinc-200">{s.label}</div>
              <div className="mt-1 text-xs text-zinc-500">{s.note}</div>
            </div>
          </Reveal>))}
      </div>
    </section>)
}
