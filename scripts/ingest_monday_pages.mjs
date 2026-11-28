import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const HANDOFF_ZIPS_DIR = path.resolve(ROOT, "..", "Krevelio", "handoff", "monday-pages");
const REFERENCES_TS = path.join(ROOT, "registry", "references.ts");
const DATA_DIR = path.join(ROOT, "data");
const ELEMENTS_REVIEWED_PATH = path.join(DATA_DIR, "elements-reviewed.json");
const INTERACTIONS_PATH = path.join(DATA_DIR, "monday-interactions.json");
const PAGES_FULL_OUT = path.join(DATA_DIR, "monday-pages-full.json");
const SITE_TEMPLATES_OUT = path.join(DATA_DIR, "site-templates.json");
const PUBLIC_MONDAY_DIR = path.join(ROOT, "public", "inspo", "monday");
const PUBLIC_PAGES_DIR = path.join(PUBLIC_MONDAY_DIR, "pages");
const SUBPAGE_SECTIONS_OUT = path.join(PUBLIC_MONDAY_DIR, "subpage-sections.json");

const BAD_PATTERN = /(krevelio|kpkt|kkliu|npra|rulebook|master\s*asset|canonical)/i;

const LIB_LABELS = {
  gsap: "GSAP",
  scrollTrigger: "ScrollTrigger",
  lenis: "Lenis smooth scroll",
  locomotive: "Locomotive Scroll",
  framerMotion: "Framer Motion",
  framerSite: "Framer runtime",
  webflowIx: "Webflow IX2/IX3",
  aos: "AOS",
  swiper: "Swiper",
  splide: "Splide",
  lottie: "Lottie",
  rive: "Rive",
  three: "Three.js / WebGL",
  elementor: "Elementor",
  breakdance: "Breakdance",
  wordpress: "WordPress",
};

const EMPTY_TITLE_FALLBACKS = {
  marketing: "Marketing Department & AI Agents | monday.com",
};

const FAMILY_GROUP_RULES = [
  {
    id: "department-v2",
    label: "Department Pages v2 (Centred Hero)",
    matches: (f) => f.startsWith("Department page v2"),
    sortWeight: 20,
    when: "Functional/vertical buyer landing pages needing structured hero, solution tabs, accordion workflow, integrations, and governance trust.",
  },
  {
    id: "department-agent",
    label: "Department Pages (Agent Era)",
    matches: (f) => f.startsWith("Department page (agent"),
    sortWeight: 25,
    when: "Deep workflow-led landing pages combining agent card sliders, scroll-lit stages, and role-specific proof.",
  },
  {
    id: "feature-ai",
    label: "Feature Pages (AI & Workflows)",
    matches: (f) => f.startsWith("Feature page"),
    sortWeight: 30,
    when: "Focused single-capability pages centered around interactive product sandboxes, capability cards, and tight FAQ.",
  },
  {
    id: "product-subbrand",
    label: "Product Sub-brand Pages",
    matches: (f) => f.startsWith("Product page"),
    sortWeight: 40,
    when: "Full suite / standalone vertical product lines with multi-stage stacking cards, revenue/service tabs, and deep proof.",
  },
  {
    id: "homepage",
    label: "Homepage & Flagship Aliases",
    matches: (f) => f.startsWith("Homepage"),
    sortWeight: 10,
    when: "Primary front door introducing multi-product workspaces with interactive role tabs and enterprise social proof.",
  },
  {
    id: "audiences",
    label: "Audience Pages (Enterprise & Verticals)",
    matches: (f) => f.startsWith("Audience page") || f === "Legacy audience page",
    sortWeight: 50,
    when: "Buyer-segment pages tailored by organization scale or team budget with governance, ROI proof, and sales intake.",
  },
  {
    id: "industries",
    label: "Industry Pages",
    matches: (f) => f.startsWith("Industry page"),
    sortWeight: 55,
    when: "Sector-specific landing pages anchoring industry vocabulary, compliance badges, and customer outcomes.",
  },
  {
    id: "comparison-pricing",
    label: "Comparison & Pricing",
    matches: (f) => f === "Pricing page" || f === "Comparison page" || f === "Contact page",
    sortWeight: 60,
    when: "High-intent commercial decision pages with multi-tier toggles, head-to-head feature matrices, and demo intake.",
  },
  {
    id: "directories",
    label: "Directories, Hubs & Marketplace",
    matches: (f) =>
      f.startsWith("Directory") ||
      f === "Hub / directory page" ||
      f === "App marketplace (app shell)" ||
      f === "FAQ hub",
    sortWeight: 70,
    when: "Filterable catalog pages (templates, stories, integrations, FAQs) organized around fast category scanning.",
  },
  {
    id: "technical-trust",
    label: "Technical & Trust Pages (Dark)",
    matches: (f) => f.startsWith("Technical page") || f.startsWith("Trust page"),
    sortWeight: 75,
    when: "Developer, security, and infrastructure architecture pages on crisp dark contrast bands with API/spec clarity.",
  },
  {
    id: "editorial-company",
    label: "Legacy Features, Editorial & Company",
    matches: (f) =>
      f.startsWith("Legacy") ||
      [
        "About page",
        "Blog index",
        "Careers page",
        "Changelog page",
        "Editorial hub",
        "Events hub",
        "Newsroom",
        "Programme page",
        "Report page",
      ].includes(f),
    sortWeight: 85,
    when: "Specialized editorial hubs, partner programmes, changelogs, ESG reports, and legacy feature explainers.",
  },
  {
    id: "unreachable",
    label: "Unreachable (Bot-Protected Links)",
    matches: (f) => f === "Unreachable",
    sortWeight: 99,
    when: "External destinations blocked by bot protection; logged for URL reference without captured screenshots.",
  },
];

function classifyFamilyGroup(family) {
  for (const rule of FAMILY_GROUP_RULES) {
    if (rule.matches(family)) return rule;
  }
  return FAMILY_GROUP_RULES[FAMILY_GROUP_RULES.length - 2];
}

function cleanPlainText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/\[VERIFIED\]\s*/gi, "")
    .replace(/\[UNVERIFIABLE\]\s*/gi, "")
    .replace(/\[INFERRED\]\s*/gi, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\s+/g, " ")
    .trim();
}

function loadReferences() {
  const source = fs.readFileSync(REFERENCES_TS, "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;

  const mod = { exports: {} };
  const fn = new Function("exports", "module", transpiled);
  fn(mod.exports, mod);
  return mod.exports.REFERENCE_SITES || [];
}

function extractZipsToTemp() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "monday-pages-"));
  const pyScript = [
    "import glob, os, sys, zipfile",
    "src_dir, out_dir = sys.argv[1], sys.argv[2]",
    "zips = sorted(glob.glob(os.path.join(src_dir, 'monday-pages-part-*.zip')))",
    "if not zips: raise SystemExit('No monday-pages zip files found in ' + src_dir)",
    "for z in zips:",
    "    with zipfile.ZipFile(z) as zf:",
    "        zf.extractall(out_dir)",
    "print(f'Extracted {len(zips)} zips into {out_dir}')",
  ].join("\n");

  execFileSync("python", ["-c", pyScript, HANDOFF_ZIPS_DIR, tempDir], {
    stdio: "inherit",
  });
  return tempDir;
}

function detectSurfaceTone(bg) {
  if (!bg || typeof bg !== "string") return "neutral-surface";
  const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return "neutral-surface";
  const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (lum < 0.28) return "dark-surface";
  if (lum > 0.85) return "light-surface";
  return "tinted-surface";
}

function summarizeLibraries(measured) {
  const libs = measured?.libraries || measured?.libs || {};
  const out = [];
  for (const [k, label] of Object.entries(LIB_LABELS)) {
    if (libs[k]) out.push(label);
  }
  return out;
}

function buildPageTech(page, interactionMatch) {
  const m = page.motion_measured || {};
  const libraries = summarizeLibraries(m);
  const isWebflowRoute = page.url.includes("/w/");
  const stickyEls = Number(m.stickyEls || 0);
  const transitions = Number(m.transitions || 0);
  const animations = Number(m.animations || 0);
  const videoCount = Number(m.video || 0);
  const canvasCount = Number(m.canvas || 0);
  const topDuration = m.transitionDurations?.[0]?.[0] || m.animationDurations?.[0]?.[0] || "250ms";
  const topEasing = m.transitionEasings?.[0]?.[0] || m.animationEasings?.[0]?.[0] || "ease";
  const fonts = Array.isArray(m.fonts) ? m.fonts.slice(0, 4) : [];
  const totalSections = (page.sections || []).length;

  const stack = isWebflowRoute
    ? `Webflow Cloud / Hybrid marketing route under monday.com (${libraries.length ? libraries.join(" + ") : "CSS transitions"}, ${fonts[0] || "Poppins/Inter"} stack).`
    : `monday.com production web delivery (${libraries.length ? libraries.join(" + ") : "Custom React / CSS transitions"}, ${fonts[0] || "Poppins"} stack).`;

  const motionParts = [];
  if (libraries.length) motionParts.push(libraries.join(" + "));
  if (stickyEls > 0) motionParts.push(`${stickyEls} sticky elements`);
  if (videoCount > 0) motionParts.push(`${videoCount} <video>`);
  if (canvasCount > 0) motionParts.push(`${canvasCount} <canvas>`);
  if (transitions > 0) motionParts.push(`${transitions} CSS transition rules (${topDuration} ${topEasing})`);
  if (animations > 0) motionParts.push(`${animations} keyframe rules`);
  const motionSummary = motionParts.length > 0 ? motionParts.join(" · ") : "Static CSS layout with native hover states";

  const heightPx = Number(page.page_height_px || 0);
  const speedNote =
    heightPx > 12000 || videoCount >= 4 || libraries.includes("Lottie") || libraries.includes("Rive")
      ? `Long vertical document (${heightPx}px, ${totalSections} sections, ${videoCount} video nodes) — lazy-load below-fold media and strip third-party widget scripts on mobile.`
      : `Compact-to-medium page (${heightPx}px, ${totalSections} sections, ${canvasCount} canvas, ${videoCount} video) — straightforward SSR velocity once non-essential Webflow scripts are omitted.`;

  let nextjsFit =
    "Rebuild sections cleanly in Next.js App Router with Server Components for static bands and lightweight React leaf controls for tabs, accordions, and sliders.";
  if (interactionMatch) {
    nextjsFit = interactionMatch.nextjsFit;
  } else if (page.family === "Comparison page" || page.family === "Pricing page") {
    nextjsFit =
      "Use clean tabular-nums React state for billing/tier switches and stack comparison columns into crisp mobile cards under 768px.";
  } else if (page.family.startsWith("Directory") || page.family === "Hub / directory page" || page.family === "FAQ hub") {
    nextjsFit =
      "Filter items via URL searchParams + lightweight client state or prebuilt static JSON, keeping initial SSR payload fast and bookmarkable.";
  } else if (page.family.startsWith("Technical page") || page.family.startsWith("Trust page")) {
    nextjsFit =
      "Pure dark RSC typography + accessible syntax blocks or static SVG architecture diagrams keep TBT near zero.";
  }

  return {
    stack,
    speedNote,
    motionSummary,
    libraries,
    stickyEls,
    transitions,
    animations,
    topDuration,
    topEasing,
    videoCount,
    canvasCount,
    fonts,
    nextjsFit,
    interactionCapture: interactionMatch
      ? {
          title: interactionMatch.title,
          screenshot: interactionMatch.screenshot,
          mechanism: interactionMatch.mechanism,
        }
      : null,
  };
}

function buildSectionTechNote(page, section, pageTech, surfaceTone) {
  const sig = section.signals || {};
  const isWebflow = page.url.includes("/w/");
  const heightPx = Number(section.height_px || 0);
  const cols = Number(sig.cols || 0);
  const signalSummary = [];
  if (sig.tabs > 0) signalSummary.push(`${sig.tabs} tab triggers`);
  if (sig.acc > 0) signalSummary.push(`${sig.acc} accordion items`);
  if (sig.swiper > 0) signalSummary.push(`slider (${sig.swiper} slides)`);
  if (sig.video > 0) signalSummary.push(`${sig.video} video node${sig.video > 1 ? "s" : ""}`);
  if (sig.canvas > 0) signalSummary.push(`${sig.canvas} canvas`);
  if (sig.lottie > 0) signalSummary.push(`${sig.lottie} Lottie`);
  if (sig.forms > 0) signalSummary.push(`${sig.forms} form`);
  if (sig.tables > 0) signalSummary.push(`${sig.tables} table`);
  if (sig.sticky > 0) signalSummary.push(`${sig.sticky} sticky wrapper`);
  if (cols >= 2) signalSummary.push(`${cols}-column layout`);

  const signalStr =
    signalSummary.length > 0 ? signalSummary.join(", ") : "single-flow responsive block";

  const surfaceText =
    surfaceTone === "dark-surface"
      ? "dark contrast surface"
      : surfaceTone === "tinted-surface"
        ? "soft-tinted band"
        : "clean neutral canvas";

  let rebuild = "";
  switch (section.type) {
    case "hero":
      rebuild =
        sig.video > 0
          ? "Render H1 and CTA strictly in SSR for fast LCP; lazy-hydrate ambient hero video with poster fallback and reduced-motion frame."
          : "Keep H1 + primary CTA server-rendered without scroll-hide classes; stack multi-column mockups vertically below 768px.";
      break;
    case "tabs":
      rebuild = isWebflow
        ? "Replace Webflow data-w-tab scripting with native React role=\"tablist\" arrow-key tabs and CSS panel transitions (0 KB runtime)."
        : "Implement with URL-free React tab state, arrow-key focus management, and smooth CSS transform/opacity swaps.";
      break;
    case "faq":
      rebuild =
        sig.acc > 0
          ? "Use native <details>/<summary> or accessible ARIA button toggles with height/opacity animation and zero heavy accordion runtime."
          : "Render grouped question blocks in semantic lists with clear expand states and mobile-friendly 44px row height.";
      break;
    case "carousel":
      rebuild =
        "Use native CSS scroll-snap-type: x mandatory with step buttons rather than heavy third-party carousel bundles on touch screens.";
      break;
    case "stats":
      rebuild =
        "Align numerals with font-variant-numeric: tabular-nums; paint values visible on SSR rather than holding counters at opacity: 0 before scroll.";
      break;
    case "card":
      rebuild =
        cols >= 3
          ? `Use CSS Grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(cols, 4)}) with consistent card padding and pointer-gated subtle border states.`
          : "Use semantic <article> card layout with crisp border hierarchy and full-width mobile stacking under 768px.";
      break;
    case "pricing":
      rebuild =
        "Use React billing/seat multiplier state with tabular-nums prices, collapsing Desktop columns cleanly to stacked mobile plan cards.";
      break;
    case "testimonial":
      rebuild =
        "Pair customer photo/quote hierarchy in responsive 2-3 column grid or snap rail with lazy-loaded portraits.";
      break;
    case "logo":
      rebuild =
        "Build a lightweight pure-CSS translate3d marquee with duplicated track and static flex-wrap fallback for reduced motion.";
      break;
    case "form":
      rebuild =
        "Keep form inputs at 16px+ base font to prevent iOS auto-zoom, enforce explicit labels, and validate server-side cleanly.";
      break;
    case "cta":
      rebuild =
        "Keep final conversion band pure CSS typography + accessible 44px button without heavyweight background assets.";
      break;
    case "gallery":
      rebuild =
        "Lock media tiles behind consistent aspect-ratio frames with lazy decoding and clean modal inspection.";
      break;
    default:
      rebuild =
        sig.sticky > 0
          ? "Implement vertical card/column stack via pure CSS position: sticky on md+ viewports, flattening to linear flow on phones."
          : `Compose as responsive Next.js Server Component band (${cols >= 2 ? `md:grid-cols-${Math.min(cols, 4)}` : "flex-col"}) using cool/neutral tokens.`;
      break;
  }

  return cleanPlainText(
    `${section.category} section (${heightPx}px tall, ${surfaceText}) measured with ${signalStr} under ${pageTech.topDuration} ${pageTech.topEasing} transitions. ${rebuild}`,
  );
}

function buildSectionTags(page, section, familyGroupId, surfaceTone) {
  const tags = [page.slug, familyGroupId, surfaceTone];
  const sig = section.signals || {};
  if (sig.tabs > 0) tags.push("tabs");
  if (sig.acc > 0) tags.push("accordion");
  if (sig.swiper > 0) tags.push("carousel");
  if (sig.video > 0) tags.push("video");
  if (sig.canvas > 0) tags.push("canvas");
  if (sig.lottie > 0) tags.push("lottie");
  if (sig.forms > 0) tags.push("form");
  if (sig.tables > 0) tags.push("table");
  if (sig.sticky > 0) tags.push("sticky");
  if (Number(sig.cols || 0) >= 3) tags.push(`${sig.cols}-cols`);
  if (page.url.includes("/w/")) tags.push("webflow-route");
  return [...new Set(tags)].slice(0, 7);
}

function buildSiteTemplates(referenceSites, elementsReviewed, pagesData) {
  const checklist = [
    "Re-palette strictly onto an original cool or neutral design system (never copy the reference palette or introduce warm bases).",
    "Author fresh domain copy, custom vector graphics, and real photography (never reuse captured screenshots or site assets).",
    "Adapt section ordering and interactive mechanisms cleanly into Server Components plus lean React leaf islands instead of cloning DOM structure.",
    "Preserve responsiveness rules on mobile (<768px): stack multi-column grids, convert sticky choreography cleanly, and gate hover feedback behind pointer fine checks.",
  ];

  const siteTemplates = {
    _checklist: checklist,
    sites: {},
  };

  // 1. Multi-family templates for monday.com derived directly from ingested pages
  const familyBuckets = new Map();
  for (const p of pagesData) {
    if (!p.reachable || p.sections.length === 0) continue;
    const rule = classifyFamilyGroup(p.family);
    if (!familyBuckets.has(rule.id)) {
      familyBuckets.set(rule.id, { rule, pages: [] });
    }
    familyBuckets.get(rule.id).pages.push(p);
  }

  const mondayFamilies = [];
  for (const [groupId, { rule, pages }] of [...familyBuckets.entries()].sort(
    (a, b) => a[1].rule.sortWeight - b[1].rule.sortWeight,
  )) {
    // Pick representative page with clearest section sequence (prefer interactive capture pages or median count)
    const preferredOrder = ["it", "pmo", "crm", "home", "agents", "pricing", "enterprise", "retail", "mondaydb", "about"];
    const sortedReps = [...pages].sort((a, b) => {
      const ia = preferredOrder.indexOf(a.slug);
      const ib = preferredOrder.indexOf(b.slug);
      if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      return b.sections.length - a.sections.length;
    });
    const rep = sortedReps[0];
    const blocks = rep.sections.slice(0, 14).map((sec) => ({
      order: sec.order + 1,
      title: sec.label || sec.heading || `${sec.category} block`,
      category: sec.category,
      note: sec.design_note || `Adapt the ${sec.category.toLowerCase()} layout using original domain data and neutral visual hierarchy.`,
      href: `/?layer=captured&site=monday&includeSubpages=1&category=${encodeURIComponent(sec.category)}`,
      pageSlug: rep.slug,
    }));

    mondayFamilies.push({
      id: `monday-${groupId}`,
      name: rule.label,
      pageCount: pages.length,
      recommendedWhen: rule.when,
      representativeSlug: rep.slug,
      representativeTitle: rep.title,
      representativeUrl: rep.url,
      samplePages: sortedReps.slice(0, 6).map((p) => ({
        slug: p.slug,
        title: p.title,
        family: p.family,
        sectionsCount: p.sections.length,
      })),
      orderedBlocks: blocks,
    });
  }

  siteTemplates.sites.monday = {
    siteId: "monday",
    siteName: "monday.com",
    summary: `Multi-page template architecture spans ${mondayFamilies.length} distinct page families across 56 live subpages.`,
    families: mondayFamilies,
  };

  // 2. Single ordered homepage template blueprint per remaining captured site
  const bySite = new Map();
  for (const el of elementsReviewed) {
    if (!bySite.has(el.siteId)) bySite.set(el.siteId, []);
    bySite.get(el.siteId).push(el);
  }

  for (const site of referenceSites) {
    if (site.id === "monday") continue;
    const rawEls = bySite.get(site.id) || [];
    if (rawEls.length === 0) continue;

    // Deduplicate hover/companion frames so the structure map reads as a clean vertical blueprint
    const filtered = [];
    const seenKeys = new Set();
    for (const el of rawEls) {
      if (el.device === "phone") continue;
      const lblLower = (el.label || "").toLowerCase();
      if (lblLower === "hover" || lblLower === "hover state" || lblLower.includes("hover darkens")) continue;
      const dedupeKey = `${el.uiCategory}::${el.label}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);
      filtered.push(el);
      if (filtered.length >= 10) break;
    }

    const orderedBlocks = filtered.map((el, idx) => ({
      order: idx + 1,
      title: el.label,
      category: el.uiCategory || el.category,
      note: el.design_note || `Structure a ${el.uiCategory.toLowerCase()} band following this flow with original copy and neutral/cool styling.`,
      href: `/?layer=captured&site=${encodeURIComponent(site.id)}&category=${encodeURIComponent(el.uiCategory || el.category)}`,
    }));

    siteTemplates.sites[site.id] = {
      siteId: site.id,
      siteName: site.name,
      summary: `Captured homepage flow distilled into ${orderedBlocks.length} ordered building blocks for reference structure mapping.`,
      families: [
        {
          id: `${site.id}-homepage`,
          name: `${site.name} Homepage Blueprint`,
          pageCount: 1,
          recommendedWhen: site.designNotes?.whatToBorrow || `Best suited for ${site.type} projects needing this conversion cadence.`,
          samplePages: [],
          orderedBlocks,
        },
      ],
    };
  }

  return siteTemplates;
}

function main() {
  console.log("Extracting monday-pages zips to temporary workspace...");
  const extractedRoot = extractZipsToTemp();
  const srcBase = path.join(extractedRoot, "monday-pages");
  const interactionsRaw = fs.existsSync(INTERACTIONS_PATH)
    ? JSON.parse(fs.readFileSync(INTERACTIONS_PATH, "utf8"))
    : [];
  const interactionBySlug = new Map(interactionsRaw.map((i) => [i.slug, i]));

  const pageDirs = fs
    .readdirSync(srcBase, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  fs.mkdirSync(PUBLIC_PAGES_DIR, { recursive: true });

  const pagesOutput = [];
  const subpageSectionsOutput = [];

  for (const dirName of pageDirs) {
    const pageDir = path.join(srcBase, dirName);
    const pageJsonPath = path.join(pageDir, "page.json");
    if (!fs.existsSync(pageJsonPath)) continue;

    const raw = JSON.parse(fs.readFileSync(pageJsonPath, "utf8"));
    const slug = raw.slug || dirName;
    const isReachable = raw.family !== "Unreachable";
    const rule = classifyFamilyGroup(raw.family || "Unknown");
    const rawTitle = cleanPlainText(raw.title || "");
    const title = rawTitle || EMPTY_TITLE_FALLBACKS[slug] || `${slug.replace(/-/g, " ")} | monday.com`;
    const summary = cleanPlainText(raw.summary || "");

    const interactionMatch = interactionBySlug.get(slug) || null;
    const pageTech = buildPageTech(raw, interactionMatch);

    if (!isReachable) {
      // Strictly link-only: never copy Cloudflare challenge images
      pagesOutput.push({
        slug,
        url: raw.url,
        title,
        family: raw.family,
        familyGroup: rule.label,
        familyGroupId: rule.id,
        sortWeight: rule.sortWeight,
        reachable: false,
        summary,
        fullDesktop: null,
        fullPhone: null,
        pageHeightPx: 0,
        sectionsCount: 0,
        sections: [],
        pageTech,
      });
      continue;
    }

    const destPageDir = path.join(PUBLIC_PAGES_DIR, slug);
    fs.rmSync(destPageDir, { recursive: true, force: true });
    fs.mkdirSync(path.join(destPageDir, "sections"), { recursive: true });
    fs.mkdirSync(path.join(destPageDir, "clips"), { recursive: true });

    let fullDesktopUrl = null;
    let fullPhoneUrl = null;

    if (raw.full_desktop && fs.existsSync(path.join(pageDir, raw.full_desktop))) {
      fs.copyFileSync(path.join(pageDir, raw.full_desktop), path.join(destPageDir, "full-desktop.jpg"));
      fullDesktopUrl = `/inspo/monday/pages/${slug}/full-desktop.jpg`;
    }
    if (raw.full_phone && fs.existsSync(path.join(pageDir, raw.full_phone))) {
      fs.copyFileSync(path.join(pageDir, raw.full_phone), path.join(destPageDir, "full-phone.jpg"));
      fullPhoneUrl = `/inspo/monday/pages/${slug}/full-phone.jpg`;
    }

    const sectionsOut = [];
    for (const sec of raw.sections || []) {
      const secRel = sec.file;
      let publicSecUrl = "";
      if (secRel) {
        const srcSec = path.join(pageDir, secRel);
        const destSec = path.join(destPageDir, secRel);
        if (fs.existsSync(srcSec)) {
          fs.mkdirSync(path.dirname(destSec), { recursive: true });
          fs.copyFileSync(srcSec, destSec);
          publicSecUrl = `/inspo/monday/pages/${slug}/${secRel.replace(/\\/g, "/")}`;
        }
      }

      const clipRel = sec.clip;
      let publicClipUrl = "";
      if (clipRel) {
        const srcClip = path.join(pageDir, clipRel);
        const destClip = path.join(destPageDir, clipRel);
        if (fs.existsSync(srcClip)) {
          fs.mkdirSync(path.dirname(destClip), { recursive: true });
          fs.copyFileSync(srcClip, destClip);
          publicClipUrl = `/inspo/monday/pages/${slug}/${clipRel.replace(/\\/g, "/")}`;
        }
      }

      const surfaceTone = detectSurfaceTone(sec.background);
      const designNote = cleanPlainText(sec.design_note || "");
      const techNote = buildSectionTechNote(raw, sec, pageTech, surfaceTone);
      const label = cleanPlainText(sec.label || sec.heading || `${title} section ${sec.order + 1}`);
      const heading = cleanPlainText(sec.heading || "");
      const tags = buildSectionTags(raw, sec, rule.id, surfaceTone);
      const sectionId = `monday-subpage-${slug}-s${String(sec.order).padStart(2, "0")}`;

      sectionsOut.push({
        id: sectionId,
        order: sec.order,
        type: sec.type || "section",
        category: sec.category || "Sections",
        label,
        heading,
        design_note: designNote,
        tech_note: techNote,
        background: sec.background || "",
        height_px: Number(sec.height_px || 0),
        file: publicSecUrl,
        clip: publicClipUrl || null,
        signals: sec.signals || {},
        tags,
      });

      subpageSectionsOutput.push({
        id: sectionId,
        siteId: "monday",
        siteName: "monday.com",
        siteType: "SaaS and Software",
        ownerCredit: "monday.com Ltd.",
        siteUrl: raw.url,
        type: sec.type || "section",
        category: sec.category || "Sections",
        uiCategory: sec.category || "Sections",
        label,
        device: "desktop",
        file: publicSecUrl,
        clipFile: publicClipUrl || undefined,
        kind: "image",
        style: tags,
        design_note: designNote,
        tech_note: techNote,
        sourcePageSlug: slug,
        sourcePageTitle: title,
        sourcePageFamily: raw.family,
      });
    }

    pagesOutput.push({
      slug,
      url: raw.url,
      title,
      family: raw.family,
      familyGroup: rule.label,
      familyGroupId: rule.id,
      sortWeight: rule.sortWeight,
      reachable: true,
      summary,
      fullDesktop: fullDesktopUrl,
      fullPhone: fullPhoneUrl,
      pageHeightPx: Number(raw.page_height_px || 0),
      sectionsCount: sectionsOut.length,
      sections: sectionsOut,
      pageTech,
    });
  }

  pagesOutput.sort((a, b) => a.sortWeight - b.sortWeight || a.slug.localeCompare(b.slug));

  const groupCounts = new Map();
  for (const p of pagesOutput) {
    const prev = groupCounts.get(p.familyGroupId) || {
      id: p.familyGroupId,
      label: p.familyGroup,
      sortWeight: p.sortWeight,
      count: 0,
      sections: 0,
    };
    prev.count += 1;
    prev.sections += p.sectionsCount;
    groupCounts.set(p.familyGroupId, prev);
  }
  const familyGroups = [...groupCounts.values()].sort((a, b) => a.sortWeight - b.sortWeight);

  const pagesPayload = {
    generatedAt: new Date().toISOString(),
    siteId: "monday",
    siteName: "monday.com",
    ownerCredit: "monday.com Ltd.",
    totalCount: pagesOutput.length,
    reachableCount: pagesOutput.filter((p) => p.reachable).length,
    unreachableCount: pagesOutput.filter((p) => !p.reachable).length,
    sectionsCount: subpageSectionsOutput.length,
    familyGroups,
    interactions: interactionsRaw,
    pages: pagesOutput,
  };

  fs.writeFileSync(PAGES_FULL_OUT, JSON.stringify(pagesPayload, null, 2) + "\n", "utf8");
  fs.writeFileSync(SUBPAGE_SECTIONS_OUT, JSON.stringify(subpageSectionsOutput, null, 2) + "\n", "utf8");

  const referenceSites = loadReferences();
  const elementsReviewed = JSON.parse(fs.readFileSync(ELEMENTS_REVIEWED_PATH, "utf8"));
  const templatesPayload = buildSiteTemplates(referenceSites, elementsReviewed, pagesOutput);
  fs.writeFileSync(SITE_TEMPLATES_OUT, JSON.stringify(templatesPayload, null, 2) + "\n", "utf8");

  fs.rmSync(extractedRoot, { recursive: true, force: true });

  // Strict validation assertions
  let missingFiles = 0;
  let emptyTechNotes = 0;
  let badKeywordHits = 0;

  for (const p of pagesOutput) {
    if (BAD_PATTERN.test(JSON.stringify(p))) badKeywordHits += 1;
    if (p.reachable) {
      for (const u of [p.fullDesktop, p.fullPhone]) {
        if (u && !fs.existsSync(path.join(ROOT, "public", u))) missingFiles += 1;
      }
      for (const s of p.sections) {
        if (!s.tech_note || s.tech_note.length < 25) emptyTechNotes += 1;
        if (s.file && !fs.existsSync(path.join(ROOT, "public", s.file))) missingFiles += 1;
        if (s.clip && !fs.existsSync(path.join(ROOT, "public", s.clip))) missingFiles += 1;
      }
    }
  }
  for (const el of subpageSectionsOutput) {
    if (!el.tech_note || el.tech_note.length < 25) emptyTechNotes += 1;
    if (BAD_PATTERN.test(JSON.stringify(el))) badKeywordHits += 1;
  }
  if (BAD_PATTERN.test(JSON.stringify(templatesPayload))) badKeywordHits += 1;

  console.log({
    totalPages: pagesOutput.length,
    reachablePages: pagesPayload.reachableCount,
    unreachablePages: pagesPayload.unreachableCount,
    sectionsIngested: subpageSectionsOutput.length,
    templateSitesCount: Object.keys(templatesPayload.sites).length,
    mondayTemplateFamilies: templatesPayload.sites.monday.families.length,
    missingFiles,
    emptyTechNotes,
    badKeywordHits,
  });

  if (missingFiles > 0 || emptyTechNotes > 0 || badKeywordHits > 0) {
    process.exitCode = 1;
  }
}

main();
