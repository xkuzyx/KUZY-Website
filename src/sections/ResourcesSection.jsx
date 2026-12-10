// Free Resources: downloadable/linked items from config/resources.config.js.
// Local files are checked (HEAD request) before a Download button is shown; missing files show "Unavailable".
import { h } from "../app/jsx.js";
import { H, ft } from "../vendor/vendor.js";
import { useLanguage } from "../app/i18n.js";
import { SectionShell } from "./SectionShell.jsx";
import { useAds, withInlineAds, InlineAdCard } from "../components/AdvertisementSlot.jsx";
import { normalizeSources, normalizeTutorial } from "../core/sources.mjs";
import { getConfig } from "../app/runtimeConfig.js";
import { ChooserSheet, ChooserRow } from "../components/ChooserSheet.jsx";
import { debug } from "../utils/debug.js";
import { loadFileInfo, formatBytes, extOf } from "./fileinfo.js";
import { thumbProps } from "./thumb.js";

/** "ok" | "missing" | "unknown" (unknown = could not check, e.g. page opened from disk). */
export function checkAsset(path) { return loadFileInfo(path).then((r) => r.state); }
/** { state, bytes, format } for a local file; state is "none" when there is no file. */
export function useAsset(path) {
  const [info, setInfo] = H.useState(path ? { state: "checking", bytes: 0, format: "" } : { state: "none", bytes: 0, format: "" });
  H.useEffect(() => {
    let live = true; if (!path) return setInfo({ state: "none", bytes: 0, format: "" });
    loadFileInfo(path).then((r) => { if (live) { setInfo(r); if (r.state === "missing") debug.add("warn", "resource", `file not found: ${path}`); } });
    return () => { live = false; };
  }, [path]);
  return info;
}

/** Validated download sources for one resource + per-source file checks (local files that are missing are dropped). */
function useSources(item) {
  const norm = H.useMemo(() => normalizeSources(item, getConfig("allowlist"), getConfig("downloadChooser")), [item]);
  const [infos, setInfos] = H.useState({});
  H.useEffect(() => { norm.issues.forEach((i) => debug.add(i.level === "info" ? "info" : i.level, `source:${i.id}`, i.message)); }, [norm]);
  H.useEffect(() => {
    let live = true; setInfos({});
    norm.sources.filter((x) => x.local).forEach((x) => loadFileInfo(x.href).then((r) => {
      if (!live) return; setInfos((p) => ({ ...p, [x.id]: r }));
      if (r.state === "missing") debug.add("warn", "resource", `file not found: ${x.href}`);
    }));
    return () => { live = false; };
  }, [norm]);
  const checking = norm.sources.some((x) => x.local && !infos[x.id]);
  const usable = norm.sources.filter((x) => !x.local || (infos[x.id] && infos[x.id].state !== "missing"));
  return { norm, infos, checking, usable };
}

function ResourceCard({ item, section }) {
  const { t } = useLanguage();
  const { norm, infos, checking, usable } = useSources(item);
  const [open, setOpen] = H.useState(false);
  const tut = H.useMemo(() => normalizeTutorial(item, getConfig("allowlist"), getConfig("tutorialButton")), [item]);
  H.useEffect(() => { if (tut.issue) debug.add("warn", `resource:${item.id}`, tut.issue); }, [tut]);
  const first = usable[0], info = (first && infos[first.id]) || { state: "none", bytes: 0, format: "" };
  const [thumbFailed, setThumbFailed] = H.useState(false);
  const off = (label, title) => h("span", { className: "kz-btn kz-btn--disabled", "aria-disabled": true, title }, label);
  let action;
  if (!norm.sources.length) action = off(t.unavailable);
  else if (checking) action = off("\u2026");
  else if (!usable.length) action = off(t.unavailable, "File not found on the server");
  else if (usable.length === 1 && !norm.settings.always) action = first.local
    ? h("a", { className: "kz-btn", href: first.href, download: true }, item.downloadLabel || t.download)
    : h("a", { className: "kz-btn", href: first.href, target: "_blank", rel: "noopener noreferrer" }, item.downloadLabel || t.openLink);
  else action = h(H.Fragment, null,
    h("button", { type: "button", className: "kz-btn", "aria-haspopup": "dialog", onClick: () => setOpen(true) }, item.downloadLabel || t.download),
    h(ChooserSheet, { open, onClose: () => setOpen(false), title: norm.settings.title || item.title, subtitle: norm.settings.subtitle || t.chooseDownload },
      norm.settings.instructions ? h("p", { className: "kz-sheet__instructions", key: "instr" }, norm.settings.instructions) : null,
      usable.map((x) => h(ChooserRow, { key: x.id, type: x.type, label: x.label, note: x.note, href: x.href, local: x.local,
        meta: x.local ? (formatBytes((infos[x.id] || {}).bytes) || extOf(x.href)) : "", onNavigate: () => setTimeout(() => setOpen(false), 150) }))));
  // Tutorial button (YouTube) next to Download: only rendered when the card has a valid link.
  const tutLabel = tut.label || t.tutorial || "Tutorial";
  const tutIcon = h("svg", { viewBox: "0 0 24 24", width: 16, height: 16, fill: "currentColor", "aria-hidden": "true", focusable: "false" }, h("path", { d: "M8 5v14l11-7z" }));
  const tutorial = tut.state !== "ready" ? null
    : h("a", { className: "kz-btn-tut", href: tut.href, target: "_blank", rel: "noopener noreferrer", "aria-label": `${tutLabel}: ${item.title} (YouTube, opens in a new tab)` }, tutIcon, tutLabel);
  // type chip (accent) + detected format + detected size; no duplicates, nothing fake
  const fmt = item.format || info.format || extOf(first && first.href);
  const size = item.size || formatBytes(info.bytes);
  const seen = new Set();
  const meta = [[item.type, "type"], [fmt, "format"], [size, "size"], [item.updated && `Updated ${item.updated}`, "date"]]
    .filter(([v]) => { const k = v && String(v).trim().toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; });
  return h("article", { className: "kz-card", "data-resource-id": item.id },
    h("div", thumbProps(item, section, "4 / 5"), item.thumbnail && !thumbFailed
      ? h("img", { src: item.thumbnail, alt: "", loading: "lazy", onError: () => { setThumbFailed(true); debug.add("warn", `resource:${item.id}`, "thumbnail failed to load"); } })
      : h("span", { className: "kz-card__placeholder" }, item.type || "Resource")),
    h("div", { className: "kz-card__body" },
      meta.length ? h("div", { className: "kz-chips" }, meta.map(([m, kind]) => h("span", { className: `kz-chip kz-chip--${kind}`, key: kind }, m))) : null,
      h("h3", { className: "kz-card__title" }, item.title),
      item.description ? h("p", { className: "kz-card__desc" }, item.description) : null,
      item.tags && item.tags.length ? h("div", { className: "kz-tags" }, item.tags.map((tg) => h("span", { key: tg }, `#${tg}`))) : null,
      h("div", { className: "kz-card__actions" }, action, tutorial)));
}

export function ResourcesSection({ section, runtime }) {
  const { t } = useLanguage();
  const ads = useAds("inline:" + section.id);
  const all = runtime.resources;
  const cats = [...new Set(all.map((r) => r.category).filter(Boolean))];
  const [cat, setCat] = H.useState("");
  const shown = cat ? all.filter((r) => r.category === cat) : all;
  const cols = (section.content && section.content.columns) || 3;
  const nodes = withInlineAds(shown, ads, (r) => h(ResourceCard, { item: r, section, key: r.id }), (ad) => h(InlineAdCard, { ad, key: "ad-" + ad.id }));
  return h(SectionShell, { id: "resources", empty: !shown.length, badge: t.resources, title: section.title || t.resources, description: section.description },
    cats.length > 1 ? h("div", { className: "kz-filters", role: "group", "aria-label": "Categories" },
      [["", t.allCategories], ...cats.map((c) => [c, c])].map(([v, label]) => h("button", { key: v || "all", type: "button", className: `kz-filter${cat === v ? " is-active" : ""}`, "aria-pressed": cat === v, onClick: () => setCat(v) }, label))) : null,
    shown.length ? h("div", { className: "kz-grid" + (cols === 1 ? " kz-grid--single" : ""), style: { "--kz-cols": cols } }, nodes) : (section.description ? null : h("p", { className: "text-center text-white/55" }, t.resourcesEmpty)));
}
