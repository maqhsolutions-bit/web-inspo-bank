import fs from "node:fs";
import path from "node:path";
import React, { Suspense } from "react";
import MotionLibraryClient, { type SiteMotionProfile } from "../../components/MotionLibraryClient";
import type { CapturedElementRecord } from "../../components/CapturedElementCard";

export const metadata = {
  title: "Motion Library — Web Inspo Bank",
  description:
    "Motion pattern recipes, reviewed animations clips, and measured motion profiles across captured reference sites.",
};

function loadMotionData(): {
  clips: CapturedElementRecord[];
  profiles: Record<string, SiteMotionProfile>;
  rawCount: number;
} {
  const reviewedPath = path.join(process.cwd(), "data", "elements-reviewed.json");
  const profilesPath = path.join(process.cwd(), "data", "motion-profiles.json");
  const rawPath = path.join(process.cwd(), "public", "inspo", "raw-clips.json");

  const reviewed: CapturedElementRecord[] = fs.existsSync(reviewedPath)
    ? JSON.parse(fs.readFileSync(reviewedPath, "utf8"))
    : [];
  const profiles: Record<string, SiteMotionProfile> = fs.existsSync(profilesPath)
    ? JSON.parse(fs.readFileSync(profilesPath, "utf8"))
    : {};
  const raw: unknown[] = fs.existsSync(rawPath)
    ? JSON.parse(fs.readFileSync(rawPath, "utf8"))
    : [];

  const clips = reviewed.filter((item) => item.kind === "video" || Boolean(item.motion));

  return { clips, profiles, rawCount: raw.length };
}

export default function MotionPage() {
  const { clips, profiles, rawCount } = loadMotionData();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090b] p-8 font-mono text-xs text-zinc-400">
          Loading Motion Library...
        </div>
      }
    >
      <MotionLibraryClient
        motionClips={clips}
        motionProfiles={profiles}
        rawClipsCount={rawCount}
      />
    </Suspense>
  );
}
