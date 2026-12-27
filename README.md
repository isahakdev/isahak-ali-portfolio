# Isahak Ali — Web Developer Portfolio

Live: https://isahak-ali-dev.netlify.app/ (Netlify, auto-deploys from `main`)
Mirror: https://isahakdev.github.io/isahak-ali-portfolio/ (GitHub Pages, `gh-pages` branch)

Web developer from Dinajpur, Bangladesh, building modern websites with AI.
English first with a full Bengali toggle, light/dark themes, phone-first.

## Run locally

```bash
npm install
npm run dev
```

## Technology — exactly what runs

**Actually running in this codebase**

- **React 19 + Next.js 15 (App Router) + TypeScript** — the whole page is
  rendered by React components (`app/`, `components/`); static export
  (`output: 'export'`) so it hosts free on Netlify and GitHub Pages.
- **Tailwind CSS** (utilities, preflight disabled so it never resets the
  design) alongside the portfolio's custom CSS design system.
- **Framer Motion** — scroll-progress spring.
- **GSAP + ScrollTrigger** — section heading reveals (desktop, lazy-loaded).
- **Lenis** — smooth wheel scrolling (desktop fine-pointer only; phones keep
  native scrolling for speed).
- **Swiper** — technology-stack carousel.
- **Three.js + React Three Fiber** — the 3D orbit scene in the Studio
  section, lazy-loaded only when scrolled near.
- **Matter.js** physics, **Theatre.js** motion, **TanStack Query**
  (live GitHub API data), **Zustand** state and **Zod** validation —
  live demos in the Tech Showcase section, lazy-loaded.
- **Blog, booking and newsletter** — articles with a reader, a booking
  form that sends via WhatsApp, and newsletter signup via email.
- **PWA** — web app manifest + service worker (`public/sw.js`),
  network-first with offline fallback.
- **GDFA-style premium hover halo** in the site's green, fast (single rAF,
  transform/opacity only), desktop-only.
- Interactive demos ported from the previous static build and run by React
  on mount (`lib/legacy.js`): language/theme toggles, roaming menu, project
  filters, technology search, guestbook (device-local), contact form that
  really sends via WhatsApp, live-measured visit stats, voice assistant,
  particles, globe, WebGPU/WebXR/spatial demos with honest fallbacks.

**Showcased / labelled demos on the page**

Aceternity UI / Magic UI style cards, Lottie, Rive, tsParticles, Globe.gl,
WebGPU, WebXR, View Transitions, scroll-driven animation, WebAssembly,
gesture control, haptics, collaboration cursors and on-device AI are
presented as interactive demos with fallbacks, exactly as labelled on the
page. They load only when reached.

**Needs an account/key/backend before it can really work**

Supabase, Sanity, Resend and Vercel Analytics are not connected — there is
no server backend or API key in this static deployment, so nothing on the
page claims live database/CMS/email/analytics data. The contact form sends
for real through WhatsApp instead, and the guestbook/analytics are measured
on the visitor's own device and labelled as such.

## Deployment

- `main` = Next.js source plus the built static export at the repo root
  (`index.html`, `_next/`, `images/`). Netlify rebuilds from source
  (`netlify.toml`, publish `out`) and auto-deploys on every push; GitHub
  Pages serves the built export from `main` root. The build uses a relative
  asset prefix so one export works at both the Netlify root and the GitHub
  Pages project path. After changing source, run `npm run build` and refresh
  the root export before pushing.
