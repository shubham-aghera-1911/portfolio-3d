import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Download, Mail } from 'lucide-react'
import ErrorBoundary from '../components/ErrorBoundary'
import Magnetic from '../components/Magnetic'
import Tilt from '../components/Tilt'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/portfolio'
import { prefersReduced } from '../hooks/useEnv'
const HeroScene = lazy(() => import('../scenes/HeroScene'))
const Orb = () => <div className="h-40 w-40 animate-pulse rounded-full bg-gradient-to-br from-blue-500/30 to-violet-500/10 blur-xl" />
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
export default function Hero() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.hw', { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.1, delay: 1.3 })
      gsap.from('.hf', { opacity: 0, y: 18, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 1.7 })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className={`absolute inset-0 ${profile.photo ? 'opacity-45' : 'opacity-80'} md:left-[20%]`} aria-hidden>
        <ErrorBoundary fallback={<div className="flex h-full items-center justify-center"><Orb /></div>}>
          <Suspense fallback={<div className="flex h-full items-center justify-center"><Orb /></div>}><HeroScene /></Suspense>
        </ErrorBoundary>
      </div>
      <div className="floor" aria-hidden />
      <div className="sec relative z-10 grid w-full items-center gap-12 !py-28 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="hf glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" style={{ animation: 'pulse-dot 1.8s infinite' }} />{profile.status}
          </p>
          <h2 className="hf font-display mb-4 text-sm tracking-[0.35em] text-zinc-400">SHUBHAM AGHERA</h2>
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {['Building', 'Digital'].map(w => <span key={w} className="mr-[.25em] inline-block overflow-hidden align-bottom"><span className="hw inline-block">{w}</span></span>)}
            <br /><span className="inline-block overflow-hidden align-bottom"><span className="hw grad-text inline-block pb-2">Experiences.</span></span>
          </h1>
          <p className="hf mt-6 max-w-md text-lg text-zinc-300">B.Tech Computer Science student at SVNIT Surat.</p>
          <p className="hf mt-2 max-w-md text-zinc-400">I build full-stack web apps and enjoy problem solving and turning ideas into practical projects.</p>
          <div className="hf mt-9 flex flex-wrap items-center gap-3">
            <Magnetic><button className="btn btn-primary" onClick={() => go('projects')}>View Projects</button></Magnetic>
            <Magnetic><button className="btn btn-ghost" onClick={() => go('contact')}><Mail size={16} /> Contact Me</button></Magnetic>
            <Magnetic>{profile.resume
              ? <a className="btn btn-ghost" href={profile.resume} download><Download size={16} /> Download Resume</a>
              : <span className="btn btn-ghost cursor-not-allowed opacity-50" title="Add your PDF to /public and set profile.resume in src/data/portfolio.ts"><Download size={16} /> Download Resume</span>}</Magnetic>
          </div>
          <div className="hf mt-8 flex gap-4 text-zinc-400">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-white"><GithubIcon size={22} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white"><LinkedinIcon size={22} /></a>
          </div>
        </div>
        {profile.photo && (
          <div className="hf mx-auto w-full max-w-xs md:max-w-sm"><div className="portrait">
            <Tilt className="rounded-[2rem] bg-gradient-to-b from-blue-500/30 to-violet-500/20 p-1.5 shadow-[0_0_80px_-20px_#4f6bff]" max={16}>
              <img src={profile.photo} alt="Portrait of Shubham Aghera" width={880} height={963} fetchPriority="high" className="aspect-[4/5] w-full rounded-[1.7rem] object-cover object-top" />
            </Tilt>
          </div></div>)}
      </div>
      <span aria-hidden className="absolute bottom-6 left-1/2 hidden h-10 w-px bg-gradient-to-b from-white/50 to-transparent md:block" style={{ animation: 'float 2.2s ease-in-out infinite' }} />
    </section>)
}
