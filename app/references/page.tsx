import fs from "node:fs";
import path from "node:path";
import ReferenceLibraryClient from "../../components/ReferenceLibraryClient";
import type { SiteMotionProfile } from "../../components/MotionLibraryClient";
import type { CapturedElementRecord } from "../../components/CapturedElementCard";
import type { SiteTemplateConfig } from "../../components/ReferenceSiteCard";

export const metadata = {
  title: "Website Reference Library — Web Inspo Bank",
  description:
    "28 website design and technical references across 8 website types, pairing Cowork design notes with Antigravity technical benchmarks, motion profiles, subpage libraries, and Template Mode blueprints.",
};

function loadReferenceMeta(): {
  motionProfiles: Record<string, SiteMotionProfile>;
  elementCounts: Record<string, number>;
  siteTemplates: Record<string, SiteTemplateConfig>;
  templateChecklist: string[];
  subpageCounts: Record<string, number>;
} {
  const profilesPath = path.join(process.cwd(), "data", "motion-profiles.json");
  const elementsPath = path.join(process.cwd(), "data", "elements-reviewed.json");
  const templatesPath = path.join(process.cwd(), "data", "site-templates.json");
  const mondayPagesPath = path.join(process.cwd(), "data", "monday-pages-full.json");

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

  let siteTemplates: Record<string, SiteTemplateConfig> = {};
  let templateChecklist: string[] = [];
  if (fs.existsSync(templatesPath)) {
    const rawTemplates = JSON.parse(fs.readFileSync(templatesPath, "utf8")) as {
      _checklist?: string[];
      sites?: Record<string, SiteTemplateConfig>;
    };
    siteTemplates = rawTemplates.sites || {};
    templateChecklist = rawTemplates._checklist || [];
  }

  const subpageCounts: Record<string, number> = {};
  if (fs.existsSync(mondayPagesPath)) {
    const rawPages = JSON.parse(fs.readFileSync(mondayPagesPath, "utf8")) as {
      reachableCount?: number;
    };
    if (rawPages.reachableCount) {
      subpageCounts.monday = rawPages.reachableCount;
    }
  }

  return {
    motionProfiles,
    elementCounts,
    siteTemplates,
    templateChecklist,
    subpageCounts,
  };
}

export default function ReferencesPage() {
  const {
    motionProfiles,
    elementCounts,
    siteTemplates,
    templateChecklist,
    subpageCounts,
  } = loadReferenceMeta();

  return (
    <ReferenceLibraryClient
      motionProfiles={motionProfiles}
      elementCounts={elementCounts}
      siteTemplates={siteTemplates}
      templateChecklist={templateChecklist}
      subpageCounts={subpageCounts}
    />
  );
}
