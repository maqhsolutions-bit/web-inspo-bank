"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

export interface MediaLightboxItem {
  title: string;
  src: string;
  kind: "image" | "video";
  subtitle?: string;
}

interface MediaLightboxProps {
  item: MediaLightboxItem | null;
  onClose: () => void;
}

export default function MediaLightbox({ item, onClose }: MediaLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-mono text-zinc-200">{item.title}</p>
            {item.subtitle ? (
              <p className="truncate text-[11px] text-zinc-400">{item.subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto bg-black p-4">
          {item.kind === "video" ? (
            <video
              src={item.src}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="mx-auto max-h-[78vh] w-auto rounded"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              className="mx-auto max-h-[78vh] w-auto rounded"
            />
          )}
        </div>
      </div>
    </div>
  );
}
