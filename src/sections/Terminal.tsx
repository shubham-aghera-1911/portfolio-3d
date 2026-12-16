import { useEffect, useRef, useState } from 'react'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import { profile, projects, skillGroups } from '../data/portfolio'
type Line = { kind: 'in' | 'out' | 'err'; text: string }
const CMDS = ['help', 'about', 'skills', 'projects', 'contact', 'clear']
function exec(c: string): string[] | 'clear' {
  switch (c) {
    case 'help': return ['Available commands:', ...CMDS.map(x => '  ' + x)]
    case 'about': return [`${profile.name}: B.Tech CSE student at SVNIT Surat (2029).`, 'Interested in software engineering, problem solving and creative development.']
    case 'skills': return skillGroups.map(g => `${g.label}: ${g.items.map(i => i.name).join(', ')}`)
    case 'projects': return projects.map(p => `${p.name}: ${p.description} [${p.stack.join(', ')}]`)
    case 'contact': return [`email:    ${profile.email}`, `github:   ${profile.github}`, `linkedin: ${profile.linkedin}`]
    case 'clear': return 'clear'
    default: return []
  }
}
export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ kind: 'out', text: "Welcome. Type 'help' to see commands." }])
  const [val, setVal] = useState(''), hist = useRef<string[]>([]), idx = useRef(0)
  const box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null)
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight }, [lines])
  const run = (raw: string) => {
    const c = raw.trim().toLowerCase(); if (!c) return
    hist.current.push(c); idx.current = hist.current.length
    if (!CMDS.includes(c)) { setLines(l => [...l, { kind: 'in', text: c }, { kind: 'err', text: `command not found: ${c}. Type 'help' for a list.` }]); return }
    const out = exec(c)
    setLines(l => out === 'clear' ? [] : [...l, { kind: 'in', text: c }, ...out.map(text => ({ kind: 'out' as const, text }))])
  }
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); idx.current = Math.max(0, idx.current - 1); setVal(hist.current[idx.current] ?? '') }
    if (e.key === 'ArrowDown') { e.preventDefault(); idx.current = Math.min(hist.current.length, idx.current + 1); setVal(hist.current[idx.current] ?? '') }
  }
  return (
    <section id="terminal" className="sec">
      <Heading eyebrow="Terminal" title="Prefer the command line?" />
      <Reveal>
        <div className="glass overflow-hidden rounded-2xl font-mono text-sm">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="ml-3 text-xs text-zinc-500">portfolio ~ shell</span></div>
          <div ref={box} onClick={() => input.current?.focus({ preventScroll: true })} className="h-72 overflow-y-auto px-4 py-3 md:h-80" aria-live="polite">
            {lines.map((l, i) => <p key={i} className={`whitespace-pre-wrap break-words ${l.kind === 'in' ? 'text-cyan-300 before:content-["$_"]' : l.kind === 'err' ? 'text-rose-400' : 'text-zinc-300'}`}>{l.text}</p>)}
            <form onSubmit={e => { e.preventDefault(); run(val); setVal('') }} className="flex items-center gap-2 text-cyan-300">
              <label htmlFor="term" className="sr-only">Command</label><span aria-hidden>$</span>
              <input id="term" ref={input} value={val} onChange={e => setVal(e.target.value)} onKeyDown={key} autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-zinc-100 outline-none" placeholder="type a command" />
            </form>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">{CMDS.map(c => <button key={c} onClick={() => run(c)} className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-zinc-300 ring-1 ring-white/10 hover:bg-white/10">{c}</button>)}</div>
        </div>
      </Reveal>
    </section>)
}
