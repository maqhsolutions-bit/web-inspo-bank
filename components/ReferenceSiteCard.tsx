"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Compass,
  FileStack,
  Layers,
} from "lucide-react";
import type { ReferenceSite } from "../registry/references";
import type { SiteMotionProfile } from "./MotionLibraryClient";

export interface SiteTemplateBlock {
  order: number;
  title: string;
  category: string;
  note: string;
  href: string;
  pageSlug?: string;
}

export interface SiteTemplateFamily {
  id: string;
  name: string;
  pageCount: number;
  recommendedWhen: string;
  representativeSlug?: string;
  representativeTitle?: string;
  representativeUrl?: string;
  samplePages: {
    slug: string;
    title: string;
    family: string;
    sectionsCount: number;
  }[];
  orderedBlocks: SiteTemplateBlock[];
}

export interface SiteTemplateConfig {
  siteId: string;
  siteName: string;
  summary: string;
  families: SiteTemplateFamily[];
}

interface ReferenceSiteCardProps {
  site: ReferenceSite;
  motionProfile?: SiteMotionProfile;
  elementCount?: number;
  templateConfig?: SiteTemplateConfig;
  templateChecklist?: string[];
  subpageCount?: number;
  onInspect: (title: string, src: string) => void;
}

export default function ReferenceSiteCard({
  site,
  motionProfile,
  elementCount = 0,
  templateConfig,
  templateChecklist = [],
  subpageCount = 0,
  onInspect,
}: ReferenceSiteCardProps) {
  const [mode, setMode] = useState<"inspiration" | "template">("inspiration");
  const families = templateConfig?.families || [];
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    families[0]?.id || "",
  );
  const activeFamily =
    families.find((f) => f.id === selectedFamilyId) || families[0] || null;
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
          {elementCount > 0 || subpageCount > 0 || motionProfile ? (
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              {elementCount > 0 ? (
                <Link
                  href={`/?layer=captured&site=${encodeURIComponent(site.id)}`}
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{elementCount} elements</span>
                </Link>
              ) : null}
              {subpageCount > 0 ? (
                <Link
                  href="/references/monday/pages"
                  className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
                >
                  <FileStack className="h-3.5 w-3.5" />
                  <span>Pages ({subpageCount} subpages)</span>
                </Link>
              ) : null}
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

      {/* Opt-In Mode Switcher: Use as inspiration (default) vs Use as template */}
      {templateConfig && families.length > 0 ? (
        <div className="border-t border-zinc-800/80 bg-zinc-950/90 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Reference Mode
              </span>
              <p className="mt-0.5 text-zinc-400">
                {mode === "template"
                  ? "Template Blueprint active — adapt this flow onto an original cool/neutral palette and original brand assets."
                  : "Inspiration active (default) — study individual components and mechanics without copying page structure."}
              </p>
            </div>

            <div
              role="group"
              aria-label={`Reference mode for ${site.name}`}
              className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1"
            >
              <button
                type="button"
                onClick={() => setMode("inspiration")}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  mode === "inspiration"
                    ? "bg-zinc-800 font-semibold text-emerald-400"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Use as inspiration</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("template")}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  mode === "template"
                    ? "bg-zinc-800 font-semibold text-cyan-400"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Use as template</span>
              </button>
            </div>
          </div>

          {mode === "template" && activeFamily ? (
            <div className="mt-4 space-y-4 border-t border-zinc-800/70 pt-4 text-xs">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    {templateConfig.summary}
                  </p>
                  <p className="mt-1 text-zinc-300">
                    <span className="font-semibold text-zinc-100">When to pick: </span>
                    {activeFamily.recommendedWhen}
                  </p>
                </div>

                {families.length > 1 ? (
                  <div className="shrink-0">
                    <label
                      htmlFor={`family-${site.id}`}
                      className="sr-only"
                    >
                      Select {site.name} template family
                    </label>
                    <select
                      id={`family-${site.id}`}
                      value={activeFamily.id}
                      onChange={(e) => setSelectedFamilyId(e.target.value)}
                      className="min-h-[40px] w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 focus:border-emerald-500/60 focus:outline-none sm:w-auto"
                    >
                      {families.map((fam) => (
                        <option key={fam.id} value={fam.id}>
                          {fam.name} ({fam.pageCount} {fam.pageCount === 1 ? "page" : "pages"})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
              </div>

              {/* Sample pages in family (when multi-page like monday) */}
              {activeFamily.samplePages.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-zinc-800/70 py-2.5 font-mono text-[11px]">
                  <span className="text-zinc-500">Live subpages in this family:</span>
                  {activeFamily.samplePages.map((sp) => (
                    <Link
                      key={sp.slug}
                      href={`/references/monday/pages?page=${encodeURIComponent(sp.slug)}`}
                      className="text-cyan-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                    >
                      /{sp.slug} ({sp.sectionsCount} sections)
                    </Link>
                  ))}
                </div>
              ) : null}

              {/* Ordered Structural Blueprint + Make It Ours Checklist */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h5 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Ordered Section Blueprint · {activeFamily.name}
                  </h5>
                  <ol className="mt-2.5 divide-y divide-zinc-800/60 rounded-xl border border-zinc-800/80 bg-zinc-900/30">
                    {activeFamily.orderedBlocks.map((block) => (
                      <li
                        key={`${block.order}-${block.title}`}
                        className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
                            {String(block.order).padStart(2, "0")}
                          </span>
                          <span className="mx-2 font-semibold text-zinc-200">{block.title}</span>
                          <span className="text-zinc-400">— {block.note}</span>
                        </div>
                        <Link
                          href={block.href}
                          className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[11px] text-sky-400 hover:text-sky-300"
                        >
                          <span>{block.category}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h5 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Make It Ours Checklist
                  </h5>
                  <ul className="mt-2.5 space-y-2 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-4 leading-relaxed text-zinc-300">
                    {templateChecklist.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}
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
