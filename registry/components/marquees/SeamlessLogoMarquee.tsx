"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

const PARTNER_MARKS = [
  "Northstar Grid",
  "Vektor Cloud",
  "Kestrel Labs",
  "Cobalt Metrics",
  "HarborPay",
  "Solstice Ops",
];

export default function SeamlessLogoMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Infinite CSS Translate3d Marquee
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span>{paused ? "Resume" : "Pause"}</span>
        </button>
      </div>

      <div
        className="relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 py-5"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div
          className="flex w-max items-center gap-4 motion-reduce:!animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center motion-reduce:px-4"
          style={{
            animation: "webInspoMarquee 22s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {[...PARTNER_MARKS, ...PARTNER_MARKS].map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/90 px-4 py-2 text-xs font-semibold tracking-tight text-zinc-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes webInspoMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
}
