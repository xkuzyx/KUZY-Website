/* ==========================================================================
   THEMES  -  colors and look. Visitors pick one with the letter button in the header.
   Default theme: "kuzy" (KUZY signature). Every other theme is an option the visitor can switch to.

   TURN A THEME ON / OFF:  set  enabled: false  on its preset.
     - a disabled theme disappears from the picker and is never used as the default, scheduled
       or saved theme (a visitor who saved it earlier silently falls back to the default).
     - an event that names it explicitly in events.config.js can still use it.
   To hide the picker completely: site.config.js -> features.themeSwitcher = false.

   Every theme can set:
     label            name shown in the picker
     short            1-3 letters shown on the header button / in the picker (like the old "EN" / "RU" pill)
     enabled          false = switched off (see above)
     colors.text      main text/border tint  (white-ish; the whole UI is built from it)
     colors.base      darkest base color     (page base)
     colors.bgDeep    section background     (the solid dark panels)
     colors.accent / accent2   gradient accents (menu underline, buttons, highlights)
     colors.glow      soft colored light over the animated background
     colors.tint      (optional) color of nebulae / glows / card panels. Defaults to accent.
     effects.cosmosOpacity  0..1  strength of the animated space background
     effects.tintStrength   (optional) how strongly the tint colors the sections (original = 1, others default 2.2)
     motion           0..1  animation intensity: scales how far things slide and how big the pop is
                            (0 = fade only). Reduced-motion users get a calm fade-only mode automatically.
     fontFamily       optional CSS font-family string
   Missing values fall back to the "original" theme. An unknown theme name falls back too.
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.themes = {
  defaultTheme: "kuzy",
  allowUserSwitch: true,      // visitors may pick a theme (only if site.features.themeSwitcher is true)
  // Optional daily schedule. First matching window wins. Times are 24h HH:MM in the given time zone.
  schedule: [
    // { theme: "violet", from: "20:00", to: "06:00", timeZone: "UTC" }
  ],
  presets: {
    kuzy:      { label: "KUZY signature", short: "KZ", enabled: true,
      colors: { text: "#f4f1ff", base: "#05030a", bgDeep: "#0a0612", accent: "#b66bff", accent2: "#38e8ff", glow: "rgba(182,107,255,0.16)" },
      effects: { cosmosOpacity: 1 }, motion: 1 },
    original:  { label: "Original dark", short: "OG", enabled: true,
      colors: { text: "#ffffff", base: "#000000", bgDeep: "#050505", accent: "#65f6d1", accent2: "#ff6b4a", glow: "rgba(255,255,255,0.00)", tint: "#ffffff" },
      effects: { cosmosOpacity: 1, tintStrength: 1 }, motion: 1 },
    monochrome:{ label: "Monochrome", short: "MN", enabled: false,
      colors: { text: "#ededed", base: "#000000", bgDeep: "#0b0b0b", accent: "#ffffff", accent2: "#8a8a8a", glow: "rgba(255,255,255,0.05)", tint: "#ffffff" },
      effects: { cosmosOpacity: 0.8, tintStrength: 1 }, motion: 0.8 },
    electric:  { label: "Electric blue", short: "EB", enabled: true,
      colors: { text: "#eaf4ff", base: "#00040d", bgDeep: "#020b1c", accent: "#2f8bff", accent2: "#00e5ff", glow: "rgba(47,139,255,0.18)" },
      effects: { cosmosOpacity: 1 }, motion: 1 },
    violet:    { label: "Violet cinematic", short: "VC", enabled: true,
      colors: { text: "#f6efff", base: "#050109", bgDeep: "#0c0416", accent: "#9b5cff", accent2: "#ff5ccf", glow: "rgba(155,92,255,0.20)" },
      effects: { cosmosOpacity: 1 }, motion: 0.9 },
    event:     { label: "Custom event (edit me)", short: "EV", enabled: false,   // event-only theme: used by the example Halloween event
      colors: { text: "#fff6e5", base: "#0a0500", bgDeep: "#140a02", accent: "#ff9a2f", accent2: "#ffd45c", glow: "rgba(255,154,47,0.18)" },
      effects: { cosmosOpacity: 1 }, motion: 1 }
  }
};
