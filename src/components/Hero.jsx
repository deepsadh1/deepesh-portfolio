import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import TerminalIntro from './TerminalIntro'
import ParticleMesh from './ParticleMesh'
import MagneticButton from './MagneticButton'
import { Button } from './ui/Button'
import { profile, stats } from '../data'

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-16">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-matrix-glow/30 bg-matrix-glow/5 px-3 py-1 font-mono text-xs text-matrix-glow">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-matrix-glow" />
            AVAILABLE FOR ANALYTICS ROLES
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
            Turning raw data into
            <br />
            <span className="text-gradient">decisions at scale.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            {profile.tagline} I build the dashboards, pipelines, and experiments
            that let stakeholders act — across civic platforms, ed-tech, and
            political analytics.
          </p>

          <div className="mt-8">
            <TerminalIntro />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button variant="primary" onClick={() => document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' })}>
                View Project Archive <ArrowUpRight className="h-4 w-4" />
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button variant="ghost">
                <Download className="h-4 w-4" /> Download Résumé
              </Button>
            </MagneticButton>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-800/70 pt-8 sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <div className="font-display text-2xl font-semibold text-slate-100 font-tabular">{s.value}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right column: particle mesh */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
          className="relative order-first h-[340px] lg:order-none lg:col-span-5 lg:h-[520px]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl glass">
            <ParticleMesh />
            <div className="pointer-events-none absolute left-4 top-4 font-mono text-[11px] text-slate-500">
              SIGNAL_MAP // live
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 font-mono text-[11px] text-cyan-glow">
              node_count: dynamic
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
