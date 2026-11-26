"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfterDragCompare() {
  const [split, setSplit] = useState(52);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="mb-3 flex items-center justify-between text-xs font-mono text-zinc-400">
        <span>Before vs After Drag Compare</span>
        <span className="tabular-nums text-emerald-400">Split: {split}%</span>
      </div>

      <div
        ref={trackRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        className="relative h-56 select-none overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 touch-none cursor-ew-resize"
      >
        {/* Base Layer: After State (Cool Slate + Emerald) */}
        <div className="absolute inset-0 flex flex-col justify-between bg-slate-950 p-6">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-semibold">AFTER · VERIFIED COPY</span>
            <span className="text-zinc-500">0 issues</span>
          </div>
          <div>
            <p className="text-base font-semibold text-zinc-100">
              Review eligibility before submitting your application
            </p>
            <p className="mt-1.5 text-xs text-zinc-400">
              Clear pricing disclosure · Compliant framing · Ready for launch
            </p>
          </div>
          <div className="h-1.5 w-2/3 rounded-full bg-emerald-500/40" />
        </div>

        {/* Overlay Layer: Before State (Clipped Cleanly) */}
        <div
          className="absolute inset-0 flex flex-col justify-between bg-zinc-900 p-6"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-sky-400 font-semibold">BEFORE · UNCHECKED DRAFT</span>
            <span className="text-zinc-500">3 flags</span>
          </div>
          <div>
            <p className="text-base font-semibold text-zinc-200">
              Guaranteed instant approval in 24 hours with zero conditions
            </p>
            <p className="mt-1.5 text-xs text-zinc-400">
              Unverified promise · Missing small print · High rejection risk
            </p>
          </div>
          <div className="h-1.5 w-2/3 rounded-full bg-sky-500/35" />
        </div>

        {/* Draggable Divider */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-400 bg-zinc-950 text-emerald-300 shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Keyboard Slider Control */}
      <div className="mt-3 flex items-center gap-3">
        <label htmlFor="compare-range" className="text-[11px] font-mono text-zinc-500">
          Adjust
        </label>
        <input
          id="compare-range"
          type="range"
          min={8}
          max={92}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Comparison split percentage"
          className="h-2 w-full cursor-pointer accent-emerald-400"
        />
      </div>
    </div>
  );
}
