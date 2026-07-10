import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './ProjectArchive'
import SpotlightCard from './SpotlightCard'
import MagneticButton from './MagneticButton'
import { Button } from './ui/Button'
import { profile, skills } from '../data'

const GROUPS = [
  { key: 'languages', label: 'Languages & Automation', color: 'cyan' },
  { key: 'platforms', label: 'BI & Reporting', color: 'violet' },
  { key: 'libraries', label: 'Analysis Stack', color: 'green' },
  { key: 'method', label: 'Method', color: 'cyan' },
]

export default function SignalSection() {
  return (
    <section id="signal" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="04 // SIGNAL"
        title="Skills, at a glance"
        subtitle="The instruments behind every dashboard above."
      />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((g, i) => (
          <motion.div
            key={g.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
          >
            <SpotlightCard color={g.color} className="h-full border border-slate-800/70 p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">{g.label}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills[g.key].map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-slate-700/60 bg-slate-900/50 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center gap-6 rounded-3xl glass border border-slate-800/70 px-6 py-14 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-glow">05 // TRANSMIT</span>
        <h3 className="max-w-lg font-display text-3xl font-semibold text-slate-100">
          Have a dataset worth exploring?
        </h3>
        <p className="max-w-md text-sm text-slate-400">
          Open to data analyst roles and analytics collaborations — reach out and let's turn it into a decision.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <MagneticButton>
            <Button variant="primary" onClick={() => (window.location.href = `mailto:${profile.email}`)}>
              <Mail className="h-4 w-4" /> {profile.email}
            </Button>
          </MagneticButton>
        </div>
        <div className="mt-2 flex items-center gap-5 font-mono text-xs text-slate-500">
          <a
            href={`https://${profile.github}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-cyan-glow"
          >
            <Github className="h-3.5 w-3.5" /> {profile.github.replace('github.com/', '')}
          </a>
          <a
            href={`https://${profile.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-cyan-glow"
          >
            <Linkedin className="h-3.5 w-3.5" /> {profile.linkedin.replace('linkedin.com/in/', '')}
          </a>
          <span className="flex items-center gap-1.5">
            {profile.phone} <ArrowUpRight className="h-3 w-3 opacity-0" />
          </span>
        </div>
      </div>
    </section>
  )
}
