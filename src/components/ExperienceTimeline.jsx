import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Radio, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from './ProjectArchive'
import { experience } from '../data'

export default function ExperienceTimeline() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.4'],
  })
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })

  return (
    <section id="pipeline" className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading
        eyebrow="03 // EXPERIENCE"
        title="The Data Pipeline"
        subtitle="Each role is a stage in the pipeline — data flows down through it, left to production."
      />

      <div ref={containerRef} className="relative mt-16 pl-10 sm:pl-14">
        {/* base track */}
        <div className="absolute left-[7px] top-0 h-full w-px bg-slate-800 sm:left-[15px]" />
        {/* animated flow line */}
        <motion.div
          style={{ scaleY: pathLength, transformOrigin: 'top' }}
          className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-cyan-glow via-violet-glow to-matrix-glow sm:left-[15px]"
        />

        <div className="space-y-16">
          {experience.map((role, i) => (
            <TimelineNode key={role.id} role={role} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineNode({ role, index }) {
  const isLive = role.status === 'live'
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative"
    >
      <div
        className={`absolute -left-10 top-1.5 flex h-4 w-4 items-center justify-center rounded-full sm:-left-14 ${
          isLive ? 'bg-matrix-glow shadow-glow-green' : 'bg-slate-700'
        }`}
      >
        {isLive && <span className="absolute h-4 w-4 animate-ping rounded-full bg-matrix-glow/70" />}
      </div>

      <div className="glass rounded-2xl border border-slate-800/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">{role.role}</h3>
            <p className="text-sm text-slate-400">{role.org}</p>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
            {isLive ? (
              <span className="flex items-center gap-1 text-matrix-glow">
                <Radio className="h-3 w-3" /> STREAMING
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> ARCHIVED
              </span>
            )}
            <span>· {role.period}</span>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {role.bullets.map((b, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-400">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-glow" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {role.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-slate-700/60 bg-slate-900/50 px-2.5 py-1 font-mono text-[11px] text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
