import { useEffect, useState } from 'react'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import { GithubIcon } from '../components/Icons'
import { profile } from '../data/portfolio'
interface Repo { id: number; name: string; description: string | null; html_url: string; language: string | null; fork: boolean }
type State = { s: 'unset' | 'loading' | 'error' } | { s: 'ok'; repos: Repo[] }
export default function GitHub() {
  const u = profile.githubUser
  const [st, setSt] = useState<State>({ s: u ? 'loading' : 'unset' })
  useEffect(() => {
    if (!u) return
    const ac = new AbortController()
    fetch(`https://api.github.com/users/${encodeURIComponent(u)}/repos?sort=updated&per_page=12`, { signal: ac.signal })
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Repo[]> })
      .then(r => setSt({ s: 'ok', repos: r.filter(x => !x.fork).slice(0, 6) }))
      .catch(e => { if (e.name !== 'AbortError') setSt({ s: 'error' }) })
    return () => ac.abort()
  }, [u])
  return (
    <section id="github" className="sec">
      <Heading eyebrow="GitHub" title="Open source and experiments." />
      <Reveal><a href={u ? `https://github.com/${u}` : profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost mb-8"><GithubIcon size={16} /> {u ? `@${u}` : 'View GitHub profile'}</a></Reveal>
      {st.s === 'unset' && <p className="glass rounded-2xl p-5 text-sm text-zinc-400">Set <code className="text-cyan-300">githubUser</code> in <code className="text-cyan-300">src/data/portfolio.ts</code> to list your latest public repositories here, with languages, pulled live from GitHub.</p>}
      {st.s === 'loading' && <p role="status" className="text-sm text-zinc-500">Loading repositories…</p>}
      {st.s === 'error' && <p role="alert" className="glass rounded-2xl p-5 text-sm text-zinc-400">Couldn't load repositories (the username may be wrong, or GitHub's rate limit was hit). Use the profile link above.</p>}
      {st.s === 'ok' && (st.repos.length === 0 ? <p className="text-sm text-zinc-400">No public repositories yet.</p> :
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {st.repos.map(r => <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="glass block rounded-2xl p-5 transition-colors hover:bg-white/[0.07]"><h3 className="font-display font-semibold">{r.name}</h3><p className="mt-2 line-clamp-2 text-sm text-zinc-400">{r.description ?? 'No description.'}</p>{r.language && <span className="mt-4 inline-block rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300 ring-1 ring-white/10">{r.language}</span>}</a>)}
        </div>)}
    </section>)
}
