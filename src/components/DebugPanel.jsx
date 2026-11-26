// Diagnostic panel. Only mounted when site.config.js -> debug.enabled is true, or the visitor opened /?debug=1
// (and debug.allowUrlFlag is true). Shows no secrets, no stack traces, no server paths.
import { h } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { debug } from "../utils/debug.js";

function useDebugEntries() {
  const [, force] = H.useReducer((n) => n + 1, 0);
  H.useEffect(() => debug.subscribe(force), []);
  return debug.list();
}
const Row = ({ k, v }) => h("div", { className: "kz-dbg__row" }, h("b", null, k), h("span", null, v));

export function DebugPanel({ runtime, theme, sections, navItems, device, adStats }) {
  const entries = useDebugEntries();
  const [open, setOpen] = H.useState(true);
  const [api, setApi] = H.useState("checking");
  const [video, setVideo] = H.useState("none");
  const [vp, setVp] = H.useState(`${innerWidth}x${innerHeight}`);
  H.useEffect(() => { fetch("./api/site-state").then((r) => setApi(`site-state HTTP ${r.status}`)).catch((e) => setApi(`site-state failed (${e.message})`)); }, []);
  H.useEffect(() => {
    const tick = () => {
      setVp(`${innerWidth}x${innerHeight} @${devicePixelRatio}x`);
      const v = document.querySelector("video");
      if (!v) return setVideo("no <video> on page");
      const seek = v.seekable && v.seekable.length ? `${v.seekable.start(0).toFixed(1)}-${v.seekable.end(0).toFixed(1)}s` : "none";
      setVideo(`readyState ${v.readyState}, ${v.error ? `error ${v.error.code}` : "no error"}, seekable ${seek}, t=${v.currentTime.toFixed(2)}`);
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  const errors = entries.filter((e) => e.level === "error").length, warns = entries.filter((e) => e.level === "warn").length;
  const copy = () => { const text = entries.map((e) => `${e.level.toUpperCase()} [${e.source}] ${e.message}`).join("\n"); try { navigator.clipboard.writeText(text); } catch { /* ignore */ } };
  if (!open) return h("button", { type: "button", className: "kz-dbg-toggle", onClick: () => setOpen(true) }, `debug (${errors}E ${warns}W)`);
  return h("aside", { className: "kz-dbg", "aria-label": "Diagnostics" },
    h("div", { className: "kz-dbg__head" }, h("strong", null, "DIAGNOSTICS"), h("span", null, `${errors} errors, ${warns} warnings`),
      h("button", { type: "button", onClick: copy }, "copy"), h("button", { type: "button", onClick: () => setOpen(false) }, "hide")),
    h(Row, { k: "theme", v: `${theme.theme.name} (source: ${theme.source})` }),
    h(Row, { k: "event", v: theme.activeEvent ? theme.activeEvent.id : "none" }),
    h(Row, { k: "viewport", v: `${vp} - ${device} layout` }),
    h(Row, { k: "sections", v: sections.filter((s) => s.enabled).map((s) => s.id).join(", ") || "none" }),
    h(Row, { k: "nav", v: navItems.map((n) => n.id).join(", ") || "none" }),
    h(Row, { k: "ads", v: adStats }),
    h(Row, { k: "api", v: api }),
    h(Row, { k: "video", v: video }),
    h("div", { className: "kz-dbg__log" }, entries.length ? entries.slice(-40).map((e, i) => h("div", { key: i, className: `kz-dbg__line kz-dbg__line--${e.level}` }, `${e.level} [${e.source}] ${e.message}`)) : "No problems recorded."));
}
