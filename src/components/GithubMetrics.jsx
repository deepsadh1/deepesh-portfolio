import React, { useMemo } from 'react'
import { Star, GitCommitHorizontal } from 'lucide-react'

const LANGS = [
  { name: 'Python', pct: 58, color: '#06b6d4' },
  { name: 'SQL', pct: 22, color: '#a855f7' },
  { name: 'Other', pct: 20, color: '#10b981' },
]

export default function GithubMetrics({ seed = 1, color = 'cyan' }) {
  const colorHex = { cyan: '#06b6d4', violet: '#a855f7', green: '#10b981' }[color] || '#06b6d4'

  const heat = useMemo(() => {
    // deterministic pseudo-random heatmap driven by seed, so it looks
    // "live" without relying on real network calls
    let s = seed * 9301 + 49297
    return Array.from({ length: 28 }, () => {
      s = (s * 9301 + 49297) % 233280
      return s / 233280
    })
  }, [seed])

  return (
    <div className="mt-4 space-y-3 font-mono text-[11px] text-slate-400">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-slate-500">
          <GitCommitHorizontal className="h-3.5 w-3.5" /> commit activity
        </span>
        <span className="flex items-center gap-1 text-amber-300/80">
          <Star className="h-3 w-3 fill-current" /> {Math.round(20 + seed * 7)}
        </span>
      </div>

      <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
        {heat.map((v, i) => (
          <div
            key={i}
            className="h-2.5 w-2.5 rounded-sm"
            style={{
              background: colorHex,
              opacity: 0.15 + v * 0.75,
            }}
          />
        ))}
      </div>

      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        {LANGS.map((l) => (
          <div key={l.name} style={{ width: `${l.pct}%`, background: l.color }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {LANGS.map((l) => (
          <span key={l.name} className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: l.color }} />
            {l.name} {l.pct}%
          </span>
        ))}
      </div>
    </div>
  )
}
