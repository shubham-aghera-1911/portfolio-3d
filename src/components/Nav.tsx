import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { prefersReduced } from '../hooks/useEnv'
const links: [string, string][] = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['journey', 'Journey'], ['terminal', 'Terminal'], ['github', 'GitHub'], ['contact', 'Contact']]
export default function Nav() {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const go = (e: React.MouseEvent, id: string) => { e.preventDefault(); setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' }) }
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav aria-label="Primary" className="glass flex items-center rounded-full p-1.5">
        <span className="font-display px-4 text-sm font-semibold md:hidden">SA</span>
        <div className="hidden md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={e => go(e, id)} aria-current={active === id ? 'true' : undefined} className={`relative rounded-full px-3 py-2 text-sm transition-colors ${active === id ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
              {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{label}</span>
            </a>))}
        </div>
        <button className="rounded-full p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass absolute top-16 w-[calc(100%-2rem)] max-w-sm rounded-2xl p-3 md:hidden">
            {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={e => go(e, id)} className={`block rounded-xl px-4 py-3 ${active === id ? 'bg-white/10 text-white' : 'text-zinc-300'}`}>{label}</a>)}
          </motion.div>)}
      </AnimatePresence>
    </header>)
}
