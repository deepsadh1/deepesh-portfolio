import React, { useEffect, useState } from 'react'

const LINES = [
  { prompt: '~/portfolio', text: "import deepesh from 'data-science';" },
  { prompt: '~/portfolio', text: 'deepesh.role = "Data Analyst";' },
  { prompt: '~/portfolio', text: 'deepesh.status = "shipping to 10M+ users";' },
]

export default function TerminalIntro() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      setDone(true)
      return
    }
    const current = LINES[lineIndex].text
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 28 + Math.random() * 30)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1)
      setCharIndex(0)
    }, 420)
    return () => clearTimeout(t)
  }, [charIndex, lineIndex])

  return (
    <div className="glass rounded-xl border border-slate-700/50 font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-slate-700/50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-xs text-slate-500">deepesh@analytics: ~/portfolio</span>
      </div>
      <div className="space-y-2 px-4 py-4">
        {LINES.slice(0, lineIndex).map((l, i) => (
          <div key={i} className="text-slate-300">
            <span className="text-matrix-glow">➜</span>{' '}
            <span className="text-cyan-glow">{l.prompt}</span>{' '}
            <span>{l.text}</span>
          </div>
        ))}
        {lineIndex < LINES.length && (
          <div className="text-slate-300">
            <span className="text-matrix-glow">➜</span>{' '}
            <span className="text-cyan-glow">{LINES[lineIndex].prompt}</span>{' '}
            <span>{LINES[lineIndex].text.slice(0, charIndex)}</span>
            <span className="inline-block w-2 animate-blink bg-cyan-glow align-middle">&nbsp;</span>
          </div>
        )}
        {done && (
          <div className="pt-1 text-slate-500">
            <span className="text-matrix-glow">➜</span> process exited with code 0
          </div>
        )}
      </div>
    </div>
  )
}
