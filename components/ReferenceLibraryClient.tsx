"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Compass, Globe, X } from "lucide-react";
import Header from "./Header";
import ReferenceSiteCard from "./ReferenceSiteCard";
import { REFERENCE_SITES, WEBSITE_TYPES, type WebsiteType } from "../registry/references";

export default function ReferenceLibraryClient() {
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
              Inspiration Rule
            </h3>
            <p className="mt-2 leading-relaxed">
              References are inspiration, not templates. Take the feel, improvise, and optimise—never copy a layout or clone external site assets.
            </p>
          </div>
        </aside>

        {/* Main Reference Feed */}
        <main className="flex-1 space-y-8 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-emerald-400" />
              <h2 className="text-xl font-bold tracking-tight text-zinc-100">{selectedType}</h2>
            </div>
            <p className="max-w-3xl text-xs leading-relaxed text-zinc-400">
              Showing <span className="font-mono text-zinc-200 tabular-nums">{filteredSites.length}</span> of{" "}
              <span className="font-mono text-zinc-200 tabular-nums">{REFERENCE_SITES.length}</span> reference websites across 8 categories. Each entry pairs Cowork design notes with Antigravity technical notes and internal screenshots (1440×900 desktop & 390×844 phone). Tap any screenshot to inspect full size.
            </p>
          </div>

          {filteredSites.length > 0 ? (
            <div className="space-y-8">
              {filteredSites.map((site) => (
                <ReferenceSiteCard
                  key={site.id}
                  site={site}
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
                Record the URL under one of the 8 website types in the active project&apos;s{" "}
                <code className="font-mono text-zinc-200">docs/REFERENCE_SITES.md</code> with any project-specific takeaways kept in that project.
              </li>
              <li>
                Capture 3 screenshots (<code className="font-mono text-zinc-200">desktop-1.jpg</code> at 1440×900,{" "}
                <code className="font-mono text-zinc-200">desktop-2.jpg</code> scrolled, and{" "}
                <code className="font-mono text-zinc-200">phone.jpg</code> at 390×844) inside{" "}
                <code className="font-mono text-zinc-200">public/inspo/&lt;site-slug&gt;/</code>.
              </li>
              <li>
                Have Cowork write project-neutral Design Notes (<em className="text-zinc-300">What works / What to borrow / How to do it better</em>) and Antigravity log a Technical Analysis (<em className="text-zinc-300">stack, motion libraries, mobile weight, Next.js fit</em>), then register the entry in{" "}
                <code className="font-mono text-zinc-200">registry/references.ts</code> and push to <code className="font-mono text-zinc-200">origin/main</code>.
              </li>
            </ol>
            <p className="mt-5 text-[11px] leading-relaxed text-zinc-500">
              Internal studio reference archive only (<code className="font-mono">noindex</code> enabled). All reference screenshots remain the property of their respective site owners and are credited above; never clone code or reuse external screenshots/assets on public client or product websites.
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
