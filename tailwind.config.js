/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#050810',
          900: '#020617',
          800: '#070b16',
          700: '#0b0f1e',
          600: '#0f1424',
        },
        panel: '#0a0e1a',
        cyan: {
          glow: '#06b6d4',
        },
        violet: {
          glow: '#a855f7',
        },
        matrix: {
          glow: '#10b981',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'grid-blueprint':
          'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(6,182,212,0.35)',
        'glow-violet': '0 0 24px rgba(168,85,247,0.35)',
        'glow-green': '0 0 24px rgba(16,185,129,0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        blink: 'blink 1.1s steps(1) infinite',
        marquee: 'marquee 28s linear infinite',
        'flow-dash': 'flow-dash 2.4s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'flow-dash': {
          '0%': { strokeDashoffset: 40 },
          '100%': { strokeDashoffset: 0 },
        },
      },
    },
  },
  plugins: [],
}
