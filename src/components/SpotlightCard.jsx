import React, { useRef } from 'react'
import { cn } from '@/lib/utils'

export default function SpotlightCard({ children, className, color = 'cyan', as: Tag = 'div', ...props }) {
  const ref = useRef(null)

  const colorMap = {
    cyan: 'rgba(6,182,212,0.16)',
    violet: 'rgba(168,85,247,0.16)',
    green: 'rgba(16,185,129,0.16)',
  }

  function handleMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--spot-x', `${x}px`)
    el.style.setProperty('--spot-y', `${y}px`)
    el.style.setProperty('--spot-color', colorMap[color] || colorMap.cyan)
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        'group relative overflow-hidden rounded-2xl glass',
        className,
      )}
      style={{
        '--spot-x': '50%',
        '--spot-y': '50%',
        '--spot-color': colorMap[color] || colorMap.cyan,
      }}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--spot-x) var(--spot-y), var(--spot-color), transparent 70%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  )
}
