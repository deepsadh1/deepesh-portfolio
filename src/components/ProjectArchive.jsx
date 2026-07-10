import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowRight, Layers } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import GithubMetrics from './GithubMetrics'
import { projects } from '../data'

const SIZE_CLASS = {
  lg: 'md:col-span-4 md:row-span-2',
  md: 'md:col-span-2 md:row-span-2',
  sm: 'md:col-span-2 md:row-span-1',
}

const COLOR_TEXT = { cyan: 'text-cyan-glow', violet: 'text-violet-glow', green: 'text-matrix-glow' }
const COLOR_BORDER = { cyan: 'border-cyan-glow/30', violet: 'border-violet-glow/30', green: 'border-matrix-glow/30' }

export default function ProjectArchive() {
  const [activeId, setActiveId] = useState(null)
  const active = projects.find((p) => p.id === activeId)

  return (
    <section id="archive" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="02 // PROJECT ARCHIVE"
        title="The Bento Dashboard"
        subtitle="A live control-room view of shipped work — click any node to expand its architecture and KPIs."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[180px]">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            layoutId={`card-${p.id}`}
            onClick={() => setActiveId(p.id)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className={`${SIZE_CLASS[p.size]} cursor-pointer`}
          >
            <SpotlightCard color={p.color} className={`h-full border ${COLOR_BORDER[p.color]} p-5`}>
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[11px] uppercase tracking-wider ${COLOR_TEXT[p.color]}`}>
                      {p.org}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-matrix-glow" /> live
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-100">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-slate-400">{p.tagline}</p>
                </div>

                {p.size !== 'sm' && <GithubMetrics seed={i + 1} color={p.color} />}

                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-500">
                  <span>{p.period}</span>
                  <span className={`flex items-center gap-1 ${COLOR_TEXT[p.color]}`}>
                    inspect <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-obsidian-900/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              layoutId={`card-${active.id}`}
              onClick={(e) => e.stopPropagation()}
              className={`glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border ${COLOR_BORDER[active.color]} p-8`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`font-mono text-xs uppercase tracking-wider ${COLOR_TEXT[active.color]}`}>
                    {active.org} · {active.period}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-slate-100">{active.title}</h3>
                </div>
                <button
                  onClick={() => setActiveId(null)}
                  className="rounded-full border border-slate-700 p-2 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                  aria-label="Close project detail"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">{active.architecture}</p>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {active.kpis.map((k) => (
                  <div key={k.label} className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-3">
                    <div className={`font-display text-xl font-semibold font-tabular ${COLOR_TEXT[active.color]}`}>
                      {k.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wide text-slate-500">
                      {k.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  <Layers className="h-3.5 w-3.5" /> data pipeline
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {active.pipeline.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="rounded-full border border-slate-700 px-3 py-1 font-mono text-xs text-slate-300">
                        {step}
                      </span>
                      {idx < active.pipeline.length - 1 && (
                        <ArrowRight className={`h-3.5 w-3.5 ${COLOR_TEXT[active.color]}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {active.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-slate-700/60 bg-slate-900/50 px-2.5 py-1 font-mono text-[11px] text-slate-400"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <GithubMetrics seed={7} color={active.color} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-2xl">
      <span className="font-mono text-xs uppercase tracking-widest text-cyan-glow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-slate-100 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm leading-relaxed text-slate-400">{subtitle}</p>}
    </div>
  )
}
