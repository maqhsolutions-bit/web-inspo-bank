"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Layers, Sparkles, SlidersHorizontal } from "lucide-react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import ComponentCard from "./ComponentCard";
import CapturedElementCard, { type CapturedElementRecord } from "./CapturedElementCard";
import MediaLightbox, { type MediaLightboxItem } from "./MediaLightbox";
import { CATEGORIES, REGISTRY } from "../registry/components";
import { WEBSITE_TYPES } from "../registry/references";

interface ComponentsStudioClientProps {
  capturedElements: CapturedElementRecord[];
  rawClipsCount: number;
  mondaySubpagesCount?: number;
}

const PAGE_SIZE = 24;

export default function ComponentsStudioClient({
  capturedElements,
  rawClipsCount,
  mondaySubpagesCount = 0,
}: ComponentsStudioClientProps) {
  const searchParams = useSearchParams();

  const initialLayer = (searchParams.get("layer") as "all" | "living" | "captured") || "all";
  const initialCategory = searchParams.get("category") || "All Elements";
  const initialSite = searchParams.get("site") || "all";
  const initialDevice = (searchParams.get("device") as "all" | "desktop" | "phone") || "all";
  const initialType = searchParams.get("type") || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialIncludeSubpages = searchParams.get("includeSubpages") === "1";

  const [layer, setLayer] = useState<"all" | "living" | "captured">(
    ["all", "living", "captured"].includes(initialLayer) ? initialLayer : "all",
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [siteFilter, setSiteFilter] = useState<string>(initialSite);
  const [deviceFilter, setDeviceFilter] = useState<"all" | "desktop" | "phone">(initialDevice);
  const [websiteTypeFilter, setWebsiteTypeFilter] = useState<string>(initialType);
  const [styleTagFilter, setStyleTagFilter] = useState<string>("all");
  const [showRawClips, setShowRawClips] = useState<boolean>(false);
  const [rawClips, setRawClips] = useState<CapturedElementRecord[] | null>(null);
  const [loadingRaw, setLoadingRaw] = useState<boolean>(false);
  const [rawError, setRawError] = useState<string | null>(null);
  const [showMondaySubpages, setShowMondaySubpages] = useState<boolean>(initialIncludeSubpages);
  const [mondaySubpages, setMondaySubpages] = useState<CapturedElementRecord[] | null>(null);
  const [loadingSubpages, setLoadingSubpages] = useState<boolean>(false);
  const [subpagesError, setSubpagesError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<MediaLightboxItem | null>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    layer,
    selectedCategory,
    searchQuery,
    siteFilter,
    deviceFilter,
    websiteTypeFilter,
    styleTagFilter,
    showRawClips,
    showMondaySubpages,
  ]);

  useEffect(() => {
    if (!showRawClips || rawClips !== null || loadingRaw) return;
    setLoadingRaw(true);
    setRawError(null);
    fetch("/inspo/raw-clips.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: CapturedElementRecord[]) => {
        setRawClips(data);
        setLoadingRaw(false);
      })
      .catch(() => {
        setRawError("Unable to load raw clips right now.");
        setLoadingRaw(false);
      });
  }, [showRawClips, rawClips, loadingRaw]);

  useEffect(() => {
    if (!showMondaySubpages || mondaySubpages !== null || loadingSubpages) return;
    setLoadingSubpages(true);
    setSubpagesError(null);
    fetch("/inspo/monday/subpage-sections.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: CapturedElementRecord[]) => {
        setMondaySubpages(data);
        setLoadingSubpages(false);
      })
      .catch(() => {
        setSubpagesError("Unable to load monday.com subpage sections right now.");
        setLoadingSubpages(false);
      });
  }, [showMondaySubpages, mondaySubpages, loadingSubpages]);

  const activeCapturedPool = useMemo(() => {
    const out = [...capturedElements];
    if (showMondaySubpages && mondaySubpages) {
      out.push(...mondaySubpages);
    }
    if (showRawClips && rawClips) {
      out.push(...rawClips);
    }
    return out;
  }, [capturedElements, showMondaySubpages, mondaySubpages, showRawClips, rawClips]);

  const siteOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const el of capturedElements) {
      if (!map.has(el.siteId)) map.set(el.siteId, el.siteName);
    }
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [capturedElements]);

  const topStyleTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const el of capturedElements) {
      for (const st of el.style || []) {
        counts.set(st, (counts.get(st) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 60)
      .map(([tag]) => tag);
  }, [capturedElements]);

  const matchesCategory = (itemCat: string, uiCat: string | undefined, styles: string[] | undefined, target: string) => {
    if (target === "All Elements") return true;
    if (itemCat === target || uiCat === target) return true;
    if (target === "Bento Grids" && styles?.some((s) => s.toLowerCase().includes("bento"))) {
      return true;
    }
    return false;
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat] = 0;
    }

    const q = searchQuery.toLowerCase().trim();
    const livingFiltered =
      layer === "captured"
        ? []
        : REGISTRY.filter((item) => {
            if (!q) return true;
            return (
              item.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              item.sourceInspo.toLowerCase().includes(q) ||
              item.tags.some((t) => t.toLowerCase().includes(q))
            );
          });

    const capturedFiltered =
      layer === "living"
        ? []
        : activeCapturedPool.filter((el) => {
            if (siteFilter !== "all" && el.siteId !== siteFilter) return false;
            if (deviceFilter !== "all" && el.device !== deviceFilter) return false;
            if (websiteTypeFilter !== "all" && el.siteType !== websiteTypeFilter) return false;
            if (styleTagFilter !== "all" && !(el.style || []).includes(styleTagFilter)) return false;
            if (!q) return true;
            return (
              el.label.toLowerCase().includes(q) ||
              el.siteName.toLowerCase().includes(q) ||
              el.design_note.toLowerCase().includes(q) ||
              el.tech_note.toLowerCase().includes(q) ||
              (el.style || []).some((t) => t.toLowerCase().includes(q))
            );
          });

    counts["All Elements"] = livingFiltered.length + capturedFiltered.length;
    for (const cat of CATEGORIES) {
      if (cat === "All Elements") continue;
      let n = 0;
      for (const item of livingFiltered) {
        if (item.category === cat) n++;
      }
      for (const el of capturedFiltered) {
        if (matchesCategory(el.category, el.uiCategory, el.style, cat)) n++;
      }
      counts[cat] = n;
    }
    return counts;
  }, [
    layer,
    searchQuery,
    activeCapturedPool,
    siteFilter,
    deviceFilter,
    websiteTypeFilter,
    styleTagFilter,
  ]);

  const filteredLiving = useMemo(() => {
    if (layer === "captured") return [];
    const q = searchQuery.toLowerCase().trim();
    return REGISTRY.filter((item) => {
      const catOk = selectedCategory === "All Elements" || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sourceInspo.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [layer, selectedCategory, searchQuery]);

  const filteredCaptured = useMemo(() => {
    if (layer === "living") return [];
    const q = searchQuery.toLowerCase().trim();
    return activeCapturedPool.filter((el) => {
      if (!matchesCategory(el.category, el.uiCategory, el.style, selectedCategory)) return false;
      if (siteFilter !== "all" && el.siteId !== siteFilter) return false;
      if (deviceFilter !== "all" && el.device !== deviceFilter) return false;
      if (websiteTypeFilter !== "all" && el.siteType !== websiteTypeFilter) return false;
      if (styleTagFilter !== "all" && !(el.style || []).includes(styleTagFilter)) return false;
      if (!q) return true;
      return (
        el.label.toLowerCase().includes(q) ||
        el.siteName.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q) ||
        (el.sourcePageSlug || "").toLowerCase().includes(q) ||
        (el.sourcePageTitle || "").toLowerCase().includes(q) ||
        (el.sourcePageFamily || "").toLowerCase().includes(q) ||
        el.design_note.toLowerCase().includes(q) ||
        el.tech_note.toLowerCase().includes(q) ||
        (el.style || []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [
    layer,
    activeCapturedPool,
    selectedCategory,
    siteFilter,
    deviceFilter,
    websiteTypeFilter,
    styleTagFilter,
    searchQuery,
  ]);

  const visibleCaptured = filteredCaptured.slice(0, visibleCount);
  const totalShown = filteredLiving.length + filteredCaptured.length;

  const resetAllFilters = () => {
    setLayer("all");
    setSelectedCategory("All Elements");
    setSearchQuery("");
    setSiteFilter("all");
    setDeviceFilter("all");
    setWebsiteTypeFilter("all");
    setStyleTagFilter("all");
    setShowRawClips(false);
    setShowMondaySubpages(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewport={viewport}
        setViewport={setViewport}
        totalCount={REGISTRY.length + capturedElements.length}
        activeSection="components"
        showViewportControls={layer !== "captured"}
        searchPlaceholder="Search elements, notes, sites, or tags..."
        subtitleText={`${REGISTRY.length} living · ${capturedElements.length} captured elements`}
      />

      <div className="flex-1 flex flex-col md:flex-row">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
        />

        <main className="flex-1 min-w-0 space-y-8 p-5 sm:p-8 lg:p-10">
          {/* Heading + Two-Layer Switcher */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <h2 className="text-xl font-bold tracking-tight text-zinc-100">
                    {selectedCategory}
                  </h2>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Showing <span className="font-mono text-zinc-200 tabular-nums">{totalShown}</span> results across{" "}
                  <span className="font-mono text-emerald-400 tabular-nums">{filteredLiving.length}</span> living rebuilds and{" "}
                  <span className="font-mono text-sky-400 tabular-nums">{filteredCaptured.length}</span> element captures.
                </p>
              </div>

              {/* Layer Switch */}
              <div className="inline-flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1">
                {(
                  [
                    { id: "all", label: "All Layers" },
                    { id: "living", label: `Living Rebuilds (${REGISTRY.length})` },
                    { id: "captured", label: `Captured Elements (${capturedElements.length})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLayer(opt.id)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      layer === opt.id
                        ? "bg-zinc-800 text-emerald-400 font-semibold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Filter Bar for Captured Elements */}
            {layer !== "living" ? (
              <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500" />
                  <span>Filter</span>
                </span>

                <select
                  aria-label="Filter by device"
                  value={deviceFilter}
                  onChange={(e) => setDeviceFilter(e.target.value as "all" | "desktop" | "phone")}
                  className="min-h-[38px] rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
                >
                  <option value="all">Device: All</option>
                  <option value="desktop">Desktop (1440px)</option>
                  <option value="phone">Phone (390px)</option>
                </select>

                <select
                  aria-label="Filter by website type"
                  value={websiteTypeFilter}
                  onChange={(e) => setWebsiteTypeFilter(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
                >
                  <option value="all">Website Type: All (8)</option>
                  {WEBSITE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by source website"
                  value={siteFilter}
                  onChange={(e) => setSiteFilter(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
                >
                  <option value="all">Source Site: All ({siteOptions.length})</option>
                  {siteOptions.map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by style tag"
                  value={styleTagFilter}
                  onChange={(e) => setStyleTagFilter(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
                >
                  <option value="all">Style Tag: All</option>
                  {topStyleTags.map((tag) => (
                    <option key={tag} value={tag}>
                      #{tag}
                    </option>
                  ))}
                </select>

                <div className="ml-auto flex flex-wrap items-center gap-2">
                  {mondaySubpagesCount > 0 ? (
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-300">
                      <input
                        type="checkbox"
                        checked={showMondaySubpages}
                        onChange={(e) => setShowMondaySubpages(e.target.checked)}
                        className="h-3.5 w-3.5 accent-cyan-400"
                      />
                      <span>
                        Include monday.com subpage sections ({mondaySubpagesCount})
                      </span>
                    </label>
                  ) : null}

                  <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={showRawClips}
                      onChange={(e) => setShowRawClips(e.target.checked)}
                      className="h-3.5 w-3.5 accent-emerald-400"
                    />
                    <span>
                      Show raw section clips ({rawClipsCount})
                    </span>
                  </label>
                </div>

                {loadingSubpages ? (
                  <span className="font-mono text-[11px] text-cyan-400">
                    Loading monday.com subpage sections...
                  </span>
                ) : null}
                {subpagesError ? (
                  <span className="font-mono text-[11px] text-zinc-400">{subpagesError}</span>
                ) : null}
                {loadingRaw ? (
                  <span className="font-mono text-[11px] text-sky-400">Loading raw clips...</span>
                ) : null}
                {rawError ? (
                  <span className="font-mono text-[11px] text-zinc-400">{rawError}</span>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Layer 1: Living Component Rebuilds */}
          {filteredLiving.length > 0 ? (
            <section aria-label="Living component rebuilds" className="space-y-5">
              <div className="flex items-baseline justify-between border-b border-zinc-800/80 pb-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Layer 1 · Original Living Rebuilds ({filteredLiving.length})
                </h3>
                <span className="text-xs text-zinc-500">
                  Interactive TSX patterns · Cool/neutral palettes only
                </span>
              </div>
              <div className="space-y-7">
                {filteredLiving.map((item) => (
                  <ComponentCard key={item.id} item={item} viewport={viewport} />
                ))}
              </div>
            </section>
          ) : null}

          {/* Layer 2: Captured Reference Elements */}
          {filteredCaptured.length > 0 ? (
            <section aria-label="Captured elements from references" className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800/80 pb-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-sky-400">
                  Layer 2 · Captured from References ({filteredCaptured.length})
                </h3>
                <span className="text-xs text-zinc-500">
                  1440px desktop & 390px phone · Design + technical notes per element
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
                {visibleCaptured.map((el) => (
                  <CapturedElementCard
                    key={el.id}
                    item={el}
                    onInspect={(media) => setLightbox(media)}
                  />
                ))}
              </div>

              {filteredCaptured.length > visibleCount ? (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-300 active:scale-[0.98]"
                  >
                    Load more elements ({filteredCaptured.length - visibleCount} remaining)
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Empty State */}
          {totalShown === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 p-16 text-center">
              <Layers className="mb-3 h-10 w-10 text-zinc-600" />
              <h3 className="text-sm font-semibold text-zinc-300">
                No elements match your active filters
              </h3>
              <p className="mt-1 max-w-sm text-xs text-zinc-500">
                Clear your search query or switch back to All Layers and All Elements.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-500/50 active:scale-[0.98]"
              >
                Reset All Filters
              </button>
            </div>
          ) : null}
        </main>
      </div>

      <MediaLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
