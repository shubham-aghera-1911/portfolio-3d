import { motion } from 'motion/react'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { skillGroups } from '../data/portfolio'
export default function Skills() {
  let n = 0
  return (
    <section id="skills" className="sec">
      <Heading eyebrow="Skills" title="The tools I build with." />
      <div className="space-y-10">
        {skillGroups.map(g => (
          <div key={g.label}>
            <motion.h3 initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-4 flex items-center gap-3 text-sm text-zinc-400"><span className="h-px w-8 bg-gradient-to-r from-blue-400 to-transparent" />{g.label}</motion.h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {g.items.map(s => (
                <Reveal key={s.name} delay={(n++ % 4) * 0.06}>
                  <div className="group relative" style={{ animation: `float ${5 + (n % 3)}s ease-in-out ${n * 0.4}s infinite` }}>
                    <Tilt className="glass rounded-2xl p-5" max={22}>
                      <div className="font-display text-lg font-semibold">{s.name}</div>
                      <div className="mt-1 text-xs text-zinc-500">{g.label}</div>
                    </Tilt>
                    <span role="tooltip" className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 opacity-0 ring-1 ring-white/10 transition-opacity group-hover:opacity-100">{s.used ? `Used in ${s.used}` : 'Part of my toolkit'}</span>
                  </div>
                </Reveal>))}
            </div>
          </div>))}
      </div>
      <Reveal className="mt-12 text-sm text-zinc-500">Currently learning: advanced web development, DSA and full-stack development.</Reveal>
    </section>)
}
