import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[11px] text-slate-600 sm:flex-row">
        <span>© {new Date().getFullYear()} Deepesh Kumar Verma. Built with React, Tailwind & Framer Motion.</span>
        <span>status: 200 · uptime: since 2025</span>
      </div>
    </footer>
  )
}
