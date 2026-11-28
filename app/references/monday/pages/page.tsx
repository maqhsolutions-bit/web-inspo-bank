import fs from "node:fs";
import path from "node:path";
import React, { Suspense } from "react";
import MondayPagesClient, {
  type MondayPagesDataset,
} from "../../../../components/MondayPagesClient";

export const metadata = {
  title: "monday.com Subpages & Templates — Web Inspo Bank",
  description:
    "Full-page desktop and phone renders across 56 reachable monday.com subpages, 11 page families, 510 ordered sections, and live interactive mechanism captures.",
};

function loadMondayPagesData(): MondayPagesDataset {
  const filePath = path.join(process.cwd(), "data", "monday-pages-full.json");
  if (!fs.existsSync(filePath)) {
    return {
      generatedAt: "",
      siteId: "monday",
      siteName: "monday.com",
      ownerCredit: "monday.com Ltd.",
      totalCount: 0,
      reachableCount: 0,
      unreachableCount: 0,
      sectionsCount: 0,
      familyGroups: [],
      interactions: [],
      pages: [],
    };
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as MondayPagesDataset;
}

export default function MondayPagesRoute() {
  const data = loadMondayPagesData();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090b] p-8 font-mono text-xs text-zinc-400">
          Loading monday.com Pages Archive...
        </div>
      }
    >
      <MondayPagesClient data={data} />
    </Suspense>
  );
}
