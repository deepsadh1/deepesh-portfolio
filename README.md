# Deepesh Verma — Portfolio

A dark, cyber-themed, data-analyst portfolio built with Vite + React, Tailwind CSS, Framer Motion, and Lucide icons.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    ui/Button.jsx          shadcn-style button primitive
    Navbar.jsx              fixed glass nav
    Hero.jsx                command-center hero (terminal + particle mesh)
    TerminalIntro.jsx       typing terminal effect
    ParticleMesh.jsx        canvas node-mesh that reacts to the cursor
    MagneticButton.jsx      magnetic hover wrapper for CTAs
    SpotlightCard.jsx       glass card with cursor-tracked radial glow
    ProjectArchive.jsx      bento grid + layoutId morph modal
    GithubMetrics.jsx       mocked live commit heatmap / language split
    ExperienceTimeline.jsx  scroll-linked "data pipeline" timeline
    SignalSection.jsx       skills grid + contact
    Footer.jsx
  data.js                   all resume content lives here — edit this file
                             to update copy, projects, or experience
  index.css                 theme tokens, blueprint grid, glass utility
App.jsx
```

## Notes

- All resume content (projects, experience, stats, skills, contact) lives in
  `src/data.js` — update that one file to change any text on the site.
- The GitHub commit heatmap and language bars in `GithubMetrics.jsx` are
  **mocked/deterministic**, not a live API call, so the site works fully
  offline. Swap in a real fetch to `api.github.com/users/deepsadh1/repos`
  if you want genuinely live stats (mind API rate limits without a token).
- Colors, fonts, and shadows are defined as design tokens in
  `tailwind.config.js` — the palette (`cyan-glow`, `violet-glow`,
  `matrix-glow`) and fonts (`font-display`, `font-mono`, `font-body`) are
  used consistently across every component.
- Respects `prefers-reduced-motion` globally (see `index.css`).
