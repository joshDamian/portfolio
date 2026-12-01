import { v2Routes } from "../config";

/* ---------------------------------------------------------------------------
   Shared formatting helpers for v2.
--------------------------------------------------------------------------- */

/* projects.json mixes "./project-images/x.png" (relative) with
   "/project-images/x.png" (absolute). The relative ones only resolve because
   the index happens to sit at /projects — they break under a subpath or a
   nested route. Normalising both here is the fix; doing it in the data would
   be better still. */
export function asset(path) {
  const p = String(path || "");
  if (p.startsWith("./")) return `/${p.slice(2)}`;
  if (!p.startsWith("/")) return `/${p}`;
  return p;
}

export function yearOf(timestamp) {
  return String(timestamp || "").trim().split(/\s+/).pop();
}

export function yearsOf(projects) {
  const years = [];
  projects.forEach((p) => {
    const y = yearOf(p.timestamp);
    if (!years.includes(y)) years.push(y);
  });
  return years;
}

/* A showcase entry is a path string, or { src, viewport, caption } when the
   screen needs a viewport tag or its own caption. Strings stay valid. */
export function screensOf(project) {
  return (project.showcase || []).map((item) => {
    const entry = typeof item === "string" ? { src: item } : item;
    return {
      src: asset(project.mediaFolder + entry.src),
      viewport: entry.viewport || "desktop",
      caption: entry.caption || null,
    };
  });
}

export function showcaseOf(project) {
  return screensOf(project).map((screen) => screen.src);
}

const VIEWPORT_LABELS = { desktop: "Desktop", phone: "Mobile", tablet: "Tablet" };

/* Groups screens by viewport, in order of first appearance. Labels come from the
   project's own viewportLabels map ({ desktop: "Mac app" }), then the defaults. */
export function groupByViewport(screens, labels = {}) {
  const groups = [];
  for (const screen of screens) {
    let group = groups.find((item) => item.viewport === screen.viewport);
    if (!group) {
      group = {
        viewport: screen.viewport,
        label: labels[screen.viewport] || VIEWPORT_LABELS[screen.viewport] || screen.viewport,
        screens: [],
      };
      groups.push(group);
    }
    group.screens.push(screen);
  }
  return groups;
}

export function projectHref(project) {
  return project.id ? v2Routes.caseStudy(project.id) : project.url;
}

/* Auto-derived placeholder captions. These belong in the data — see the note
   in src/v2/README.md about turning showcase[] into objects with captions. */
const TOKENS = { tx: "Transaction", nft: "NFT", id: "ID", fiat: "Fiat", rwa: "RWA" };

export function captionFor(path) {
  const base = String(path).split("/").pop().replace(/\.[a-z0-9]+$/i, "");
  return base
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter((w) => w && w.toLowerCase() !== "full")
    // Collapse repeats: "app_settings_withdrawal-settings" would otherwise
    // read "App Settings Withdrawal Settings".
    .filter((w, i, all) => all.findIndex((x) => x.toLowerCase() === w.toLowerCase()) === i)
    .map((w) => {
      const token = TOKENS[w.toLowerCase()];
      if (token) return token;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

/* Full-page captures span both columns and are height-capped; very wide
   screenshots also span both. Everything else pairs up two-across. */
export function gallerySpan(path, size) {
  if (/_full\./.test(path)) return "is-wide is-tall";
  const ratio = size[0] / size[1];
  return ratio >= 1.85 ? "is-wide" : "";
}

/* A gallery of portrait phone screens gets its own denser grid: in the two-up
   grid built for desktop screenshots, one 9:20 screen is taller than the window. */
export function isPhoneGallery(sizes) {
  return sizes.length > 0 && sizes.every(([w, h]) => w / h < 0.75);
}

/* The contact helpers live in src/utils/contact.js now, because v1 shares
   them — re-exported so imports of `mailtoHref` from here keep working. */
export { mailtoHref } from "../../utils/contact";
