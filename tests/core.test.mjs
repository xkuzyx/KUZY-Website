import test from "node:test"; import assert from "node:assert/strict";
import { safeUrl } from "../src/core/ads.mjs"; import { checkUrl, mergeAllow } from "../src/core/links.mjs";
import { normalizeSources, chooserSettings } from "../src/core/sources.mjs"; import { normalizeCheckout, normalizePayments } from "../src/core/checkout.mjs";
import { heroVideoVisible, heroVideoFlags } from "../src/core/hero.mjs"; import { resolveNavigation } from "../src/core/validate.mjs";

test("safeUrl blocks protocol-relative, backslash, control-char and script URLs", () => {
  for (const bad of ["//evil.com/x", "/\\evil.com", "\\\\evil.com", "/\t/evil.com", "/\n/evil.com", "javascript:alert(1)", "data:text/html,x", "ftp://x.com/a", "https://exa mple.com\u0001"]) assert.equal(safeUrl(bad), "", JSON.stringify(bad));
  for (const ok of ["./a.zip", "../a.zip", "/a.zip", "#x", "https://example.com/a?b=1", "http://example.com"]) assert.equal(safeUrl(ok), ok);
});
test("checkUrl: https + allowlist for external, local only for downloads", () => {
  const a = mergeAllow({});
  assert.ok(checkUrl("https://t.me/bot?start=x", "download:telegram", a).ok);
  assert.ok(checkUrl("https://sub.gumroad.com/l/x", "checkout", a).ok);
  assert.ok(checkUrl("./x.zip", "download:direct", a).local);
  assert.equal(checkUrl("./x.zip", "download:telegram", a).ok, false);
  assert.equal(checkUrl("./x", "checkout", a).ok, false);
  assert.equal(checkUrl("http://t.me/x", "download:telegram", a).ok, false);
  assert.equal(checkUrl("https://t.me.evil.com/x", "download:telegram", a).ok, false);
  assert.equal(checkUrl("https://evilt.me/x", "download:telegram", a).ok, false);
  assert.equal(checkUrl("https://user:pw@t.me/x", "download:telegram", a).ok, false);
  assert.ok(checkUrl("mailto:me@x.com", "proof", a).ok); assert.equal(checkUrl("mailto:me@x.com", "checkout", a).ok, false);
  assert.ok(checkUrl("https://cdn.kuzyfx.com/a.zip", "download:direct", mergeAllow({ download: { direct: ["cdn.kuzyfx.com"] } })).ok);
});
test("sources: legacy file/url, multi sources, filtering and issues", () => {
  assert.deepEqual(normalizeSources({ id: "a", file: "./x.zip" }).sources.map((s) => [s.type, s.local]), [["direct", true]]);
  const leg = normalizeSources({ id: "a", url: "https://example.org/p" }); assert.equal(leg.sources[0].legacy, true); assert.equal(leg.issues[0].level, "warn");
  assert.equal(normalizeSources({ id: "a", url: "javascript:alert(1)" }).sources.length, 0);
  const r = normalizeSources({ id: "p", sources: [
    { id: "d", type: "direct", file: "./a.zip", note: "fast" }, { id: "t", type: "telegram", url: "https://t.me/b?start=1", label: "Bot" },
    { id: "off", type: "drive", url: "https://drive.google.com/x", enabled: false }, { id: "bad", type: "drive", url: "https://evil.com/x" },
    { id: "d", type: "mirror", url: "https://mega.nz/x" }, { id: "x y", type: "direct", file: "./b" }, { id: "z", type: "ftp", url: "x" }] });
  assert.deepEqual(r.sources.map((s) => s.id), ["d", "t"]); assert.equal(r.sources[0].label, "Direct download"); assert.equal(r.sources[1].label, "Bot");
  assert.equal(r.issues.length, 4); assert.ok(r.issues.every((i) => i.level === "error" && i.id.startsWith("p/")));
  assert.equal(normalizeSources({ id: "p", sources: [] }).sources.length, 0);
});
test("checkout + payments: options, legacy, manual methods, proof links", () => {
  const pay = { methods: [{ id: "ep", label: "Easypaisa", accountTitle: "A B", accountNumber: "0300" }, { id: "off", enabled: false, accountTitle: "x", accountNumber: "1" },
    { id: "bad", accountTitle: "", accountNumber: "1" }, { id: "q", accountTitle: "T", accountNumber: "2", qr: "https://evil.com/q.png" }], proof: { telegram: "https://t.me/kuzy", whatsapp: "https://evil.com/x", email: "me@x.com" } };
  const p = normalizePayments(pay); assert.deepEqual(p.methods.map((m) => m.id), ["ep", "q"]); assert.equal(p.methods[1].qr, ""); assert.deepEqual(p.proof.map((x) => x.id), ["telegram", "email"]);
  assert.deepEqual(normalizeCheckout({ id: "x", checkoutUrl: "https://gumroad.com/l/a" }, pay).options.map((o) => [o.type, o.legacy]), [["hosted", undefined]]);
  assert.equal(normalizeCheckout({ id: "x", checkoutUrl: "javascript:alert(1)" }, pay).options.length, 0);
  const r = normalizeCheckout({ id: "x", checkoutOptions: [
    { id: "card", type: "hosted", label: "Card / PayPal", url: "https://polar.sh/x" }, { id: "evil", type: "hosted", url: "https://evil.com" },
    { id: "local", type: "manual", methods: ["ep", "nope"] }, { id: "none", type: "manual", methods: ["nope"] }, { id: "o", enabled: false, type: "hosted", url: "https://gumroad.com/x" }] }, pay);
  assert.deepEqual(r.options.map((o) => o.id), ["card", "local"]); assert.equal(r.options[1].methods[0].id, "ep"); assert.equal(r.options[1].proof.length, 2);
  assert.equal(r.issues.filter((i) => i.level === "error").length, 2);
});
test("hero video flags and nav hiding", () => {
  assert.equal(heroVideoVisible(undefined, false), true); assert.equal(heroVideoVisible({ promoVideo: false }, false), false);
  assert.equal(heroVideoVisible({ promoVideoMobile: false }, true), false); assert.equal(heroVideoVisible({ promoVideoMobile: false }, false), true);
  assert.equal(heroVideoVisible({ promoVideoDesktop: false }, false), false); assert.equal(heroVideoVisible({ promoVideoDesktop: false }, true), true);
  assert.equal(heroVideoVisible({ promoVideo: "false" }, false), false); assert.equal(heroVideoVisible({ promoVideo: false, promoVideoDesktop: true }, false), false);
  const f = heroVideoFlags([{ type: "hero", enabled: true, content: { promoVideoMobile: false } }]); assert.deepEqual(f, { desktop: true, mobile: false });
  const nav = [{ id: "promo", section: "hero", needs: "promoVideo" }, { id: "home", section: "hero" }], ids = new Set(["hero"]);
  assert.equal(resolveNavigation(nav, ids, "mobile", { promoVideo: f }).items.length, 1); assert.equal(resolveNavigation(nav, ids, "desktop", { promoVideo: f }).items.length, 2);
});

test("downloads format: one block per way, per-card links, on/off flags, typos, empty links", () => {
  const item = { id: "c", instructions: "Step 1\nStep 2", downloads: {
    direct: { enabled: true, url: "./a.zip", note: "Fastest" }, telegram: { enabled: true, url: "https://t.me/b?start=c", label: "Bot (fast)" },
    drive: { enabled: false, url: "https://drive.google.com/x" }, telgram: { url: "https://t.me/oops" }, mirror: { enabled: true, url: "" } } };
  const r = normalizeSources(item);
  assert.deepEqual(r.sources.map((x) => [x.id, x.type, x.label, x.note]), [["direct", "direct", "Direct download", "Fastest"], ["telegram", "telegram", "Bot (fast)", ""]]);
  assert.deepEqual(r.issues.map((i) => i.level + ":" + i.id.split("/")[1]), ["warn:telgram", "error:mirror"]);
  assert.equal(r.settings.instructions, "Step 1\nStep 2");
  // two cards, different links
  const a = normalizeSources({ id: "a", downloads: { telegram: { url: "https://t.me/bot?start=a" } } }), b = normalizeSources({ id: "b", downloads: { telegram: { url: "https://t.me/bot?start=b" } } });
  assert.notEqual(a.sources[0].href, b.sources[0].href);
  assert.equal(normalizeSources({ id: "n", downloads: { direct: { file: "./a.zip", note: "x".repeat(400) } } }).sources[0].note.length, 300);
  assert.equal(normalizeSources({ id: "e", downloads: { direct: { enabled: false, url: "" }, drive: { enabled: false } } }).issues.length, 0);
});
test("chooser settings: order, labels, hidden types, always, per-card overrides", () => {
  const g = { order: ["drive", "telegram", "bogus", "drive"], labels: { telegram: "Bot", drive: "Drive" }, types: { telegram: false }, always: true, title: "Get it", subtitle: "Pick one" };
  const s = chooserSettings(g, {}); assert.deepEqual(s.order, ["drive", "telegram", "direct", "mirror"]); assert.equal(s.always, true); assert.equal(s.types.telegram, false); assert.equal(s.types.drive, true); assert.equal(s.title, "Get it");
  assert.equal(chooserSettings(g, { chooser: { always: false, title: "Mine" } }).always, false); assert.equal(chooserSettings(g, { chooser: { title: "Mine" } }).title, "Mine");
  assert.equal(chooserSettings({}, { chooser: { always: true } }).always, true); assert.equal(chooserSettings(undefined, undefined).always, false);
  const item = { id: "x", downloads: { direct: { file: "./a.zip" }, telegram: { url: "https://t.me/b" }, drive: { url: "https://drive.google.com/d" } } };
  assert.deepEqual(normalizeSources(item, undefined, g).sources.map((x) => [x.type, x.label]), [["drive", "Drive"], ["direct", "Direct download"]]);   // order + labels applied, telegram hidden globally
});

import { normalizeTutorial } from "../src/core/sources.mjs";
test("normalizeTutorial: YouTube link -> ready; empty -> hidden; bad host -> hidden + issue", () => {
  const ok = normalizeTutorial({ tutorial: "https://youtu.be/abc123" }, {}, {});
  assert.equal(ok.state, "ready"); assert.equal(ok.href, "https://youtu.be/abc123");
  assert.equal(normalizeTutorial({ tutorial: { url: "https://www.youtube.com/watch?v=abc" } }, {}, {}).state, "ready");
  assert.equal(normalizeTutorial({}, {}, {}).state, "hidden");
  assert.equal(normalizeTutorial({ tutorial: "" }, {}, {}).state, "hidden");
  assert.equal(normalizeTutorial({ tutorial: "" }, {}, { hideWhenEmpty: true }).state, "hidden");
  assert.equal(normalizeTutorial({ tutorial: { url: "", hideWhenEmpty: false } }, {}, { hideWhenEmpty: true }).state, "hidden");
  assert.equal(normalizeTutorial({ tutorial: "https://youtu.be/abc" }, {}, { enabled: false }).state, "hidden");
  const bad = normalizeTutorial({ tutorial: "https://evil.example/x" }, {}, {}); assert.equal(bad.state, "hidden"); assert.ok(bad.issue);
  assert.equal(normalizeTutorial({ tutorial: "http://youtu.be/abc" }, {}, {}).state, "hidden");          // https only
  assert.equal(normalizeTutorial({ tutorial: "javascript:alert(1)" }, {}, {}).state, "hidden");
  assert.equal(normalizeTutorial({ tutorial: "./local.mp4" }, {}, {}).state, "hidden");                  // local paths are not tutorial links
});
