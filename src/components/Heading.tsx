import Reveal from './Reveal'
export default function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <Reveal className="mb-14 max-w-2xl"><p className="mb-3 text-sm text-cyan-300/80">{eyebrow}</p><h2 className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2></Reveal>
}
