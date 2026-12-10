// Launch validator.  node scripts/validate.mjs            -> checks every config file, exits 1 on any ERROR
//                    node scripts/validate.mjs --approve-payments  -> records the payments/products/allowlist fingerprint
// Runs automatically before every build (npm run build), so a bad link, missing file or tampered payment config can never go live.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
import { validateAll, SECTION_TYPES } from "../src/core/validate.mjs";
import { normalizeSources, normalizeTutorial } from "../src/core/sources.mjs";
import { normalizeCheckout, normalizePayments } from "../src/core/checkout.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, "..");
export const GUARDED = ["config/payments.config.js", "config/products.config.js", "config/allowlist.config.js"];
const SHA_FILE = "config/payments.approved.txt";   // NOT a dotfile: uploads/zip tools often drop hidden files
const PLACEHOLDER = /your ?name|yourbot|yourname|X{4,}|\b0?3XX|PK00 MUCB 0000|01XXX/i;

export function loadConfig(root = ROOT) {
  const dir = path.join(root, "config"), sandbox = { window: {} }; vm.createContext(sandbox);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".config.js")).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sandbox, { filename: f });
  return sandbox.window.SITE_CONFIG || {};
}
const norm = (t) => t.replace(/\r\n/g, "\n").trimEnd();
export function fingerprint(root = ROOT) {
  return GUARDED.map((f) => `${crypto.createHash("sha256").update(norm(fs.readFileSync(path.join(root, f), "utf8"))).digest("hex")}  ${f}`).join("\n") + "\n";
}
/** One short hash of the three guarded files. Can be pasted into the Netlify env var PAYMENTS_FINGERPRINT instead of using the file. */
export const combinedHash = (root = ROOT) => crypto.createHash("sha256").update(fingerprint(root)).digest("hex");
export function approvePayments(root = ROOT) {
  fs.writeFileSync(path.join(root, SHA_FILE), "# Fingerprint of payment-related config. Update with: npm run payments:approve\n" + fingerprint(root));
}

export function runValidate(root = ROOT, env = process.env) {
  const issues = [], add = (level, id, message) => issues.push({ level, id, message });
  const exists = (href) => { const rel = String(href).split(/[?#]/)[0]; try { return fs.existsSync(path.join(root, decodeURI(rel.replace(/^\/+/, "")))); } catch { return false; } };
  let cfg; try { cfg = loadConfig(root); } catch (e) { add("error", "config", `a config file has a syntax error: ${e.message}`); return finish(issues); }
  const raw = { sections: cfg.sections, navigation: cfg.navigation, themes: cfg.themes || { presets: {} }, events: cfg.events || [], advertisements: cfg.advertisements || { items: [] }, resources: cfg.resources || [], products: cfg.products || [] };

  // 1. structure: sections, navigation, themes, events, ads, duplicate ids
  const v = validateAll(raw, SECTION_TYPES); v.issues.forEach((i) => add(i.level === "info" ? "info" : i.level, i.id, i.message));
  const on = new Set(v.sections.filter((s) => s.enabled).map((s) => s.id));

  // 2. downloads
  (cfg.resources || []).forEach((r) => {
    if (!r || r.enabled === false || !r.id) return;
    const { sources, issues: si } = normalizeSources(r, cfg.allowlist, cfg.downloadChooser); si.forEach((i) => add(i.level, i.id, i.message));
    if (!sources.length && !si.some((i) => i.level === "error")) add("error", r.id, "enabled resource has no download source (add file, url or sources)");
    sources.forEach((s) => { if (s.local && !exists(s.href)) add("error", `${r.id}/${s.id}`, `file not found: ${s.href}`);
      if (PLACEHOLDER.test(s.href)) add("error", `${r.id}/${s.id}`, `placeholder address still in place: ${s.href}`); });
    if (r.thumbnail && !/^https?:/i.test(r.thumbnail) && !exists(r.thumbnail)) add("warn", r.id, `thumbnail not found: ${r.thumbnail}`);
    const tu = normalizeTutorial(r, cfg.allowlist, cfg.tutorialButton); if (tu.issue) add("warn", `${r.id}/tutorial`, tu.issue);   // a bad tutorial link only keeps the button disabled; it never fails the build
  });

  // 3. payments + shop
  const pay = normalizePayments(cfg.payments, cfg.allowlist); pay.issues.forEach((i) => add(i.level, i.id, i.message));
  pay.methods.forEach((m) => { if (PLACEHOLDER.test(m.accountNumber + " " + m.accountTitle)) add("error", `payments/${m.id}`, "enabled payment method still has placeholder account details");
    if (m.qr && !exists(m.qr)) add("error", `payments/${m.id}`, `QR image not found: ${m.qr}`); });
  (cfg.products || []).forEach((p) => {
    if (!p || p.enabled === false || !p.id) return;
    const { options, issues: oi } = normalizeCheckout(p, cfg.payments, cfg.allowlist); oi.forEach((i) => add(i.level, i.id, i.message));
    if (!options.length) add("error", p.id, "enabled product has no usable checkout option (visitors would see Unavailable)");
    options.forEach((o) => { if (o.href && PLACEHOLDER.test(o.href)) add("error", `${p.id}/${o.id}`, `placeholder address still in place: ${o.href}`); });
    if (p.thumbnail && !/^https?:/i.test(p.thumbnail) && !exists(p.thumbnail)) add("warn", p.id, `thumbnail not found: ${p.thumbnail}`);
  });

  // 4. site assets and photos
  const a = (cfg.site && cfg.site.assets) || {};
  for (const k of ["heroVideo", "heroPoster", "heroLogo", "heroLogoSmall"]) if (typeof a[k] === "string" && a[k] && !/^https?:/i.test(a[k]) && !exists(a[k])) add("warn", `site.assets.${k}`, `file not found: ${a[k]}`);
  if (on.has("mylife")) ((cfg.mylife && cfg.mylife.photos) || []).forEach((ph, i) => { if (ph && typeof ph.src === "string" && !/^https?:/i.test(ph.src) && !exists(ph.src)) add("warn", `mylife.photos[${i}]`, `photo not found: ${ph.src}`); });
  ((cfg.advertisements && cfg.advertisements.items) || []).forEach((ad) => { if (ad && ad.enabled !== false && typeof ad.image === "string" && ad.image && !/^https?:/i.test(ad.image) && !exists(ad.image)) add("warn", ad.id, `ad image not found: ${ad.image}`); });
  if (!(cfg.links && cfg.links.email)) add("warn", "links.email", "no contact email set");
  for (const f of [cfg.site && cfg.site.favicon, cfg.site && cfg.site.faviconPng && cfg.site.faviconPng.replace(/\.png$/i, "-48.png"), cfg.site && cfg.site.faviconPng && cfg.site.faviconPng.replace(/\.png$/i, "-192.png"), cfg.site && cfg.site.faviconPng].filter(Boolean)) if (!exists(f)) add("warn", "site.favicon", `file not found: ${f}`);

  // 5. tamper guard: the approved fingerprint comes from the Netlify env var PAYMENTS_FINGERPRINT (if set) or from config/payments.approved.txt
  const shaPath = path.join(root, SHA_FILE), envHash = (env.PAYMENTS_FINGERPRINT || "").trim().toLowerCase(), now = combinedHash(root);
  const how = `If YOU changed them: run  npm run payments:approve  (then upload the new config/payments.approved.txt), or set the Netlify environment variable PAYMENTS_FINGERPRINT = ${now}`;
  if (envHash) { if (envHash !== now) add("error", "payments-guard", `payments.config.js / products.config.js / allowlist.config.js do not match the approved PAYMENTS_FINGERPRINT. ${how}. If you did NOT change them, someone altered your payment settings - check your upload/Git history and account security.`); }
  else if (!fs.existsSync(shaPath)) add("error", "payments-guard", `${SHA_FILE} is missing (it may have been dropped by your upload tool). ${how}`);
  else {
    const have = fs.readFileSync(shaPath, "utf8").split("\n").filter((l) => l && !l.startsWith("#")).join("\n") + "\n";
    if (have !== fingerprint(root)) add("error", "payments-guard", `payments.config.js / products.config.js / allowlist.config.js changed since the last approval. ${how}. If you did NOT change them, someone altered your payment settings - check your upload/Git history and account security.`);
  }
  return finish(issues);
}
function finish(issues) { return { issues, errors: issues.filter((i) => i.level === "error"), warnings: issues.filter((i) => i.level === "warn") }; }

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--approve-payments")) {
    const r = runValidate(); const blocking = r.errors.filter((e) => e.id !== "payments-guard");
    if (blocking.length) { blocking.forEach((e) => console.error(`ERROR  ${e.id}  ${e.message}`)); console.error("\nFix the errors above first, then run payments:approve again."); process.exit(1); }
    approvePayments(); console.log("payments approved: config/payments.approved.txt updated"); process.exit(0);
  }
  const r = runValidate();
  r.issues.filter((i) => i.level !== "info").forEach((i) => console.log(`${i.level === "error" ? "ERROR" : "WARN "}  ${i.id}  ${i.message}`));
  console.log(`validate: ${r.errors.length} error(s), ${r.warnings.length} warning(s)`);
  process.exit(r.errors.length ? 1 : 0);
}
