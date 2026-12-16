import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { prefersReduced } from '../hooks/useEnv'
export default function Loader() {
  const [show, setShow] = useState(!prefersReduced())
  useEffect(() => { const t = setTimeout(() => setShow(false), 1200); return () => clearTimeout(t) }, [])
  return (
    <AnimatePresence>{show && (
      <motion.div role="status" aria-label="Loading" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-5 bg-[#07080d]">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl font-semibold grad-text">SA</motion.div>
        <div className="h-px w-40 overflow-hidden bg-white/10"><motion.div initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 1, ease: 'easeInOut' }} className="h-full bg-gradient-to-r from-blue-400 to-violet-400" /></div>
      </motion.div>)}</AnimatePresence>)
}
