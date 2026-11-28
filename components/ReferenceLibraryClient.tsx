"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, FileStack, Globe, X } from "lucide-react";
import Header from "./Header";
import ReferenceSiteCard, { type SiteTemplateConfig } from "./ReferenceSiteCard";
import type { SiteMotionProfile } from "./MotionLibraryClient";
import { REFERENCE_SITES, WEBSITE_TYPES, type WebsiteType } from "../registry/references";

interface ReferenceLibraryClientProps {
  motionProfiles?: Record<string, SiteMotionProfile>;
  elementCounts?: Record<string, number>;
  siteTemplates?: Record<string, SiteTemplateConfig>;
  templateChecklist?: string[];
  subpageCounts?: Record<string, number>;
}

export default function ReferenceLibraryClient({
  motionProfiles = {},
  elementCounts = {},
  siteTemplates = {},
  templateChecklist = [],
  subpageCounts = {},
}: ReferenceLibraryClientProps) {
  const [selectedType, setSelectedType] = useState<"All Websites" | WebsiteType>("All Websites");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightbox, setLightbox] = useState<{ title: string; src: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Websites": REFERENCE_SITES.length };
    for (const site of REFERENCE_SITES) {
      counts[site.type] = (counts[site.type] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REFERENCE_SITES.filter((site) => {
      const matchesType = selectedType === "All Websites" || site.type === selectedType;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        site.url.toLowerCase().includes(q) ||
        site.type.toLowerCase().includes(q) ||
        site.ownerCredit.toLowerCase().includes(q) ||
        site.designNotes.whatWorks.toLowerCase().includes(q) ||
        site.designNotes.whatToBorrow.toLowerCase().includes(q) ||
        site.designNotes.howToDoBetter.toLowerCase().includes(q) ||
        site.technicalNotes.stack.toLowerCase().includes(q) ||
        site.technicalNotes.motionAndEffects.toLowerCase().includes(q) ||
        site.technicalNotes.stackFit.toLowerCase().includes(q)
      );
    });
  }, [selectedType, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={REFERENCE_SITES.length}
        activeSection="references"
        showViewportControls={false}
        searchPlaceholder="Search sites, stacks, motion, or notes..."
      />

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Filter Rail: 8 Website Types */}
        <aside className="w-full shrink-0 border-b border-zinc-800/80 bg-zinc-950/50 p-4 md:w-72 md:border-b-0 md:border-r md:p-6">
          <div>
            <h2 className="mb-3 px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Website Types
            </h2>
            <nav aria-label="Website type filter" className="flex flex-row flex-wrap gap-1 md:flex-col">
              {(["All Websites", ...WEBSITE_TYPES] as const).map((t) => {
                const isSelected = selectedType === t;
                const count = typeCounts[t] || 0;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 md:min-h-[38px] ${
                      isSelected
                        ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                    }`}
                  >
                    <span>{t}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? "text-emerald-300" : "text-zinc-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 hidden border-t border-zinc-800/80 pt-5 text-xs text-zinc-400 md:block">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              Inspiration & Template Modes
            </h3>
            <p className="mt-2 leading-relaxed">
              Default stays element-by-element inspiration. When explicitly chosen per card, Template Mode maps ordered structure onto fresh copy, domain artwork, and an original cool or neutral palette (never copy reference palettes or warm bases).
            </p>
          </div>
        </aside>

        {/* Main Reference Feed */}
        <main className="flex-1 min-w-0 space-y-8 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-emerald-400" />
                <h2 className="text-xl font-bold tracking-tight text-zinc-100">{selectedType}</h2>
              </div>
              <p className="max-w-3xl text-xs leading-relaxed text-zinc-400">
                Showing <span className="font-mono text-zinc-200 tabular-nums">{filteredSites.length}</span> of{" "}
                <span className="font-mono text-zinc-200 tabular-nums">{REFERENCE_SITES.length}</span> reference websites across 8 categories. Each entry pairs Cowork design notes with Antigravity technical benchmarks, measured motion profiles, and element-level or template-mode captures.
              </p>
            </div>

            {(subpageCounts.monday || 0) > 0 ? (
              <Link
                href="/references/monday/pages"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-200 active:scale-[0.98]"
              >
                <FileStack className="h-3.5 w-3.5 text-cyan-400" />
                <span>monday.com Pages ({subpageCounts.monday} subpages)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>

          {filteredSites.length > 0 ? (
            <div className="space-y-8">
              {filteredSites.map((site) => (
                <ReferenceSiteCard
                  key={site.id}
                  site={site}
                  motionProfile={motionProfiles[site.id]}
                  elementCount={elementCounts[site.id] || 0}
                  templateConfig={siteTemplates[site.id]}
                  templateChecklist={templateChecklist}
                  subpageCount={subpageCounts[site.id] || 0}
                  onInspect={(title, src) => setLightbox({ title, src })}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 p-14 text-center">
              <Compass className="mb-3 h-9 w-9 text-zinc-600" />
              <h3 className="text-sm font-semibold text-zinc-300">No reference sites match your filter</h3>
              <p className="mt-1 max-w-sm text-xs text-zinc-500">
                Try clearing the search term or switching back to All Websites.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedType("All Websites");
                }}
                className="mt-4 min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-500/50 active:scale-[0.98]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* How to Add a Reference + Owner Attribution Footer */}
          <section
            aria-label="How to add a reference website"
            className="border-t border-zinc-800/80 pt-8 text-xs text-zinc-400"
          >
            <h2 className="text-sm font-semibold text-zinc-100">How to add a new reference website</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 leading-relaxed">
              <li>
                Log the URL under one of the 8 website types in the active project&apos;s{" "}
                <code className="font-mono text-zinc-200">docs/REFERENCE_SITES.md</code> with any project-specific takeaways kept in that project.
              </li>
              <li>
                Capture full-page stills (<code className="font-mono text-zinc-200">desktop-1.jpg</code>,{" "}
                <code className="font-mono text-zinc-200">desktop-2.jpg</code>, <code className="font-mono text-zinc-200">phone.jpg</code>) plus element stills/clips in{" "}
                <code className="font-mono text-zinc-200">public/inspo/&lt;site-slug&gt;/elements/</code> with <code className="font-mono text-zinc-200">elements.json</code> and <code className="font-mono text-zinc-200">motion_probe.json</code>.
              </li>
              <li>
                Pair Cowork&apos;s project-neutral Design Notes with Antigravity&apos;s Technical Notes per element and site, ingest via{" "}
                <code className="font-mono text-zinc-200">scripts/ingest_elements.mjs</code>, rebuild, and push to <code className="font-mono text-zinc-200">origin/main</code>.
              </li>
            </ol>
            <p className="mt-5 text-[11px] leading-relaxed text-zinc-500">
              Internal studio reference archive only (<code className="font-mono">noindex</code> enabled). All reference screenshots and clips remain the property of their respective site owners and are credited above; never clone code, reuse external screenshots/assets, or copy reference palettes on public websites.
            </p>
          </section>
        </main>
      </div>

      {/* Full-Size Screenshot Lightbox */}
      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-3">
              <span className="truncate text-xs font-mono text-zinc-200">{lightbox.title}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot preview"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto bg-black p-4">
              <img src={lightbox.src} alt={lightbox.title} className="mx-auto max-h-[78vh] w-auto rounded" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
