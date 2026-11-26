"use client";

import Link from "next/link";
import React from "react";
import { Monitor, Smartphone, Tablet, Search, Layers } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  viewport?: "desktop" | "tablet" | "mobile";
  setViewport?: (v: "desktop" | "tablet" | "mobile") => void;
  totalCount: number;
  activeSection?: "components" | "motion" | "references";
  showViewportControls?: boolean;
  searchPlaceholder?: string;
  subtitleText?: string;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  viewport = "desktop",
  setViewport,
  totalCount,
  activeSection = "components",
  showViewportControls = true,
  searchPlaceholder = "Search components or tags...",
  subtitleText,
}: HeaderProps) {
  const subtitle =
    subtitleText ??
    (activeSection === "references"
      ? `${totalCount} curated reference websites`
      : activeSection === "motion"
        ? `${totalCount} motion patterns & captures`
        : `${totalCount} UI elements & living components`);

  const navItems: { href: string; label: string; key: "components" | "motion" | "references" }[] = [
    { href: "/", label: "UI Components", key: "components" },
    { href: "/motion", label: "Motion", key: "motion" },
    { href: "/references", label: "Website References", key: "references" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand & Primary Section Switch */}
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-zinc-950 shadow-md">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="whitespace-nowrap text-base font-bold tracking-tight text-zinc-100">
                Web Inspo <span className="text-emerald-400">Bank</span>
              </h1>
              <p className="text-xs text-zinc-400 tabular-nums">{subtitle}</p>
            </div>
          </div>

          <nav
            aria-label="Studio sections"
            className="flex flex-wrap items-center gap-1 border-zinc-800 sm:border-l sm:pl-4"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-[38px] ${
                    isActive
                      ? "bg-zinc-800/90 text-emerald-400 font-semibold"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Search + Optional Viewport Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-900/90 py-2 pl-9 pr-4 text-base text-zinc-200 placeholder-zinc-500 transition-colors focus:border-emerald-500/60 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 sm:min-h-[38px] sm:py-1.5 sm:text-xs"
            />
          </div>

          {showViewportControls && setViewport ? (
            <div className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                title="Desktop Viewport (100%)"
                className={`flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-[30px] ${
                  viewport === "desktop" ? "bg-zinc-800 text-emerald-400" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>

              <button
                type="button"
                onClick={() => setViewport("tablet")}
                title="Tablet Viewport (768px)"
                className={`flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-[30px] ${
                  viewport === "tablet" ? "bg-zinc-800 text-emerald-400" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Tablet className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tablet</span>
              </button>

              <button
                type="button"
                onClick={() => setViewport("mobile")}
                title="Mobile Viewport (390px)"
                className={`flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-[30px] ${
                  viewport === "mobile" ? "bg-zinc-800 text-emerald-400" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
