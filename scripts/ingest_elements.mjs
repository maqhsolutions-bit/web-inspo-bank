import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const HANDOFF_ZIPS_DIR = path.resolve(ROOT, "..", "Krevelio", "handoff", "web-inspo-elements");
const REFERENCES_TS = path.join(ROOT, "registry", "references.ts");
const PUBLIC_INSPO_DIR = path.join(ROOT, "public", "inspo");
const DATA_DIR = path.join(ROOT, "data");
const OVERRIDES_FILE = path.join(DATA_DIR, "recaptured-overrides.json");

const SLUG_MAP = {
  "bilik-sewa": "bilik-sewa-malaysia",
  kembara: "kembara-meals",
  mewahtech: "mewah-tech",
};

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

function cleanPlainText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/\[VERIFIED\]\s*/g, "")
    .replace(/\[UNVERIFIABLE\]\s*/g, "")
    .replace(/\[INFERRED\]\s*/g, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\r\n/g, "\n")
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
  const byId = new Map();
  for (const site of mod.exports.REFERENCE_SITES || []) {
    byId.set(site.id, site);
  }
  return byId;
}

function extractZipsToTemp() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "web-inspo-elements-"));
  const pyScript = [
    "import glob, os, sys, zipfile",
    "src_dir, out_dir = sys.argv[1], sys.argv[2]",
    "zips = sorted(glob.glob(os.path.join(src_dir, '*.zip')))",
    "if not zips: raise SystemExit('No handoff zip files found in ' + src_dir)",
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

function summarizeLibs(probe) {
  const active = [];
  const libs = probe?.libs || {};
  for (const [k, label] of Object.entries(LIB_LABELS)) {
    if (libs[k]) active.push(label);
  }
  return active;
}

function formatProbeTiming(probe) {
  const dur = probe?.transitionDurations?.[0]?.[0];
  const dur2 = probe?.transitionDurations?.[1]?.[0];
  const easing = probe?.transitionEasings?.[0]?.[0];
  const parts = [];
  if (dur) parts.push(dur2 ? `${dur} / ${dur2} transitions` : `${dur} transitions`);
  if (easing) parts.push(`easing ${easing}`);
  if (typeof probe?.canvas === "number" && probe.canvas > 0) {
    parts.push(`${probe.canvas} canvas`);
  }
  if (typeof probe?.video === "number" && probe.video > 0) {
    parts.push(`${probe.video} video`);
  }
  if (typeof probe?.animations === "number" && probe.animations > 0) {
    parts.push(`${probe.animations} CSS keyframes`);
  }
  return parts.join("; ");
}

function mapUiCategory(el) {
  const cat = el.category || "Sections";
  const label = (el.label || "").toLowerCase();
  const file = (el.file || "").toLowerCase();
  const styles = (el.style || []).map((s) => s.toLowerCase());

  if (cat === "Entrance and Reveal") {
    return label.includes("hero") || file.startsWith("hero-")
      ? "Hero Sections"
      : "Scroll Dynamics";
  }
  if (cat === "Marquees and Tickers") return "Logo Strips and Marquees";
  if (cat === "Ambient Loops (canvas, video, glow)") {
    if (label.includes("hero") || file.startsWith("hero-")) return "Hero Sections";
    return styles.some((s) => s.includes("canvas") || s.includes("3d"))
      ? "3D & WebGL"
      : "Scroll Dynamics";
  }
  if (cat === "Carousels (motion)") return "Carousels and Sliders";
  if (cat === "Scroll-linked and Scrubbed") return "Scroll Dynamics";
  if (cat === "Text Animation") return "Text Animations";
  return cat;
}

function buildElementTechNote(el, siteMeta, probe) {
  const existing = cleanPlainText(el.tech_note);
  if (existing && !el._fromZip) {
    return existing;
  }

  const libs = summarizeLibs(probe);
  const libText = libs.length > 0 ? libs.join(" + ") : "vanilla CSS/JS transitions";
  const timing = formatProbeTiming(probe);
  const styleList = (el.style || []).join(", ");
  const styleSet = new Set((el.style || []).map((s) => s.toLowerCase()));
  const deviceLabel = el.device === "phone" ? "mobile (390px)" : "desktop (1440px)";
  const stackShort = cleanPlainText(siteMeta?.technicalNotes?.stack || "")
    .split(".")[0]
    .trim();

  let buildGuidance = "";
  switch (el.type) {
    case "nav":
    case "nav-scrolled":
      buildGuidance = styleSet.has("floating") || styleSet.has("pill")
        ? "Fixed/sticky single-row flex container (backdrop-blur-md, crisp hairline border, GPU transform/opacity state switch on scroll without layout reflow)."
        : el.type === "nav-scrolled"
          ? "Scroll-listener or IntersectionObserver sentinel toggling background opacity, shadow, and border at >24px scroll depth cleanly without CLS."
          : "Single-row sticky <header> with flexbox links, min-h-[44px] tap targets, and zero layout-shifting announcement bloat on mobile.";
      break;
    case "dropdown":
      buildGuidance =
        "Accessible popover (aria-expanded, Esc/outside-click dismiss, pointer hover delay >=120ms); animate opacity + translateY in <=180ms and never rely on hover-only on touch viewports.";
      break;
    case "mobile-menu":
      buildGuidance =
        "Client-only drawer/sheet (position: fixed; inset: 0, body scroll lock, focus trap, Esc close, >=44px link rows) behind @media (max-width: 767px) so desktop ships zero drawer overhead.";
      break;
    case "hero":
      buildGuidance = styleSet.has("canvas") || styleSet.has("video-bg") || (probe?.canvas > 0 && el.label?.toLowerCase().includes("canvas"))
        ? "Keep primary hero headline + CTA SSR-rendered immediately for <1.8s LCP; mount ambient canvas/video asynchronously below z-10 with poster fallback and prefers-reduced-motion static frame."
        : "SSR static headline, explicit aspect-[...] visual container, priority next/image (no lazy on LCP hero image), and zero render-blocking reveal classes on H1.";
      break;
    case "button":
      buildGuidance =
        "Native <button>/<a> with @media (hover: hover) pointer-only slide/glow transitions, active:scale-[0.98], focus-visible:ring-2, and min-h-[44px] touch target.";
      break;
    case "card":
      buildGuidance = styleSet.has("bento")
        ? "CSS Grid responsive bento (grid-cols-1 md:grid-cols-6 / aspect-[...]), GPU-composited border highlight, and plain semantic typography inside each tile."
        : "Semantic <article> grid card with fixed image aspect ratio, hairline border, and single GPU transform/border-color hover gated behind fine pointers.";
      break;
    case "tabs":
      buildGuidance =
        "role=\"tablist\" with arrow-key support and Framer Motion layoutId spring pill (or zero-JS CSS indicator); conditionally render active panel cleanly.";
      break;
    case "carousel":
      buildGuidance =
        "Prefer native CSS scroll-snap-type: x mandatory + lightweight step buttons (~0 KB slider runtime) over bundling heavy third-party Swiper/Splide scripts unless dragging complex parallax.";
      break;
    case "before-after":
      buildGuidance =
        "Clip-path / CSS width split driven by Pointer Events (setPointerCapture) + range input (ArrowLeft/ArrowRight) fallback so touch & keyboard stay 60fps.";
      break;
    case "form":
      buildGuidance =
        "Accessible <form> with <label>, text-base (>=16px on iOS to prevent zoom), strict client+server validation, and optimistic inline feedback.";
      break;
    case "pricing":
      buildGuidance =
        "Symmetric tier grid (tabular-nums), stacked <768px cards with recommended tier order-first md:order-none (no cramped multi-column table on phones).";
      break;
    case "testimonial":
      buildGuidance =
        "Responsive CSS Grid / masonry column layout with explicit avatar width/height attributes and loading=\"lazy\" below the fold.";
      break;
    case "stats":
      buildGuidance =
        "Strict tabular-nums alignment inside a compact flex/grid strip; static SSR numbers on initial paint (avoid hiding key metrics at opacity: 0 before scroll).";
      break;
    case "logo":
      buildGuidance =
        "Pure CSS @keyframes translate3d(-50%, 0, 0) continuous flex track duplicated once, pause on hover, and static flex-wrap grid fallback under prefers-reduced-motion: reduce.";
      break;
    case "faq":
      buildGuidance =
        "Native <details>/<summary> accordion (0 KB JS) paired with JSON-LD FAQ schema where appropriate, animating chevron rotation via CSS group-open:rotate-180.";
      break;
    case "cta":
      buildGuidance =
        "High-contrast full-width or framed banner using pure CSS spacing and SVG geometry rather than oversized hero PNGs.";
      break;
    case "footer":
      buildGuidance =
        "Multi-column CSS Grid (grid-cols-2 md:grid-cols-4) collapsing cleanly on 375px with >=44px vertical tap links and zero bloat.";
      break;
    case "map":
      buildGuidance =
        "Defer interactive map/iframe/WebGL canvases via IntersectionObserver + static SVG/WebP placeholder until scrolled near viewport to avoid heavy mobile TBT.";
      break;
    case "gallery":
      buildGuidance =
        "Intrinsic aspect-[...] grid with loading=\"lazy\", decoding=\"async\", and Esc-dismissible modal lightbox (never ship unoptimized full-res PNGs).";
      break;
    case "motion": {
      const pat = el.motion?.pattern || "entrance";
      if (pat === "marquee") {
        buildGuidance =
          "Build in Next.js with pure CSS translate3d marquee + @media (prefers-reduced-motion: reduce) wrapping grid fallback; avoid JS tick loops for simple logo/clip strips.";
      } else if (pat === "scroll-linked") {
        buildGuidance =
          "Use CSS animation-timeline: view() progressively enhanced, or scope a single dynamic-import GSAP ScrollTrigger instance cleanly cleaned up on unmount.";
      } else if (pat === "ambient") {
        buildGuidance =
          "Throttle canvas DPR <= 2, pause via IntersectionObserver when offscreen, and freeze to a static frame under prefers-reduced-motion: reduce.";
      } else if (pat === "carousel") {
        buildGuidance =
          "Replace heavy slider libraries with native CSS scroll-snap-type: x mandatory plus lightweight prev/next/dot controls.";
      } else if (pat === "text") {
        buildGuidance =
          "Animate transform + opacity per word/phrase (will-change: transform) on load; avoid heavy per-character Gaussian blur filters over large headings on low-end mobile GPUs.";
      } else {
        buildGuidance =
          "Trigger once via lightweight IntersectionObserver (threshold: 0.15, unobserve after reveal) using compositor-only opacity + translateY, keeping H1/above-the-fold visible immediately.";
      }
      break;
    }
    default:
      buildGuidance =
        "Semantic <section> with balanced grid spacing (max-w-7xl mx-auto), lazy below-the-fold images, and GPU-composited micro-transitions.";
      break;
  }

  const parts = [];
  parts.push(
    `Observed on ${deviceLabel} using ${libText}${timing ? ` (${timing})` : ""}.`,
  );
  if (styleList) {
    parts.push(`Styles: ${styleList}.`);
  }
  parts.push(buildGuidance);
  if (stackShort) {
    parts.push(`Source stack: ${stackShort}.`);
  }
  return parts.join(" ");
}

function normalizeDesignNote(el) {
  const note = cleanPlainText(el.design_note);
  if (note) return note;
  if (el.type === "nav-scrolled") {
    return el.device === "phone"
      ? "Scrolled mobile navigation state captured at 390px viewport."
      : "Scrolled desktop navigation state captured at 1440px viewport.";
  }
  return `${el.label || "Element"} captured on ${el.device || "desktop"} viewport.`;
}

function normalizeMotionObject(el, probe) {
  if (!el.motion) return undefined;
  const measuredDur = probe?.transitionDurations?.[0]?.[0];
  const measuredEase = probe?.transitionEasings?.[0]?.[0];
  let durMs = el.motion.duration_ms;
  if (!durMs && measuredDur) {
    const sec = parseFloat(String(measuredDur).replace("s", ""));
    if (!Number.isNaN(sec)) {
      durMs = `${Math.round(sec * 1000)} ms (site base)`;
    }
  }
  return {
    pattern: el.motion.pattern,
    trigger: el.motion.trigger || "scroll",
    tech: el.motion.tech || summarizeLibs(probe).join(" + ") || "CSS",
    ...(durMs ? { duration_ms: durMs } : {}),
    easing: el.motion.easing || measuredEase || "ease-out",
    ...(el.motion.stagger_ms ? { stagger_ms: el.motion.stagger_ms } : {}),
  };
}

function main() {
  const tempRoot = extractZipsToTemp();
  const refSites = loadReferences();

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_INSPO_DIR, { recursive: true });

  const overrides = fs.existsSync(OVERRIDES_FILE)
    ? JSON.parse(fs.readFileSync(OVERRIDES_FILE, "utf8"))
    : [];

  const reviewed = [];
  const rawClips = [];
  const motionProfiles = {};
  let copiedMedia = 0;

  const folders = fs
    .readdirSync(tempRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const folder of folders) {
    const canonicalId = SLUG_MAP[folder] || folder;
    const siteMeta = refSites.get(canonicalId);
    if (!siteMeta) {
      throw new Error(`Unmapped site slug: ${folder} -> ${canonicalId}`);
    }

    const srcSiteDir = path.join(tempRoot, folder);
    const elementsJsonPath = path.join(srcSiteDir, "elements.json");
    const probeJsonPath = path.join(srcSiteDir, "motion_probe.json");

    const elementsData = JSON.parse(fs.readFileSync(elementsJsonPath, "utf8"));
    const probeData = fs.existsSync(probeJsonPath)
      ? JSON.parse(fs.readFileSync(probeJsonPath, "utf8"))
      : {};

    // Copy media files into public/inspo/<canonicalId>/elements/
    const srcElementsDir = path.join(srcSiteDir, "elements");
    const destElementsDir = path.join(PUBLIC_INSPO_DIR, canonicalId, "elements");
    fs.mkdirSync(destElementsDir, { recursive: true });

    for (const fileName of fs.readdirSync(srcElementsDir)) {
      const srcFile = path.join(srcElementsDir, fileName);
      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, path.join(destElementsDir, fileName));
        copiedMedia++;
      }
    }

    // Store normalized per-site motion profile
    const mp = elementsData.motion_profile || {};
    const m = mp.measured || {};
    motionProfiles[canonicalId] = {
      siteId: canonicalId,
      siteName: siteMeta.name,
      siteType: siteMeta.type,
      siteUrl: siteMeta.url,
      ownerCredit: siteMeta.ownerCredit,
      feel: cleanPlainText(mp.feel || ""),
      speed: cleanPlainText(mp.speed || ""),
      easing: cleanPlainText(mp.easing || ""),
      triggers: cleanPlainText(mp.triggers || ""),
      smoothScroll: Boolean(mp.smooth_scroll),
      note: cleanPlainText(mp.note || ""),
      measured: {
        libraries: m.libraries || summarizeLibs(probeData),
        transitionDurations: m.transition_durations || probeData.transitionDurations || [],
        transitionEasings: m.transition_easings || probeData.transitionEasings || [],
        cssAnimations: m.css_animations ?? probeData.animations ?? 0,
        canvas: m.canvas ?? probeData.canvas ?? 0,
        video: m.video ?? probeData.video ?? 0,
        stickyEls: probeData.stickyEls ?? 0,
        fonts: m.fonts || probeData.fonts || [],
      },
    };

    const usedIds = new Set();
    for (let idx = 0; idx < (elementsData.elements || []).length; idx++) {
      const el = { ...elementsData.elements[idx], _fromZip: true };
      const isRaw =
        (el.motion && el.motion.pattern === "unreviewed") ||
        el.category === "Raw clips";

      const publicPath = `/inspo/${canonicalId}/elements/${el.file}`;
      const diskPath = path.join(destElementsDir, el.file);
      if (!fs.existsSync(diskPath)) {
        throw new Error(`Missing copied media file: ${diskPath}`);
      }

      const baseSlug = `${canonicalId}--${el.file.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
      const uniqId = usedIds.has(baseSlug) ? `${baseSlug}-${idx}` : baseSlug;
      usedIds.add(uniqId);

      const category = el.category || "Sections";
      const uiCategory = mapUiCategory(el);
      const motionObj = normalizeMotionObject(el, probeData);

      if (isRaw) {
        rawClips.push({
          id: uniqId,
          siteId: canonicalId,
          siteName: siteMeta.name,
          siteType: siteMeta.type,
          ownerCredit: siteMeta.ownerCredit,
          type: el.type || "motion",
          category: "Raw clips",
          uiCategory: "Sections",
          label: cleanPlainText(el.label || "Raw section capture"),
          device: el.device || "desktop",
          file: publicPath,
          kind: el.kind || "video",
          style: el.style || [],
          design_note: "Unreviewed section capture saved during scroll sweep.",
          tech_note: buildElementTechNote(el, siteMeta, probeData),
          motion: motionObj,
        });
      } else {
        reviewed.push({
          id: uniqId,
          siteId: canonicalId,
          siteName: siteMeta.name,
          siteType: siteMeta.type,
          ownerCredit: siteMeta.ownerCredit,
          siteUrl: siteMeta.url,
          type: el.type || "section",
          category,
          uiCategory,
          label: cleanPlainText(el.label || el.type),
          device: el.device || "desktop",
          file: publicPath,
          kind: el.kind || "image",
          style: el.style || [],
          design_note: normalizeDesignNote(el),
          tech_note: buildElementTechNote(el, siteMeta, probeData),
          ...(motionObj ? { motion: motionObj } : {}),
        });
      }
    }
  }

  // Merge recaptured dropdowns / mobile menus if present
  for (const ov of overrides) {
    const canonicalId = SLUG_MAP[ov.siteId] || ov.siteId;
    const siteMeta = refSites.get(canonicalId);
    if (!siteMeta) continue;
    const diskPath = path.join(ROOT, "public", ov.file.replace(/^\//, ""));
    if (!fs.existsSync(diskPath)) {
      throw new Error(`Missing recaptured override media: ${diskPath}`);
    }
    const existingIdx = reviewed.findIndex(
      (r) => r.siteId === canonicalId && r.file === ov.file,
    );
    const entry = {
      id: `${canonicalId}--${path.basename(ov.file).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
      siteId: canonicalId,
      siteName: siteMeta.name,
      siteType: siteMeta.type,
      ownerCredit: siteMeta.ownerCredit,
      siteUrl: siteMeta.url,
      type: ov.type,
      category: ov.category,
      uiCategory: ov.uiCategory || ov.category,
      label: cleanPlainText(ov.label),
      device: ov.device,
      file: ov.file,
      kind: ov.kind || "image",
      style: ov.style || [],
      design_note: cleanPlainText(ov.design_note),
      tech_note: cleanPlainText(ov.tech_note),
      recaptured: true,
    };
    if (existingIdx >= 0) {
      reviewed[existingIdx] = entry;
    } else {
      reviewed.push(entry);
    }
  }

  const reviewedOut = path.join(DATA_DIR, "elements-reviewed.json");
  const profilesOut = path.join(DATA_DIR, "motion-profiles.json");
  const rawOut = path.join(PUBLIC_INSPO_DIR, "raw-clips.json");

  const writeJson = (p, obj) => {
    fs.writeFileSync(p, JSON.stringify(obj, null, 2).replace(/\r\n/g, "\n") + "\n", "utf8");
  };

  writeJson(reviewedOut, reviewed);
  writeJson(profilesOut, motionProfiles);
  writeJson(rawOut, rawClips);

  // Validation checks
  const badRegex = /Krevelio|KPKT|KKLIU|NPRA|rulebook|\*\*|`|\[VERIFIED\]|\[UNVERIFIABLE\]/i;
  let badHits = 0;
  let emptyTech = 0;
  for (const item of [...reviewed, ...rawClips]) {
    if (!item.tech_note || item.tech_note.length < 15) emptyTech++;
    if (badRegex.test(item.design_note) || badRegex.test(item.tech_note) || badRegex.test(item.label)) {
      badHits++;
    }
  }

  fs.rmSync(tempRoot, { recursive: true, force: true });

  console.log(
    JSON.stringify(
      {
        sitesWithProfiles: Object.keys(motionProfiles).length,
        copiedMediaFiles: copiedMedia,
        reviewedCount: reviewed.length,
        reviewedMotionClips: reviewed.filter((r) => r.kind === "video").length,
        rawClipsCount: rawClips.length,
        emptyTechNotes: emptyTech,
        badKeywordHits: badHits,
        reviewedJsonKB: Math.round(fs.statSync(reviewedOut).size / 1024),
        profilesJsonKB: Math.round(fs.statSync(profilesOut).size / 1024),
        rawJsonKB: Math.round(fs.statSync(rawOut).size / 1024),
      },
      null,
      2,
    ),
  );
}

main();
