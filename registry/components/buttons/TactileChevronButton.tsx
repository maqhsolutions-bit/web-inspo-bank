"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronRight, Check, Sparkles } from "lucide-react";

export default function TactileChevronButton() {
  const [clicked, setClicked] = useState<string | null>(null);

  const pulse = (label: string) => {
    setClicked(label);
    setTimeout(() => setClicked(null), 1500);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Hover & Press Micro-Interactions (Cool / Neutral)
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          Pointer-only hover glides gated for fine pointers; mobile keeps 44px hit areas and tactile spring compression.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {/* 1. Chevron-to-Arrow Glide Button */}
        <button
          type="button"
          onClick={() => pulse("Chevron Glide")}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-150 hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <span>Start free audit</span>
          <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
            <ChevronRight className="h-4 w-4 transition-all duration-150 group-hover:translate-x-2 group-hover:opacity-0" />
            <ArrowRight className="absolute h-4 w-4 -translate-x-2 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
          </span>
        </button>

        {/* 2. Cool Rim Light Border Button */}
        <button
          type="button"
          onClick={() => pulse("Cool Rim Glow")}
          className="group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-xl border border-sky-500/35 bg-slate-900/90 px-5 py-2.5 text-xs font-medium text-slate-100 transition-colors duration-200 hover:border-sky-400/70 hover:bg-slate-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-400 transition-transform duration-200 group-hover:rotate-12" />
          <span>Inspect element</span>
        </button>

        {/* 3. Subtle Neutral Ghost Action */}
        <button
          type="button"
          onClick={() => pulse("Ghost Slide")}
          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        >
          <span>Read docs</span>
          <ArrowRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
        </button>
      </div>

      <div className="flex items-center gap-2 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
        {clicked ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span>Triggered: <strong className="text-zinc-200">{clicked}</strong></span>
          </>
        ) : (
          <span>Hover or click any button above to test transitions.</span>
        )}
      </div>
    </div>
  );
}
