import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { runValidate, approvePayments, fingerprint, combinedHash } from "../scripts/validate.mjs";

// Builds a tiny throwaway project so the real validator runs against controlled config.
function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "kz-")); fs.mkdirSync(path.join(root, "config"));
  const base = { "config/sections.config.js": 'window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.sections=[{id:"hero",type:"hero",enabled:true}];',
    "config/navigation.config.js": 'window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.navigation=[];',
    "config/links.config.js": 'window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.links={email:"a@b.co"};',
    "config/allowlist.config.js": "window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.allowlist={};",
    "config/payments.config.js": "window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.payments={methods:[],proof:{}};",
    "config/products.config.js": "window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.products=[];",
    "config/resources.config.js": "window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.resources=[];", ...files };
  for (const [f, c] of Object.entries(base)) { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), c); }
  return root;
}
const W = (k, v) => `window.SITE_CONFIG=window.SITE_CONFIG||{};window.SITE_CONFIG.${k}=${JSON.stringify(v)};`;
const errs = (root) => runValidate(root).errors.map((e) => e.id + ": " + e.message);

test("clean project passes once approved; unapproved or edited payment config fails", () => {
  const root = project({}); assert.ok(errs(root).some((e) => e.startsWith("payments-guard")));
  approvePayments(root); assert.deepEqual(errs(root), []);
  fs.appendFileSync(path.join(root, "config/payments.config.js"), "\n// tampered"); assert.ok(errs(root).some((e) => e.startsWith("payments-guard")));
  approvePayments(root); assert.deepEqual(errs(root), []);
  assert.equal(fingerprint(root).split("\n").filter(Boolean).length, 3);
});
test("missing local download file, off-allowlist host and placeholders are errors", () => {
  const root = project({ "config/resources.config.js": W("resources", [
    { id: "a", enabled: true, title: "A", file: "./nope/a.zip" },
    { id: "b", enabled: true, title: "B", sources: [{ id: "x", type: "drive", url: "https://evil.com/f" }, { id: "y", type: "telegram", url: "https://t.me/yourbot?start=1" }] },
    { id: "c", enabled: false, title: "C", file: "./also/missing.zip" }]) });
  approvePayments(root); const e = errs(root).join("\n");
  assert.match(e, /a\/main: file not found/); assert.match(e, /b\/x: .*not in config\/allowlist/); assert.match(e, /b\/y: placeholder/); assert.doesNotMatch(e, /\bc\b/);
});
test("existing file passes; enabled product without usable checkout, placeholder account and bad link are errors", () => {
  const root = project({ "x.zip": "z", "config/resources.config.js": W("resources", [{ id: "a", enabled: true, title: "A", file: "./x.zip" }]),
    "config/payments.config.js": W("payments", { methods: [{ id: "ep", label: "E", accountTitle: "YOUR NAME", accountNumber: "03XX-XXXXXXX" }], proof: {} }),
    "config/products.config.js": W("products", [{ id: "p1", enabled: true, title: "P", checkoutOptions: [{ id: "m", type: "manual", methods: ["ep"] }, { id: "h", type: "hosted", url: "https://evil.com/x" }] }, { id: "p2", enabled: true, title: "Q" }]) });
  approvePayments(root); const e = errs(root).join("\n");
  assert.doesNotMatch(e, /a\/main/); assert.match(e, /payments\/ep: .*placeholder/); assert.match(e, /p1\/h: .*not in config\/allowlist/); assert.match(e, /p2: enabled product has no usable checkout/);
});
test("duplicate ids and syntax errors are reported", () => {
  const root = project({ "config/resources.config.js": W("resources", [{ id: "a", enabled: true, file: "./x" }, { id: "a", enabled: true, file: "./y" }]) }); approvePayments(root);
  assert.match(errs(root).join("\n"), /duplicate resources id/);
  fs.writeFileSync(path.join(root, "config/links.config.js"), "window.SITE_CONFIG.links = {"); assert.match(errs(root).join("\n"), /syntax error/);
});
test("the real project config validates (launch gate)", () => { const r = runValidate(); assert.deepEqual(r.errors.map((e) => e.id + ": " + e.message), []); });
test("approval can come from the PAYMENTS_FINGERPRINT env var when the approval file is missing", () => {
  const root = project({}); const run = (env) => runValidate(root, env).errors.filter((e) => e.id === "payments-guard").map((e) => e.message);
  const miss = run({}); assert.equal(miss.length, 1); assert.match(miss[0], /missing/); assert.ok(miss[0].includes(combinedHash(root)), "message shows the hash to paste");
  assert.deepEqual(run({ PAYMENTS_FINGERPRINT: combinedHash(root) }), []); assert.match(run({ PAYMENTS_FINGERPRINT: "0".repeat(64) })[0], /do not match/);
  fs.appendFileSync(path.join(root, "config/products.config.js"), "\n// edit"); assert.match(run({ PAYMENTS_FINGERPRINT: "0".repeat(64) })[0], /do not match/);
});
