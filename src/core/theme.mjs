// Pure theme logic: choose a theme, merge overrides, and turn it into CSS variables.
import { resolveActiveEvent, resolveScheduledTheme } from "./events.mjs";

export const FALLBACK_THEME = "original";
// Last-resort colors: used when a preset is missing or has an invalid value, so no CSS variable is ever undefined.
export const DEFAULT_COLORS = { text: "#ffffff", base: "#000000", bgDeep: "#050505", accent: "#65f6d1", accent2: "#ff6b4a", glow: "rgba(255,255,255,0)", tint: "#ffffff" };

const HEX_OR_CSS_COLOR = /^(#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\))$/i;
export const isColor = (v) => typeof v === "string" && HEX_OR_CSS_COLOR.test(v.trim());

/** A preset is "enabled" unless it says enabled:false. Disabled presets are hidden from the visitor picker and are
 *  never chosen as the default / scheduled / saved theme. (An event that names one explicitly may still use it.) */
export const isEnabled = (preset) => !!preset && preset.enabled !== false;

/** Two-letter badge text for a preset (shown on the header button, like the old "EN"/"RU" pill). */
export function shortCode(id, preset) {
  const s = preset && typeof preset.short === "string" ? preset.short.trim() : "";
  if (s) return s.slice(0, 3).toUpperCase();
  const words = String((preset && preset.label) || id).replace(/[^A-Za-z0-9 ]+/g, " ").trim().split(/\s+/).filter(Boolean);
  return ((words.length > 1 ? words[0][0] + words[1][0] : (words[0] || id).slice(0, 2)) || "T").toUpperCase();
}

/** The themes a visitor may choose: enabled presets, in config order. */
export function pickableThemes(themesConfig) {
  return Object.entries((themesConfig && themesConfig.presets) || {}).filter(([, p]) => isEnabled(p))
    .map(([id, p]) => ({ id, label: p.label || id, short: shortCode(id, p), colors: p.colors || {} }));
}

/** Merge: original <- chosen preset <- event color overrides. Invalid colors are dropped. */
export function buildTheme(themesConfig, name, colorOverrides) {
  const presets = (themesConfig && themesConfig.presets) || {};
  const base = presets[FALLBACK_THEME] || { colors: {}, effects: {}, motion: 1 };
  const chosen = presets[name] || base;
  const colors = {};
  for (const src of [DEFAULT_COLORS, base.colors, chosen.colors, colorOverrides]) {
    for (const [k, v] of Object.entries(src || {})) if (isColor(v)) colors[k] = v.trim();
  }
  // tint (nebula / glow color) follows the accent unless the preset sets its own
  if (!(chosen.colors && isColor(chosen.colors.tint)) && !(colorOverrides && isColor(colorOverrides.tint)) && presets[name] && name !== FALLBACK_THEME) colors.tint = colors.accent;
  const motionRaw = chosen.motion ?? base.motion ?? 1;
  const fx = chosen.effects || {}, bfx = base.effects || {};
  const cosmosRaw = fx.cosmosOpacity ?? bfx.cosmosOpacity ?? 1;
  const strengthRaw = fx.tintStrength ?? (name === FALLBACK_THEME || !presets[name] ? bfx.tintStrength : undefined) ?? (name === FALLBACK_THEME || !presets[name] ? 1 : 2.2);
  const clamp01 = (n) => (typeof n === "number" && isFinite(n) ? Math.max(0, Math.min(1, n)) : 1);
  const strength = typeof strengthRaw === "number" && isFinite(strengthRaw) ? Math.max(0, Math.min(4, strengthRaw)) : 1;
  return { name: presets[name] ? name : FALLBACK_THEME, label: chosen.label || name, short: shortCode(presets[name] ? name : FALLBACK_THEME, chosen), colors,
    motion: clamp01(motionRaw), cosmosOpacity: clamp01(cosmosRaw), tintStrength: strength, fontFamily: chosen.fontFamily || "" };
}

/** CSS custom properties for a built theme. --color-white/--color-black re-tint the whole compiled UI. */
export function themeToCssVars(theme, reducedMotion = false) {
  const c = theme.colors;
  const vars = {
    "--color-white": c.text, "--color-black": c.base,
    "--kz-bg-deep": c.bgDeep, "--kz-accent": c.accent, "--kz-accent-2": c.accent2, "--kz-glow": c.glow, "--kz-tint": c.tint,
    "--kz-tint-strength": String(theme.tintStrength),
    "--kz-cosmos-opacity": String(theme.cosmosOpacity), "--kz-motion": String(reducedMotion ? 0 : theme.motion)
  };
  if (theme.fontFamily) vars["--kz-font-family"] = theme.fontFamily;
  return vars;
}

/**
 * Decide the theme for this moment.
 * Order of authority:  visitor's saved choice (if allowed)  >  active event (forceTheme beats the visitor)
 *                      >  daily schedule  >  defaultTheme  >  first enabled preset  >  "original".
 * Disabled presets (enabled:false) are skipped everywhere except when an event names one explicitly.
 */
export function decideTheme({ themesConfig, events, now = Date.now(), userTheme = null, previewEventId = null, allowUserSwitch = true }) {
  const presets = (themesConfig && themesConfig.presets) || {};
  const ok = (n) => !!n && isEnabled(presets[n]);
  const { active } = resolveActiveEvent(events, now, previewEventId);
  const scheduled = resolveScheduledTheme(themesConfig && themesConfig.schedule, now);
  const firstEnabled = Object.keys(presets).find(ok);
  const normal = [scheduled, themesConfig && themesConfig.defaultTheme].find(ok) || firstEnabled || FALLBACK_THEME;
  let name = normal, source = ok(scheduled) ? "schedule" : "default", colors = null;
  if (active && (active.theme || active.colors)) {
    if (active.theme && presets[active.theme]) name = active.theme;
    colors = active.colors || null; source = `event:${active.id}`;
  }
  const userOk = allowUserSwitch && ok(userTheme);
  if (userOk && !(active && active.forceTheme)) { name = userTheme; source = "user"; colors = null; }
  return { activeEvent: active, theme: buildTheme(themesConfig, name, colors), source };
}
