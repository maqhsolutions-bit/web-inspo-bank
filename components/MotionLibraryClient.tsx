"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Activity, ArrowUpRight, Film, Layers } from "lucide-react";
import Header from "./Header";
import CapturedElementCard, { type CapturedElementRecord } from "./CapturedElementCard";
import MediaLightbox, { type MediaLightboxItem } from "./MediaLightbox";
import { MOTION_PATTERNS } from "../registry/motionPatterns";
import { REGISTRY } from "../registry/components";

export interface SiteMotionProfile {
  siteId: string;
  siteName: string;
  siteType: string;
  siteUrl: string;
  ownerCredit: string;
  feel: string;
  speed: string;
  easing: string;
  triggers: string;
  smoothScroll: boolean;
  note: string;
  measured: {
    libraries: string[];
    transitionDurations: [string, number][];
    transitionEasings: [string, number][];
    cssAnimations: number;
    canvas: number;
    video: number;
    stickyEls: number;
    fonts: string[];
  };
}

interface MotionLibraryClientProps {
  motionClips: CapturedElementRecord[];
  motionProfiles: Record<string, SiteMotionProfile>;
  rawClipsCount: number;
}

const PAGE_SIZE = 24;

export default function MotionLibraryClient({
  motionClips,
  motionProfiles,
  rawClipsCount,
}: MotionLibraryClientProps) {
  const searchParams = useSearchParams();
  const initialPattern = searchParams.get("pattern") || "all";
  const initialSite = searchParams.get("site") || "all";
  const initialView = (searchParams.get("view") as "all" | "patterns" | "clips" | "profiles") || "all";

  const [selectedPattern, setSelectedPattern] = useState<string>(initialPattern);
  const [siteFilter, setSiteFilter] = useState<string>(initialSite);
  const [viewMode, setViewMode] = useState<"all" | "patterns" | "clips" | "profiles">(
    ["all", "patterns", "clips", "profiles"].includes(initialView) ? initialView : "all",
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showRawClips, setShowRawClips] = useState<boolean>(false);
  const [rawClips, setRawClips] = useState<CapturedElementRecord[] | null>(null);
  const [loadingRaw, setLoadingRaw] = useState<boolean>(false);
  const [visibleClips, setVisibleClips] = useState<number>(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<MediaLightboxItem | null>(null);

  useEffect(() => {
    setVisibleClips(PAGE_SIZE);
  }, [selectedPattern, siteFilter, viewMode, searchQuery, showRawClips]);

  useEffect(() => {
    if (!showRawClips || rawClips !== null || loadingRaw) return;
    setLoadingRaw(true);
    fetch("/inspo/raw-clips.json")
      .then((res) => res.json())
      .then((data: CapturedElementRecord[]) => {
        setRawClips(data);
        setLoadingRaw(false);
      })
      .catch(() => setLoadingRaw(false));
  }, [showRawClips, rawClips, loadingRaw]);

  const profilesList = useMemo(
    () => Object.values(motionProfiles).sort((a, b) => a.siteName.localeCompare(b.siteName)),
    [motionProfiles],
  );

  const clipPool = useMemo(() => {
    if (showRawClips && rawClips) {
      return [...motionClips, ...rawClips];
    }
    return motionClips;
  }, [motionClips, showRawClips, rawClips]);

  const patternCounts = useMemo(() => {
    const counts: Record<string, number> = { all: clipPool.length };
    for (const p of MOTION_PATTERNS) counts[p.id] = 0;
    for (const clip of clipPool) {
      const pat = clip.motion?.pattern;
      if (pat && counts[pat] !== undefined) counts[pat]++;
    }
    return counts;
  }, [clipPool]);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return MOTION_PATTERNS.filter((p) => {
      if (selectedPattern !== "all" && p.id !== selectedPattern) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.defaultTech.toLowerCase().includes(q) ||
        p.recipe.recommendedTech.toLowerCase().includes(q)
      );
    });
  }, [selectedPattern, searchQuery]);

  const filteredClips = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return clipPool.filter((c) => {
      if (selectedPattern !== "all" && c.motion?.pattern !== selectedPattern) return false;
      if (siteFilter !== "all" && c.siteId !== siteFilter) return false;
      if (!q) return true;
      return (
        c.label.toLowerCase().includes(q) ||
        c.siteName.toLowerCase().includes(q) ||
        c.design_note.toLowerCase().includes(q) ||
        c.tech_note.toLowerCase().includes(q) ||
        (c.motion?.pattern || "").toLowerCase().includes(q) ||
        (c.motion?.tech || "").toLowerCase().includes(q)
      );
    });
  }, [clipPool, selectedPattern, siteFilter, searchQuery]);

  const filteredProfiles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return profilesList.filter((p) => {
      if (siteFilter !== "all" && p.siteId !== siteFilter) return false;
      if (!q) return true;
      return (
        p.siteName.toLowerCase().includes(q) ||
        p.feel.toLowerCase().includes(q) ||
        p.easing.toLowerCase().includes(q) ||
        p.triggers.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q) ||
        p.measured.libraries.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [profilesList, siteFilter, searchQuery]);

  const livingById = useMemo(() => {
    const map = new Map(REGISTRY.map((r) => [r.id, r]));
    return map;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={MOTION_PATTERNS.length}
        activeSection="motion"
        showViewportControls={false}
        searchPlaceholder="Search motion patterns, libraries, or site feels..."
        subtitleText={`${MOTION_PATTERNS.length} motion patterns · ${motionClips.length} reviewed clips · ${profilesList.length} site profiles`}
      />

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Sidebar: Motion Patterns */}
        <aside className="w-full shrink-0 border-b border-zinc-800/80 bg-zinc-950/50 p-4 md:w-72 md:border-b-0 md:border-r md:p-5">
          {/* Mobile Selector */}
          <div className="md:hidden">
            <label
              htmlFor="mobile-pattern-select"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
            >
              Motion Pattern
            </label>
            <select
              id="mobile-pattern-select"
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
            >
              <option value="all">All Patterns ({clipPool.length} clips)</option>
              {MOTION_PATTERNS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({patternCounts[p.id] || 0})
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Pattern Rail */}
          <div className="hidden md:block">
            <h2 className="mb-3 px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Motion Patterns ({MOTION_PATTERNS.length})
            </h2>
            <nav aria-label="Motion patterns" className="flex max-h-[calc(100vh-19rem)] flex-col gap-0.5 overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => setSelectedPattern("all")}
                className={`flex min-h-[36px] items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  selectedPattern === "all"
                    ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                    : "text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                <span>All Patterns</span>
                <span className="font-mono text-[11px] tabular-nums text-zinc-400">{clipPool.length}</span>
              </button>

              {MOTION_PATTERNS.map((pat) => {
                const active = selectedPattern === pat.id;
                const count = patternCounts[pat.id] || 0;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => setSelectedPattern(pat.id)}
                    className={`flex min-h-[36px] items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                        : count > 0
                          ? "text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100"
                          : "text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300"
                    }`}
                  >
                    <span className="truncate">{pat.name}</span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-500">
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Motion Content */}
        <main className="flex-1 min-w-0 space-y-8 p-5 sm:p-8 lg:p-10">
          {/* Controls Header */}
          <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400" />
                <h2 className="text-xl font-bold tracking-tight text-zinc-100">
                  Motion Catalog & Site Motion Profiles
                </h2>
              </div>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-zinc-400">
                Rebuild recipes paired with measured timings across {profilesList.length} captured sites. Always honor{" "}
                <code className="font-mono text-zinc-200">prefers-reduced-motion</code> and keep cool/neutral surfaces free of decorative bloat.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1">
                {(
                  [
                    { id: "all", label: "All Views" },
                    { id: "patterns", label: "Recipes" },
                    { id: "clips", label: `Clips (${filteredClips.length})` },
                    { id: "profiles", label: `Site Profiles (${filteredProfiles.length})` },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setViewMode(v.id)}
                    className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                      viewMode === v.id
                        ? "bg-zinc-800 text-emerald-400 font-semibold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter by reference site"
                value={siteFilter}
                onChange={(e) => setSiteFilter(e.target.value)}
                className="min-h-[38px] rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
              >
                <option value="all">All Sites ({profilesList.length})</option>
                {profilesList.map((p) => (
                  <option key={p.siteId} value={p.siteId}>
                    {p.siteName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 1. Pattern Recipe Catalog */}
          {(viewMode === "all" || viewMode === "patterns") && filteredPatterns.length > 0 ? (
            <section aria-label="Motion pattern recipes" className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Pattern Recipes ({filteredPatterns.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filteredPatterns.map((pat) => (
                  <article
                    key={pat.id}
                    className="rounded-2xl border border-zinc-800/90 bg-zinc-950/75 p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-zinc-100">{pat.name}</h4>
                      <span className="font-mono text-[11px] text-sky-400">{pat.defaultTech}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{pat.summary}</p>

                    <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-zinc-800/80 pt-3.5 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[11px] text-zinc-500">Duration & Easing</dt>
                        <dd className="text-zinc-200 tabular-nums">
                          {pat.recipe.durationMs} · {pat.recipe.easing}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] text-zinc-500">Trigger & Stagger</dt>
                        <dd className="text-zinc-200">
                          {pat.recipe.trigger} ({pat.recipe.staggerMs})
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] text-zinc-500">Recommended Stack</dt>
                        <dd className="text-zinc-300">{pat.recipe.recommendedTech}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] text-zinc-500">Mobile & Reduced Motion</dt>
                        <dd className="text-zinc-400">
                          {pat.recipe.mobileWeightNote} {pat.recipe.reducedMotionFallback}
                        </dd>
                      </div>
                    </dl>

                    {(pat.livingComponentIds.length > 0 || pat.uiCategories.length > 0) ? (
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-zinc-800/70 pt-3 text-[11px] font-mono">
                        {pat.livingComponentIds.map((cid) => {
                          const comp = livingById.get(cid);
                          if (!comp) return null;
                          return (
                            <Link
                              key={cid}
                              href={`/?layer=living&category=${encodeURIComponent(comp.category)}`}
                              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                            >
                              <Layers className="h-3 w-3" />
                              <span>Living: {comp.title}</span>
                            </Link>
                          );
                        })}
                        {pat.uiCategories.slice(0, 2).map((uc) => (
                          <Link
                            key={uc}
                            href={`/?layer=captured&category=${encodeURIComponent(uc)}`}
                            className="text-zinc-400 hover:text-zinc-200"
                          >
                            Captured {uc} →
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* 2. Captured Motion Clips */}
          {(viewMode === "all" || viewMode === "clips") ? (
            <section aria-label="Captured motion clips" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                  <Film className="h-3.5 w-3.5" />
                  <span>Captured Motion Clips ({filteredClips.length})</span>
                </div>
                <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    checked={showRawClips}
                    onChange={(e) => setShowRawClips(e.target.checked)}
                    className="h-3.5 w-3.5 accent-emerald-400"
                  />
                  <span>
                    Include unreviewed section clips ({rawClipsCount})
                  </span>
                </label>
              </div>

              {loadingRaw ? (
                <p className="font-mono text-xs text-sky-400">Loading raw section clips...</p>
              ) : null}

              {filteredClips.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
                    {filteredClips.slice(0, visibleClips).map((clip) => (
                      <CapturedElementCard
                        key={clip.id}
                        item={clip}
                        showUiCategoryLink={true}
                        onInspect={(media) => setLightbox(media)}
                      />
                    ))}
                  </div>
                  {filteredClips.length > visibleClips ? (
                    <div className="flex justify-center pt-2">
                      <button
                        type="button"
                        onClick={() => setVisibleClips((v) => v + PAGE_SIZE)}
                        className="min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-200 hover:border-emerald-500/60"
                      >
                        Load more clips ({filteredClips.length - visibleClips} remaining)
                      </button>
                    </div>
                  ) : null}
                </>
              ) : (
                <p className="rounded-xl border border-dashed border-zinc-800 p-6 text-xs text-zinc-400">
                  No captured motion clips directly tag this pattern yet. Use the rebuild recipe above and toggle unreviewed clips if needed.
                </p>
              )}
            </section>
          ) : null}

          {/* 3. Measured Per-Site Motion Profiles */}
          {(viewMode === "all" || viewMode === "profiles") && filteredProfiles.length > 0 ? (
            <section aria-label="Per-site motion profiles" className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                Per-Site Motion Profiles ({filteredProfiles.length} measured sites)
              </h3>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filteredProfiles.map((prof) => {
                  const topDurs = prof.measured.transitionDurations
                    .slice(0, 3)
                    .map(([d, n]) => `${d} (${n})`)
                    .join(", ");
                  const topEasing = prof.measured.transitionEasings[0]?.[0] || prof.easing;
                  return (
                    <article
                      key={prof.siteId}
                      className="rounded-2xl border border-zinc-800/90 bg-zinc-950/75 p-5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2 text-[11px] font-mono text-zinc-400">
                            <span className="text-emerald-400 font-semibold">{prof.siteType}</span>
                            <span>·</span>
                            <span>Smooth scroll: {prof.smoothScroll ? "Yes (Lenis)" : "Native"}</span>
                          </div>
                          <h4 className="mt-1 text-base font-semibold text-zinc-100">
                            <Link href={`/references#${prof.siteId}`} className="hover:text-emerald-400">
                              {prof.siteName}
                            </Link>
                          </h4>
                        </div>
                        <Link
                          href={`/?layer=captured&site=${encodeURIComponent(prof.siteId)}`}
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-sky-400 hover:text-sky-300"
                        >
                          <span>Elements</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>

                      <p className="mt-2 text-xs text-zinc-300">{prof.note}</p>

                      <dl className="mt-3 space-y-1.5 border-t border-zinc-800/80 pt-3 text-xs">
                        <div>
                          <dt className="inline font-mono text-zinc-500">Feel & speed: </dt>
                          <dd className="inline text-zinc-300">{prof.feel} · {prof.speed}</dd>
                        </div>
                        <div>
                          <dt className="inline font-mono text-zinc-500">Libraries: </dt>
                          <dd className="inline text-zinc-200">
                            {prof.measured.libraries.length > 0
                              ? prof.measured.libraries.join(", ")
                              : "None detected (CSS / vanilla JS)"}
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-mono text-zinc-500">Measured transitions: </dt>
                          <dd className="inline text-zinc-300 tabular-nums">
                            {topDurs || "none"} · top easing: {topEasing}
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-mono text-zinc-500">Counts: </dt>
                          <dd className="inline text-zinc-400 tabular-nums">
                            {prof.measured.cssAnimations} CSS keyframes · {prof.measured.canvas} canvas · {prof.measured.video} video · {prof.measured.stickyEls} sticky
                          </dd>
                        </div>
                        {prof.measured.fonts.length > 0 ? (
                          <div>
                            <dt className="inline font-mono text-zinc-500">Fonts: </dt>
                            <dd className="inline text-zinc-400">{prof.measured.fonts.slice(0, 4).join(", ")}</dd>
                          </div>
                        ) : null}
                      </dl>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : null}
        </main>
      </div>

      <MediaLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
