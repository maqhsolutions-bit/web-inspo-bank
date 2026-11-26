"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Zap, Globe } from "lucide-react";

const TABS = [
  {
    id: "speed",
    label: "Core Web Vitals",
    icon: Zap,
    metric: "16 ms",
    caption: "Interaction to Next Paint budget on mid-range mobile devices with zero layout shift.",
  },
  {
    id: "compliance",
    label: "Policy Guardrails",
    icon: ShieldCheck,
    metric: "100%",
    caption: "Deterministic pre-flight checks keep sensitive credentials isolated from browser bundles.",
  },
  {
    id: "edge",
    label: "Global Edge",
    icon: Globe,
    metric: "20 ms",
    caption: "Static HTML + edge CDN headers ensure immediate first paint before hydration begins.",
  },
];

export default function SegmentedFilterTabs() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const reduceMotion = useReducedMotion();
  const activeTab = TABS.find((t) => t.id === activeId) || TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div
        role="tablist"
        aria-label="Architecture pillars"
        className="flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`relative flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                isActive ? "text-zinc-950 font-semibold" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {isActive ? (
                <motion.div
                  layoutId="segmented-filter-pill"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-lg bg-emerald-400"
                />
              ) : null}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <ActiveIcon className="h-4 w-4" />
            <span>{activeTab.label}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{activeTab.caption}</p>
        </div>
        <div className="shrink-0 text-right font-mono text-2xl font-bold tracking-tight text-zinc-100 tabular-nums">
          {activeTab.metric}
        </div>
      </div>
    </div>
  );
}
