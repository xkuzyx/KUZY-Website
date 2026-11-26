// Configuration validation. Never throws: returns cleaned config + a list of issues.
// Issues carry the config id they refer to so the debug panel can point at the exact entry.
import { parseZonedTime } from "./events.mjs";
import { safeUrl, listPlacements } from "./ads.mjs";

export const SECTION_TYPES = ["hero", "projects", "mylife", "contact", "resources", "shop", "custom", "announcement"];
const ID_RE = /^[a-z0-9][a-z0-9_-]*$/i;

export function validateSections(sections, knownTypes = SECTION_TYPES) {
  const issues = []; const seen = new Set(); const clean = [];
  if (!Array.isArray(sections)) { issues.push({ level: "error", id: "sections", message: "sections must be a list; using an empty page" }); return { sections: [], issues }; }
  sections.forEach((s, i) => {
    const id = s && s.id;
    if (!s || typeof s !== "object") return issues.push({ level: "error", id: `sections[${i}]`, message: "entry is not an object; skipped" });
    if (!id || !ID_RE.test(id)) return issues.push({ level: "error", id: `sections[${i}]`, message: `invalid or missing id "${id}"; skipped` });
    if (seen.has(id)) return issues.push({ level: "error", id, message: "duplicate section id; later entry skipped" });
    seen.add(id);
    if (!knownTypes.includes(s.type)) issues.push({ level: "warn", id, message: `unknown section type "${s.type}"; it will show a placeholder (or nothing for visitors)` });
    clean.push({ ...s, enabled: s.enabled !== false });
  });
  return { sections: clean, issues };
}

/** Which nav items are usable: section must exist+be enabled (or sections overridden by event). */
export function resolveNavigation(items, enabledSectionIds, device = "desktop", flags = {}) {
  const issues = []; const out = []; const seen = new Set();
  (Array.isArray(items) ? items : []).forEach((it, i) => {
    if (!it || !it.id) return issues.push({ level: "error", id: `navigation[${i}]`, message: "missing id; skipped" });
    if (seen.has(it.id)) return issues.push({ level: "error", id: it.id, message: "duplicate nav id; skipped" });
    seen.add(it.id);
    if (it.enabled === false) return;
    if (it.needs && flags[it.needs] && flags[it.needs][device] === false) return;   // e.g. "Promo" link when the promo video is off
    if (device === "desktop" && it.desktop === false) return;
    if (device === "mobile" && it.mobile === false) return;
    if (it.href) {
      const url = safeUrl(it.href);
      if (!url) return issues.push({ level: "error", id: it.id, message: `unsafe or invalid href "${it.href}"; hidden` });
      return out.push({ ...it, href: url, kind: "link" });
    }
    if (!it.section) return issues.push({ level: "error", id: it.id, message: "needs either section or href; hidden" });
    if (!enabledSectionIds.has(it.section)) return issues.push({ level: "info", id: it.id, message: `section "${it.section}" is disabled or missing; link hidden` });
    out.push({ ...it, kind: "section" });
  });
  return { items: out, issues };
}

export function validateEvents(events, themes) {
  const issues = []; const seen = new Set(); const presets = (themes && themes.presets) || {};
  (Array.isArray(events) ? events : []).forEach((e, i) => {
    const id = (e && e.id) || `events[${i}]`;
    if (!e || !e.id) return issues.push({ level: "error", id, message: "event needs an id" });
    if (seen.has(e.id)) issues.push({ level: "error", id, message: "duplicate event id" }); seen.add(e.id);
    if (e.manual !== "on" && e.manual !== "off") {
      const s = parseZonedTime(e.start, e.timeZone || "UTC"), en = parseZonedTime(e.end, e.timeZone || "UTC");
      if (Number.isNaN(s) || Number.isNaN(en)) issues.push({ level: "error", id, message: "start/end must look like 2026-10-31T00:00 (and timeZone must be valid)" });
      else if (en <= s) issues.push({ level: "error", id, message: "end is not after start" });
    }
    if (e.theme && !presets[e.theme]) issues.push({ level: "warn", id, message: `theme "${e.theme}" does not exist; event colors apply to the normal theme` });
  });
  return issues;
}

export function validateAds(adConfig, sectionIds) {
  const issues = []; const seen = new Set();
  ((adConfig && adConfig.items) || []).forEach((ad, i) => {
    const id = (ad && ad.id) || `advertisements[${i}]`;
    if (!ad || !ad.id) return issues.push({ level: "error", id, message: "ad needs an id" });
    if (seen.has(ad.id)) issues.push({ level: "error", id, message: "duplicate ad id" }); seen.add(ad.id);
    if (!ad.placement) issues.push({ level: "error", id, message: "missing placement" });
    const m = /^(?:after|before|inline):(.+)$/.exec(ad.placement || "");
    if (m && sectionIds && !sectionIds.has(m[1])) issues.push({ level: "warn", id, message: `placement points at section "${m[1]}" which is missing or disabled; ad will not render` });
    if (!["text", "image", "video", "card"].includes(ad.type)) issues.push({ level: "error", id, message: `unknown ad type "${ad.type}"` });
    if (ad.url && !safeUrl(ad.url)) issues.push({ level: "error", id, message: `unsafe or invalid url "${ad.url}"; ad will not render` });
    if (ad.type === "image" && !ad.image) issues.push({ level: "warn", id, message: "image ad without image path" });
  });
  return issues;
}

export function validateContentList(list, name) {
  const issues = []; const seen = new Set(); const clean = [];
  (Array.isArray(list) ? list : []).forEach((item, i) => {
    if (!item || !item.id) return issues.push({ level: "error", id: `${name}[${i}]`, message: "item needs an id; skipped" });
    if (seen.has(item.id)) return issues.push({ level: "error", id: item.id, message: `duplicate ${name} id; skipped` });
    seen.add(item.id);
    if (item.enabled === false) return;
    clean.push(item);
  });
  return { items: clean, issues };
}

export function validateThemes(themes) {
  const issues = []; const presets = (themes && themes.presets) || {};
  if (!presets.original) issues.push({ level: "warn", id: "themes", message: 'no "original" preset; built-in dark colors will be used' });
  if (themes && themes.defaultTheme && !presets[themes.defaultTheme]) issues.push({ level: "error", id: "themes.defaultTheme", message: `"${themes.defaultTheme}" does not exist; falling back to original` });
  return issues;
}

/** One call for everything (used at startup and by tests). */
export function validateAll(cfg, knownTypes) {
  const issues = [];
  const s = validateSections(cfg.sections, knownTypes); issues.push(...s.issues);
  const ids = new Set(s.sections.filter((x) => x.enabled).map((x) => x.id));
  issues.push(...validateThemes(cfg.themes), ...validateEvents(cfg.events, cfg.themes), ...validateAds(cfg.advertisements, ids));
  for (const [name, key] of [["resources", "resources"], ["products", "products"]]) issues.push(...validateContentList(cfg[key], name).issues);
  issues.push(...resolveNavigation(cfg.navigation, ids).issues);
  return { sections: s.sections, issues };
}
export { listPlacements };
