"use client";

import Link from "next/link";
import React from "react";
import { Activity, ArrowUpRight, Layers } from "lucide-react";
import type { ReferenceSite } from "../registry/references";
import type { SiteMotionProfile } from "./MotionLibraryClient";

interface ReferenceSiteCardProps {
  site: ReferenceSite;
  motionProfile?: SiteMotionProfile;
  elementCount?: number;
  onInspect: (title: string, src: string) => void;
}

export default function ReferenceSiteCard({
  site,
  motionProfile,
  elementCount = 0,
  onInspect,
}: ReferenceSiteCardProps) {
  const frames: { label: string; src?: string; kind: "desktop" | "phone" }[] = [
    { label: "Desktop 1 · 1440×900", src: site.screenshots.desktop1, kind: "desktop" },
    { label: "Desktop 2 · Scrolled", src: site.screenshots.desktop2, kind: "desktop" },
    { label: "Phone · 390×844", src: site.screenshots.phone, kind: "phone" },
  ];

  const hasAnyScreenshot = Boolean(
    site.screenshots.desktop1 || site.screenshots.desktop2 || site.screenshots.phone,
  );

  return (
    <article
      id={site.id}
      className="rounded-2xl border border-zinc-800/90 bg-zinc-950/70 transition-colors"
    >
      {/* Top Row: Site Identity, Live Link & Plain-Type Metadata */}
      <div className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-400">
            <span className="font-semibold text-emerald-400">{site.type}</span>
            <span aria-hidden="true">·</span>
            <span>Credit: {site.ownerCredit}</span>
            {site.favorite ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-sky-400">Target look & feel</span>
              </>
            ) : null}
            {site.captureStatus === "partial" ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-cyan-400">Partial capture</span>
              </>
            ) : site.captureStatus === "unavailable" ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-500">No capture</span>
              </>
            ) : null}
          </div>

          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-100">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-0"
            >
              <span>{site.name}</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
          </h3>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 break-all text-xs font-mono text-zinc-500">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-zinc-300 hover:underline"
            >
              {site.url}
            </a>
            {site.portfolioUrl ? (
              <a
                href={site.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400/90 underline-offset-4 hover:text-emerald-300 hover:underline"
              >
                Portfolio index ({site.portfolioUrl})
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col items-start gap-1.5 sm:items-end">
          <span className="shrink-0 font-mono text-xs text-zinc-500 tabular-nums">
            Added {site.addedDate}
          </span>
          {elementCount > 0 ? (
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <Link
                href={`/?layer=captured&site=${encodeURIComponent(site.id)}`}
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{elementCount} elements</span>
              </Link>
              {motionProfile ? (
                <Link
                  href={`/motion?site=${encodeURIComponent(site.id)}`}
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                >
                  <Activity className="h-3.5 w-3.5" />
                  <span>Motion profile</span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* Middle Row: 3 Screenshots (Desktop 1, Desktop 2, Phone) */}
      <div className="border-t border-zinc-800/80 px-5 py-5 sm:px-6">
        {hasAnyScreenshot ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
            {frames.map((frame) => {
              const colClass = frame.kind === "phone" ? "sm:col-span-2" : "sm:col-span-5";
              const aspectClass = frame.kind === "phone" ? "aspect-[9/19]" : "aspect-[16/10]";
              return (
                <div key={frame.label} className={colClass}>
                  {frame.src ? (
                    <button
                      type="button"
                      onClick={() => onInspect(`${site.name} — ${frame.label}`, frame.src!)}
                      className="group block w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 text-left transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 hover:border-emerald-500/50"
                      aria-label={`Open full-size ${site.name} ${frame.label}`}
                    >
                      <div className={`relative w-full overflow-hidden bg-black ${aspectClass}`}>
                        <img
                          src={frame.src}
                          alt={`${site.name} ${frame.label}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <span className="block border-t border-zinc-800/80 px-2.5 py-1.5 font-mono text-[11px] text-zinc-400 group-hover:text-zinc-200">
                        {frame.label}
                      </span>
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs italic text-zinc-400">
            {site.statusNote || "Screenshots unavailable for this URL."}
          </p>
        )}

        {hasAnyScreenshot && site.statusNote ? (
          <p className="mt-3 text-xs text-sky-400">{site.statusNote}</p>
        ) : null}
      </div>

      {/* Measured Motion Profile Summary (When Captured) */}
      {motionProfile ? (
        <div className="border-t border-zinc-800/80 bg-zinc-900/35 px-5 py-3.5 text-xs sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
              Measured Motion Profile
            </span>
            <Link
              href={`/motion?site=${encodeURIComponent(site.id)}`}
              className="font-mono text-[11px] text-emerald-400 hover:text-emerald-300"
            >
              Open full motion profile →
            </Link>
          </div>
          <p className="mt-1 text-zinc-300">
            {motionProfile.feel} · Smooth scroll: {motionProfile.smoothScroll ? "Lenis" : "Native"} ·{" "}
            Libs:{" "}
            {motionProfile.measured.libraries.length > 0
              ? motionProfile.measured.libraries.join(", ")
              : "CSS / vanilla JS"}
            {motionProfile.measured.transitionDurations[0]
              ? ` · Base transition: ${motionProfile.measured.transitionDurations[0][0]}`
              : ""}
            {motionProfile.measured.fonts.length > 0
              ? ` · Fonts: ${motionProfile.measured.fonts.slice(0, 3).join(", ")}`
              : ""}
          </p>
        </div>
      ) : null}

      {/* Bottom Grid: Side-by-Side Design Analysis (Cowork) + Technical Analysis (Antigravity) */}
      <div className="grid grid-cols-1 divide-y divide-zinc-800/80 border-t border-zinc-800/80 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Left: Design Analysis */}
        <section aria-label={`${site.name} design analysis`} className="p-5 sm:p-6">
          <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Design Analysis · Cowork (Opus 5.5)
          </h4>
          <dl className="mt-3 space-y-2.5 text-xs leading-relaxed">
            <div>
              <dt className="font-semibold text-zinc-200">What works</dt>
              <dd className="mt-0.5 text-zinc-400">{site.designNotes.whatWorks}</dd>
            </div>
            <div>
              <dt className="font-semibold text-emerald-400">What to borrow</dt>
              <dd className="mt-0.5 text-zinc-300">{site.designNotes.whatToBorrow}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-200">How to do it better</dt>
              <dd className="mt-0.5 text-zinc-400">{site.designNotes.howToDoBetter}</dd>
            </div>
          </dl>
        </section>

        {/* Right: Technical Analysis */}
        <section aria-label={`${site.name} technical analysis`} className="p-5 sm:p-6">
          <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Technical Analysis · Antigravity (Neon)
          </h4>
          <dl className="mt-3 space-y-2.5 text-xs leading-relaxed">
            <div>
              <dt className="font-semibold text-zinc-200">Stack & delivery</dt>
              <dd className="mt-0.5 text-zinc-400">{site.technicalNotes.stack}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-200">Motion & effects</dt>
              <dd className="mt-0.5 text-zinc-400">{site.technicalNotes.motionAndEffects}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-200">Mobile weight & perf</dt>
              <dd className="mt-0.5 text-zinc-400">{site.technicalNotes.mobileAndPerf}</dd>
            </div>
            <div>
              <dt className="font-semibold text-emerald-400">Next.js 16 + Vercel fit</dt>
              <dd className="mt-0.5 text-zinc-300">{site.technicalNotes.stackFit}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  );
}
