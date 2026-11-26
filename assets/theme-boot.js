/* Applies the chosen theme's colors BEFORE the app loads, so the page never flashes the wrong colors.
   (The app re-applies the same theme, plus events/schedules, as soon as it starts. Same rules as src/core/theme.mjs.) */
(function () {
  try {
    var cfg = (window.SITE_CONFIG || {}).themes || {}, presets = cfg.presets || {}, site = (window.SITE_CONFIG || {}).site || {};
    var ok = function (n) { return n && presets[n] && presets[n].enabled !== false; };
    var saved = null; try { saved = localStorage.getItem("kz-theme"); } catch (e) {}
    var allow = (site.features || {}).themeSwitcher !== false && cfg.allowUserSwitch !== false;
    var first = Object.keys(presets).filter(ok)[0];
    var name = (allow && ok(saved) && saved) || (ok(cfg.defaultTheme) && cfg.defaultTheme) || first || "original";
    var p = presets[name] || presets.original; if (!p) return;
    var c = p.colors || {}, base = (presets.original || {}).colors || {};
    var pick = function (k, d) { return c[k] || base[k] || d; };
    var isBase = name === "original" || !presets[name];
    var tint = c.tint || (isBase ? (base.tint || "#ffffff") : pick("accent", "#65f6d1"));
    var fx = p.effects || {};
    var strength = typeof fx.tintStrength === "number" ? fx.tintStrength : (isBase ? 1 : 2.2);
    var r = document.documentElement.style;
    r.setProperty("--color-white", pick("text", "#ffffff")); r.setProperty("--color-black", pick("base", "#000000"));
    r.setProperty("--kz-bg-deep", pick("bgDeep", "#050505")); r.setProperty("--kz-accent", pick("accent", "#65f6d1"));
    r.setProperty("--kz-accent-2", pick("accent2", "#ff6b4a")); r.setProperty("--kz-glow", pick("glow", "rgba(255,255,255,0)"));
    r.setProperty("--kz-tint", tint); r.setProperty("--kz-tint-strength", String(strength));
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", pick("base", "#000000"));
    document.documentElement.dataset.theme = name;
  } catch (e) { /* the app applies the theme itself */ }
})();
