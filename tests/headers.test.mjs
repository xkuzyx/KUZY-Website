import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url); const { csp, securityHeaders, headersFile } = require("../netlify/lib/headers.js");
const gates = require("../netlify/lib/gate.js");
test("CSP is strict: no inline/eval scripts, no framing, no plugins", () => {
  const c = csp(); const dir = (n) => c.split("; ").find((d) => d.startsWith(n + " ")) || "";
  assert.ok(!/unsafe-(inline|eval)/.test(dir("script-src"))); assert.match(dir("script-src"), /'self'/);
  assert.equal(dir("object-src"), "object-src 'none'"); assert.equal(dir("frame-ancestors"), "frame-ancestors 'none'"); assert.match(c, /base-uri 'self'/); assert.match(c, /upgrade-insecure-requests/);
  assert.ok(!/upgrade-insecure-requests/.test(csp({ local: true })));
});
test("production headers include HSTS; local ones do not; file is Netlify format", () => {
  assert.ok(securityHeaders()["Strict-Transport-Security"]); assert.equal(securityHeaders({ local: true })["Strict-Transport-Security"], undefined);
  const f = headersFile(); assert.match(f, /^\/\*\n  Content-Security-Policy: /); assert.match(f, /\/config\/\*\n  Cache-Control: no-cache/);
});
test("built index.html has no inline scripts (CSP-safe)", () => {
  const html = fs.readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
  const inline = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((m) => !/\bsrc=/.test(m[1]) && !/type=["']application\/(ld\+)?json/.test(m[1]) && m[2].trim());
  assert.equal(inline.length, 0);
  assert.equal(/\son[a-z]+=["']/i.test(html), false);
});
test("turnstile gate: missing token, failure, success, outage, daily cap", async () => {
  process.env.TURNSTILE_SECRET = "s"; process.env.CONTACT_DAILY_CAP = "2"; gates.resetDaily();
  const ok = async () => ({ json: async () => ({ success: true }) }), no = async () => ({ json: async () => ({ success: false }) }), down = async () => { throw new Error("net"); };
  assert.equal((await gates.gate({}, "1.1.1.1", { fetch: ok })).reason, "captcha");
  assert.equal((await gates.gate({ turnstile: "t" }, "1.1.1.1", { fetch: no })).reason, "captcha");
  assert.equal((await gates.gate({ turnstile: "t" }, "1.1.1.1", { fetch: down })).reason, "captcha_unavailable");
  assert.equal(await gates.gate({ turnstile: "t" }, "1.1.1.1", { fetch: ok }), null);
  gates.recordSent(); gates.recordSent(); assert.equal((await gates.gate({ turnstile: "t" }, "1.1.1.1", { fetch: ok })).reason, "daily_cap");
  delete process.env.TURNSTILE_SECRET; assert.equal((await gates.gate({}, "x")).reason, "daily_cap"); gates.resetDaily(); assert.equal(await gates.gate({}, "x"), null); delete process.env.CONTACT_DAILY_CAP;
});
