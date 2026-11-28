"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Film,
  Layers,
  Lock,
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Header from "./Header";
import MediaLightbox, { type MediaLightboxItem } from "./MediaLightbox";

export interface MondaySectionRecord {
  id: string;
  order: number;
  type: string;
  category: string;
  label: string;
  heading: string;
  design_note: string;
  tech_note: string;
  background: string;
  height_px: number;
  file: string;
  clip: string | null;
  signals: Record<string, number>;
  tags: string[];
}

export interface MondayPageTech {
  stack: string;
  speedNote: string;
  motionSummary: string;
  libraries: string[];
  stickyEls: number;
  transitions: number;
  animations: number;
  topDuration: string;
  topEasing: string;
  videoCount: number;
  canvasCount: number;
  fonts: string[];
  nextjsFit: string;
  interactionCapture?: {
    title: string;
    screenshot: string;
    mechanism: string;
  } | null;
}

export interface MondayPageRecord {
  slug: string;
  url: string;
  title: string;
  family: string;
  familyGroup: string;
  familyGroupId: string;
  sortWeight: number;
  reachable: boolean;
  summary: string;
  fullDesktop: string | null;
  fullPhone: string | null;
  pageHeightPx: number;
  sectionsCount: number;
  sections: MondaySectionRecord[];
  pageTech: MondayPageTech;
}

export interface MondayPagesDataset {
  generatedAt: string;
  siteId: string;
  siteName: string;
  ownerCredit: string;
  totalCount: number;
  reachableCount: number;
  unreachableCount: number;
  sectionsCount: number;
  familyGroups: {
    id: string;
    label: string;
    sortWeight: number;
    count: number;
    sections: number;
  }[];
  interactions: {
    slug: string;
    title: string;
    screenshot: string;
    url: string;
    mechanism: string;
    nextjsFit: string;
  }[];
  pages: MondayPageRecord[];
}

const PAGES_PER_BATCH = 8;

const SECTION_CATEGORIES = [
  "All Categories",
  "Hero Sections",
  "Sections",
  "Tabs and Toggles",
  "Carousels and Sliders",
  "Cards",
  "FAQ and Accordions",
  "Pricing Tables",
  "Stats and Counters",
  "Testimonials and Reviews",
  "Logo Strips and Marquees",
  "CTA Bands",
  "Forms and Inputs",
  "Image and Video Galleries",
] as const;

function formatSignals(sig: Record<string, number>): string[] {
  const out: string[] = [];
  if (sig.tabs > 0) out.push(`${sig.tabs} tabs`);
  if (sig.acc > 0) out.push(`${sig.acc} accordion`);
  if (sig.swiper > 0) out.push(`slider (${sig.swiper})`);
  if (sig.video > 0) out.push(`${sig.video} video`);
  if (sig.canvas > 0) out.push(`${sig.canvas} canvas`);
  if (sig.lottie > 0) out.push(`${sig.lottie} lottie`);
  if (sig.forms > 0) out.push(`${sig.forms} form`);
  if (sig.tables > 0) out.push(`${sig.tables} table`);
  if (sig.sticky > 0) out.push(`${sig.sticky} sticky`);
  if (sig.cols >= 2) out.push(`${sig.cols} cols`);
  return out;
}

export default function MondayPagesClient({ data }: { data: MondayPagesDataset }) {
  const searchParams = useSearchParams();
  const initialPageSlug = searchParams.get("page") || "";
  const initialGroup = searchParams.get("family") || "all";

  const [selectedGroup, setSelectedGroup] = useState<string>(initialGroup);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState<string>(initialPageSlug);
  const [onlyInteractive, setOnlyInteractive] = useState<boolean>(false);
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (initialPageSlug) {
      initial[initialPageSlug] = true;
    } else if (data.pages[0]) {
      initial[data.pages[0].slug] = true;
    }
    return initial;
  });
  const [showInteractionsPanel, setShowInteractionsPanel] = useState<boolean>(false);
  const [visiblePagesCount, setVisiblePagesCount] = useState<number>(PAGES_PER_BATCH);
  const [lightbox, setLightbox] = useState<MediaLightboxItem | null>(null);

  useEffect(() => {
    setVisiblePagesCount(PAGES_PER_BATCH);
  }, [selectedGroup, selectedCategory, searchQuery, onlyInteractive]);

  useEffect(() => {
    if (initialPageSlug) {
      setExpandedSlugs((prev) => ({ ...prev, [initialPageSlug]: true }));
    }
  }, [initialPageSlug]);

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.pages.filter((page) => {
      if (selectedGroup !== "all" && page.familyGroupId !== selectedGroup) return false;
      if (onlyInteractive && !page.pageTech.interactionCapture) return false;
      if (
        selectedCategory !== "All Categories" &&
        !page.sections.some((sec) => sec.category === selectedCategory)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        page.slug.toLowerCase().includes(q) ||
        page.title.toLowerCase().includes(q) ||
        page.family.toLowerCase().includes(q) ||
        page.familyGroup.toLowerCase().includes(q) ||
        page.summary.toLowerCase().includes(q) ||
        page.sections.some(
          (sec) =>
            sec.label.toLowerCase().includes(q) ||
            sec.heading.toLowerCase().includes(q) ||
            sec.design_note.toLowerCase().includes(q) ||
            sec.tech_note.toLowerCase().includes(q),
        )
      );
    });
  }, [data.pages, selectedGroup, selectedCategory, searchQuery, onlyInteractive]);

  const visiblePages = filteredPages.slice(0, visiblePagesCount);

  const toggleExpandPage = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b]">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={data.reachableCount}
        activeSection="references"
        showViewportControls={false}
        searchPlaceholder="Search pages, slugs, families, or sections..."
        subtitleText={`monday.com · ${data.reachableCount} captured pages · ${data.sectionsCount} sections`}
      />

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Rail: Page Families & Section Filters */}
        <aside className="w-full shrink-0 border-b border-zinc-800/80 bg-zinc-950/50 p-4 md:w-72 md:border-b-0 md:border-r md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <Link
              href="/references#monday"
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All References</span>
            </Link>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              {data.reachableCount} + {data.unreachableCount}
            </span>
          </div>

          {/* Mobile Family Select */}
          <div className="md:hidden">
            <label
              htmlFor="monday-family-select"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
            >
              Page Family
            </label>
            <select
              id="monday-family-select"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
            >
              <option value="all">All Page Families ({data.totalCount})</option>
              {data.familyGroups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label} ({g.count})
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Family Filter */}
          <div className="hidden md:block">
            <h2 className="mb-3 px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Page Families ({data.familyGroups.length})
            </h2>
            <nav aria-label="monday.com page families" className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => setSelectedGroup("all")}
                className={`flex min-h-[36px] items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  selectedGroup === "all"
                    ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                }`}
              >
                <span>All Pages</span>
                <span className="font-mono text-[11px] tabular-nums">{data.totalCount}</span>
              </button>

              {data.familyGroups.map((group) => {
                const isSelected = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedGroup(group.id)}
                    className={`flex min-h-[36px] items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isSelected
                        ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                    }`}
                  >
                    <span className="truncate">{group.label}</span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums">
                      {group.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Template & Cross-Link Note */}
          <div className="mt-6 border-t border-zinc-800/80 pt-5 text-xs text-zinc-400">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              UI Components Cross-Link
            </h3>
            <p className="mt-2 leading-relaxed">
              Every section inside these 56 pages is filterable alongside all other sites inside UI Components.
            </p>
            <Link
              href="/?layer=captured&site=monday&includeSubpages=1"
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 font-mono text-[11px] text-emerald-400 hover:text-emerald-300"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Filter 510 subpage sections</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-6 p-5 sm:p-8 lg:p-10">
          {/* Page Intro & Quick Controls */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <h2 className="text-xl font-bold tracking-tight text-zinc-100">
                    monday.com Subpage & Template Architecture
                  </h2>
                </div>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-zinc-400">
                  Showing{" "}
                  <span className="font-mono text-zinc-200 tabular-nums">{filteredPages.length}</span> of{" "}
                  <span className="font-mono text-zinc-200 tabular-nums">{data.totalCount}</span> mapped routes (
                  <span className="font-mono text-emerald-400 tabular-nums">{data.reachableCount}</span> full desktop & phone captures +{" "}
                  <span className="font-mono text-sky-400 tabular-nums">{data.sectionsCount}</span> ordered sections;{" "}
                  {data.unreachableCount} bot-protected link-only entries).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <select
                  aria-label="Filter pages by section UI category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
                >
                  {SECTION_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c === "All Categories" ? "Contains Section: All Categories" : c}
                    </option>
                  ))}
                </select>

                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    checked={onlyInteractive}
                    onChange={(e) => setOnlyInteractive(e.target.checked)}
                    className="h-3.5 w-3.5 accent-emerald-400"
                  />
                  <span>Live interaction captures only (4)</span>
                </label>
              </div>
            </div>

            {/* Collapsible Live Interaction Captures Panel (Default Collapsed) */}
            {data.interactions.length > 0 ? (
              <section
                aria-label="Measured live interaction mechanisms"
                className="rounded-2xl border border-zinc-800/90 bg-zinc-950/80"
              >
                <button
                  type="button"
                  onClick={() => setShowInteractionsPanel((prev) => !prev)}
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-zinc-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                      Live Interactive Mechanisms Measured (4 key templates)
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      DOM & CSS measurements for /w/departments/it tabs + accordions, /departments/pmo agent slider, /crm sticky stacking cards, and /pricing toggles.
                    </p>
                  </div>
                  {showInteractionsPanel ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-zinc-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                  )}
                </button>

                {showInteractionsPanel ? (
                  <div className="grid grid-cols-1 gap-4 border-t border-zinc-800/80 p-5 md:grid-cols-2">
                    {data.interactions.map((item) => (
                      <article
                        key={item.slug}
                        className="flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              title: `/${item.slug} — ${item.title}`,
                              subtitle: item.url,
                              src: item.screenshot,
                              kind: "image",
                            })
                          }
                          className="group relative flex h-44 w-full items-center justify-center overflow-hidden bg-black p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                        >
                          <img
                            src={item.screenshot}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full rounded object-contain"
                          />
                          <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                            <Maximize2 className="h-3 w-3 text-emerald-400" />
                            <span>Inspect</span>
                          </span>
                        </button>
                        <div className="flex-1 space-y-2 p-4 text-xs leading-relaxed">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-semibold text-zinc-100">{item.title}</h3>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery(item.slug);
                                setExpandedSlugs((prev) => ({ ...prev, [item.slug]: true }));
                              }}
                              className="shrink-0 font-mono text-[11px] text-cyan-400 hover:text-cyan-300"
                            >
                              Jump /{item.slug} →
                            </button>
                          </div>
                          <p className="text-zinc-300">{item.mechanism}</p>
                          <p className="font-mono text-[11px] text-emerald-400">
                            Next.js fit: <span className="font-sans text-zinc-400">{item.nextjsFit}</span>
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}
          </div>

          {/* Page List */}
          {visiblePages.length > 0 ? (
            <div className="space-y-8">
              {visiblePages.map((page) => {
                const isExpanded = Boolean(expandedSlugs[page.slug]) || selectedCategory !== "All Categories";
                const matchingSections =
                  selectedCategory === "All Categories"
                    ? page.sections
                    : page.sections.filter((s) => s.category === selectedCategory);

                return (
                  <article
                    key={page.slug}
                    id={`page-${page.slug}`}
                    className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/70"
                  >
                    {/* Page Header */}
                    <div className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-400">
                          <span className="font-semibold text-emerald-400">{page.family}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-zinc-300">{page.familyGroup}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {page.reachable
                              ? `${page.sectionsCount} sections · ${page.pageHeightPx}px`
                              : "Unreachable (bot check)"}
                          </span>
                        </div>

                        <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-100">
                          <a
                            href={page.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                          >
                            <span>/{page.slug} — {page.title}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                          </a>
                        </h3>
                        <p className="mt-0.5 break-all font-mono text-xs text-zinc-500">
                          {page.url} · Credit: {data.ownerCredit}
                        </p>
                      </div>

                      {page.reachable && page.sectionsCount > 0 ? (
                        <Link
                          href={`/?layer=captured&site=monday&includeSubpages=1&q=${encodeURIComponent(page.slug)}`}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1 self-start font-mono text-xs text-cyan-400 hover:text-cyan-300"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          <span>{page.sectionsCount} elements in UI Studio</span>
                        </Link>
                      ) : null}
                    </div>

                    {/* Body for Unreachable vs Reachable */}
                    {!page.reachable ? (
                      <div className="border-t border-zinc-800/80 px-5 py-5 sm:px-6">
                        <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                          <div>
                            <p className="font-medium text-zinc-300">
                              Link-only reference — blocked by Cloudflare bot protection during automated capture.
                            </p>
                            <p className="mt-1 text-zinc-400">{page.summary}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Full Desktop & Full Phone Side-by-Side Scrollable Previews */}
                        <div className="grid grid-cols-1 gap-4 border-t border-zinc-800/80 bg-zinc-900/20 px-5 py-5 sm:px-6 lg:grid-cols-[2fr_1fr]">
                          {page.fullDesktop ? (
                            <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-black">
                              <div className="flex items-center justify-between border-b border-zinc-800/80 px-3 py-2 text-[11px] font-mono text-zinc-400">
                                <span className="inline-flex items-center gap-1.5">
                                  <Monitor className="h-3.5 w-3.5 text-emerald-400" />
                                  <span>Full Desktop · 1440px scroll render</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLightbox({
                                      title: `/${page.slug} — Full Desktop (1440px)`,
                                      subtitle: `${page.family} · ${page.url}`,
                                      src: page.fullDesktop!,
                                      kind: "image",
                                    })
                                  }
                                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                                >
                                  <Maximize2 className="h-3 w-3" />
                                  <span>Zoom</span>
                                </button>
                              </div>
                              <div className="h-80 overflow-y-auto bg-black p-2">
                                <img
                                  src={page.fullDesktop}
                                  alt={`${page.title} full desktop render`}
                                  loading="lazy"
                                  className="w-full rounded"
                                />
                              </div>
                            </div>
                          ) : null}

                          {page.fullPhone ? (
                            <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-black">
                              <div className="flex items-center justify-between border-b border-zinc-800/80 px-3 py-2 text-[11px] font-mono text-zinc-400">
                                <span className="inline-flex items-center gap-1.5">
                                  <Smartphone className="h-3.5 w-3.5 text-sky-400" />
                                  <span>Full Phone · 390px</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLightbox({
                                      title: `/${page.slug} — Full Phone (390px)`,
                                      subtitle: `${page.family} · ${page.url}`,
                                      src: page.fullPhone!,
                                      kind: "image",
                                    })
                                  }
                                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                                >
                                  <Maximize2 className="h-3 w-3" />
                                  <span>Zoom</span>
                                </button>
                              </div>
                              <div className="h-80 overflow-y-auto bg-black p-2">
                                <img
                                  src={page.fullPhone}
                                  alt={`${page.title} full phone render`}
                                  loading="lazy"
                                  className="mx-auto w-full max-w-[280px] rounded"
                                />
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* Side-by-Side Page Analysis (Cowork Design Summary + Antigravity Tech Mechanics) */}
                        <div className="grid grid-cols-1 divide-y divide-zinc-800/80 border-t border-zinc-800/80 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                          <section className="p-5 sm:p-6">
                            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                              Page Structure & Design Summary · Cowork
                            </h4>
                            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                              {page.summary || "Clean landing page composition captured in full."}
                            </p>
                          </section>

                          <section className="p-5 sm:p-6">
                            <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                              Technical Mechanics & Next.js Fit · Antigravity
                            </h4>
                            <dl className="mt-2.5 space-y-2 text-xs leading-relaxed">
                              <div>
                                <dt className="font-semibold text-zinc-200">Stack & motion</dt>
                                <dd className="text-zinc-400">
                                  {page.pageTech.stack} {page.pageTech.motionSummary}.
                                </dd>
                              </div>
                              <div>
                                <dt className="font-semibold text-zinc-200">Page weight & speed</dt>
                                <dd className="text-zinc-400">{page.pageTech.speedNote}</dd>
                              </div>
                              {page.pageTech.interactionCapture ? (
                                <div>
                                  <dt className="font-semibold text-sky-400">Verified live behavior</dt>
                                  <dd className="text-zinc-300">
                                    {page.pageTech.interactionCapture.mechanism}
                                  </dd>
                                </div>
                              ) : null}
                              <div>
                                <dt className="font-semibold text-emerald-400">Next.js 16 adaptation</dt>
                                <dd className="text-zinc-300">{page.pageTech.nextjsFit}</dd>
                              </div>
                            </dl>
                          </section>
                        </div>

                        {/* Ordered Sections Collapsible Rail */}
                        {page.sectionsCount > 0 ? (
                          <div className="border-t border-zinc-800/80">
                            <button
                              type="button"
                              onClick={() => toggleExpandPage(page.slug)}
                              className="flex min-h-[46px] w-full items-center justify-between gap-4 bg-zinc-900/40 px-5 py-3 text-left text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-6"
                            >
                              <span className="font-mono">
                                {isExpanded ? "Hide" : "Show"} {matchingSections.length} ordered sections
                                {selectedCategory !== "All Categories" ? ` matching "${selectedCategory}"` : ""}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4 text-zinc-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-zinc-400" />
                              )}
                            </button>

                            {isExpanded ? (
                              <div className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-2">
                                {matchingSections.map((sec) => {
                                  const sigList = formatSignals(sec.signals);
                                  return (
                                    <div
                                      key={sec.id}
                                      className="flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/90"
                                    >
                                      <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 px-4 py-2.5 text-[11px] font-mono">
                                        <span className="text-emerald-400">
                                          {String(sec.order + 1).padStart(2, "0")} · {sec.category}
                                        </span>
                                        <span className="text-zinc-500 tabular-nums">
                                          {sec.height_px}px
                                          {sigList.length > 0 ? ` · ${sigList.join(", ")}` : ""}
                                        </span>
                                      </div>

                                      {sec.file ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setLightbox({
                                              title: `/${page.slug} · ${String(sec.order + 1).padStart(2, "0")} ${sec.label}`,
                                              subtitle: `${sec.category} · ${sec.height_px}px · ${page.url}`,
                                              src: sec.file,
                                              kind: "image",
                                            })
                                          }
                                          className="group relative flex h-40 w-full items-center justify-center bg-black p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                                        >
                                          <img
                                            src={sec.file}
                                            alt={sec.label}
                                            loading="lazy"
                                            className="h-full w-full rounded object-contain"
                                          />
                                          <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                                            <Maximize2 className="h-3 w-3 text-emerald-400" />
                                            <span>Zoom</span>
                                          </span>
                                        </button>
                                      ) : null}

                                      <div className="flex-1 space-y-2 p-4 text-xs leading-relaxed">
                                        <h5 className="font-semibold text-zinc-100">{sec.label}</h5>
                                        {sec.heading && sec.heading !== sec.label ? (
                                          <p className="text-[11px] italic text-zinc-400">
                                            Heading: &ldquo;{sec.heading}&rdquo;
                                          </p>
                                        ) : null}
                                        {sec.design_note ? (
                                          <p className="text-zinc-300">
                                            <span className="font-mono text-[11px] text-zinc-400">Design: </span>
                                            {sec.design_note}
                                          </p>
                                        ) : null}
                                        <p className="text-zinc-400">
                                          <span className="font-mono text-[11px] text-emerald-400">Tech: </span>
                                          {sec.tech_note}
                                        </p>
                                      </div>

                                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/70 bg-zinc-950/60 px-4 py-2 text-[11px] font-mono">
                                        {sec.clip ? (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setLightbox({
                                                title: `/${page.slug} · ${sec.label} (clip)`,
                                                subtitle: `${sec.category} · Raw section clip`,
                                                src: sec.clip!,
                                                kind: "video",
                                              })
                                            }
                                            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                                          >
                                            <Film className="h-3 w-3" />
                                            <span>Play clip</span>
                                          </button>
                                        ) : (
                                          <span className="text-zinc-600">Still capture</span>
                                        )}

                                        <Link
                                          href={`/?layer=captured&site=monday&includeSubpages=1&category=${encodeURIComponent(sec.category)}`}
                                          className="inline-flex items-center gap-0.5 text-emerald-400 hover:text-emerald-300"
                                        >
                                          <span>Filter {sec.category}</span>
                                          <ArrowUpRight className="h-3 w-3" />
                                        </Link>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : null}
                          </div>
                        ) : (
                          <div className="border-t border-zinc-800/80 px-5 py-3 text-xs font-mono text-zinc-500 sm:px-6">
                            Full-page reference route (single app shell / hub directory without split child sections).
                          </div>
                        )}
                      </>
                    )}
                  </article>
                );
              })}

              {filteredPages.length > visiblePagesCount ? (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisiblePagesCount((prev) => prev + PAGES_PER_BATCH)}
                    className="min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-300 active:scale-[0.98]"
                  >
                    Load more pages ({filteredPages.length - visiblePagesCount} remaining)
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 p-14 text-center">
              <h3 className="text-sm font-semibold text-zinc-300">No subpages match your filter</h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup("all");
                  setSelectedCategory("All Categories");
                  setSearchQuery("");
                  setOnlyInteractive(false);
                }}
                className="mt-4 min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-500/50 active:scale-[0.98]"
              >
                Reset Page Filters
              </button>
            </div>
          )}
        </main>
      </div>

      <MediaLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
