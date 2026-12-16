import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { prefersReduced } from '../hooks/useEnv'
export default function BackToTop() {
  const [on, setOn] = useState(false)
  useEffect(() => { const f = () => setOn(scrollY > 700); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })} className={`glass fixed bottom-5 right-5 z-40 rounded-full p-3 transition-all ${on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}><ArrowUp size={18} /></button>
}
