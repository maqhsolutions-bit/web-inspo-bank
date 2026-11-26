import fs from "node:fs";
import path from "node:path";
import ReferenceLibraryClient from "../../components/ReferenceLibraryClient";
import type { SiteMotionProfile } from "../../components/MotionLibraryClient";
import type { CapturedElementRecord } from "../../components/CapturedElementCard";

export const metadata = {
  title: "Website Reference Library — Web Inspo Bank",
  description:
    "28 website design and technical references across 8 website types, pairing Cowork design notes with Antigravity technical benchmarks and motion profiles.",
};

function loadReferenceMeta(): {
  motionProfiles: Record<string, SiteMotionProfile>;
  elementCounts: Record<string, number>;
} {
  const profilesPath = path.join(process.cwd(), "data", "motion-profiles.json");
  const elementsPath = path.join(process.cwd(), "data", "elements-reviewed.json");

  const motionProfiles: Record<string, SiteMotionProfile> = fs.existsSync(profilesPath)
    ? JSON.parse(fs.readFileSync(profilesPath, "utf8"))
    : {};
  const elements: CapturedElementRecord[] = fs.existsSync(elementsPath)
    ? JSON.parse(fs.readFileSync(elementsPath, "utf8"))
    : [];

  const elementCounts: Record<string, number> = {};
  for (const el of elements) {
    elementCounts[el.siteId] = (elementCounts[el.siteId] || 0) + 1;
  }

  return { motionProfiles, elementCounts };
}

export default function ReferencesPage() {
  const { motionProfiles, elementCounts } = loadReferenceMeta();

  return (
    <ReferenceLibraryClient
      motionProfiles={motionProfiles}
      elementCounts={elementCounts}
    />
  );
}
