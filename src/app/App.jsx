// Application shell: language provider, motion + theme, smooth scroll, theme + events, header, sections, footer, debug panel.
// Everything shown comes from the validated runtime config (config/*.config.js).
import { h } from "./jsx.js";
import { H, Eb, Dr } from "../vendor/vendor.js";
import { LanguageProvider, useIsMobile } from "./i18n.js";
import { MotionContext } from "./motion.js";
import { useTheme } from "./useTheme.js";
import { registry } from "./registry.js";
import { resolveNavigation } from "../core/validate.mjs";
import { heroVideoFlags } from "../core/hero.mjs";
import { Header } from "../components/Header.jsx";
import { Footer } from "../components/Footer.jsx";
import { SectionRenderer } from "../components/SectionRenderer.jsx";
import { AdContext } from "../components/AdvertisementSlot.jsx";
import { AnnouncementBar } from "../components/AnnouncementBar.jsx";
import { ThemeSwitcher } from "../components/ThemeSwitcher.jsx";
import { MobileBackdrop } from "../components/MobileBackdrop.jsx";
import { debugEnabled, debug } from "../utils/debug.js";

const DebugPanel = H.lazy(() => import("../sections/extras.js").then((m) => ({ default: m.DebugPanel })));   // diagnostics UI: fetched only when debug is on
const easing = (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x));
const motionConfig = (respect) => ({ transformPagePoint: (p) => p, isStatic: false, reducedMotion: respect ? "user" : "never" }); // framer-motion honors prefers-reduced-motion (switchable in site.config.js -> motion)

function Shell({ runtime }) {
  const isMobile = useIsMobile();
  const device = isMobile ? "mobile" : "desktop";
  const theme = useTheme(runtime);
  const { site } = runtime;
  const showDebug = debugEnabled(site.debug);

  // Event can temporarily show/hide sections: { sections: { shop: true } }
  const sections = H.useMemo(() => {
    const ov = (theme.activeEvent && theme.activeEvent.sections) || {};
    return runtime.sections.map((s) => (typeof ov[s.id] === "boolean" ? { ...s, enabled: ov[s.id] } : s));
  }, [runtime, theme.activeEvent]);
  const enabled = sections.filter((s) => s.enabled);
  const visibleIds = H.useMemo(() => new Set(enabled.map((s) => s.id)), [sections]);
  const nav = H.useMemo(() => { const r = resolveNavigation(runtime.navigation, visibleIds, device, { promoVideo: heroVideoFlags(enabled) }); r.issues.forEach((i) => debug.add(i.level === "info" ? "info" : i.level, `nav:${i.id}`, i.message)); return r.items; }, [runtime, visibleIds, device]);

  // smooth scrolling (desktop only, off for reduced motion); lightbox pauses it via kuzy:scroll-lock events
  H.useEffect(() => {
    if (isMobile || theme.reduced || site.features.smoothScroll === false) return;
    const lenis = new Eb({ duration: 0.85, easing, orientation: "vertical", smoothWheel: true });
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    const stop = () => lenis.stop(), start = () => lenis.start();
    window.addEventListener("kuzy:scroll-lock", stop); window.addEventListener("kuzy:scroll-unlock", start);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("kuzy:scroll-lock", stop); window.removeEventListener("kuzy:scroll-unlock", start); lenis.destroy(); };
  }, [isMobile, theme.reduced, site.features.smoothScroll]);

  // optional safety net: reload when the layout flips between desktop and mobile
  const initialDevice = H.useRef(device);
  H.useEffect(() => { if (site.features.reloadOnLayoutChange && initialDevice.current !== device) location.reload(); }, [device]);

  const eventCampaigns = H.useMemo(() => new Set(runtime.events.map((e) => e.adCampaign).filter(Boolean)), [runtime]);
  const activeCampaigns = H.useMemo(() => new Set(theme.activeEvent && theme.activeEvent.adCampaign ? [theme.activeEvent.adCampaign] : []), [theme.activeEvent]);
  const adCtx = H.useMemo(() => ({ runtime, now: theme.now, device, visibleSectionIds: visibleIds, activeCampaigns, eventCampaigns }), [runtime, theme.now, device, visibleIds, activeCampaigns, eventCampaigns]);
  const adCount = (runtime.ads.items || []).filter((a) => a.enabled).length;

  const switcher = theme.allowUser && theme.options.length ? h(ThemeSwitcher, { themes: theme.options, current: theme.theme.name, onChange: theme.setUserTheme }) : null;
  const motionValue = H.useMemo(() => ({ scale: theme.theme.motion, reduced: theme.reduced }), [theme.theme.motion, theme.reduced]);
  return h(LanguageProvider, null,
    h(MotionContext.Provider, { value: motionValue },
    h(AdContext.Provider, { value: adCtx },
      h("div", { className: "relative min-h-screen overflow-x-hidden bg-black text-white" },
        isMobile ? h(MobileBackdrop, { image: (site.assets || {}).mobileBackground }) : null,
        h(Header, { items: nav, site, themeSwitcher: switcher }),
        h(AnnouncementBar, { event: theme.activeEvent }),
        h("main", { className: "relative z-[1]" }, h(SectionRenderer, { sections: enabled, registry, runtime, showDetails: showDebug })),
        h(Footer, { site }),
        showDebug ? h(H.Suspense, { fallback: null }, h(DebugPanel, { runtime, theme, sections, navItems: nav, device, adStats: `${adCount} enabled in config` })) : null))));
}

export function App({ runtime }) {
  const respect = !(runtime.site.motion && runtime.site.motion.respectReducedMotion === false);
  return h(Dr.Provider, { value: motionConfig(respect) }, h(Shell, { runtime }));
}
