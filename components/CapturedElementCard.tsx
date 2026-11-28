"use client";

import Link from "next/link";
import React from "react";
import { ArrowUpRight, Film, Image as ImageIcon, Maximize2 } from "lucide-react";
import type { MediaLightboxItem } from "./MediaLightbox";

export interface CapturedElementRecord {
  id: string;
  siteId: string;
  siteName: string;
  siteType: string;
  ownerCredit: string;
  siteUrl?: string;
  type: string;
  category: string;
  uiCategory: string;
  label: string;
  device: "desktop" | "phone" | string;
  file: string;
  clipFile?: string;
  kind: "image" | "video" | string;
  style: string[];
  design_note: string;
  tech_note: string;
  recaptured?: boolean;
  sourcePageSlug?: string;
  sourcePageTitle?: string;
  sourcePageFamily?: string;
  motion?: {
    pattern: string;
    trigger?: string;
    tech?: string;
    duration_ms?: string;
    easing?: string;
    stagger_ms?: string;
  };
}

interface CapturedElementCardProps {
  item: CapturedElementRecord;
  onInspect: (media: MediaLightboxItem) => void;
  showUiCategoryLink?: boolean;
}

export default function CapturedElementCard({
  item,
  onInspect,
  showUiCategoryLink = false,
}: CapturedElementCardProps) {
  const isVideo = item.kind === "video";
  const pageContextSubtitle = item.sourcePageSlug
    ? ` · /${item.sourcePageSlug}`
    : "";

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/70 transition-colors hover:border-zinc-700/80">
      {/* Header Metadata (Plain Type, Zero Vibe Pills) */}
      <div className="border-b border-zinc-800/80 px-4 py-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px] font-mono text-zinc-400">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-semibold text-emerald-400">{item.category}</span>
            <span aria-hidden="true">·</span>
            <Link
              href={`/references#${item.siteId}`}
              className="text-zinc-200 underline-offset-4 hover:text-emerald-400 hover:underline"
            >
              {item.siteName}
            </Link>
            {item.sourcePageSlug ? (
              <>
                <span aria-hidden="true">·</span>
                <Link
                  href={`/references/monday/pages?page=${encodeURIComponent(item.sourcePageSlug)}`}
                  className="text-cyan-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                >
                  /{item.sourcePageSlug}
                </Link>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="text-sky-400">
              {item.device === "phone" ? "Phone 390px" : "Desktop 1440px"}
            </span>
          </div>
          {item.recaptured ? (
            <span className="text-cyan-400">Recaptured menu</span>
          ) : null}
        </div>

        <h3 className="mt-1 text-sm font-semibold tracking-tight text-zinc-100">
          {item.label}
        </h3>
        <p className="mt-0.5 text-[11px] font-mono text-zinc-500">
          Credit: {item.ownerCredit} · {item.siteType}
          {item.sourcePageFamily ? ` · ${item.sourcePageFamily}` : ""}
        </p>
      </div>

      {/* Media Preview Container */}
      <div className="group relative flex h-52 w-full items-center justify-center overflow-hidden bg-zinc-950 p-2">
        <button
          type="button"
          onClick={() =>
            onInspect({
              title: `${item.siteName}${pageContextSubtitle} — ${item.label}`,
              subtitle: `${item.category} · ${item.device === "phone" ? "390px" : "1440px"} · Credit: ${item.ownerCredit}`,
              src: item.file,
              kind: isVideo ? "video" : "image",
            })
          }
          aria-label={`Inspect ${item.siteName} ${item.label}`}
          className="flex h-full w-full items-center justify-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {isVideo ? (
            <video
              src={item.file}
              muted
              loop
              playsInline
              preload="none"
              onMouseEnter={(e) => {
                e.currentTarget.play().catch(() => {});
              }}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
              }}
              className="h-full w-full rounded bg-black object-contain"
            />
          ) : (
            <img
              src={item.file}
              alt={`${item.siteName} ${item.label}`}
              loading="lazy"
              className="h-full w-full rounded bg-black object-contain"
            />
          )}
        </button>

        <div className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/90 px-2 py-1 text-[11px] font-mono text-zinc-300">
          {isVideo ? (
            <Film className="h-3 w-3 text-sky-400" />
          ) : (
            <ImageIcon className="h-3 w-3 text-emerald-400" />
          )}
          <span>{isVideo ? "Play clip" : "Zoom"}</span>
          <Maximize2 className="h-3 w-3 text-zinc-500" />
        </div>
      </div>

      {/* Motion Recipe Strip (When Present) */}
      {item.motion && item.motion.pattern !== "unreviewed" ? (
        <div className="border-t border-zinc-800/80 bg-zinc-900/40 px-4 py-2 text-[11px] font-mono text-zinc-300">
          <span className="text-sky-400">Motion: {item.motion.pattern}</span>
          {item.motion.trigger ? <span> · trigger: {item.motion.trigger}</span> : null}
          {item.motion.duration_ms ? <span> · {item.motion.duration_ms}</span> : null}
          {item.motion.easing ? <span> · {item.motion.easing}</span> : null}
          {item.motion.stagger_ms ? <span> · stagger {item.motion.stagger_ms}</span> : null}
          {item.motion.tech ? <span> · {item.motion.tech}</span> : null}
        </div>
      ) : null}

      {/* Dual Notes: Design (Cowork) & Technical (Antigravity) */}
      <div className="flex-1 space-y-2.5 border-t border-zinc-800/80 p-4 text-xs leading-relaxed">
        {item.design_note ? (
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Design note · Cowork
            </p>
            <p className="mt-0.5 text-zinc-300">{item.design_note}</p>
          </div>
        ) : (
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Page context
            </p>
            <p className="mt-0.5 text-zinc-400">
              Section from {item.sourcePageTitle || item.siteName} ({item.sourcePageFamily || item.category}).
            </p>
          </div>
        )}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
            Technical note · Antigravity
          </p>
          <p className="mt-0.5 text-zinc-400">{item.tech_note}</p>
        </div>
      </div>

      {/* Footer Tags + Cross-Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/70 bg-zinc-950/60 px-4 py-2.5 text-[11px] font-mono text-zinc-500">
        <div className="flex flex-wrap gap-x-2 gap-y-0.5">
          {item.style.slice(0, 6).map((tag) => (
            <span key={tag} className="text-zinc-400">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {item.clipFile ? (
            <button
              type="button"
              onClick={() =>
                onInspect({
                  title: `${item.siteName}${pageContextSubtitle} — ${item.label} (clip)`,
                  subtitle: `${item.category} · Hover/enter-view recording · Credit: ${item.ownerCredit}`,
                  src: item.clipFile!,
                  kind: "video",
                })
              }
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Film className="h-3 w-3" />
              <span>Clip</span>
            </button>
          ) : null}
          {showUiCategoryLink && item.uiCategory ? (
            <Link
              href={`/?layer=captured&category=${encodeURIComponent(item.uiCategory)}`}
              className="text-zinc-300 hover:text-emerald-400"
            >
              UI: {item.uiCategory}
            </Link>
          ) : null}
          {item.motion && item.motion.pattern !== "unreviewed" ? (
            <Link
              href={`/motion?pattern=${encodeURIComponent(item.motion.pattern)}`}
              className="text-sky-400 hover:text-sky-300"
            >
              Motion pattern
            </Link>
          ) : null}
          {item.sourcePageSlug ? (
            <Link
              href={`/references/monday/pages?page=${encodeURIComponent(item.sourcePageSlug)}`}
              className="inline-flex items-center gap-0.5 text-cyan-400 hover:text-cyan-300"
            >
              <span>Page</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          ) : (
            <Link
              href={`/references#${item.siteId}`}
              className="inline-flex items-center gap-0.5 text-emerald-400 hover:text-emerald-300"
            >
              <span>Site</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
