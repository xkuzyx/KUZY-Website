import test from "node:test"; import assert from "node:assert/strict"; import { createRequire } from "node:module";
const spam = createRequire(import.meta.url)("../netlify/lib/spam.js");
const good = { name: "Ann", email: "ann@example.com", message: "Hello, I would like to work with you." };
const fresh = (x = {}) => ({ ...good, t: 9000, website_url: "", ...x });
test("valid message passes", () => { spam.reset(); const v = spam.validate(fresh()); assert.equal(spam.check(v.rec, fresh(), "1.1.1.1"), null); });
test("validation errors carry messages", () => { for (const bad of [{ name: "" }, { email: "x" }, { message: "hi" }]) { const v = spam.validate(fresh(bad)); assert.equal(v.error.status, 400); assert.ok(v.error.message); } });
test("honeypot / too fast / missing t / links are blocked with a message", () => {
  spam.reset(); const r = spam.validate(fresh()).rec;
  for (const [extra, reason] of [[{ website_url: "http://x" }, "spam"], [{ t: 500 }, "too_fast"], [{ t: undefined }, "spam"]]) { const f = spam.check(r, fresh(extra), "2.2.2.2"); assert.equal(f.reason, reason); assert.equal(f.status, 422); assert.ok(f.message); }
  const l = { ...r, message: "see http://a.com http://b.com http://c.com" }; assert.equal(spam.check(l, fresh(), "2.2.2.2").reason, "links");
});
test("rate limit and duplicates, only counted after delivery", () => {
  spam.reset(); const ip = "3.3.3.3";
  for (let i = 0; i < spam.RATE_MAX; i++) { const r = { ...good, message: "message number " + i }; assert.equal(spam.check(r, fresh(), ip), null); spam.record(r, ip); }
  const f = spam.check({ ...good, message: "one more message" }, fresh(), ip); assert.equal(f.status, 429); assert.ok(f.retryAfter > 0);
  spam.reset(); spam.record(good, ip); assert.equal(spam.check(good, fresh(), ip).reason, "duplicate");
  spam.reset(); assert.equal(spam.check(good, fresh(), ip), null); assert.equal(spam.check(good, fresh(), ip), null); // not recorded => not counted
});
