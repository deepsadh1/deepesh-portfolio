import React from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-gradient-to-r from-cyan-glow to-violet-glow text-obsidian-900 font-semibold shadow-glow-cyan hover:shadow-glow-violet',
  ghost:
    'border border-slate-600/50 text-slate-200 hover:border-cyan-glow/60 hover:text-cyan-glow',
}

export const Button = React.forwardRef(function Button(
  { className, variant = 'primary', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide transition-all duration-300 font-display',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
})
