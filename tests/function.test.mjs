// Runs the real Netlify contact function with a stub mailer and stub Turnstile endpoint.
import test from "node:test"; import assert from "node:assert/strict"; import Module, { createRequire } from "node:module";
const require = createRequire(import.meta.url); const spam = require("../netlify/lib/spam.js"), gates = require("../netlify/lib/gate.js");
const sent = []; let mailFails = false; const origLoad = Module._load;
Module._load = function (req, ...a) { return req === "nodemailer" ? { createTransport: () => ({ sendMail: async (m) => { if (mailFails) throw Object.assign(new Error("auth"), { code: "EAUTH" }); sent.push(m); } }) } : origLoad.call(this, req, ...a); };
const { handler } = require("../netlify/functions/contact.js");
const G = { name: "Ann", email: "ann@example.com", message: "Hello there, lovely site", t: 8000, website_url: "" };
let n = 0; const call = async (b, ip = "10.0.0." + ++n, method = "POST") => { const r = await handler({ httpMethod: method, headers: { "x-nf-client-connection-ip": ip }, body: typeof b === "string" ? b : JSON.stringify(b) }); return { code: r.statusCode, ...JSON.parse(r.body), headers: r.headers }; };
const reset = () => { spam.reset(); gates.resetDaily(); sent.length = 0; mailFails = false; delete process.env.TURNSTILE_SECRET; delete process.env.CONTACT_DAILY_CAP; process.env.GMAIL_USER = "me@gmail.com"; process.env.GMAIL_APP_PASSWORD = "abcd efgh ijkl mnop"; delete process.env.CONTACT_WEBHOOK_URL; };

test("sends mail through Gmail with safe headers; reply-to is the visitor", async () => {
  reset(); const r = await call({ ...G, name: 'Eve"\r\nBcc: x@evil.com' }); assert.equal(r.code, 200); assert.equal(r.ok, true); assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "me@gmail.com"); assert.ok(!/[\r\n]/.test(sent[0].subject + sent[0].replyTo), "no header injection"); assert.match(sent[0].replyTo, /ann@example\.com/);
  assert.match(sent[0].html, /<p style="white-space:pre-wrap">Hello/);
});
test("HTML in the message is escaped in the mail body", async () => { reset(); await call({ ...G, message: "<script>alert(1)</script> hello there" }); assert.ok(!sent[0].html.includes("<script>")); assert.ok(sent[0].html.includes("&lt;script&gt;")); });
test("every refusal carries a visitor-readable message and the right status", async () => {
  reset();
  for (const [body, code, reason] of [[{ ...G, email: "bad" }, 400, "invalid"], [{ ...G, website_url: "x" }, 422, "spam"], [{ ...G, t: 100 }, 422, "too_fast"], [{ ...G, message: "http://a.co http://b.co http://c.co hi" }, 422, "links"], ["{not json", 400, "invalid"]]) {
    const r = await call(body); assert.equal(r.code, code, reason); assert.equal(r.reason, reason); assert.ok(r.message && r.message.length > 10, reason); }
  assert.equal((await call(G, "1.1.1.1", "GET")).code, 405); assert.equal(sent.length, 0);
});
test("rate limit (429 + Retry-After) and duplicate (409)", async () => {
  reset(); const ip = "9.9.9.9"; for (let i = 0; i < spam.RATE_MAX; i++) assert.equal((await call({ ...G, message: "message number " + i }, ip)).code, 200);
  const r = await call({ ...G, message: "yet another one" }, ip); assert.equal(r.code, 429); assert.ok(Number(r.headers["Retry-After"]) > 0);
  reset(); assert.equal((await call(G, "8.8.8.8")).code, 200); assert.equal((await call(G, "8.8.8.8")).reason, "duplicate");
});
test("Turnstile: required when secret set, verified server-side, outage fails closed", async () => {
  reset(); process.env.TURNSTILE_SECRET = "sekret"; const realFetch = globalThis.fetch; let seen = null;
  try {
    globalThis.fetch = async (url, o) => { seen = { url, body: String(o.body) }; return { json: async () => ({ success: /response=good/.test(String(o.body)) }) }; };
    assert.equal((await call(G)).reason, "captcha"); assert.equal(seen, null, "no network call without a token");
    assert.equal((await call({ ...G, turnstile: "bad" })).reason, "captcha"); assert.equal(sent.length, 0);
    const ok = await call({ ...G, turnstile: "good" }); assert.equal(ok.code, 200); assert.match(seen.url, /challenges\.cloudflare\.com\/turnstile\/v0\/siteverify/); assert.match(seen.body, /secret=sekret/);
    globalThis.fetch = async () => { throw new Error("down"); }; const out = await call({ ...G, message: "second message here", turnstile: "good" }); assert.equal(out.code, 503); assert.equal(out.reason, "captcha_unavailable"); assert.equal(sent.length, 1);
  } finally { globalThis.fetch = realFetch; }
});
test("daily cap blocks further sends with a message", async () => { reset(); process.env.CONTACT_DAILY_CAP = "2"; for (let i = 0; i < 2; i++) assert.equal((await call({ ...G, message: "cap message " + i })).code, 200); const r = await call({ ...G, message: "cap message 3" }); assert.equal(r.code, 429); assert.equal(r.reason, "daily_cap"); });
test("not configured -> 503 with message; delivery failure -> 502 with message and no allowance used", async () => {
  reset(); delete process.env.GMAIL_USER; const a = await call(G); assert.equal(a.code, 503); assert.match(a.message, /not set up/i);
  reset(); mailFails = true; const ip = "7.7.7.7"; const b = await call(G, ip); assert.equal(b.code, 502); assert.match(b.message, /mail server/i);
  mailFails = false; assert.equal((await call(G, ip)).code, 200, "failed delivery is not counted as a duplicate/rate hit");
});
