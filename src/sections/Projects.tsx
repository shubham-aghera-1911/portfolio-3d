import { ArrowUpRight } from 'lucide-react'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { GithubIcon } from '../components/Icons'
import { projects, type Project } from '../data/portfolio'
function Visual({ p }: { p: Project }) {
  return (
    <div className="relative h-56 overflow-hidden rounded-2xl md:h-full md:min-h-[260px]" style={{ background: `linear-gradient(135deg,${p.from}55,${p.to}22 60%,#0b0d14)` }}>
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full blur-2xl" style={{ background: p.to + '55' }} />
        <div className="absolute bottom-6 left-6 h-24 w-24 rotate-12 rounded-2xl border border-white/20" />
        <div className="font-display absolute inset-0 flex items-center justify-center text-7xl font-bold text-white/90 drop-shadow-lg">{p.glyph}</div>
      </div>
    </div>)
}
export default function Projects() {
  return (
    <section id="projects" className="sec">
      <Heading eyebrow="Projects" title="Selected work." />
      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={p.name}>
            <Tilt className="group glass rounded-3xl p-4 md:p-5" max={5}>
              <div className={`grid gap-6 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <Visual p={p} />
                <div className="flex flex-col justify-center p-2 md:p-6">
                  <h3 className="font-display text-2xl font-semibold md:text-3xl">{p.name}</h3>
                  <p className="mt-3 text-zinc-400">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{p.stack.map(t => <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300 ring-1 ring-white/10">{t}</span>)}</div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.repo ? <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub</a> : <span className="btn btn-ghost cursor-not-allowed opacity-50" title="Set `repo` in src/data/portfolio.ts"><GithubIcon size={16} /> Repo: add URL</span>}
                    {p.demo ? <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a> : <span className="btn btn-ghost cursor-not-allowed opacity-50" title="Set `demo` in src/data/portfolio.ts">Demo: add URL</span>}
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>))}
      </div>
    </section>)
}
