// Helpers to read configuration registered by config/*.config.js on window.SITE_CONFIG.
export function getConfig(key) {
  try { return (window.SITE_CONFIG || {})[key]; } catch { return undefined; }
}
/** Site asset path from site.config.js -> assets.<key>, with a built-in fallback. */
export function siteAsset(key, fallback) {
  const a = (getConfig("site") || {}).assets || {};
  return typeof a[key] === "string" && a[key] ? a[key] : fallback;
}
/** Responsive props for the logo <img>: phones get the small copy (assets.heroLogoSmall) via srcset, big screens the full one.
 *  `sizes` = the width the hero logo is drawn at (height clamp(92px,15vw,152px) x the logo's 2.77 ratio); build.mjs puts the SAME srcset/sizes on the <link rel="preload"> so the preloaded file is the one the <img> picks. */
export const LOGO_SIZES = "clamp(255px, 41.5vw, 421px)";
export function logoSet() {
  const a = (getConfig("site") || {}).assets || {}, small = typeof a.heroLogoSmall === "string" && a.heroLogoSmall, big = typeof a.heroLogo === "string" && a.heroLogo || "./logo.webp";
  return small && +a.heroLogoSmallWidth > 0 && +a.heroLogoWidth > 0 ? { srcSet: `${small} ${+a.heroLogoSmallWidth}w, ${big} ${+a.heroLogoWidth}w`, sizes: LOGO_SIZES } : {};
}
const SHIELD_KEY = "q7#vK-shield";   // must match netlify/lib/shield.js
function decodeEmail(enc) {
  try { const raw = atob(enc); let o = ""; for (let i = 0; i < raw.length; i++) o += String.fromCharCode(raw.charCodeAt(i) ^ SHIELD_KEY.charCodeAt(i % SHIELD_KEY.length)); return o; } catch { return ""; }
}
export const siteEmail = (fallback) => { const l = getConfig("links") || {}; return l.email || (l.emailEnc ? decodeEmail(l.emailEnc) : "") || fallback; };
export function photosFromConfig(defaults) {
  const p = (getConfig("mylife") || {}).photos;
  return Array.isArray(p) && p.length && p.every((x) => x && typeof x.src === "string") ? p : defaults;
}
export function featuredCard() {
  const f = (getConfig("links") || {}).featured || {};
  return { title: f.title || "Featured", subtitle: f.subtitle || "", url: f.url || "#" };
}
