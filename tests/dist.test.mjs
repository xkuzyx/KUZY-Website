// Checks the built dist/ folder (run `npm run build` first). Ensures the static deploy is complete, fast, and leaks nothing private.
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import zlib from "node:zlib"; import { fileURLToPath } from "node:url";
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const has = (p) => fs.existsSync(path.join(dist, p));
const read = (p) => fs.readFileSync(path.join(dist, p), "utf8");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dist).map((f) => path.relative(dist, f).split(path.sep).join("/"));
const html = read("index.html");
const refs = (s) => [...html.matchAll(s)].map((m) => m[1]);

test("index.html: ONE stylesheet, all scripts non-blocking, ONE module entry (preloaded)", () => {
  const css = refs(/<link\b[^>]*rel="stylesheet"[^>]*href="\.\/([^"?#]+)/g), scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1]);
  assert.equal(css.length, 1); assert.match(css[0], /^assets\/site\.[0-9a-f]{8}\.css$/);
  assert.equal(scripts.length, 3, "theme script + deferred boot script + module entry only");
  assert.ok(scripts.every((a) => /\bdefer\b/.test(a) || /type="module"/.test(a)), "no parser-blocking scripts");
  const themeTag = scripts.find((a) => /src="\.\/assets\/theme\.[0-9a-f]{8}\.js"/.test(a)); assert.ok(themeTag && /\bdefer\b/.test(themeTag), "theme/config boot is deferred");
  const themeFile = fs.readdirSync(path.join(dist, "assets")).find((f) => /^theme\./.test(f)); assert.ok(fs.statSync(path.join(dist, "assets", themeFile)).size < 8 * 1024, "theme script must stay small");
  assert.ok(scripts.some((a) => /\bdefer\b/.test(a) && /src="\.\/assets\/boot\.[0-9a-f]{8}\.js"/.test(a) && !/type=/.test(a)), "classic deferred boot script (runs before the module)");
  const entry = scripts.find((a) => /type="module"/.test(a) && /src="\.\/assets\/app\.[A-Z0-9]{8}\.js"/.test(a)); assert.ok(entry, "module entry");
  const entryUrl = entry.match(/src="([^"]+)"/)[1]; assert.ok(html.includes(`<link rel="modulepreload" href="${entryUrl}"`), "entry module is preloaded (scanner does not fetch module scripts early)");
  assert.ok(html.indexOf(`href="${entryUrl}"`) < html.indexOf("<script"), "preloads come before the first script");
  assert.ok(![...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=\"[^\"]*(?:\.config\.js|theme-boot|contact-client)/g)].length, "no separate config/boot scripts");
});
test("dist has everything the page references", () => {
  for (const m of html.matchAll(/(?:src|href)="\.\/([^"?#]+)/g)) assert.ok(has(m[1]), "missing in dist: " + m[1]);
  for (const p of ["poster.jpg", "site-state.json", "_redirects", "_headers", "favicon.svg"]) assert.ok(has(p), p);
});
test("every hashed asset path named inside the HTML/CSS/JS exists in dist", () => {
  const texts = files.filter((f) => /\.(js|css|html)$/.test(f)).map((f) => [f, read(f)]);
  let n = 0;
  for (const [f, t] of texts) for (const m of t.matchAll(/(?:\.\/|\/|(?<![\w./-]))(assets\/(?:media|fonts)\/[\w.-]+\.[a-z0-9]+)/g)) { n++; assert.ok(has(m[1]), `${f} points to ${m[1]} which is not in dist`); }
  assert.ok(n > 8, "expected several fingerprinted references, found " + n);
});
test("no un-hashed image/video path is left dangling in the config bundle", () => {
  const boot = read(files.find((f) => /^assets\/boot\./.test(f)));
  const root = path.join(dist, "..");     // a path that is missing in dist but EXISTS in the project was lost by the build; one missing in both is a config issue the validator reports
  for (const m of boot.matchAll(/["'`]\.?\/?([\w\/-]+\.(?:webp|png|jpe?g|gif|svg|mp4|avif))["'`]/g)) assert.ok(has(m[1]) || !fs.existsSync(path.join(root, m[1])), "build lost a file the config points to: " + m[1]);
});
test("boot bundle evaluates to the same config the modular files define", () => {
  const box = { window: {} }; vm.createContext(box);
  const boot = read(files.find((f) => /^assets\/boot\./.test(f)).replace(/^/, "")), cfgOnly = boot.split(";\n").filter((p) => !/document\./.test(p)).join(";\n");
  vm.runInContext(cfgOnly, box, { timeout: 2000 });
  const c = box.window.SITE_CONFIG; assert.ok(c && c.site && Array.isArray(c.sections) && c.themes && c.links && c.translations, "SITE_CONFIG keys");
  for (const k of ["avatar", "headerLogo", "heroLogo", "heroPoster"]) assert.ok(has(String(c.site.assets[k]).replace(/^\.\//, "")), "site.assets." + k);
});
test("dist head tags are generated from config", () => {
  assert.match(html, /og:title/);
  const m = /og:image" content="([^"]+)"/.exec(html); assert.ok(m, "og:image"); if (/^https:\/\//.test(m[1])) assert.ok(/^https:\/\/[^/]+\/poster\.jpg$/.test(m[1]), "og:image absolute: " + m[1]);
  assert.ok(/<title>[^<]+<\/title>/.test(html));
});
test("favicons: square PNGs (1:1) are linked and present; only 3 icon requests (svg + 48px + apple-touch)", () => {
  assert.ok((html.match(/<link rel="(?:icon|apple-touch-icon)"/g) || []).length <= 3, "too many icon links: each one is an extra request");
  for (const [f, n] of [["favicon-48.png", 48], ["favicon-192.png", 192], ["favicon.png", 512]]) {
    if (f === "favicon.png") { assert.ok(fs.existsSync(path.join(dist, f)), f + " shipped"); continue; }
    assert.ok(html.includes(f), f + " linked"); const b = fs.readFileSync(path.join(dist, f));
    assert.equal(b.readUInt32BE(16), n); assert.equal(b.readUInt32BE(20), n); }       // PNG IHDR width/height
});
test("email shield: no plain address anywhere in the published files (when shieldEmail is on)", () => {
  const boot = read(files.find((f) => /^assets\/boot\./.test(f)));
  if (/shieldEmail:\s*(false|!1|0)/.test(boot)) return;
  assert.ok(/emailEnc:/.test(boot), "emailEnc present");
  for (const f of files.filter((x) => /\.(js|css|html|json|txt)$/.test(x))) assert.ok(!/[\w.+-]+@(gmail|outlook|hotmail|yahoo|proton)[\w.]*\.[a-z]{2,}/i.test(read(f)), "plain email in " + f);
});
test("dist contains no private/dev files, no source maps, no original-size assets", () => {
  for (const p of ["server.js", "site-meta.js", "build.mjs", "package.json", "src", "tests", "data", "node_modules", "netlify", "scripts", ".github", "README.md", "netlify.toml", "package-lock.json", "config", "_originals", "fonts"]) assert.ok(!has(p), "leaked: " + p);
  const bad = files.filter((f) => /(^|\/)_[^/]+\.(mjs|cjs|js)$|\.map$|(^|\/)\.[^/]+$|\.ttf$|payments\.approved/.test(f)); assert.deepEqual(bad, []);
});
test("_redirects maps API paths and short links", () => {
  const r = read("_redirects");
  assert.match(r, /\/api\/site-state\s+\/site-state\.json\s+200/); assert.match(r, /\/api\/contact\s+\/\.netlify\/functions\/contact\s+200/); assert.match(r, /^\/discord\s+https:\/\/\S+\s+302$/m);
});
test("security headers + long cache for fingerprinted files, revalidation for the page", () => {
  const h = read("_headers");
  for (const k of ["Content-Security-Policy", "Strict-Transport-Security", "Permissions-Policy", "X-Frame-Options: DENY", "Cross-Origin-Opener-Policy", "X-Content-Type-Options: nosniff", "script-src-attr 'none'"]) assert.ok(h.includes(k), "missing header " + k);
  assert.match(h, /\/assets\/\*\n\s+Cache-Control: public, max-age=31536000, immutable/); assert.match(h, /\/index\.html\n\s+Cache-Control: no-cache/);
  assert.ok(files.filter((f) => /^assets\//.test(f) && /\.(js|css|woff2|webp|svg|mp4|png|jpe?g)$/.test(f)).every((f) => /\.[0-9a-zA-Z]{8,10}\.[a-z0-9]+$/.test(f)), "every file under assets/ carries a content hash (immutable caching is only safe then)");
});
test("performance budget: images <= 250 KB, fonts are woff2, first-load JS stays small", () => {
  for (const f of files.filter((x) => /\.(webp|png|jpe?g|gif|avif|svg)$/i.test(x))) assert.ok(fs.statSync(path.join(dist, f)).size <= 250 * 1024, `${f} is over the 250 KB image budget (compress it)`);
  assert.ok(files.filter((f) => /\.woff2$/.test(f)).length >= 12 && !files.some((f) => /\.(ttf|otf|woff)$/.test(f)), "fonts must be woff2");
  const first = [refs(/<script\b[^>]*src="\.\/([^"]+)/g), refs(/<link rel="modulepreload" href="\.\/([^"]+)/g)].flat();
  const gz = first.reduce((a, f) => a + zlib.gzipSync(fs.readFileSync(path.join(dist, f)), { level: 9 }).length, 0);
  assert.ok(gz <= 190 * 1024, `first-load JS is ${(gz / 1024).toFixed(0)} KB gzipped (budget 190 KB). Did a big library or section sneak into the first download?`);
  assert.ok(!first.some((f) => /c-extras/.test(f)), "rarely used sections must stay an on-demand chunk");
  assert.ok(files.some((f) => /^assets\/c-extras\./.test(f)), "on-demand chunk exists");
});
