"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ShieldCheck, Layers, Cpu, ArrowRight, Sparkles, Lock } from "lucide-react";

const MENU_GROUPS = [
  {
    heading: "Core Platform",
    items: [
      { title: "Workflow Engine", desc: "Deterministic rule pipelines", icon: Cpu },
      { title: "Visual Layering", desc: "Clean structured asset separation", icon: Layers },
      { title: "Access Control", desc: "Scoped tenant isolation", icon: Lock },
    ],
  },
  {
    heading: "Quality & Ship",
    items: [
      { title: "Automated Audits", desc: "Pre-release frame checks", icon: ShieldCheck },
      { title: "Edge Previews", desc: "Fast static branch deployments", icon: Sparkles },
    ],
  },
];

export default function CommandMegaMenu() {
  const [open, setOpen] = useState(true);
  const [activeTrigger, setActiveTrigger] = useState("Platform");
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      {/* Top Bar Triggers */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <span>Northstar</span>
        </div>

        <div className="flex items-center gap-1" role="menubar">
          {["Platform", "Solutions", "Pricing"].map((label) => {
            const isActive = open && activeTrigger === label;
            const expandable = label !== "Pricing";
            return (
              <button
                key={label}
                type="button"
                aria-expanded={expandable ? isActive : undefined}
                onClick={() => {
                  if (!expandable) {
                    setOpen(false);
                    return;
                  }
                  if (activeTrigger === label) {
                    setOpen((prev) => !prev);
                  } else {
                    setActiveTrigger(label);
                    setOpen(true);
                  }
                }}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isActive
                    ? "bg-zinc-900 text-emerald-400"
                    : "text-zinc-300 hover:bg-zinc-900/60 hover:text-zinc-100"
                }`}
              >
                <span>{label}</span>
                {expandable ? (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isActive ? "rotate-180 text-emerald-400" : "text-zinc-500"
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Mega Menu Surface */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-900/75"
          >
            <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2">
              {MENU_GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {group.heading}
                  </p>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => setOpen(false)}
                          className="group flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors hover:bg-zinc-800/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400 transition-colors group-hover:border-emerald-500/40 group-hover:text-emerald-400">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-zinc-100 group-hover:text-emerald-300">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-zinc-400">
                              {item.desc}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 bg-zinc-950/70 px-5 py-3 text-xs">
              <span className="text-zinc-400">
                Active menu: <strong className="text-zinc-200">{activeTrigger}</strong> · Press Esc to dismiss
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300"
              >
                <span>Explore architecture</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-zinc-800 px-4 py-6 text-center text-xs text-zinc-500">
            Menu closed. Click Platform or Solutions above to reopen.
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
