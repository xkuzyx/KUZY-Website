// Build script:  node build.mjs [--watch]
//  1. bundles src/main.jsx  -> assets/app.js   (minified, single file: used by server.js / local testing)
//  2. concatenates src/styles/{themes,motion,components}.css -> assets/site-extras.css
//  3. dist/ (the real deployable site) is then OPTIMIZED: see optimizeDist() below. The source tree stays modular
//     (config/*.config.js, src/**, fonts/, ...); dist/ gets few, small, long-cached files instead:
//        theme.<hash>.js  tiny DEFERRED script: theme presets + theme-boot (keeps HTML parsing unblocked)
//        boot.<hash>.js   all config files + theme-boot + contact-client, minified, `defer` (never blocks the parser)
//        site.<hash>.css  fonts.css + Tailwind css + site-extras.css, minified, ONE request (was 3)
//        app.<hash>.js    + c-*.<hash>.js   ES-module bundle split into chunks; sections load on demand
//        assets/fonts/*.woff2, assets/media/*.<hash>.*   content-hashed, cached for a year (immutable)
import { build, context, transform } from "esbuild";
import vm from "node:vm";
import { createRequire } from "node:module";
import { runValidate } from "./scripts/validate.mjs";
import fs from "node:fs"; import crypto from "node:crypto"; import path from "node:path"; import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const root = path.dirname(fileURLToPath(import.meta.url));   // (not URL.pathname: that keeps %20 for folders with spaces)
const watch = process.argv.includes("--watch");
const hashOf = (f) => crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
const stamp = () => {                       // cache-busting: index.html points at ?v=<hash of the built file>
  const html = path.join(root, "index.html"); let t = fs.readFileSync(html, "utf8");
  t = t.replace(/app\.js\?v=[\w]+/, "app.js?v=" + hashOf(path.join(root, "assets/app.js")))
       .replace(/contact-client\.js\?v=[\w]+/, "contact-client.js?v=" + hashOf(path.join(root, "assets/contact-client.js")))
       .replace(/site-extras\.css\?v=[\w]+/, "site-extras.css?v=" + hashOf(path.join(root, "assets/site-extras.css")));
  fs.writeFileSync(html, t);
};
const css = () => {
  const dir = path.join(root, "src/styles");
  const files = ["themes.css", "motion.css", "components.css"];
  fs.writeFileSync(path.join(root, "assets/site-extras.css"), files.map((f) => `/* ${f} */\n` + fs.readFileSync(path.join(dir, f), "utf8")).join("\n"));
};
// ---- dist/ : the complete, self-contained site for static hosts (Netlify etc.) -------------------
// Copies everything visitors need; never copies source, tests, data, server or notes.
const SKIP_TOP = new Set(["node_modules", "src", "tests", "data", "dist", "netlify", "scripts", "_originals", ".git", ".github"]);
const SKIP_FILE = /^(server\.js|site-meta\.js|package(-lock)?\.json|netlify\.toml|_.*|.*\.(mjs|cjs|map|md)|\..*)$/i;   // also: any temp/helper script (_x.mjs), source maps, notes
// Fails the build if anything private or temporary ended up in dist/ (it is published to the internet as-is).
const FORBIDDEN = [/(^|\/)_[^/]*\.(mjs|cjs|js|ts)$/i, /\.map$/i, /(^|\/)(src|tests|data|scripts|netlify|node_modules|_originals|\.git|\.github)(\/|$)/i,
  /(^|\/)(package(-lock)?\.json|server\.js|build\.mjs|site-meta\.js|netlify\.toml|payments\.approved\.txt)$/i, /(^|\/)\.[^/]+$/, /\.md$/i];
function verifyDist(dist) {
  const bad = [], walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name), rel = path.relative(dist, f).split(path.sep).join("/");
    if (FORBIDDEN.some((re) => re.test(rel))) bad.push(rel); if (e.isDirectory()) walk(f); } };
  walk(dist);
  if (bad.length) { console.error("BUILD FAILED: private/temporary files would be published:\n  " + bad.join("\n  ")); process.exit(1); }
}

// ---- dist/ optimization ----------------------------------------------------------------------------------------------
const IMG_EXT = /\.(webp|avif|png|jpe?g|gif|svg|mp4|webm)$/i;
const STABLE = /^(favicon|apple-touch-icon|poster\.jpg$)/i;           // keep their URLs: favicons and the og:image (crawlers cache by URL)
const NO_HASH_DIRS = new Set(["assets", "fonts", "Free-SFX", "KUZY-CC", "downloads"]);   // user-facing downloads keep their names
const sha = (buf, n = 8) => crypto.createHash("sha1").update(buf).digest("hex").slice(0, n);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const posix = (p) => p.split(path.sep).join("/");
const refRe = (rel) => new RegExp("(?<![\\w./-])((?:\\.{1,2}/|/)?)" + esc(rel) + "(?![\\w.-])", "g");
const rewriteRefs = (text, map) => { for (const [rel, to] of map) text = text.replace(refRe(rel), (m, pre) => pre + to); return text; };

/** Every image/video of the site -> its content-hashed name (so it can be cached for a year and still update instantly). */
function mediaMap() {
  const map = new Map();
  const scan = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name), rel = posix(path.relative(root, f));
    if (e.isDirectory()) { if (!(dir === root && (SKIP_TOP.has(e.name) || NO_HASH_DIRS.has(e.name))) && !e.name.startsWith(".")) scan(f); continue; }
    if (!IMG_EXT.test(e.name) || STABLE.test(e.name) || e.name.startsWith(".")) continue;
    const ext = path.extname(e.name), stem = rel.slice(0, -ext.length).replace(/\//g, "-");
    map.set(rel, `assets/media/${stem}.${sha(fs.readFileSync(f))}${ext.toLowerCase()}`);
  } };
  scan(root); return map;
}

async function optimizeDist(dist) {
  const read = (p) => fs.readFileSync(p, "utf8"), out = (rel, data) => { const f = path.join(dist, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
  const srcHtml = read(path.join(root, "index.html"));
  const media = mediaMap();

  // 1. boot.js = every <script src="./config/*.js"> + theme-boot + contact-client from index.html (same order), minified
  const bootList = [...srcHtml.matchAll(/<script\b[^>]*\bsrc="\.\/((?:config\/[^"?#]+\.js)|(?:assets\/(?:theme-boot|contact-client)\.js))(?:\?[^"]*)?"[^>]*>\s*<\/script>/g)].map((m) => m[1]);
  const min = async (code, loader) => (await transform(code, { loader, minify: true, legalComments: "none", target: "es2020" })).code;
  const cfgParts = [], parts = [];
  for (const rel of bootList) {
    let code = read(path.join(root, rel)); if (rel === "config/links.config.js") code = require(path.join(root, "netlify/lib/shield.js")).shieldLinksConfig(code);   // email shield
    const m = await min(rewriteRefs(code, media), "js"); parts.push(m); if (rel.startsWith("config/")) cfgParts.push(m);
  }
  const boot = parts.join(";\n");
  let cfg = {}; try { const box = { window: {} }; vm.createContext(box); vm.runInContext(cfgParts.join(";\n"), box, { timeout: 1000 }); cfg = box.window.SITE_CONFIG || {}; } catch {}

  // 1b. theme.js = the ONLY blocking script: just the theme presets + theme-boot (a few KB) so the saved theme's colors are on <html> before first paint.
  //     Everything else (all config + contact-client = boot.js) is `defer`: it downloads in parallel and runs before the module app, but never blocks the parser.
  const themeBoot = bootList.includes("assets/theme-boot.js") ? await min(read(path.join(root, "assets/theme-boot.js")), "js") : "";
  const themeJs = themeBoot ? `window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.themes=${JSON.stringify(cfg.themes || {})};window.SITE_CONFIG.site=window.SITE_CONFIG.site||{features:${JSON.stringify((cfg.site && cfg.site.features) || {})}};${themeBoot}` : "";

  // 2. site.css = fonts.css + Tailwind css + site-extras.css (same order as the <link> tags), minified; woff2 files are hashed
  const sheets = [...srcHtml.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="\.\/([^"?#]+\.css)(?:\?[^"]*)?"[^>]*>/g)].map((m) => m[1]);
  const fontFiles = {};
  let css = sheets.map((rel) => { let c = read(path.join(root, rel)); const base = path.dirname(rel);
    if (path.basename(rel) === "fonts.css") c = c.replace(/url\(\s*['"]?([^)'"]+\.woff2)['"]?\s*\)/g, (m, f) => { const buf = fs.readFileSync(path.join(root, base, f)), hn = f.replace(/\.woff2$/, "." + sha(buf) + ".woff2"); fontFiles[hn] = buf; return `url(fonts/${hn})`; });
    return c; }).join("\n");
  css = rewriteRefs(await min(css, "css"), media);
  for (const [n, buf] of Object.entries(fontFiles)) out("assets/fonts/" + n, buf);

  // 3. app: ES modules + code splitting (hero + React + animation in the first chunks; each section type on demand)
  const plug = { name: "fingerprint-assets", setup(b) { b.onLoad({ filter: /[\\/]src[\\/].*\.(jsx?|mjs)$/ }, (a) => { if (/[\\/]vendor[\\/]/.test(a.path)) return null; const t = read(a.path), r = rewriteRefs(t, media); return r === t ? null : { contents: r, loader: /x$/.test(a.path) ? "jsx" : "js" }; }); } };
  const res = await build({ absWorkingDir: root, entryPoints: ["src/main.jsx"], bundle: true, minify: true, format: "esm", splitting: true, target: "es2020", jsxFactory: "h", jsxFragment: "Fragment",
    outdir: path.join(dist, "assets"), entryNames: "app.[hash]", chunkNames: "c-[name].[hash]", metafile: true, legalComments: "none", logLevel: "warning", plugins: [plug] });
  const outs = res.metafile.outputs, entryKey = Object.keys(outs).find((k) => outs[k].entryPoint === "src/main.jsx");
  const preloadJs = outs[entryKey].imports.filter((i) => i.kind === "import-statement").map((i) => "./" + posix(path.relative(dist, path.join(root, i.path))));

  // 3b. remove the development copies that the optimized files replace
  for (const p of ["config", "fonts"]) fs.rmSync(path.join(dist, p), { recursive: true, force: true });
  for (const f of fs.readdirSync(path.join(dist, "assets"))) if (/^(app\.js|contact-client\.js|theme-boot\.js|site-extras\.css|index-[^/]*\.css)$/.test(f)) fs.rmSync(path.join(dist, "assets", f), { force: true });

  // 4. final names: boot/css are hashed from their final content; media files are copied under their hashed names
  const bootName = `assets/boot.${sha(boot)}.js`, cssName = `assets/site.${sha(css)}.css`, themeName = `assets/theme.${sha(themeJs)}.js`; out(bootName, boot); out(cssName, css); if (themeJs) out(themeName, themeJs);
  const texts = [boot, css, read(path.join(dist, "index.html")), ...walk(path.join(dist, "assets")).filter((f) => f.endsWith(".js")).map(read)];
  for (const [rel, to] of media) {
    const src = path.join(root, rel); if (!fs.existsSync(src)) continue;
    fs.mkdirSync(path.dirname(path.join(dist, to)), { recursive: true }); fs.copyFileSync(src, path.join(dist, to));
    const stillUsedAsIs = texts.some((t) => refRe(rel).test(t));      // dynamic path somewhere: keep the original name working too
    if (!stillUsedAsIs) fs.rmSync(path.join(dist, rel), { force: true });
    else console.log(`WARN  ${rel} is referenced by an un-rewritable path; its original name was kept in dist/`);
  }

  // 5. index.html: one stylesheet, one tiny blocking script (config), module app + preloads for what the first screen needs
  let html = read(path.join(dist, "index.html"));
  html = html.replace(/\s*<link\b[^>]*\brel="stylesheet"[^>]*>/g, "").replace(/\s*<script\b[^>]*\bsrc="[^"]*"[^>]*>\s*<\/script>/g, "").replace(/\s*<!--\s*Configuration \(plain scripts[^>]*-->/g, "");
  const A = cfg.site && cfg.site.assets || {}, heroOn = (cfg.sections || []).some((x) => x.type === "hero" && x.enabled !== false);
  const entryRel = posix(path.relative(dist, path.join(root, entryKey)));
  const heroCfg = (cfg.sections || []).find((x) => x.type === "hero" && x.enabled !== false), hc = (heroCfg && heroCfg.content) || {}, offV = (v) => v === false || v === 0 || v === "false" || v === "off";
  const deskVideo = !offV(hc.promoVideo) && !offV(hc.promoVideoDesktop);      // same rule as src/core/hero.mjs
  const mapped = (v) => { const r = String(v || "").replace(/^\.?\//, ""); return /^assets\/media\//.test(r) ? "./" + r : ""; };      // config values were already rewritten to the hashed names
  // Keep the stylesheet render-blocking to avoid an unstyled flash. All scripts are deferred/module scripts so network latency
  // cannot pause HTML parsing; the theme boot remains before the app entry in document order.
  const fontTag = (n, low) => { const f = Object.keys(fontFiles).find((x) => x.startsWith(n + ".")); return f ? `<link rel="preload" as="font" type="font/woff2" href="./assets/fonts/${f}" crossorigin${low ? ' fetchpriority="low"' : ""} />` : ""; };
  const tags = [
    `<link rel="stylesheet" href="./${cssName}" />`,
    // the entry module is preloaded too: the preload scanner does NOT fetch <script type="module"> early, so without this it was only requested after the blocking scripts had finished
    // (kept BEFORE the first <script>: tests/dist.test.mjs enforces it)
    `<link rel="modulepreload" href="./${entryRel}" />`,
    ...preloadJs.map((u) => `<link rel="modulepreload" href="${u}" />`),
    themeJs ? `<script defer src="./${themeName}"></script>` : "",
    ...PRELOAD_FONTS.map((n) => fontTag(n, false)),
    // hero logo: when a small phone copy is configured, preload with the SAME srcset/sizes as the <img> (src/app/runtimeConfig.js: logoSet) so the browser fetches the one file it will actually use
    heroOn && mapped(A.heroLogo) ? (mapped(A.heroLogoSmall) && +A.heroLogoSmallWidth > 0 && +A.heroLogoWidth > 0
      ? `<link rel="preload" as="image" href="${mapped(A.heroLogo)}" imagesrcset="${mapped(A.heroLogoSmall)} ${+A.heroLogoSmallWidth}w, ${mapped(A.heroLogo)} ${+A.heroLogoWidth}w" imagesizes="clamp(255px, 41.5vw, 421px)" fetchpriority="high" />`
      : `<link rel="preload" as="image" href="${mapped(A.heroLogo)}" fetchpriority="high" />`) : "",
    // desktop only (mobile has no promo video): the video poster is the largest paint, so fetch it before React even starts
    heroOn && deskVideo && mapped(A.heroPoster) ? `<link rel="preload" as="image" href="${mapped(A.heroPoster)}" media="(min-width: 768px) and (pointer: fine)" fetchpriority="high" />` : "",
    // used by the first screen but only discovered once React has rendered: start them early at LOW priority so they use idle time and never delay the JavaScript
    ...PRELOAD_FONTS_LOW.map((n) => fontTag(n, true)),
    ...[A.headerLogo, A.avatar].map((v) => mapped(v) ? `<link rel="preload" as="image" href="${mapped(v)}" fetchpriority="low" />` : ""),
    `<script defer src="./${bootName}"></script>`,
    `<script type="module" src="./${entryRel}"></script>`].filter(Boolean);
  html = html.replace(/\s*<\/head>/, "\n    " + tags.join("\n    ") + "\n  </head>");
  out("index.html", html);

  return { bootName, cssName };
}
const PRELOAD_FONTS_LOW = ["space-grotesk-400-latin", "space-grotesk-600-latin", "manrope-500-latin", "manrope-600-latin", "ibm-plex-mono-400-latin"];   // first-screen text fonts (found by watching what a fresh load requests)
const PRELOAD_FONTS = ["manrope-400-latin"];     // fonts needed by the first screen (preloaded so they download in parallel with the JavaScript)

/** Size report + budget: heavy files are listed so a new 3 MB photo cannot slip in unnoticed. */
function reportDist(dist) {
  const rows = walk(dist).map((f) => [posix(path.relative(dist, f)), fs.statSync(f).size]), kb = (n) => (n / 1024).toFixed(1) + " KB";
  const total = rows.reduce((a, r) => a + r[1], 0);
  const heavy = rows.filter(([n, s]) => s > 250 * 1024 && /\.(webp|avif|png|jpe?g|gif|svg)$/i.test(n));
  console.log(`dist size: ${(total / 1048576).toFixed(2)} MB in ${rows.length} files`);
  heavy.forEach(([n, s]) => console.log(`WARN  ${n} is ${kb(s)} - over the 250 KB image budget. Compress it (see CHANGELOG, "Image workflow").`));
  const jsKB = rows.filter(([n]) => /^assets\/(app|boot)\./.test(n)).reduce((a, r) => a + r[1], 0);
  console.log(`first-load JS (boot + app entry, before gzip): ${kb(jsKB)}`);
}

async function makeDist() {
  const dist = path.join(root, "dist");
  fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist, { recursive: true });
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (e.isDirectory() ? SKIP_TOP.has(e.name) || e.name.startsWith(".") : SKIP_FILE.test(e.name)) continue;
    fs.cpSync(path.join(root, e.name), path.join(dist, e.name), { recursive: true, filter: (src) => !path.basename(src).startsWith(".") && path.basename(src) !== "payments.approved.txt" });   // never copy dotfiles or the approval fingerprint
  }
  const { siteMetaHtml, applyMeta } = require(path.join(root, "site-meta.js"));       // social/title tags baked in (no server needed)
  const idx = path.join(dist, "index.html"); fs.writeFileSync(idx, applyMeta(fs.readFileSync(idx, "utf8"), siteMetaHtml(root)));
  // static equivalents of server.js features
  const data = (f) => { try { return JSON.parse(fs.readFileSync(path.join(root, "data", f), "utf8")); } catch { return null; } };
  fs.writeFileSync(path.join(dist, "site-state.json"), JSON.stringify(data("site-state.json") || {}));
  const red = data("redirects.json") || {};
  const rules = Object.entries(red).filter(([k, v]) => k.startsWith("/") && /^https?:\/\//i.test(v) && !/\s/.test(k + v)).map(([k, v]) => `${k}  ${v}  302`);
  fs.writeFileSync(path.join(dist, "_redirects"), [...rules, "/api/site-state  /site-state.json  200", "/api/contact  /.netlify/functions/contact  200", ""].join("\n"));
  fs.writeFileSync(path.join(dist, "_headers"), require(path.join(root, "netlify/lib/headers.js")).headersFile());   // CSP + HSTS + ... (one definition, also used by server.js)
  const lc = path.join(dist, "config/links.config.js");                              // email shield (see netlify/lib/shield.js)
  if (fs.existsSync(lc)) fs.writeFileSync(lc, require(path.join(root, "netlify/lib/shield.js")).shieldLinksConfig(fs.readFileSync(lc, "utf8")));
  await optimizeDist(dist);
  verifyDist(dist); reportDist(dist);
  console.log("dist ok -> dist/ (" + fs.readdirSync(dist).length + " entries)");
}
const opts = { entryPoints: [path.join(root, "src/main.jsx")], bundle: true, minify: true, format: "iife", target: "es2020",
  jsxFactory: "h", jsxFragment: "Fragment", outfile: path.join(root, "assets/app.js"), logLevel: "info", legalComments: "none" };
if (!watch) {                                   // gate: bad links, missing files or tampered payment settings stop the build
  const v = runValidate(); v.issues.filter((i) => i.level !== "info").forEach((i) => console.log(`${i.level === "error" ? "ERROR" : "WARN "}  ${i.id}  ${i.message}`));
  if (v.errors.length) { console.error(`\nBUILD FAILED: ${v.errors.length} validation error(s). Fix them (or run: npm run payments:approve for payment-config changes).`); process.exit(1); }
}
css();
if (watch) { const ctx = await context(opts); await ctx.watch(); console.log("watching src/ ..."); }
else { await build(opts); stamp(); console.log("build ok -> assets/app.js, assets/site-extras.css"); await makeDist(); }
