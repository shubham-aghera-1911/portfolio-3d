import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { profile } from '../data/portfolio'
const cards = [
  ['Education', 'B.Tech Computer Science and Engineering, SVNIT Surat. Graduating 2029.'],
  ['What I build', 'Full-stack web applications and practical personal projects.'],
  ['Currently learning', 'Advanced web development, DSA and full-stack development.'],
  ['Interests', 'Software engineering, problem solving and creative development.'],
]
export default function About() {
  return (
    <section id="about" className="sec">
      <Heading eyebrow="About" title="Engineer by training, creative by instinct." />
      <div className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal className="space-y-4 leading-relaxed text-zinc-300">
            <p>I'm Shubham, a Computer Science student who likes building things that work and feel considered.</p>
            <p>I enjoy learning new technologies and using them to ship small, practical projects.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {cards.map(([t, d], i) => <Reveal key={t} delay={i * 0.06}><div className="glass h-full rounded-2xl p-5"><h3 className="font-display text-sm font-semibold text-cyan-200">{t}</h3><p className="mt-2 text-sm text-zinc-400">{d}</p></div></Reveal>)}
          </div>
        </div>
        <Reveal delay={0.1} className="mx-auto w-full max-w-sm">
          <Tilt className="glass rounded-3xl p-5" max={14}>
            {profile.photo
              ? <img src={profile.photo} alt="Shubham Aghera" width={880} height={963} loading="lazy" className="aspect-square w-full rounded-2xl object-cover object-[50%_15%]" />
              : <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 font-display text-5xl font-semibold">SA</div>}
            <div className="mt-5"><h3 className="font-display text-xl font-semibold">Shubham Aghera</h3><p className="text-sm text-zinc-400">B.Tech CSE · SVNIT Surat · 2029</p></div>
          </Tilt>
        </Reveal>
      </div>
    </section>)
}
