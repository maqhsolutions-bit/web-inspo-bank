"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Check, Code2, Copy, Sparkles } from "lucide-react";
import { RegistryItem } from "../registry/components";
import CodeModal from "./CodeModal";

interface ComponentCardProps {
  item: RegistryItem;
  viewport: "desktop" | "tablet" | "mobile";
}

export default function ComponentCard({ item, viewport }: ComponentCardProps) {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const ComponentToRender = item.component;

  function handleCopyCode() {
    navigator.clipboard.writeText(item.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  }

  function handleCopyPrompt() {
    const prompt = `Build an original React + Tailwind component inspired by "${item.title}" (${item.category}). Characteristics: ${item.description} Keep clean cool/neutral surfaces, @media (hover: hover) gating, tabular-nums, and prefers-reduced-motion compliance.`;
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  }

  const viewportWidthClass =
    viewport === "mobile"
      ? "max-w-[390px] border-zinc-700/80 shadow-2xl"
      : viewport === "tablet"
        ? "max-w-[768px]"
        : "w-full";

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950/70 shadow-xl transition-colors hover:border-zinc-700/80">
      {/* Top Meta Details (Plain-Type Metadata, Zero Pills) */}
      <div className="flex flex-col gap-3 border-b border-zinc-800/80 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-400">
            <span className="font-semibold text-emerald-400">Living rebuild</span>
            <span aria-hidden="true">·</span>
            <span className="text-zinc-200">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>Inspo: {item.sourceInspo}</span>
            {item.motionPattern ? (
              <>
                <span aria-hidden="true">·</span>
                <Link
                  href={`/motion?pattern=${encodeURIComponent(item.motionPattern)}`}
                  className="text-sky-400 hover:text-sky-300 underline-offset-4 hover:underline"
                >
                  Motion pattern: {item.motionPattern}
                </Link>
              </>
            ) : null}
          </div>

          <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-100">
            {item.title}
          </h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-400">
            {item.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-0">
          <button
            type="button"
            onClick={() => setCodeModalOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Code2 className="h-3.5 w-3.5 text-zinc-400" />
            <span>View Code</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedCode ? "Copied Code!" : "Copy Code"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-500/60 hover:bg-emerald-900/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {copiedPrompt ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Sparkles className="h-3.5 w-3.5 text-emerald-400" />}
            <span>{copiedPrompt ? "Copied for AI!" : "Copy for AI"}</span>
          </button>
        </div>
      </div>

      {/* Live Interactive Preview Canvas */}
      <div className="flex w-full items-center justify-center overflow-x-auto bg-zinc-900/20 p-5 sm:p-8">
        <div className={`w-full transition-all duration-300 ${viewportWidthClass}`}>
          <ComponentToRender />
        </div>
      </div>

      {/* Bottom Plain Tags */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-zinc-800/60 bg-zinc-950/40 px-5 py-2.5 text-[11px] font-mono text-zinc-500 sm:px-6">
        <span className="text-zinc-600">Tags:</span>
        {item.tags.map((tag) => (
          <span key={tag} className="text-zinc-400">
            #{tag}
          </span>
        ))}
      </div>

      <CodeModal
        isOpen={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        title={item.title}
        code={item.codeSnippet}
      />
    </div>
  );
}
