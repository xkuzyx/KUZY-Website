import test from "node:test"; import assert from "node:assert/strict";
import { loadConfig } from "./helpers.mjs";
import { validateAll, validateSections, resolveNavigation, validateEvents, validateAds } from "../src/core/validate.mjs";

const cfg = loadConfig();

test("shipped config has no errors", () => {
  const { issues } = validateAll(cfg);
  const errors = issues.filter((i) => i.level === "error");
  assert.deepEqual(errors, []);
});
test("duplicate section ids are rejected, valid ones kept", () => {
  const r = validateSections([{ id: "a", type: "custom" }, { id: "a", type: "custom" }, { id: "b c", type: "custom" }, { id: "ok", type: "shop" }]);
  assert.deepEqual(r.sections.map((s) => s.id), ["a", "ok"]);
  assert.equal(r.issues.length, 2);
});
test("unknown section type is a warning, not a crash", () => {
  const r = validateSections([{ id: "x", type: "does-not-exist" }]);
  assert.equal(r.sections.length, 1); assert.equal(r.issues[0].level, "warn");
});
test("navigation hides items whose section is disabled", () => {
  const nav = [{ id: "a", label: "A", section: "one" }, { id: "b", label: "B", section: "two" }, { id: "c", label: "C", href: "https://x.com", newTab: true }];
  const r = resolveNavigation(nav, new Set(["one"]));
  assert.deepEqual(r.items.map((i) => i.id), ["a", "c"]);
});
test("navigation respects mobile/desktop flags and rejects javascript: urls", () => {
  const nav = [{ id: "d", section: "s", mobile: false }, { id: "m", section: "s", desktop: false }, { id: "bad", href: "javascript:alert(1)" }];
  assert.deepEqual(resolveNavigation(nav, new Set(["s"]), "desktop").items.map((i) => i.id), ["d"]);
  assert.deepEqual(resolveNavigation(nav, new Set(["s"]), "mobile").items.map((i) => i.id), ["m"]);
  assert.ok(resolveNavigation(nav, new Set(["s"])).issues.some((i) => i.id === "bad"));
});
test("event with end before start is reported", () => {
  const issues = validateEvents([{ id: "e", start: "2026-10-02T00:00", end: "2026-10-01T00:00", timeZone: "UTC" }], {});
  assert.ok(issues.some((i) => /end is not after/.test(i.message)));
});
test("ad pointing at a missing section is flagged; unsafe url flagged", () => {
  const issues = validateAds({ items: [{ id: "a", placement: "after:ghost", type: "text", url: "javascript:1" }] }, new Set(["real"]));
  assert.ok(issues.some((i) => /missing or disabled/.test(i.message)));
  assert.ok(issues.some((i) => /unsafe/.test(i.message)));
});
