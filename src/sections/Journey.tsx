import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import { journey } from '../data/portfolio'
import { prefersReduced } from '../hooks/useEnv'
gsap.registerPlugin(ScrollTrigger)
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.jline', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section id="journey" className="sec">
      <Heading eyebrow="Journey" title="Where I am, and where I'm heading." />
      <div ref={ref} className="relative ml-3 border-l border-white/10 pl-8 md:ml-6 md:pl-12">
        <div className="jline absolute -left-px top-0 h-full w-px bg-gradient-to-b from-blue-400 via-violet-400 to-cyan-300" />
        <ol className="space-y-12">
          {journey.map(j => (
            <li key={j.title} className="relative">
              <span className="absolute -left-[2.45rem] top-1.5 h-3 w-3 rounded-full bg-[#07080d] ring-2 ring-violet-400 md:-left-[3.45rem]" />
              <Reveal><h3 className="font-display text-xl font-semibold">{j.title}</h3><p className="mt-2 max-w-xl text-zinc-400">{j.text}</p></Reveal>
            </li>))}
        </ol>
      </div>
    </section>)
}
