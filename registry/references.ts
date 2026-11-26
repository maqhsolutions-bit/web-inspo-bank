export const WEBSITE_TYPES = [
  "SaaS and Software",
  "Personal Brand and Freelancer",
  "Corporate and B2B",
  "Travel and Property",
  "E-commerce and Sales Pages",
  "Education and Training",
  "Sports and Racing",
  "Web Studio",
] as const;

export type WebsiteType = (typeof WEBSITE_TYPES)[number];

export interface ReferenceSite {
  id: string;
  name: string;
  url: string;
  portfolioUrl?: string;
  type: WebsiteType;
  ownerCredit: string;
  addedDate: string;
  favorite?: boolean;
  captureStatus: "captured" | "partial" | "unavailable";
  statusNote?: string;
  screenshots: {
    desktop1?: string;
    desktop2?: string;
    phone?: string;
  };
  designNotes: {
    whatWorks: string;
    whatToBorrow: string;
    howToDoBetter: string;
  };
  technicalNotes: {
    stack: string;
    motionAndEffects: string;
    mobileAndPerf: string;
    stackFit: string;
  };
}

export const REFERENCE_SITES: ReferenceSite[] = [
  // 1. SaaS and Software (10)
  {
    id: "monday",
    name: "monday.com",
    url: "https://monday.com/",
    type: "SaaS and Software",
    ownerCredit: "monday.com Ltd.",
    addedDate: "2026-11-26",
    favorite: true,
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/monday/desktop-1.jpg",
      desktop2: "/inspo/monday/desktop-2.jpg",
      phone: "/inspo/monday/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Product UI cards collaged around the hero; expressive 3D agent characters; use-case tabs that swap the preview; one pinned section where a line-art figure fills in as you scroll; bold statement type; logo marquee.",
      whatToBorrow:
        "Hero collage of real product result cards orbiting a central visual; category or use-case tabs that dynamically swap the live preview; one concise pinned, scroll-scrubbed step explainer.",
      howToDoBetter:
        "Give brand characters a concrete functional role instead of pure decoration, and keep any pinned scroll section compact (under 1.5 viewports) so mobile visitors never feel trapped.",
    },
    technicalNotes: {
      stack: "Cloudflare edge (DYNAMIC) + Webflow CMS + jQuery (626 KB HTML, 382ms TTFB, HSTS + nosniff).",
      motionAndEffects:
        "gsap@3.15.0 (ScrollTrigger, CustomEase, SplitText, TextPlugin), Splide, Swiper 10, Rive, and hero <video> (3,699 DOM nodes, 389 <img>, 2 initial console errors).",
      mobileAndPerf:
        "Heavy DOM (3,699 nodes) and 5 GSAP plugins + 2 slider runtimes increase hydration/TBT pressure on mid-range Android despite lazy image loading.",
      stackFit:
        "Rebuild the tabbed showcase and short pinned explainer via IntersectionObserver + CSS (0 KB), skipping Webflow, jQuery, Splide, and SplitText.",
    },
  },
  {
    id: "linear",
    name: "Linear",
    url: "https://linear.app/",
    type: "SaaS and Software",
    ownerCredit: "Linear Orbit, Inc.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/linear/desktop-1.jpg",
      desktop2: "/inspo/linear/desktop-2.jpg",
      phone: "/inspo/linear/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Near-black surface, disciplined typographic hierarchy, sharp full-width product UI showcased directly beneath the hero headline, and muted two-tone section statements.",
      whatToBorrow:
        "Lead with the real product interface big and razor-sharp above/near the fold, paired with two-tone statement headings.",
      howToDoBetter:
        "Balance Linear's cool monochrome restraint with strategic brand warmth (photography, focused accent colour) when targeting mainstream B2B or agency buyers.",
    },
    technicalNotes: {
      stack: "Cloudflare + GCP (s-maxage=1800, stale-while-revalidate), Next.js SSR (1,267 KB HTML, 686ms TTFB), strict CSP + same-origin referrer + skip link.",
      motionAndEffects:
        "Zero external animation runtimes (0 <canvas>, 0 <video>, 219 inline SVGs); subtle CSS opacity/transform transitions and self-hosted InterVariable.woff2.",
      mobileAndPerf:
        "Minimal JS waterfall (3 external scripts); relies on clean layout geometry instead of continuous GPU loops.",
      stackFit:
        "Direct architectural benchmark: adopt self-hosted variable .woff2, static/ISR edge caching, skip link, and CSP posture.",
    },
  },
  {
    id: "stripe",
    name: "Stripe",
    url: "https://stripe.com/",
    type: "SaaS and Software",
    ownerCredit: "Stripe, Inc.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/stripe/desktop-1.jpg",
      desktop2: "/inspo/stripe/desktop-2.jpg",
      phone: "/inspo/stripe/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Signature animated colour ribbon, crisp two-tone headlines, dense verified proof metrics (numbers, enterprise logos), and interactive product dashboards.",
      whatToBorrow:
        "One unmistakable signature motion focal point tied to the brand story, plus two-tone display headings.",
      howToDoBetter:
        "Tie signature motion directly to what the software does (e.g., an active scan line or live diff) rather than abstract gradient ribbons.",
    },
    technicalNotes: {
      stack: "nginx geo-localized (/en-my) Next.js Pages Router (788 KB HTML, 434ms TTFB), HSTS, allowlist CSP, XFO: SAMEORIGIN, <picture> (31) + srcset (63).",
      motionAndEffects:
        "WebGL gradient <canvas> (1), Rive, and interactive UI widgets across 75 async/defer scripts and 161 SVGs.",
      mobileAndPerf:
        "75 script tags + WebGL shader loop elevate mobile TBT/battery cost, though <picture> art-direction keeps image payloads responsive.",
      stackFit:
        "Reject WebGL shaders and analytics bloat; adopt <picture>/next/image discipline and modular interactive proof blocks.",
    },
  },
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.com/",
    type: "SaaS and Software",
    ownerCredit: "Notion Labs, Inc.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/notion/desktop-1.jpg",
      desktop2: "/inspo/notion/desktop-2.jpg",
      phone: "/inspo/notion/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Calm light canvas, clean application window layered over editorial artwork, tactile hand-drawn accents, and clear ecosystem integration diagrams.",
      whatToBorrow:
        "Framing a sharp application UI window against a rich photography or curated colour field backdrop.",
      howToDoBetter:
        "Ground the backdrop imagery in recognizable local customer work or real creative scenes rather than generic abstract illustration.",
    },
    technicalNotes: {
      stack: "Cloudflare + Vercel (x-vercel-cache: HIT, 329 KB HTML, 319ms TTFB), Next.js, HSTS, permissive CSP, JSON-LD.",
      motionAndEffects:
        "Rive illustrations, 138 SVGs, 100 <img> (79 lazy), self-hosted .woff2 fonts (51 scripts, 35 CSS links).",
      mobileAndPerf:
        "51 scripts and 35 stylesheets create extra asset waterfall work relative to lean Next App Router sites.",
      stackFit:
        "Borrow Vercel edge HIT + self-hosted fonts + framed app window visuals rendered via inline SVG/WebP without Rive overhead.",
    },
  },
  {
    id: "attio",
    name: "Attio",
    url: "https://attio.com/",
    type: "SaaS and Software",
    ownerCredit: "Attio Ltd.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/attio/desktop-1.jpg",
      desktop2: "/inspo/attio/desktop-2.jpg",
      phone: "/inspo/attio/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Bright, airy workspace aesthetic, product screens populated with realistic live-feeling data, and a sticky step-by-step index that transitions the adjacent product panel.",
      whatToBorrow:
        "Sticky numbered step list synced to a changing product visual for \"How it works\" storytelling.",
      howToDoBetter:
        "Animate micro-details inside the panel on step transitions (highlights dropping in sequentially) rather than abrupt static frame swaps.",
    },
    technicalNotes: {
      stack: "Cloudflare + Vercel (HIT, 1,077 KB HTML, 769ms TTFB), Next.js App Router, strict CSP + nosniff, 3 JSON-LD blocks, prefers-reduced-motion: Yes.",
      motionAndEffects:
        "2 <canvas> elements + Rive (372 SVGs, 42 ext scripts, 4 CSS links).",
      mobileAndPerf:
        "Large HTML (>1 MB) and 42 third-party/vendor scripts weigh on mobile parse time despite good prefers-reduced-motion support.",
      stackFit:
        "High fit for the sticky step-list + reactive panel pattern via IntersectionObserver (0 KB), skipping Rive and canvas overhead.",
    },
  },
  {
    id: "mercury",
    name: "Mercury",
    url: "https://mercury.com/",
    type: "SaaS and Software",
    ownerCredit: "Mercury Technologies, Inc.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/mercury/desktop-1.jpg",
      desktop2: "/inspo/mercury/desktop-2.jpg",
      phone: "/inspo/mercury/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Cinematic full-bleed photographic hero, calm high-trust editorial tone, and confident transitions into deep dark product showcase bands.",
      whatToBorrow:
        "One cinematic grounded photography moment combined with an intentional dark-and-light section rhythm.",
      howToDoBetter:
        "Choose photography directly showing target users doing the actual workflow rather than distant aspirational landscapes.",
    },
    technicalNotes: {
      stack: "Vercel Edge (HIT, s-maxage=86400, stale-while-revalidate=31449600, 225ms TTFB, 834 KB HTML), Next.js App Router, HSTS + XFO: SAMEORIGIN.",
      motionAndEffects:
        "1 <video>, 0 <canvas>, <picture> (27) + srcset (35), self-hosted variable .woff2 (Arcadia + Tiempos).",
      mobileAndPerf:
        "Zero <canvas> and disciplined <picture> responsive breakpoints protect mobile LCP and battery.",
      stackFit:
        "Strong blueprint for Vercel s-maxage edge caching, self-hosted variable fonts, and <picture>/next/image media hygiene.",
    },
  },
  {
    id: "ramp",
    name: "Ramp",
    url: "https://ramp.com/",
    type: "SaaS and Software",
    ownerCredit: "Ramp Business Corporation",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/ramp/desktop-1.jpg",
      desktop2: "/inspo/ramp/desktop-2.jpg",
      phone: "/inspo/ramp/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Punchy two-line value promise, unapologetic high-contrast accent colour, realistic physical/UI object shots, and oversized factual proof numbers.",
      whatToBorrow:
        "Concise promise-first hero copy paired with bold numerical proof blocks and a single high-contrast accent.",
      howToDoBetter:
        "Audit every stat strictly to verifiable live capabilities rather than inflated marketing averages.",
    },
    technicalNotes: {
      stack: "Cloudflare + Vercel (MISS, cache-control: no-store, 975 KB HTML, 612ms TTFB), Next.js + Webflow embeds, HSTS + reporting CSP.",
      motionAndEffects:
        "Lottie, Rive, 9 <canvas> elements, and 3 <video> loops (44 ext scripts).",
      mobileAndPerf:
        "Highest mobile GPU/CPU demand in the SaaS cohort (9 canvases + 3 videos + Lottie + Rive) alongside dynamic MISS SSR.",
      stackFit:
        "Reject multi-canvas/video stacks and no-store SSR; borrow clean tabular-nums stat strips built with plain CSS.",
    },
  },
  {
    id: "webflow",
    name: "Webflow",
    url: "https://webflow.com/",
    type: "SaaS and Software",
    ownerCredit: "Webflow, Inc.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/webflow/desktop-1.jpg",
      desktop2: "/inspo/webflow/desktop-2.jpg",
      phone: "/inspo/webflow/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Electric blue brand punch, high-impact case-study cards with outcome callouts, video embeds, and choreographed scroll/3D reveals.",
      whatToBorrow:
        "Side-by-side before/after case cards that make transformation legible in two seconds.",
      howToDoBetter:
        "Clearly label worked examples when real customer case studies are not yet published so trust stays intact.",
    },
    technicalNotes: {
      stack: "Cloudflare (HIT), Webflow SSR (575 KB HTML, 3,539ms initial response from MY), HSTS + CSP + XFO: SAMEORIGIN, skip link + prefers-reduced-motion.",
      motionAndEffects:
        "GSAP 3.15.0 + ScrollTrigger + SplitText + Lenis + Swiper 11 + Three.js r128 + Rive + 7 <video> blocks + Google Fonts CDN.",
      mobileAndPerf:
        "Stacking Three.js + GSAP + Lenis + Swiper + 7 videos introduces heavy runtime memory and network load on mobile.",
      stackFit:
        "Reject builder/3D runtime stack; borrow crisp before/after result card structure with clean CSS transitions.",
    },
  },
  {
    id: "framer",
    name: "Framer",
    url: "https://www.framer.com/",
    type: "SaaS and Software",
    ownerCredit: "Framer B.V.",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/framer/desktop-1.jpg",
      desktop2: "/inspo/framer/desktop-2.jpg",
      phone: "/inspo/framer/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Dark luminous UI glow, an interactive prompt input directly in the hero, and responsive micro-motion across interface cards.",
      whatToBorrow:
        "A tactile hero selector or mini sandbox visitors can click right away without navigating away.",
      howToDoBetter:
        "Keep interactive hero widgets strictly honest about whether outputs are pre-computed scenarios or live API calls.",
    },
    technicalNotes: {
      stack: "Framer/0a675d1 (1,814 KB HTML, 93ms CDN TTFB), HSTS + XFO: DENY, prefers-reduced-motion: Yes.",
      motionAndEffects:
        "Custom Framer motion module (motion.*.mjs), Rive, 1 <video>, 331 SVGs, 144 <img> (101 srcset).",
      mobileAndPerf:
        "1.81 MB HTML document and thousands of inline CSS custom properties add mobile DOM/style recalc cost.",
      stackFit:
        "Reject Framer SSR runtime; implement interactive hero tabs/selectors inside small React \"use client\" leaf islands.",
    },
  },
  {
    id: "boxcompute",
    name: "Boxcompute",
    url: "https://boxcompute.ai/",
    type: "SaaS and Software",
    ownerCredit: "BoxCompute",
    addedDate: "2026-11-22",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/boxcompute/desktop-1.jpg",
      desktop2: "/inspo/boxcompute/desktop-2.jpg",
      phone: "/inspo/boxcompute/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Warm paper-and-orange palette, memorable mascot character, crisp headline positioning (\"Stop chatting with AI. Give it a job.\"), and progressively revealed workflow cards.",
      whatToBorrow:
        "Warm approachable contrast against cold SaaS peers, witty plain-English headline, and an in-house mascot with personality.",
      howToDoBetter:
        "Ensure custom vector mascots actively demonstrate the workflow step rather than floating passively.",
    },
    technicalNotes: {
      stack: "Cloudflare (DYNAMIC, 48 KB HTML, 318ms TTFB), lean Vite/ESM delivery (2 scripts, 1 CSS, 0 Google Fonts), HSTS + nosniff + permissions-policy + skip link + JSON-LD.",
      motionAndEffects:
        "Lightweight SVG/CSS animations (122 inline SVGs, 5 <img>, 0 <canvas>, 0 <video> in HTML).",
      mobileAndPerf:
        "Lightest HTML (48 KB) in the entire SaaS group with fast parse and low memory overhead.",
      stackFit:
        "Excellent proof that character illustrations + progressive step cards require <50 KB HTML and zero heavy JS motion frameworks.",
    },
  },

  // 2. Personal Brand and Freelancer (1)
  {
    id: "hanees",
    name: "Hanees Hazli",
    url: "https://hanees.site/",
    type: "Personal Brand and Freelancer",
    ownerCredit: "Hanees Hazli",
    addedDate: "2026-11-26",
    favorite: true,
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/hanees/desktop-1.jpg",
      desktop2: "/inspo/hanees/desktop-2.jpg",
      phone: "/inspo/hanees/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Warm off-white paired with electric orange and stark black proof blocks; bold portrait anchor inside an orange disc; proof stacked everywhere (vertical reel grid, before/after comparison, stats band, data-led hooks).",
      whatToBorrow:
        "Proof-first storytelling rhythm, an interactive before/after drag slider, punchy data hooks, and fearless warm palette contrast.",
      howToDoBetter:
        "Adapt personal founder presence intentionally—pair real product output previews with drag-to-compare fixes for SaaS contexts.",
    },
    technicalNotes: {
      stack: "Static GitHub Pages (600s cache, 128 KB HTML, 495ms TTFB), Vite build, self-hosted .woff2 (Inter Tight), prefers-reduced-motion: Yes, JSON-LD (1).",
      motionAndEffects:
        "Self-hosted gsap.min.js + ScrollTrigger + lenis.min.js (window.gsap/ScrollTrigger/Lenis); 0 canvases, 0 videos, 14 <img>.",
      mobileAndPerf:
        "Verified:  Chromium load: only 435 KB total across 41 requests (117 KB JS, 181 KB images, 136 KB CSS, 945 DOM nodes).",
      stackFit:
        "Top benchmark for animated efficiency (435 KB). Replicate reveal feel in Next.js 16 via IntersectionObserver/CSS (~15 KB) or core npm GSAP without CDN scripts.",
    },
  },

  // 3. Corporate and B2B (7)
  {
    id: "vrs",
    name: "VR Solutions (VRS)",
    url: "https://vrs.com.my/",
    type: "Corporate and B2B",
    ownerCredit: "VR Solutions (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/vrs/desktop-1.jpg",
      desktop2: "/inspo/vrs/desktop-2.jpg",
      phone: "/inspo/vrs/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Deep navy authority with an atmospheric moving particle-wave canvas, spaced mono eyebrow labels, real facility photography, and clear group entity hierarchy.",
      whatToBorrow:
        "One restrained full-width atmospheric canvas behind a dark hero with clean eyebrow typography.",
      howToDoBetter:
        "Make canvas particles subtly echo the product domain rather than generic abstract waves, and disable smooth loops on touch/low-power devices.",
    },
    technicalNotes: {
      stack: "nginx, redirects vrs.com.my → vrs-global.co, WordPress 7.1.5 custom/Astro theme (55 KB HTML, 452ms TTFB, Google Fonts CDN, skip link).",
      motionAndEffects:
        "1 lightweight <canvas> particle wave, CSS transitions (2 scripts, 2 CSS files; zero GSAP/Swiper globals).",
      mobileAndPerf:
        "Verified:  Chromium load: 618 KB total (15 requests, 7 KB JS, 587 KB images, 21 KB CSS, 461 DOM nodes).",
      stackFit:
        "Proves a hero <canvas> can stay ultra-lean (7 KB JS). In Next.js 16, pair with IntersectionObserver pause + static CSS mobile fallback.",
    },
  },
  {
    id: "nextplus",
    name: "Nextplus System",
    url: "https://nextplus.com.my/",
    type: "Corporate and B2B",
    ownerCredit: "Nextplus System (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/nextplus/desktop-1.jpg",
      desktop2: "/inspo/nextplus/desktop-2.jpg",
      phone: "/inspo/nextplus/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "High-contrast command-centre photography, rich deep purple accent, clickable multi-part interactive solutions wheel, and horizontal showcase gallery.",
      whatToBorrow:
        "A clickable radial/segmented wheel letting visitors inspect core capabilities or modules in one compact stage.",
      howToDoBetter:
        "Guarantee full keyboard navigation and cleanly collapse radial wheels into stacked tap lists below 768px.",
    },
    technicalNotes: {
      stack: "nginx, Laravel + Vite + React (no-cache, private, 24 KB HTML, 308ms TTFB), self-hosted .woff2, JSON-LD (2), lucide-react.",
      motionAndEffects:
        "Module-bundled GSAP ScrollTrigger (/build/assets/ScrollTrigger-*.js), interactive solution wheel (0 global script leaks).",
      mobileAndPerf:
        "Verified:  Chromium load: 1,041 KB total (96 requests, 283 KB JS, 525 KB images, 214 KB CSS, 1,641 DOM nodes).",
      stackFit:
        "Clean React architecture cousin; interactive multi-part selector drops cleanly into a Next.js \"use client\" leaf island with keyboard ARIA tabs.",
    },
  },
  {
    id: "mewah-tech",
    name: "Mewah Tech (MTSS)",
    url: "https://mewahtech.com/",
    type: "Corporate and B2B",
    ownerCredit: "Mewah Technology Supply & Services (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/mewah-tech/desktop-1.jpg",
      desktop2: "/inspo/mewah-tech/desktop-2.jpg",
      phone: "/inspo/mewah-tech/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Real cut-out Malaysian team portrait anchored in the hero, credible partner/agency logo band, and photo-rich service cards.",
      whatToBorrow:
        "Authentic local team photography and foreground cutout treatments that humanize technical B2B offerings.",
      howToDoBetter:
        "Dial down visual density in multi-card grids—one crisp focal cutout outperforms crowded icon-plus-photo montages.",
    },
    technicalNotes: {
      stack: "LiteSpeed (cache-control: no-store, 2,301ms TTFB), WordPress 7.1.5 + Breakdance (106 KB HTML, 15 CSS, Google Fonts CDN).",
      motionAndEffects:
        "Breakdance reveal rules (0 canvases/videos, 4 scripts; 126 <img> with only 17 lazy).",
      mobileAndPerf:
        "2.3s origin TTFB (no-store) and 109 eager <img> tags hurt mobile LCP on 4G.",
      stackFit:
        "Adopt cutout portrait styling via next/image WebP/AVIF (priority on hero cutout only, loading=\"lazy\" below fold) + Vercel edge caching.",
    },
  },
  {
    id: "keris-sakti",
    name: "Keris Sakti Group",
    url: "https://kerissaktigroup.com/",
    type: "Corporate and B2B",
    ownerCredit: "Keris Sakti Group (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "partial",
    statusNote: "Partial capture: origin displays a security browser check on first load.",
    screenshots: {
      desktop1: "/inspo/keris-sakti/desktop-1.jpg",
      desktop2: "/inspo/keris-sakti/desktop-2.jpg",
      phone: "/inspo/keris-sakti/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Commanding black-and-crimson contrast, bold anniversary numerals, Malaysia regional distribution map, product carousel, and numbered (01/02/03) service framing.",
      whatToBorrow:
        "A dedicated Malaysia geographic map visual to communicate nationwide market coverage.",
      howToDoBetter:
        "Never place bot/security interstitials ahead of public marketing pages—they interrupt first impressions and block preview captures.",
    },
    technicalNotes: {
      stack: "Hostinger CDN (hcdn) + PHP 8.2.36, WordPress 7.1.5 + Elementor + LiteSpeed (167 KB HTML, 145ms TTFB, 28 scripts, 41 CSS, csp: upgrade-insecure-requests).",
      motionAndEffects:
        "Elementor + Lottie + Swiper 8 + vendor swiper-bundle, interactive outlet map, numeral counters.",
      mobileAndPerf:
        "41 stylesheets + 28 scripts create heavy waterfall bloat; initial headless Chromium hit encountered Checking your browser... interstitial (403/404 console errors).",
      stackFit:
        "Reject 41-CSS Elementor bundles and origin interstitials; implement any regional Malaysia map as a lightweight inline <svg> (<4 KB).",
    },
  },
  {
    id: "glide-marine",
    name: "Glide Marine",
    url: "https://glidemarine.com.my/",
    type: "Corporate and B2B",
    ownerCredit: "Glide Marine (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/glide-marine/desktop-1.jpg",
      desktop2: "/inspo/glide-marine/desktop-2.jpg",
      phone: "/inspo/glide-marine/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Confident full-bleed industrial photography hero paired with structured deep-navy blocks, engine detail gallery, and certification logo strip.",
      whatToBorrow:
        "Full-bleed moody photography anchored by deep navy reading sections.",
      howToDoBetter:
        "Reinforce gradient scrims behind white display typography over bright photo highlights for reliable WCAG contrast.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 229ms TTFB), www redirect, WordPress 6.8.13 + Breakdance (185 KB HTML, 10 scripts, 23 CSS, Google Fonts CDN, prefers-reduced-motion: Yes).",
      motionAndEffects:
        "External unpkg gsap@3.12.2 + ScrollTrigger + Breakdance Swiper 12 (66 <img>, 0 lazy, 53 srcset).",
      mobileAndPerf:
        "23 CSS files + 0 lazy images + blocking external unpkg GSAP scripts slow initial mobile paint.",
      stackFit:
        "Replicate full-bleed hero + navy contrast bands via static Vercel HTML and self-hosted next/image.",
    },
  },
  {
    id: "wsh-law",
    name: "Wan Shahrizal, Hari & Co",
    url: "https://wshlaw.my/",
    type: "Corporate and B2B",
    ownerCredit: "Wan Shahrizal, Hari & Co (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/wsh-law/desktop-1.jpg",
      desktop2: "/inspo/wsh-law/desktop-2.jpg",
      phone: "/inspo/wsh-law/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Premium maroon-and-black editorial authority, confident partner photography, crisp count-up trust stats (25+ years, RM50m), clean sans-serif hierarchy, and practice-area carousel.",
      whatToBorrow:
        "Restrained dark palette paired with factual animated stat counters and generous editorial whitespace.",
      howToDoBetter:
        "Apply strict tabular-nums alignment and animate only verified numbers rather than decorative approximations.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 559ms TTFB), WordPress 7.1.5 + Breakdance (59 KB HTML, 12 scripts, 15 CSS, Google Fonts CDN, skip link).",
      motionAndEffects:
        "External unpkg gsap@3.12.2 + ScrollTrigger + Breakdance Swiper 12 (window.gsap/ScrollTrigger/Swiper).",
      mobileAndPerf:
        "Verified:  Chromium load: 1,315 KB total (37 requests, 79 KB JS, 884 KB images, 27 KB CSS, 320 DOM nodes — cleanest DOM among WordPress sites).",
      stackFit:
        "Great precedent for low-DOM (320 nodes) authority sites; replicate count-up stats with a 15-line React IntersectionObserver + rAF hook (0 KB GSAP).",
    },
  },
  {
    id: "laundry-stations",
    name: "Laundry Stations",
    url: "https://laundrystations.com.my/",
    type: "Corporate and B2B",
    ownerCredit: "Laundry Stations Sdn Bhd (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "unavailable",
    statusNote: "Unavailable: site HTML loads, but 42 Breakdance CSS/JS plugin assets return HTTP 404 on origin.",
    screenshots: {},
    designNotes: {
      whatWorks:
        "Visual capture unavailable because origin stylesheets returned 404 across both browser sessions; retained in catalog for future verification once repaired.",
      whatToBorrow:
        "Re-evaluate visual direction only after the live domain restores its broken stylesheet pipeline.",
      howToDoBetter:
        "Verify production styling integrity after deployments so broken CSS cache paths never ship unstyled HTML.",
    },
    technicalNotes: {
      stack: "Cloudflare (DYNAMIC), WordPress + Breakdance 2.0.0 (82 KB HTML, 1,527ms TTFB, 75 <img>, Google Fonts CDN).",
      motionAndEffects:
        "HTML references gsap@3.12.2, ScrollTrigger, AwesomeMenu, BreakdanceEntrance, and BreakdancePopup, all failing to initialize.",
      mobileAndPerf:
        "Verified:  Retry root cause: /wp-content/uploads/breakdance/css/global-settings.css, post-17.css, and 42 Breakdance plugin assets return HTTP 404, causing runtime ReferenceErrors and unstyled SSR HTML.",
      stackFit:
        "Reinforces immutable content-hashed CSS chunks in Next.js (_next/static/...) so HTML and CSS versions can never drift into 404 mismatches.",
    },
  },

  // 4. Travel and Property (3)
  {
    id: "voyserra",
    name: "Voyserra Vacation",
    url: "https://voyserra.com.my/",
    type: "Travel and Property",
    ownerCredit: "Voyserra Vacation (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/voyserra/desktop-1.jpg",
      desktop2: "/inspo/voyserra/desktop-2.jpg",
      phone: "/inspo/voyserra/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Framed sunset-over-wing photographic hero inside crisp rounded corners, floating top nav, bold oversized destination titles on cards, and interactive filter tabs.",
      whatToBorrow:
        "Cinematic rounded hero framing + oversized display card headings + clean category tab switching.",
      howToDoBetter:
        "Add a subtle dark top gradient backdrop behind floating nav links so legibility holds over bright sky highlights.",
    },
    technicalNotes: {
      stack: "nginx, Laravel + Vite + React (no-cache, private, 424 KB HTML, 1,891ms TTFB, lucide-react, lang=\"ms\").",
      motionAndEffects:
        "44 <img> (39 lazy, 0 srcset), 170 inline SVGs (lucide-react), React filter tabs.",
      mobileAndPerf:
        "1.89s uncached PHP TTFB and 424 KB SSR payload slow first paint without srcset responsive sizing.",
      stackFit:
        "Static Next.js App Router slashes TTFB from 1.89s to ~20ms while preserving the framed hero + filter tab interaction.",
    },
  },
  {
    id: "abz-tours",
    name: "ABZ Tours",
    url: "https://abztours.com/",
    type: "Travel and Property",
    ownerCredit: "ABZ Tours Sdn Bhd (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/abz-tours/desktop-1.jpg",
      desktop2: "/inspo/abz-tours/desktop-2.jpg",
      phone: "/inspo/abz-tours/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Crisp scenic hero with one electric-lime focal headline word, grounded heritage trust strip (since 1968), scannable regional grid cards, and transparent price tiers.",
      whatToBorrow:
        "Single-word accent highlighting inside an editorial headline paired with a compact hero trust strip.",
      howToDoBetter:
        "Avoid blocking first-time visitors with an aggressive entry promotional pop-up over the hero.",
    },
    technicalNotes: {
      stack: "nginx, Laravel + Vite + React (no-cache, private, 595 KB HTML, 1,138ms TTFB, bundled ScrollTrigger + PromotionalBannerModal + lucide-react).",
      motionAndEffects:
        "ScrollTrigger scroll reveals, entry popup modal (PromotionalBannerModal-*.js), 96 <img> (81 lazy, 0 srcset), 349 SVGs.",
      mobileAndPerf:
        "595 KB HTML + 1.14s TTFB + immediate popup overlay create mobile LCP and UX friction.",
      stackFit:
        "Adopt headline highlight typography + inline trust strip; skip blocking modals entirely.",
    },
  },
  {
    id: "bilik-sewa-malaysia",
    name: "Bilik Sewa Malaysia",
    url: "https://biliksewamalaysia.com/",
    type: "Travel and Property",
    ownerCredit: "Bilik Sewa Malaysia (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/bilik-sewa-malaysia/desktop-1.jpg",
      desktop2: "/inspo/bilik-sewa-malaysia/desktop-2.jpg",
      phone: "/inspo/bilik-sewa-malaysia/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "High-contrast orange-and-navy palette, local cutout portrait alongside floating feature callout cards, a genuinely useful search widget directly in the hero, and a clear 3-step guide.",
      whatToBorrow:
        "Embedding a functional interactive widget inside the hero alongside authentic local human photography.",
      howToDoBetter:
        "Keep floating callouts crisp and content-dense (plain metric rows/verdict text), steering clear of noisy pill chips.",
    },
    technicalNotes: {
      stack: "nginx, WordPress 7.1.5 custom theme (/wp-content/themes/biliksewa/, 64 KB HTML, 1,055ms TTFB, Google Fonts CDN, lang=\"ms-MY\", skip link + prefers-reduced-motion: Yes).",
      motionAndEffects:
        "jsdelivr GSAP 3.13.0 + ScrollTrigger + bespoke home-motion.js (window.gsap/ScrollTrigger = true); 0 canvases/videos.",
      mobileAndPerf:
        "Verified:  Chromium load: 1,071 KB total across 19 requests (53 KB JS, 376 KB images, 17 KB CSS, 600 DOM nodes) — cleanest WordPress build in the group.",
      stackFit:
        "Excellent model for disciplined CSS (17 KB) + functional hero widget + cutout photography rendered cleanly via next/image.",
    },
  },

  // 5. E-commerce and Sales Pages (2)
  {
    id: "kembara-meals",
    name: "Kembara Meals",
    url: "https://kembarameals.com/",
    type: "E-commerce and Sales Pages",
    ownerCredit: "Kembara Meals (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/kembara-meals/desktop-1.jpg",
      desktop2: "/inspo/kembara-meals/desktop-2.jpg",
      phone: "/inspo/kembara-meals/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Dramatic black-and-red adventure energy, kinetic headline reveal, animated dotted world map with pins, tactile packaging/product photography, and richly choreographed scroll reveals.",
      whatToBorrow:
        "Bold typographic title reveal rhythm and high-contrast product-in-context staging.",
      howToDoBetter:
        "Trim heavy scroll choreography dramatically on phones—48 concurrent triggers overwhelm mobile scrolling.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 2,741ms TTFB), WordPress 7.1.5 + WooCommerce + Breakdance (226 KB HTML, 29 scripts, 23 CSS, Google Fonts CDN, prefers-reduced-motion: Yes).",
      motionAndEffects:
        "External unpkg gsap@3.12.2 + ScrollTrigger + Breakdance Swiper 8 + 1 <canvas> dotted world map (48 scroll triggers).",
      mobileAndPerf:
        "Verified:  Heaviest Chromium load audited: 19,429 KB (~19.4 MB) across 133 requests (528 KB JS, 4,491 KB images, 1,541 DOM nodes, 2.74s TTFB).",
      stackFit:
        "Critical cautionary benchmark for mobile weight budgeting—keep scroll beats minimal (<= 8–12), enforce <150 KB WebP assets, and drop WooCommerce/Breakdance overhead.",
    },
  },
  {
    id: "kerepek-mastuki",
    name: "Kerepek Mastuki",
    url: "https://kerepekmastuki.com/",
    type: "E-commerce and Sales Pages",
    ownerCredit: "Kerepek Mastuki (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/kerepek-mastuki/desktop-1.jpg",
      desktop2: "/inspo/kerepek-mastuki/desktop-2.jpg",
      phone: "/inspo/kerepek-mastuki/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Unmistakable Malaysian mass-market warmth, vibrant promo banners, crisp product card grids, and visible social proof counters.",
      whatToBorrow:
        "Direct, energetic local consumer warmth that avoids sterile corporate templates.",
      howToDoBetter:
        "Replace rotating hero promo sliders (visitors scroll past sliders quickly) with one decisive static value proposition and CTA.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 2,174ms TTFB), WordPress 7.1.5 + WooCommerce + Breakdance (619 KB HTML, 35 scripts, 16 CSS, Google Fonts CDN).",
      motionAndEffects:
        "Breakdance Swiper 12 hero slider + 2 embedded <video> tags + 341 <img> (332 srcset).",
      mobileAndPerf:
        "619 KB uncached HTML + 341 images + 2 videos + 35 scripts weigh heavily on 4G mobile.",
      stackFit:
        "Reject multi-video hero carousels; keep hero above-the-fold focused on one crisp focal visual.",
    },
  },

  // 6. Education and Training (2)
  {
    id: "muallim-arif",
    name: "Muallim Arif",
    url: "https://muallimarif.com/",
    type: "Education and Training",
    ownerCredit: "Empayar Muallim Arif (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/muallim-arif/desktop-1.jpg",
      desktop2: "/inspo/muallim-arif/desktop-2.jpg",
      phone: "/inspo/muallim-arif/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Rich purple brand identity with patterned textures, energetic cutout portraits, punchy natural-register Malaysian pain-point copy, and structured FAQ accordion.",
      whatToBorrow:
        "Conversational pain-point cards phrased in the customer's exact spoken words rather than stiff corporate jargon.",
      howToDoBetter:
        "Tighten vertical page length dramatically—concise proof-backed bands convert B2B buyers faster than marathon long-form sales letters.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 2,588ms TTFB), WordPress 7.1.5 + WooCommerce + Breakdance (120 KB HTML, 23 scripts, 23 CSS, HSTS + XFO: SAMEORIGIN, Google Fonts CDN).",
      motionAndEffects:
        "Breakdance Swiper 8 carousel + CSS accordion blocks (0 canvases/videos).",
      mobileAndPerf:
        "2.59s TTFB + 23 JS / 23 CSS requests is avoidable overhead for a text-and-portrait funnel.",
      stackFit:
        "Use native HTML <details> FAQs (0 KB JS) + crisp pain-point grids served statically from Vercel edge.",
    },
  },
  {
    id: "atb",
    name: "Akademi Teknikal Bitara (ATB)",
    url: "https://atbitara.com/",
    type: "Education and Training",
    ownerCredit: "Akademi Teknikal Bitara (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/atb/desktop-1.jpg",
      desktop2: "/inspo/atb/desktop-2.jpg",
      phone: "/inspo/atb/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "High-contrast crimson branding, dynamic action cutouts (skilled trades), official accreditation strips, stat callouts, and structured course cards.",
      whatToBorrow:
        "Action-oriented real photography paired cleanly with an accreditation / capability proof strip.",
      howToDoBetter:
        "Consolidate font scale steps and spacing rhythm so the layout feels calmer and easier to scan on small phones.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, fast 94ms origin TTFB), WordPress 7.1.5 + Breakdance (195 KB HTML, 17 scripts, 24 CSS, Google Fonts CDN, lang=\"ms-MY\").",
      motionAndEffects:
        "Standard Breakdance reveal classes (0 GSAP/Canvas/Video globals, 58 <img> with 49 srcset).",
      mobileAndPerf:
        "Fast TLS/origin ping (94ms), though 24 stylesheets + 17 scripts fragment caching.",
      stackFit:
        "High fit for action cutouts + structured accreditation strips powered by next/image.",
    },
  },

  // 7. Sports and Racing (3)
  {
    id: "zk-racing",
    name: "ZK Racing",
    url: "https://zkracing.com.my/",
    type: "Sports and Racing",
    ownerCredit: "ZK Racing (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/zk-racing/desktop-1.jpg",
      desktop2: "/inspo/zk-racing/desktop-2.jpg",
      phone: "/inspo/zk-racing/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Bold racing crimson palette, sharp rider portrait hero framing with clear typography labels, clean editorial update grid, and live team feed.",
      whatToBorrow:
        "High-energy portrait photography with disciplined edge framing and high contrast.",
      howToDoBetter:
        "Structure differs heavily toward sports news publishing; avoid heavy social-wall embeds on conversion-focused sites.",
    },
    technicalNotes: {
      stack: "LiteSpeed (no-store, 980ms TTFB), WordPress 7.1.5 + WooCommerce + Breakdance (117 KB HTML, 24 scripts, 31 CSS, Google Fonts CDN).",
      motionAndEffects:
        "insta-gallery Swiper 5.0.5 embed + Breakdance galleries (27 lazy <img>, 24 srcset).",
      mobileAndPerf:
        "31 stylesheets + 24 scripts for an editorial landing layout create avoidable mobile parse overhead.",
      stackFit:
        "Borrow bold portrait photography contrast only; skip third-party social feed plugins.",
    },
  },
  {
    id: "motomini-malaysia",
    name: "MotoMini Malaysia",
    url: "https://minigpmalaysia.com/",
    type: "Sports and Racing",
    ownerCredit: "MotoMini Malaysia (via Senicode)",
    addedDate: "2026-11-26",
    captureStatus: "unavailable",
    statusNote: "Unreachable: domain failed DNS lookup (ENOTFOUND) during Nov 2026 checks.",
    screenshots: {},
    designNotes: {
      whatWorks:
        "Site did not resolve on any checked network; kept in the portfolio catalog as a broken-link record until domain DNS is restored.",
      whatToBorrow: "—",
      howToDoBetter:
        "Audit external portfolio and partner links periodically so dead DNS domains don't linger silently.",
    },
    technicalNotes: {
      stack: "Verified:  DNS resolution failed (ENOTFOUND in 109ms) on both 26 Nov checks.",
      motionAndEffects: "Unverifiable:  No HTTP response available.",
      mobileAndPerf: "Unverifiable:  Domain offline.",
      stackFit: "Monitor uptime/DNS health before linking in external portfolio showcases.",
    },
  },
  {
    id: "mark-motorsport",
    name: "Mark Motorsport",
    url: "https://markmotorsport.com/",
    type: "Sports and Racing",
    ownerCredit: "Mark Motorsport",
    addedDate: "2026-11-26",
    captureStatus: "unavailable",
    statusNote: "Unreachable: domain failed DNS lookup (ENOTFOUND) during Nov 2026 checks.",
    screenshots: {},
    designNotes: {
      whatWorks:
        "Site did not resolve on any checked network; kept as an index record until DNS resolves again.",
      whatToBorrow: "—",
      howToDoBetter:
        "Verify domain renewal/DNS health before featuring client URLs as active visual benchmarks.",
    },
    technicalNotes: {
      stack: "Verified:  DNS resolution failed (ENOTFOUND in 56ms) on both 26 Nov checks.",
      motionAndEffects: "Unverifiable:  No HTTP response available.",
      mobileAndPerf: "Unverifiable:  Domain offline.",
      stackFit: "Verify live DNS before inspecting or benchmarking.",
    },
  },

  // 8. Web Studio (1)
  {
    id: "senicode",
    name: "Senicode Solutions",
    url: "https://senicode.com/",
    portfolioUrl: "https://senicode.com/portfolios",
    type: "Web Studio",
    ownerCredit: "Senicode Solutions Sdn Bhd",
    addedDate: "2026-11-26",
    favorite: true,
    captureStatus: "captured",
    screenshots: {
      desktop1: "/inspo/senicode/desktop-1.jpg",
      desktop2: "/inspo/senicode/desktop-2.jpg",
      phone: "/inspo/senicode/phone.jpg",
    },
    designNotes: {
      whatWorks:
        "Craft benchmark behind the Malaysian studio group: deep navy-and-teal palette, hero hardware mockups showcasing client websites, and clean SaaS product showcase cards with dimensional illustration.",
      whatToBorrow:
        "Executive craft discipline—using this studio's client sites for visual diversity and this page for build-quality standards.",
      howToDoBetter:
        "Keep SaaS product pages focused on real interactive screens rather than generic device bezel frames.",
    },
    technicalNotes: {
      stack: "nginx, Laravel + Vite + React (no-cache, private, 100 KB HTML, 669ms TTFB, lucide-react, self-hosted .woff2, JSON-LD). Portfolio index lists 9 live/archived builds.",
      motionAndEffects:
        "1 inline <canvas>, 89 <img> (86 lazy, 0 srcset), 50 SVGs.",
      mobileAndPerf:
        "Verified:  Chromium load: 2,362 KB (~2.3 MB) across 81 requests (213 KB JS, 1,198 KB images, 94 KB CSS, 790 DOM nodes).",
      stackFit:
        "Strong DOM hygiene (790 nodes); adding Next.js static edge caching + next/image WebP/AVIF trims their 2.36 MB payload under 600 KB.",
    },
  },
];
