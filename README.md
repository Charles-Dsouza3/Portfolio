# Charles Dsouza — Portfolio (v2)

Rebuilt in Next.js 14 (App Router) + TypeScript + Tailwind CSS — the actual stack
listed in the Skills section, instead of a static HTML/CSS/vanilla-JS page
pretending to use it.

## What changed from the old version

1. **Real stack.** React, Next.js, TypeScript, Tailwind — not just claimed, actually used.
2. **One consistent `ProjectCard` component** (`components/Projects.tsx`) renders all
   three projects the same way. No more hand-styled inline CSS on one card and a
   shared class on the others.
3. **No fake loading screen.** The page renders immediately. Content fades in on
   scroll (`components/Reveal.tsx`), but nothing is hidden or delayed — view-source
   and screen readers see real content from the first paint.
4. **The `aria-live` percentage-spam bug is gone** along with the loading screen that caused it.
5. **Real Open Graph + Twitter card images**, generated from JSX at
   `app/opengraph-image.tsx` (no fabricated screenshot), plus a generated favicon at
   `app/icon.tsx`. Paste the live link into LinkedIn/Slack/WhatsApp and it'll now show
   a proper preview card.
6. **All content lives in one typed file**, `data/portfolio.ts`. Adding a job, a
   project, or a skill means editing data, not markup.

## v3: animations, three themes, a real loading screen

**Three themes** — Blueprint (original navy/brass), Terminal (dark phosphor-green),
and Paper (full light mode, inverted contrast card). Switch via the control in the
nav; it persists across visits (`next-themes`, backed by `localStorage`). All colors
are CSS variables in `app/globals.css` under `[data-theme="..."]`, so the switch is
instant, no re-render needed. Contrast-checked against WCAG AA for each theme.

**Framer Motion** — the scroll-reveal (`components/Reveal.tsx`) and the hero's
entrance now run on Framer Motion instead of a hand-rolled IntersectionObserver,
plus hover/tap micro-interactions on buttons and project cards. Reduced-motion is
handled explicitly (`useReducedMotion()`), not just a CSS override, since Framer
Motion animates via inline transforms that a CSS media query can't reach.

**A Three.js background** (`components/SceneBackground.tsx`) — a procedural
particle field and two wireframe shapes, theme-aware, code-split via `next/dynamic`
so it doesn't block the initial page load. This is also where the real extra weight
comes from: three.js + `@react-three/fiber` land in their own ~900KB chunk, loaded
client-side on demand rather than bundled into the critical path.

**The loading screen is honest, not timed.** `components/SiteShell.tsx` tracks
three *real* signals: the 3D scene chunk actually mounting, `document.fonts.ready`,
and the `window.load` event — not a `setTimeout` pretending to be progress. It
shows once per browser tab session (`sessionStorage`), and is skipped entirely for
`prefers-reduced-motion`. The real page content is never gated behind it: everything
renders in the DOM immediately, the splash is a purely visual overlay on top.

If you want the splash to show again while testing, open dev tools → Application →
Session Storage → delete the `portfolio-splash-shown` key, or just use an incognito
window.

## What I could NOT fix for you — two things you still need to do

**Project visuals.** EmpathixAI (P-01) still has a screenshot path wired up
(`/public/images/project-01-empathixai.jpg` — copy your existing image from the old
repo into this one). The exercise-form classifier and the from-scratch GPT project
have `image: undefined` in `data/portfolio.ts` with a `TODO` comment. I can't record
a screen capture of software running on your machine — you'll need to:
- Run the PySide6 app, screen-record ~10–15 seconds of it classifying a rep, export
  as a short MP4/GIF, save it as `public/images/project-02-exercise-form.gif`.
- Same idea for the Flask chat UI in the LLM project →
  `public/images/project-03-llm-from-scratch.gif`.
- Then in `data/portfolio.ts`, set each project's `image` field to that path.

**Missing metrics.** I left two `TODO` comments in `data/portfolio.ts` for the
exercise classifier's accuracy/F1 and the from-scratch GPT's final loss or
perplexity. I didn't invent numbers for these — fill them in from your own training
logs once you have them handy; a stated number beats a guessed one.

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you deploy

1. Copy your resume PDF into `public/Charles_Dsouza_Resume.pdf` (the Hero, Nav, and
   Resume link all point at `/Charles_Dsouza_Resume.pdf`).
2. Copy `project-01-empathixai.jpg` into `public/images/`.
3. Add the two project visuals described above when you have them.
4. `npm run build` locally once to catch any typos before pushing.

## Deploy to Vercel

Push this folder to a GitHub repo (replacing or alongside your current portfolio
repo) and import it in Vercel — it auto-detects Next.js, no config needed. Keep the
same project name/domain if you want existing links (LinkedIn, resume, outreach
emails) to keep working.
