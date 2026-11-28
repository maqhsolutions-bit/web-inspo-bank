import fs from "node:fs";
import path from "node:path";
import React, { Suspense } from "react";
import ComponentsStudioClient from "../components/ComponentsStudioClient";
import type { CapturedElementRecord } from "../components/CapturedElementCard";

function loadElementsData(): {
  reviewed: CapturedElementRecord[];
  rawCount: number;
  mondaySubpagesCount: number;
} {
  const reviewedPath = path.join(process.cwd(), "data", "elements-reviewed.json");
  const rawPath = path.join(process.cwd(), "public", "inspo", "raw-clips.json");
  const subpagesPath = path.join(process.cwd(), "public", "inspo", "monday", "subpage-sections.json");

  const reviewed: CapturedElementRecord[] = fs.existsSync(reviewedPath)
    ? JSON.parse(fs.readFileSync(reviewedPath, "utf8"))
    : [];
  const raw: unknown[] = fs.existsSync(rawPath)
    ? JSON.parse(fs.readFileSync(rawPath, "utf8"))
    : [];
  const mondaySubpages: unknown[] = fs.existsSync(subpagesPath)
    ? JSON.parse(fs.readFileSync(subpagesPath, "utf8"))
    : [];

  return { reviewed, rawCount: raw.length, mondaySubpagesCount: mondaySubpages.length };
}

export default function HomePage() {
  const { reviewed, rawCount, mondaySubpagesCount } = loadElementsData();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090b] p-8 font-mono text-xs text-zinc-400">
          Loading UI Components Studio...
        </div>
      }
    >
      <ComponentsStudioClient
        capturedElements={reviewed}
        rawClipsCount={rawCount}
        mondaySubpagesCount={mondaySubpagesCount}
      />
    </Suspense>
  );
}
