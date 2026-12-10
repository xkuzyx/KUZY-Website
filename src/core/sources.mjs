// Download sources: one or several ways to get one file (direct, Telegram, Drive, mirror).
// Three config shapes work (all produce the same result):
//   downloads: { direct:{enabled,url|file,note}, telegram:{...}, drive:{...}, mirror:{...} }   <- simplest, one block per way
//   sources:   [ { id, type, enabled, label, note, url|file }, ... ]                           <- list form (e.g. two mirrors)
//   file / url                                                                                  <- old single link
// Pure functions; invalid sources are dropped with an issue (never thrown).
import { checkUrl, mergeAllow, hostAllowed, isLocal } from "./links.mjs";
import { safeUrl } from "./ads.mjs";

export const SOURCE_TYPES = ["direct", "telegram", "drive", "mirror"];
export const SOURCE_LABELS = { direct: "Direct download", telegram: "Telegram", drive: "Google Drive", mirror: "Mirror" };
const str = (v, max = 160) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ID_RE = /^[a-z0-9][a-z0-9_-]*$/i;
const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

/** Panel settings: global config/resources.config.js -> downloadChooser, overridden per card by item.chooser / item.instructions. */
export function chooserSettings(globalCfg, item) {
  const g = obj(globalCfg), c = obj(item && item.chooser);
  const order = (Array.isArray(g.order) ? g.order : []).filter((t, i, a) => SOURCE_TYPES.includes(t) && a.indexOf(t) === i);
  SOURCE_TYPES.forEach((t) => { if (!order.includes(t)) order.push(t); });
  const labels = {}, types = {};
  SOURCE_TYPES.forEach((t) => { const l = str(obj(g.labels)[t], 60); if (l) labels[t] = l; types[t] = obj(g.types)[t] !== false; });
  const pick = (k, max) => str(c[k], max) || str(g[k], max);
  return { always: c.always === true || (c.always !== false && g.always === true), order, labels, types,
    title: pick("title", 120), subtitle: pick("subtitle", 200), instructions: str(item && item.instructions, 800) || str(c.instructions, 800) };
}

/** -> { sources: [{id,type,label,note,href,local}], issues: [{level,id,message}], settings } */
export function normalizeSources(item, allowCfg, chooserCfg) {
  const allow = mergeAllow(allowCfg), issues = [], out = [], seen = new Set(), rid = (item && item.id) || "resource";
  const settings = chooserSettings(chooserCfg, item);
  const add = (level, sid, message) => issues.push({ level, id: `${rid}/${sid}`, message });
  if (!item || typeof item !== "object") return { sources: [], issues, settings };

  let list = null;
  if (Array.isArray(item.sources)) list = item.sources;
  else if (item.downloads && typeof item.downloads === "object" && !Array.isArray(item.downloads)) {
    Object.keys(item.downloads).filter((k) => !SOURCE_TYPES.includes(k)).forEach((k) => add("warn", k, `unknown download option "${k}" ignored (use ${SOURCE_TYPES.join(", ")})`));
    list = settings.order.filter((t) => item.downloads[t] !== undefined).map((t) => (item.downloads[t] && typeof item.downloads[t] === "object" ? { id: t, type: t, ...item.downloads[t] } : null));
  }

  if (list) {
    list.forEach((s, i) => {
      const sid = (s && s.id) || `#${i + 1}`;
      if (!s || typeof s !== "object") return add("error", sid, "source is not an object; skipped");
      if (s.enabled === false) return;
      if (!s.id || !ID_RE.test(s.id)) return add("error", sid, "source needs an id (letters, numbers, - _); skipped");
      if (seen.has(s.id)) return add("error", sid, "duplicate source id; skipped"); seen.add(s.id);
      if (!SOURCE_TYPES.includes(s.type)) return add("error", sid, `unknown source type "${s.type}" (use ${SOURCE_TYPES.join(", ")}); skipped`);
      if (settings.types[s.type] === false) return;                       // hidden on every card by downloadChooser.types
      const r = checkUrl(s.file || s.url, "download:" + s.type, allow);
      if (!r.ok) return add("error", sid, `${r.reason}; source hidden`);
      out.push({ id: s.id, type: s.type, label: str(s.label, 60) || settings.labels[s.type] || SOURCE_LABELS[s.type], note: str(s.note, 300), href: r.href, local: !!r.local });
    });
  } else {
    const legacy = item.file || item.url;
    if (typeof legacy === "string" && legacy.trim()) {
      const u = safeUrl(legacy);
      if (u && isLocal(u)) out.push({ id: "main", type: "direct", label: str(item.downloadLabel, 60) || settings.labels.direct || "", note: "", href: u, local: true });
      else {
        // legacy external link (any https host, as before) - never javascript:/data:/http:; warns when the host is not allowlisted
        let host = ""; try { host = new URL(u).hostname; } catch { /* invalid */ }
        if (u && /^https:/i.test(u) && host) {
          out.push({ id: "main", type: "mirror", label: str(item.downloadLabel, 60), note: "", href: u, local: false, legacy: true });
          if (!hostAllowed(host, Object.values(allow.download).flat())) add("warn", "main", `legacy link host "${host}" is not in config/allowlist.config.js; add it or convert this item to "downloads"`);
        } else add("error", "main", "legacy link is not a valid https or local address; hidden");
      }
    }
  }
  return { sources: out, issues, settings };
}

/**
 * Tutorial button of one resource card (a YouTube link shown next to Download).
 *   card:    tutorial: "https://youtu.be/xxxx"   or   tutorial: { enabled: true, url: "...", label: "Tutorial", hideWhenEmpty: false }
 *   global:  window.SITE_CONFIG.tutorialButton = { enabled: true, label: "Tutorial", hideWhenEmpty: false }
 * -> { state: "ready" | "soon" | "hidden", href, label, issue }
 *   ready  = link works (button opens it in a new tab)      soon   = no (valid) link yet: button stays visible but disabled
 *   hidden = no button at all (only when hideWhenEmpty is true, or tutorialButton.enabled is false)
 * A mistyped / non-YouTube link never breaks the build: the button just stays disabled and `issue` explains why (debug panel + npm run validate warning).
 */
export function normalizeTutorial(item, allowCfg, globalCfg) {
  const g = obj(globalCfg), raw = item && item.tutorial, c = typeof raw === "string" ? { url: raw } : obj(raw);
  if (g.enabled === false) return { state: "hidden", href: "", label: "" };
  const label = str(c.label, 40) || str(g.label, 40);
  const none = { state: "hidden", href: "", label };   // no usable link = no button
  const url = str(c.url, 500);
  if (c.enabled === false || !url) return none;
  const r = checkUrl(url, "tutorial", mergeAllow(allowCfg));
  if (!r.ok) return { ...none, issue: `tutorial link hidden: ${r.reason}` };
  return { state: "ready", href: r.href, label };
}
