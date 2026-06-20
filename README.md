# Featurely — Marketing Site Redesign

Live site: https://featurely-website-design1.vercel.app

Single long-scroll marketing site for [Featurely AI](https://featurely.ai) ("Synthetic Human as a Service"), built around a scroll-linked assembly sequence: a synthetic human composes itself from behavioral layers as the visitor scrolls — signals → named drivers → causal model → population → one explainable decision.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion 12 · Lenis (smooth scroll) · Geist font · TypeScript

## Run it

```bash
npm install
npm run dev        # dev server on http://localhost:3000
npm run build      # production build (all routes static)
npm run start      # serve the production build
```

## Where things live

| What | Where |
|---|---|
| All copy, links, stats, team, drivers, simulations | `src/lib/content.ts` — edit copy here, not in components |
| Founder photos | set `TEAM[].image` in `src/lib/content.ts` to a path in `public/brand/team`; blank shows a monogram avatar |
| Theme tokens (colors, fonts) | `src/app/globals.css` (`@theme` block) |
| SEO metadata, OG/Twitter, JSON-LD | `src/app/layout.tsx` |
| OG share image (generated at build) | `src/app/opengraph-image.tsx` |
| Sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Page section order | `src/app/page.tsx` |
| Legal pages | `src/app/(legal)/*` |
| Logo assets | `public/brand/` (light variant generated for the dark theme) |

## HUMAN / AGENT view toggle

A footer toggle switches the page between the human marketing site and an agent-readable structured document.

- **State**: `src/components/ViewMode.tsx` — a `useSyncExternalStore` store, persisted to `localStorage` (`featurely-view-mode`), defaulting to `human` so SSR/crawlers/first paint always get marketing.
- **Switching**: `ModeSwitch.tsx` renders the human sections or `AgentDoc.tsx` (the structured view); `AgentToggle.tsx` is the control in the footer; `Navbar` hides in-page anchors in agent mode.
- **Single source of truth**: both `AgentDoc` and the static **`/llms.txt`** (`src/app/llms.txt/route.ts`) render from `src/lib/agentSpec.ts`, which is derived from `content.ts` — so the human page, the on-page agent doc, and the machine endpoint never drift. Edit facts in `content.ts`.

## The assembly sequence

- `src/components/AssemblyCanvas.tsx` — the shared SVG figure. One `MotionValue` (0→1) drives all five layers; the progress windows for each layer are documented at the top of the file.
- `src/components/AssemblyScroll.tsx` — the orchestrator:
  - **Desktop (≥lg):** a 520vh pinned section; scroll position drives the canvas via `useScroll` + `useSpring`.
  - **Mobile:** five stacked steps, no pinning; each step shows the canvas settled at that stage's milestone (`MILESTONES`) with a short in-view animation tick.
  - **`prefers-reduced-motion`:** the stepped layout with static canvases, no animation, on all screen sizes.

To retune pacing, adjust `MILESTONES` in `AssemblyScroll.tsx` and the per-layer `useTransform` windows in `AssemblyCanvas.tsx`.

## Quality bar (last verified)

Lighthouse (mobile emulation, production build): **Performance 92 · Accessibility 100 · Best Practices 100 · SEO 100.** CLS 0, TBT 10 ms.

## Deploying to Vercel

The project is Vercel-ready with zero config:

```bash
npx vercel        # preview deploy
npx vercel --prod # production
```

Or push to a Git repo and import it at vercel.com. The canonical URL is hardcoded as `https://featurely.ai` in `layout.tsx`, `sitemap.ts`, and `robots.ts` — change those if deploying under a different domain.

## Notes

- **Legal pages** (`/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/data-processing-addendum`) were ported in condensed form from the live site. Replace with the verbatim text from counsel before production launch.
- All CTAs point at the real destinations: `app.featurely.ai/signup`, `app.featurely.ai/login`, the Commission-a-Study calendar link, LinkedIn, and Substack.
