# Web Inspo Bank — Living Component & Website Reference Studio

A private, interactive web design showcase and shared website reference archive for every web project built across our workspaces. Hosted at [`https://web-inspo-bank.vercel.app`](https://web-inspo-bank.vercel.app) (`/` for interactive UI components, `/references` for the 28-site website inspiration library).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (port 3001)
npm run dev

# 3. Open in browser
http://localhost:3001
http://localhost:3001/references
```

---

## What Lives Here

1. **Interactive UI Components (`/`):**
   - Self-contained React + Tailwind + Framer Motion components in `registry/components/[category]/[ComponentName].tsx`, registered in `registry/components.ts`.
   - Desktop (`100%`), Tablet (`768px`), and Mobile (`390px`) viewport switcher plus View Code / Copy Code / Copy for AI controls.

2. **Shared Website Reference Library (`/references`):**
   - Covers **28 websites** sorted across all **8 website types**:
     1. SaaS and Software
     2. Personal Brand and Freelancer
     3. Corporate and B2B
     4. Travel and Property
     5. E-commerce and Sales Pages
     6. Education and Training
     7. Sports and Racing
     8. Web Studio
   - Stores **links + internal screenshots (`public/inspo/<site-slug>/`) + side-by-side notes only** (project-neutral Cowork Design notes alongside Antigravity Technical notes). Never clones external site code or assets, credits each site owner, and sets `X-Robots-Tag: noindex, nofollow`.

---

## Multi-Platform Roles

- **Claude Cowork (`Claude Opus 5.5`):** Design-first planning (`PLAN.md`), design/security audits, visual judgment QA, and project-neutral Design Analysis (*What works / What to borrow / How to do it better*).
- **Antigravity (`Reina` — `Neon` / `Hydrogen`):** Technical planning (`Neon`), implementation & build (`Hydrogen`), technical analysis of reference URLs (*stack, motion libraries, mobile weight, Next.js 16 + Vercel fit*), `375px` & `1280px+` Chrome DevTools QA, `npm run build`, git push, and Vercel deployment.

---

## How to Add a Reference Website

1. Log the reference URL under one of the 8 website types in the requesting project's `docs/REFERENCE_SITES.md` (keep project-specific takeaways in that project folder).
2. Capture 3 screenshots (`desktop-1.jpg` at 1440×900, `desktop-2.jpg` scrolled, `phone.jpg` at 390×844) into `public/inspo/<site-slug>/`.
3. Pair **Cowork's project-neutral Design Analysis** (`What works`, `What to borrow`, `How to do it better`) with **Antigravity's Technical Analysis** (`Stack & delivery`, `Motion & effects`, `Mobile weight & perf`, `Next.js 16 + Vercel fit`).
4. Add the `ReferenceSite` object in `registry/references.ts` with `ownerCredit` and open a PR/commit to `origin/main` after `npx tsc --noEmit && npm run build`.
