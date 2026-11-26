"use client";

import React from "react";
import { CATEGORIES } from "../registry/components";
import {
  Sparkles,
  Menu,
  LayoutGrid,
  Box,
  Sliders,
  MousePointerClick,
  Scroll,
  Layers,
  Code2,
} from "lucide-react";

interface SidebarProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  categoryCounts: Record<string, number>;
}

export default function Sidebar({
  selectedCategory,
  setSelectedCategory,
  categoryCounts,
}: SidebarProps) {
  function getCategoryIcon(cat: string) {
    switch (cat) {
      case "Text Animations":
        return <Sparkles className="h-3.5 w-3.5" />;
      case "Navbars":
      case "Dropdowns and Mega Menus":
      case "Mobile Menus":
        return <Menu className="h-3.5 w-3.5" />;
      case "Bento Grids":
      case "Cards":
      case "Sections":
        return <LayoutGrid className="h-3.5 w-3.5" />;
      case "Hero Sections":
      case "3D & WebGL":
        return <Box className="h-3.5 w-3.5" />;
      case "Tabs and Toggles":
      case "Interactive Widgets":
        return <Sliders className="h-3.5 w-3.5" />;
      case "Buttons and Hover States":
      case "Micro-Interactions":
        return <MousePointerClick className="h-3.5 w-3.5" />;
      case "Scroll Dynamics":
        return <Scroll className="h-3.5 w-3.5" />;
      default:
        return <Layers className="h-3.5 w-3.5" />;
    }
  }

  return (
    <aside className="w-full shrink-0 border-b border-zinc-800/80 bg-zinc-950/50 p-4 md:w-72 md:border-b-0 md:border-r md:p-5">
      {/* Mobile Compact Category Selector */}
      <div className="md:hidden">
        <label
          htmlFor="mobile-category-select"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-500"
        >
          Category
        </label>
        <select
          id="mobile-category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 focus:border-emerald-500/60 focus:outline-none"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({categoryCounts[cat] || 0})
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Scrollable Category List */}
      <div className="hidden md:block">
        <h2 className="mb-3 px-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Categories ({CATEGORIES.length - 1})
        </h2>
        <nav
          aria-label="Component categories"
          className="flex max-h-[calc(100vh-19rem)] flex-col gap-0.5 overflow-y-auto pr-1"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`flex min-h-[36px] items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isSelected
                    ? "border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-400"
                    : count > 0
                      ? "text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100"
                      : "text-zinc-600 hover:bg-zinc-900/50 hover:text-zinc-400"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className={isSelected ? "text-emerald-400 shrink-0" : "text-zinc-500 shrink-0"}>
                    {getCategoryIcon(cat)}
                  </span>
                  <span className="truncate">{cat}</span>
                </span>
                <span
                  className={`shrink-0 font-mono text-[11px] tabular-nums ${
                    isSelected
                      ? "text-emerald-300"
                      : count > 0
                        ? "text-zinc-500"
                        : "text-zinc-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Inspiration Rule + AI Studio Assistant Note */}
      <div className="mt-6 hidden space-y-3 border-t border-zinc-800/80 pt-5 text-xs md:block">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5">
          <div className="flex items-center gap-2 font-semibold text-emerald-400">
            <Code2 className="h-4 w-4" />
            <span>Study Element by Element</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
            Keep living components strictly on cool/neutral palettes. Use{" "}
            <strong className="text-zinc-200">Copy for AI</strong> for clean Tailwind TSX starter prompts.
          </p>
        </div>
      </div>
    </aside>
  );
}
