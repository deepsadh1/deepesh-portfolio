import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'

const LINKS = [
  { id: 'archive', label: '01_ARCHIVE' },
  { id: 'pipeline', label: '02_PIPELINE' },
  { id: 'signal', label: '03_SIGNAL' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold tracking-wider">
          <Activity className="h-4 w-4 text-cyan-glow" />
          <span className="text-slate-200">DEEPESH.VERMA</span>
          <span className="text-matrix-glow">_</span>
        </a>
        <div className="hidden items-center gap-8 font-mono text-xs tracking-widest text-slate-400 md:flex">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="transition-colors hover:text-cyan-glow">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#signal"
          className="rounded-full border border-cyan-glow/40 px-4 py-1.5 font-mono text-xs text-cyan-glow transition-all hover:shadow-glow-cyan"
        >
          connect()
        </a>
      </div>
    </motion.nav>
  )
}
