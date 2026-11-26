import React from "react";
import AppleBlurFadeText from "./components/text-animations/AppleBlurFadeText";
import FloatingGlassNavbar from "./components/navbars/FloatingGlassNavbar";
import GlowBentoCard from "./components/bento-grids/GlowBentoCard";
import CommandMegaMenu from "./components/dropdowns/CommandMegaMenu";
import BeforeAfterDragCompare from "./components/comparisons/BeforeAfterDragCompare";
import TactileChevronButton from "./components/buttons/TactileChevronButton";
import SeamlessLogoMarquee from "./components/marquees/SeamlessLogoMarquee";
import SegmentedFilterTabs from "./components/tabs/SegmentedFilterTabs";

export interface RegistryItem {
  id: string;
  title: string;
  category: string;
  motionPattern?: string;
  description: string;
  tags: string[];
  sourceInspo: string;
  component: React.ComponentType;
  codeSnippet: string;
}

export const CATEGORIES = [
  "All Elements",
  "Navbars",
  "Dropdowns and Mega Menus",
  "Mobile Menus",
  "Hero Sections",
  "Buttons and Hover States",
  "Cards",
  "Bento Grids",
  "Tabs and Toggles",
  "Carousels and Sliders",
  "Before/After and Comparisons",
  "Forms and Inputs",
  "Pricing Tables",
  "Testimonials and Reviews",
  "Stats and Counters",
  "Logo Strips and Marquees",
  "FAQ and Accordions",
  "CTA Bands",
  "Footers",
  "Sections",
  "Text Animations",
  "Interactive Widgets",
  "Micro-Interactions",
  "Scroll Dynamics",
  "Page Transitions",
  "Cursor Effects",
  "Loaders and Preloaders",
  "Image and Video Galleries",
  "Maps",
  "3D & WebGL",
] as const;

export const REGISTRY: RegistryItem[] = [
  {
    id: "command-mega-menu",
    title: "Multi-Column Command Mega Menu",
    category: "Dropdowns and Mega Menus",
    motionPattern: "entrance",
    description:
      "Accessible multi-column dropdown navigation with directional Framer Motion entrance, grouped icon rows, Esc/outside-click dismiss, and reduced-motion compliance.",
    tags: ["Dropdown", "Mega Menu", "Keyboard A11y", "Framer Motion", "Navigation"],
    sourceInspo: "SaaS Multi-Column Nav Patterns",
    component: CommandMegaMenu,
    codeSnippet: `// CommandMegaMenu.tsx (Cool Zinc + Emerald / Sky)
"use client";
import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Layers } from "lucide-react";

export default function CommandMegaMenu() {
  const [open, setOpen] = useState(true);
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <span className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <Layers className="h-4 w-4 text-emerald-400" /> Northstar
        </span>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-emerald-400"
        >
          Platform <ChevronDown className={open ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-zinc-800 bg-zinc-900/75 p-5 sm:grid-cols-2"
          >
            <div>
              <p className="font-mono text-[11px] uppercase text-zinc-500">Core Platform</p>
              <p className="mt-2 text-xs font-semibold text-zinc-100">Workflow Engine</p>
              <p className="text-[11px] text-zinc-400">Deterministic rule pipelines</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase text-zinc-500">Quality & Ship</p>
              <p className="mt-2 text-xs font-semibold text-zinc-100">Automated Audits</p>
              <p className="text-[11px] text-zinc-400">Pre-release frame checks</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}`,
  },
  {
    id: "before-after-drag-compare",
    title: "Pointer & Keyboard Before/After Compare Slider",
    category: "Before/After and Comparisons",
    motionPattern: "hover-press",
    description:
      "Smooth CSS clip-path split comparison card supporting mouse/touch pointer capture and an accessible range slider with cool slate and emerald states.",
    tags: ["Comparison", "Slider", "Pointer Capture", "Clip-Path", "A11y"],
    sourceInspo: "Interactive Before/After Studio Compare",
    component: BeforeAfterDragCompare,
    codeSnippet: `// BeforeAfterDragCompare.tsx
"use client";
import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfterDragCompare() {
  const [split, setSplit] = useState(52);
  const trackRef = useRef<HTMLDivElement>(null);
  const setFromX = (x: number) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r) return;
    setSplit(Math.max(8, Math.min(92, Math.round(((x - r.left) / r.width) * 100))));
  };
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div
        ref={trackRef}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setFromX(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons === 1) setFromX(e.clientX); }}
        className="relative h-56 select-none overflow-hidden rounded-xl border border-zinc-800 bg-slate-950 touch-none cursor-ew-resize"
      >
        <div className="absolute inset-0 p-6 text-emerald-400 font-mono text-xs">AFTER · VERIFIED</div>
        <div className="absolute inset-0 bg-zinc-900 p-6 text-sky-400 font-mono text-xs" style={{ clipPath: \`inset(0 \${100 - split}% 0 0)\` }}>
          BEFORE · UNCHECKED
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-emerald-400" style={{ left: \`\${split}%\` }}>
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-400 bg-zinc-950 text-emerald-300">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>
      <input type="range" min={8} max={92} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="mt-3 w-full accent-emerald-400" />
    </div>
  );
}`,
  },
  {
    id: "tactile-chevron-button",
    title: "Chevron-Morph & Tactile Hover CTA Buttons",
    category: "Buttons and Hover States",
    motionPattern: "hover-press",
    description:
      "Pointer-aware CTA buttons featuring a chevron-to-arrow hover slide, cool sky rim accent, 44px touch targets, and crisp active compression.",
    tags: ["Buttons", "Hover", "Chevron Slide", "Micro-Interaction", "Touch Target"],
    sourceInspo: "Fintech & Studio CTA Patterns",
    component: TactileChevronButton,
    codeSnippet: `// TactileChevronButton.tsx
import { ArrowRight, ChevronRight } from "lucide-react";

export function ChevronSlideButton({ label = "Start free audit" }) {
  return (
    <button
      type="button"
      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-150 hover:bg-emerald-400 active:scale-[0.98]"
    >
      <span>{label}</span>
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <ChevronRight className="h-4 w-4 transition-all duration-150 group-hover:translate-x-2 group-hover:opacity-0" />
        <ArrowRight className="absolute h-4 w-4 -translate-x-2 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </button>
  );
}`,
  },
  {
    id: "seamless-logo-marquee",
    title: "GPU-Composited Edge-Masked Logo Marquee",
    category: "Logo Strips and Marquees",
    motionPattern: "marquee",
    description:
      "Zero-JS continuous infinite horizontal track using CSS translate3d(-50%, 0, 0), gradient edge fade masks, pause toggle, and reduced-motion wrapping grid fallback.",
    tags: ["Marquee", "CSS Keyframes", "Logos", "Reduced Motion", "GPU"],
    sourceInspo: "Minimal Enterprise Trust Strips",
    component: SeamlessLogoMarquee,
    codeSnippet: `// SeamlessLogoMarquee.tsx
export function SeamlessMarqueeTrack({ items }: { items: string[] }) {
  return (
    <div
      className="relative overflow-hidden py-4"
      style={{ maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)" }}
    >
      <div className="flex w-max gap-4 animate-[marquee_22s_linear_infinite] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full">
        {[...items, ...items].map((label, i) => (
          <div key={i} className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-300">
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: "segmented-filter-tabs",
    title: "Segmented Spring Indicator Filter Tabs",
    category: "Tabs and Toggles",
    motionPattern: "entrance",
    description:
      "Accessible ARIA tablist with shared layoutId emerald pill transition, tabular-nums KPI readout, and reduced-motion instant swap.",
    tags: ["Tabs", "layoutId", "Framer Motion", "ARIA", "Tabular Nums"],
    sourceInspo: "Interactive Feature Switcher",
    component: SegmentedFilterTabs,
    codeSnippet: `// SegmentedFilterTabs.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SegmentedFilterTabs() {
  const [active, setActive] = useState("Core Web Vitals");
  const tabs = ["Core Web Vitals", "Policy Guardrails", "Global Edge"];
  return (
    <div role="tablist" className="flex gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1">
      {tabs.map((tab) => (
        <button key={tab} role="tab" aria-selected={active === tab} onClick={() => setActive(tab)} className="relative flex-1 rounded-lg px-3 py-2 text-xs font-medium">
          {active === tab && <motion.div layoutId="tab-pill" className="absolute inset-0 rounded-lg bg-emerald-400" />}
          <span className={active === tab ? "relative z-10 font-semibold text-zinc-950" : "relative z-10 text-zinc-400"}>{tab}</span>
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    id: "apple-blur-fade-text",
    title: "Apple Progressive Blur-to-Focus Text Entrance",
    category: "Text Animations",
    motionPattern: "text",
    description:
      "Cinematic progressive word-by-word blur-to-focus typography entrance animation with spring easing.",
    tags: ["Apple", "Typography", "Framer Motion", "Hero", "Entrance"],
    sourceInspo: "Apple Product Keynote / Vision Pro Showcase",
    component: AppleBlurFadeText,
    codeSnippet: `// AppleBlurFadeText.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function AppleBlurFadeText({ headline = "Engineered for speed." }) {
  const words = headline.split(" ");
  return (
    <h2 className="text-3xl font-semibold tracking-tight text-white">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-1.5"
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}`,
  },
  {
    id: "floating-glass-navbar",
    title: "Frosted Glass Floating Pill Navbar",
    category: "Navbars",
    motionPattern: "page-transition",
    description:
      "Centrally floating pill navigation bar with active sliding indicator, backdrop-blur-xl, and responsive mobile drawer.",
    tags: ["Navbar", "Glassmorphism", "Sliding Pill", "Responsive", "Header"],
    sourceInspo: "Vercel / Linear Navigation Bar",
    component: FloatingGlassNavbar,
    codeSnippet: `// FloatingGlassNavbar.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function FloatingGlassNavbar() {
  const [active, setActive] = useState("Overview");
  const tabs = ["Overview", "Features", "Showcase"];
  return (
    <nav className="flex items-center gap-1 rounded-full border border-zinc-700/60 bg-zinc-900/80 px-4 py-2 shadow-2xl backdrop-blur-xl">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className="relative rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300"
        >
          {active === tab && (
            <motion.div
              layoutId="pill"
              className="absolute inset-0 rounded-full bg-white shadow-sm"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className={active === tab ? "relative z-10 text-zinc-950 font-semibold" : "relative z-10"}>
            {tab}
          </span>
        </button>
      ))}
    </nav>
  );
}`,
  },
  {
    id: "glow-bento-card",
    title: "Mouse-Tracking Spotlight Glow Bento Card",
    category: "Bento Grids",
    motionPattern: "cursor",
    description:
      "Interactive card with dynamic cursor-tracking radial border glow, tabular-nums specs, and tactile button action.",
    tags: ["Bento Grid", "Cursor Spotlight", "Radial Glow", "Cards", "Interactive"],
    sourceInspo: "Raycast / Linear Feature Matrix",
    component: GlowBentoCard,
    codeSnippet: `// GlowBentoCard.tsx
"use client";
import React, { useRef, useState } from "react";

export default function GlowBentoCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (rect) setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-3xl border border-zinc-800 bg-zinc-950 p-7"
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: hovered
            ? \`radial-gradient(350px circle at \${pos.x}px \${pos.y}px, rgba(16, 185, 129, 0.15), transparent 80%)\`
            : "none",
        }}
      />
      <div className="relative z-10">
        <h3 className="text-xl font-semibold text-zinc-100">Spotlight Bento Card</h3>
        <p className="mt-2 text-xs text-zinc-400">Radial cursor glow border tracking.</p>
      </div>
    </div>
  );
}`,
  },
];
