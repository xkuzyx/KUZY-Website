// Applies the decided theme (colors, motion, optional font) to <html> and refreshes every minute
// so scheduled events start/end without a page reload.
import { H } from "../vendor/vendor.js";
import { decideTheme, themeToCssVars, pickableThemes } from "../core/theme.mjs";
import { debug } from "../utils/debug.js";

const STORAGE_KEY = "kz-theme";
const readUserTheme = () => { try { return localStorage.getItem(STORAGE_KEY) || null; } catch { return null; } };
const previewEventId = () => { try { return new URLSearchParams(location.search).get("event"); } catch { return null; } };
const osReduced = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

export function useTheme(runtime) {
  // site.config.js -> motion.respectReducedMotion (default true). Set false to always play the full animations.
  const respect = !(runtime.site.motion && runtime.site.motion.respectReducedMotion === false);
  const [now, setNow] = H.useState(Date.now());
  const [userTheme, setUserThemeState] = H.useState(readUserTheme);
  const [os, setOs] = H.useState(osReduced);
  const reduced = respect && os;
  H.useEffect(() => { const id = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(id); }, []);
  H.useEffect(() => {
    let mq; try { mq = matchMedia("(prefers-reduced-motion: reduce)"); } catch { return; }
    const on = () => setOs(mq.matches); mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on));
  }, []);
  const allowUser = !!(runtime.site.features.themeSwitcher && runtime.themes.allowUserSwitch !== false);
  const decision = H.useMemo(() => decideTheme({ themesConfig: runtime.themes, events: runtime.events, now, userTheme, previewEventId: previewEventId(), allowUserSwitch: allowUser }),
    [runtime, now, userTheme, allowUser]);
  const options = H.useMemo(() => pickableThemes(runtime.themes), [runtime]);
  const asked = (runtime.themes.defaultTheme || "original");
  const first = H.useRef(true);
  H.useEffect(() => {
    const root = document.documentElement;
    // smooth cross-fade of colors when the theme changes (not on first paint)
    let timer;
    if (!first.current && !reduced) { root.classList.add("kz-theme-switching"); timer = setTimeout(() => root.classList.remove("kz-theme-switching"), 700); }
    first.current = false;
    const vars = themeToCssVars(decision.theme, reduced);
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    if (decision.theme.fontFamily) root.dataset.customFont = "1"; else { delete root.dataset.customFont; root.style.removeProperty("--kz-font-family"); }
    root.dataset.theme = decision.theme.name; root.dataset.motion = reduced ? "reduced" : "full";
    root.dataset.event = decision.activeEvent ? decision.activeEvent.id : "";
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta && decision.theme.colors.base) meta.setAttribute("content", decision.theme.colors.base);
    return () => clearTimeout(timer);
  }, [decision, reduced]);
  H.useEffect(() => { if (runtime.themes.presets && !runtime.themes.presets[asked]) debug.add("warn", "theme", `defaultTheme "${asked}" not found; using the first enabled theme`); }, [asked, runtime]);
  const setUserTheme = (name) => { try { name ? localStorage.setItem(STORAGE_KEY, name) : localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ } setUserThemeState(name || null); };
  return { ...decision, now, reduced, userTheme, setUserTheme, allowUser, options };
}
