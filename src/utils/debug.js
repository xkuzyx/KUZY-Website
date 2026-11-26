// Diagnostics store. Collects errors/asset failures/config issues; the DebugPanel displays them.
// Collecting is cheap and always on; DISPLAY and console output follow site.config.js -> debug.*.
// Messages are sanitized: no stack traces, no absolute paths, capped length.
const MAX = 120;
const entries = []; const listeners = new Set(); const counts = {};
let consoleLogs = false;

const clean = (s) => String(s == null ? "" : s).replace(/https?:\/\/[^\s/]+/g, "").replace(/\s+at\s.+/g, "").slice(0, 220);

export const debug = {
  configure(opts) { consoleLogs = !!(opts && opts.consoleLogs); },
  add(level, source, message) {
    const key = `${level}|${source}|${message}`;
    counts[key] = (counts[key] || 0) + 1;
    if (counts[key] > 1) return;                       // de-duplicate so the console is never flooded
    const e = { t: Date.now(), level, source: clean(source), message: clean(message) };
    entries.push(e); if (entries.length > MAX) entries.shift();
    if (consoleLogs) (console[level === "error" ? "error" : level === "warn" ? "warn" : "log"])(`[site:${e.source}] ${e.message}`);
    listeners.forEach((fn) => fn());
  },
  addIssues(issues) { (issues || []).forEach((i) => debug.add(i.level === "info" ? "info" : i.level, `config:${i.id}`, i.message)); },
  list: () => entries.slice(),
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
};

/** Install global listeners once: JS errors, rejected promises, failed images/videos/scripts, failed API calls. */
export function installGlobalDiagnostics() {
  if (window.__siteDiagInstalled) return; window.__siteDiagInstalled = true;
  window.addEventListener("error", (ev) => {
    const t = ev.target;
    if (t && t !== window && t.tagName) {          // resource load failure (capture phase)
      const url = t.currentSrc || t.src || t.href || "";
      const name = url.split("?")[0].split("/").slice(-2).join("/");
      debug.add("error", `asset:${t.tagName.toLowerCase()}`, `failed to load ${name || "(no src)"}`);
    } else debug.add("error", "js", ev.message || "script error");
  }, true);
  window.addEventListener("unhandledrejection", (ev) => debug.add("error", "promise", ev.reason && ev.reason.message ? ev.reason.message : ev.reason));
  if (typeof window.fetch === "function" && !window.fetch.__wrapped) {
    const orig = window.fetch.bind(window);
    const wrapped = (input, init) => orig(input, init).then((res) => {
      const u = typeof input === "string" ? input : (input && input.url) || "";
      if (/\/api\//.test(u) && !res.ok) debug.add("warn", "api", `${u.replace(/^.*\/api\//, "api/").split("?")[0]} -> HTTP ${res.status}`);
      return res;
    }, (err) => { const u = typeof input === "string" ? input : ""; if (/\/api\//.test(u)) debug.add("error", "api", `${u.replace(/^.*\/api\//, "api/").split("?")[0]} failed: ${err && err.message}`); throw err; });
    wrapped.__wrapped = true; window.fetch = wrapped;
  }
}

/** Is the debug panel allowed to show for this visitor? */
export function debugEnabled(siteDebug) {
  const d = siteDebug || {};
  if (d.enabled === true) return true;
  if (d.allowUrlFlag !== false) { try { return /[?&]debug(=1|=true|&|$)/.test(location.search); } catch { return false; } }
  return false;
}
