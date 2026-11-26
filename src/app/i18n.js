// Language + device hooks used by every section.
//  - useLanguage():  { language, t }   (English only; t = merged translations)
//  - useIsMobile():  true on narrow/touch devices (the site has separate desktop and mobile layouts)
// Text comes from src/content/defaultTranslations.js, overridden by config/translations.config.js (no rebuild needed).
// The site is English-only on purpose: there is no language switch and nothing is stored for language.
import { H, v } from "../vendor/vendor.js";
import { defaultTranslations } from "../content/defaultTranslations.js";
import { getConfig } from "./runtimeConfig.js";

const LANGUAGE = "EN";
export const MOBILE_QUERY = "(max-width: 767px), (pointer: coarse)";

// Bio paragraphs -> t.bioParagraphs (what the page renders).
//  - If config sets  bio  (a string, or an array of strings) it REPLACES the whole bio; bioP1..bioP4 are ignored.
//    In a string, a blank line starts a new paragraph.
//  - Otherwise bioP1..bioP4 are used, and empty ones are skipped (no blank gaps).
export function withBio(t) {
  const clean = (list) => list.map((x) => (typeof x === "string" ? x.trim() : "")).filter(Boolean);
  const has = (v) => (Array.isArray(v) ? v.some((x) => typeof x === "string" && x.trim()) : typeof v === "string" && v.trim() !== "");
  const paras = has(t.bio) ? clean(Array.isArray(t.bio) ? t.bio : t.bio.split(/\n\s*\n/)) : clean([t.bioP1, t.bioP2, t.bioP3, t.bioP4]);
  return { ...t, bioParagraphs: paras };
}

function mergedTranslations() {
  const overrides = (getConfig("translations") || {})[LANGUAGE] || {};
  return withBio({ ...defaultTranslations[LANGUAGE], ...overrides });
}

const LanguageContext = H.createContext(undefined);

export const Nb = ({ children }) => {
  const value = H.useMemo(() => ({ language: LANGUAGE, t: mergedTranslations() }), []);
  return v.jsx(LanguageContext.Provider, { value, children });
};

export const Ha = () => {
  const ctx = H.useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
};

const readIsMobile = () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(MOBILE_QUERY).matches;

export const da = () => {
  const [isMobile, setIsMobile] = H.useState(readIsMobile);
  H.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener ? mq.addEventListener("change", update) : mq.addListener(update);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", update) : mq.removeListener(update));
  }, []);
  return isMobile;
};
/** Lets a section replace some text keys (e.g. a title from sections.config.js) for everything inside it. */
export const TextOverride = ({ overrides, children }) => {
  const outer = H.useContext(LanguageContext);
  const clean = Object.fromEntries(Object.entries(overrides || {}).filter(([, value]) => (typeof value === "string" && value) || (Array.isArray(value) && value.length)));
  const value = H.useMemo(() => ({ ...outer, t: withBio({ ...outer.t, ...clean }) }), [outer, JSON.stringify(clean)]);
  return v.jsx(LanguageContext.Provider, { value, children });
};
export { Ha as useLanguage, da as useIsMobile, Nb as LanguageProvider };
