# Web Inspo Bank — UI Elements, Motion & Website Reference Studio

A private, interactive web design bank and inspiration studio for every web project built across our workspaces. Hosted at [`https://web-inspo-bank.vercel.app`](https://web-inspo-bank.vercel.app) (`/` for UI Components, `/motion` for Motion Patterns & Site Profiles, `/references` for Website References).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (port 3001)
npm run dev

# 3. Open in browser
http://localhost:3001
http://localhost:3001/motion
http://localhost:3001/references
```

---

## What Lives Here

1. **UI Components (`/`) — Two Layers Across 30 Categories:**
   - **Layer 1 · Living Rebuilds:** Self-contained React/TS + Tailwind + Framer Motion components in `registry/components/[category]/`, built on cool/neutral palettes (never warm bases) with View Code / Copy Code / Copy for AI.
   - **Layer 2 · Captured Elements:** Stills and clips captured element-by-element (`1440px` desktop & `390px` phone) across 26 reachable reference sites with side-by-side Cowork design notes and Antigravity technical notes (`data/elements-reviewed.json`, plus lazy toggleable `public/inspo/raw-clips.json`).

2. **Motion Library (`/motion`):**
   - **Motion Pattern Recipes:** Duration, easing curve, stagger, trigger, mobile weight budget, and reduced-motion fallbacks across 15 patterns (`registry/motionPatterns.ts`).
   - **Captured Motion Clips & Site Profiles (`data/motion-profiles.json`):** Reviewed clips paired with per-site feel, easing, smooth scroll usage, libraries, and measured DOM timings.

3. **Shared Website Reference Library (`/references` & `/references/monday/pages`):**
   - Covers **28 websites** sorted across all **8 website types** with internal screenshots, site motion profiles, opt-in **Template Mode** (`Use as inspiration` vs `Use as template` + `"Make It Ours"` checklist), and side-by-side Design + Technical analyses (`X-Robots-Tag: noindex, nofollow`, owner-credited, zero site cloning or palette copying).
   - Dedicated **`/references/monday/pages`** view houses `monday.com`'s **56 captured subpages** across **11 template families** and **510 ordered sections**, filterable into `/` (`UI Components`).

---

## Multi-Platform Roles

- **Claude Cowork (`Claude Opus 5.5`):** Design-first planning (`PLAN.md`), design/security audits, visual judgment QA, element captures, and project-neutral Design Notes (*What works / What to borrow / How to do it better*).
- **Antigravity (`Reina` — `Neon` / `Hydrogen`):** Technical planning (`Neon`), element ingestion (`scripts/ingest_elements.mjs`) & Next.js build (`Hydrogen`), technical notes (*stack, motion mechanics, mobile perf, Next.js fit*), `375px` & `1280px+` Chrome DevTools QA, `npm run build`, git push, and Vercel deployment.
