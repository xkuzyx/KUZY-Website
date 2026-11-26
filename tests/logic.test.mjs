import test from "node:test"; import assert from "node:assert/strict";
import { parseZonedTime, resolveActiveEvent, resolveScheduledTheme } from "../src/core/events.mjs";
import { selectAds, safeUrl } from "../src/core/ads.mjs";
import { decideTheme, buildTheme, themeToCssVars, pickableThemes } from "../src/core/theme.mjs";
import { loadConfig } from "./helpers.mjs";
const cfg = loadConfig();
cfg.events = cfg.events.map((e) => ({ ...e, enabled: true }));   // shipped examples are disabled; switch them on for these tests
const T = (s) => Date.parse(s);

test("time zones: 00:00 Moscow (UTC+3) is 21:00Z the day before", () => {
  assert.equal(parseZonedTime("2026-10-31T00:00", "Europe/Moscow"), T("2026-10-30T21:00:00Z"));
  assert.equal(parseZonedTime("2026-07-01T12:00", "America/New_York"), T("2026-07-01T16:00:00Z")); // DST
  assert.ok(Number.isNaN(parseZonedTime("garbage", "UTC")));
});
test("event: scheduled start/end and automatic reversion", () => {
  const ev = [{ id: "e", enabled: true, start: "2026-10-28T00:00", end: "2026-11-01T00:00", timeZone: "UTC", theme: "event" }];
  assert.equal(resolveActiveEvent(ev, T("2026-10-27T23:59:00Z")).active, null);
  assert.equal(resolveActiveEvent(ev, T("2026-10-30T12:00:00Z")).active.id, "e");
  assert.equal(resolveActiveEvent(ev, T("2026-11-01T00:00:00Z")).active, null); // reverted
});
test("event: manual on/off overrides dates; disabled ignored", () => {
  const base = { start: "2026-10-28T00:00", end: "2026-11-01T00:00", timeZone: "UTC" };
  assert.equal(resolveActiveEvent([{ id: "a", ...base, manual: "on" }], T("2030-01-01T00:00:00Z")).active.id, "a");
  assert.equal(resolveActiveEvent([{ id: "a", ...base, manual: "off" }], T("2026-10-30T00:00:00Z")).active, null);
  assert.equal(resolveActiveEvent([{ id: "a", ...base, enabled: false, manual: "on" }], T("2026-10-30T00:00:00Z")).active, null);
});
test("event: overlap priority, and preview via id", () => {
  const w = { start: "2026-10-01T00:00", end: "2026-11-01T00:00", timeZone: "UTC" };
  const ev = [{ id: "low", priority: 1, ...w }, { id: "high", priority: 9, ...w }];
  assert.equal(resolveActiveEvent(ev, T("2026-10-10T00:00:00Z")).active.id, "high");
  assert.equal(resolveActiveEvent([{ id: "p", ...w, start: "2030-01-01T00:00", end: "2030-02-01T00:00" }], T("2026-10-10T00:00:00Z"), "p").active.id, "p");
});
test("daily theme schedule incl. overnight window", () => {
  const sch = [{ theme: "violet", from: "20:00", to: "06:00", timeZone: "UTC" }];
  assert.equal(resolveScheduledTheme(sch, T("2026-10-10T23:00:00Z")), "violet");
  assert.equal(resolveScheduledTheme(sch, T("2026-10-10T03:00:00Z")), "violet");
  assert.equal(resolveScheduledTheme(sch, T("2026-10-10T12:00:00Z")), null);
});
test("theme: default, unknown fallback, event override, user choice, forceTheme", () => {
  const th = cfg.themes; const now = T("2026-10-30T00:00:00Z"); const ev = cfg.events;
  assert.equal(decideTheme({ themesConfig: th, events: [], now }).theme.name, "kuzy");   // KUZY signature is the default
  assert.equal(decideTheme({ themesConfig: { ...th, defaultTheme: "nope" }, events: [], now }).theme.name, "kuzy"); // unknown -> first enabled
  const d = decideTheme({ themesConfig: th, events: ev, now });
  assert.equal(d.theme.name, "event"); assert.equal(d.theme.colors.accent, "#ff7a00"); assert.match(d.source, /^event:halloween/);
  assert.equal(decideTheme({ themesConfig: th, events: ev, now, userTheme: "electric" }).theme.name, "electric");
  const forced = ev.map((e) => ({ ...e, forceTheme: true }));
  assert.equal(decideTheme({ themesConfig: th, events: forced, now, userTheme: "electric" }).theme.name, "event");
  // after the event: back to normal
  assert.equal(decideTheme({ themesConfig: th, events: ev, now: T("2026-11-02T00:00:00Z") }).theme.name, "kuzy");
  // enabled:false switches a theme off: not pickable, not default, a saved choice falls back
  const off = { ...th, presets: { ...th.presets, electric: { ...th.presets.electric, enabled: false } } };
  assert.ok(!pickableThemes(off).some((x) => x.id === "electric"));
  assert.equal(decideTheme({ themesConfig: off, events: [], now, userTheme: "electric" }).theme.name, "kuzy");
  assert.equal(decideTheme({ themesConfig: { ...off, defaultTheme: "electric" }, events: [], now }).theme.name, "kuzy");
  assert.deepEqual(pickableThemes(th).map((x) => x.short), ["KZ", "OG", "EB", "VC"]);
});
test("theme: invalid colors are dropped and css vars produced; reduced motion zeroes motion", () => {
  const t = buildTheme(cfg.themes, "monochrome", { accent: "not-a-color" });
  assert.equal(t.colors.accent, "#ffffff");
  const vars = themeToCssVars(t, true);
  assert.equal(vars["--kz-motion"], "0"); assert.ok(vars["--color-white"]);
});
test("every shipped preset yields a complete variable set", () => {
  for (const name of Object.keys(cfg.themes.presets)) {
    const v = themeToCssVars(buildTheme(cfg.themes, name));
    for (const k of ["--color-white", "--color-black", "--kz-bg-deep", "--kz-accent", "--kz-accent-2", "--kz-glow"]) assert.ok(v[k], `${name} missing ${k}`);
  }
});
const adCtx = (o = {}) => ({ now: T("2026-10-10T00:00:00Z"), device: "desktop", visibleSectionIds: new Set(["projects"]), ...o });
const ad = (o) => ({ id: "a", enabled: true, placement: "after:projects", type: "text", headline: "h", ...o });
test("ads: disabled, expired, not-started never render", () => {
  assert.equal(selectAds({ items: [ad({ enabled: false })] }, "after:projects", adCtx()).length, 0);
  assert.equal(selectAds({ items: [ad({ end: "2026-10-01T00:00" })] }, "after:projects", adCtx()).length, 0);
  assert.equal(selectAds({ items: [ad({ start: "2026-12-01T00:00" })] }, "after:projects", adCtx()).length, 0);
  assert.equal(selectAds({ items: [ad({ start: "2026-10-01T00:00", end: "2026-11-01T00:00" })] }, "after:projects", adCtx()).length, 1);
});
test("ads: orphan placement, device filter, priority, max, unsafe url", () => {
  assert.equal(selectAds({ items: [ad({ placement: "after:ghost" })] }, "after:ghost", adCtx()).length, 0);
  assert.equal(selectAds({ items: [ad({ device: "mobile" })] }, "after:projects", adCtx()).length, 0);
  const two = { maxPerSlot: 1, items: [ad({ id: "lo", priority: 1 }), ad({ id: "hi", priority: 5 })] };
  assert.deepEqual(selectAds(two, "after:projects", adCtx()).map((a) => a.id), ["hi"]);
  assert.equal(selectAds({ items: [ad({ url: "javascript:alert(1)" })] }, "after:projects", adCtx()).length, 0);
  assert.equal(safeUrl("data:text/html,x"), ""); assert.equal(safeUrl("https://a.com/x"), "https://a.com/x"); assert.equal(safeUrl("./a"), "./a");
});
test("ads: event campaign only runs while its event is active", () => {
  const items = [ad({ campaign: "halloween" })];
  const eventCampaigns = new Set(["halloween"]);
  assert.equal(selectAds({ items }, "after:projects", adCtx({ eventCampaigns, activeEventCampaigns: new Set() })).length, 0);
  assert.equal(selectAds({ items }, "after:projects", adCtx({ eventCampaigns, activeEventCampaigns: new Set(["halloween"]) })).length, 1);
});

test("theme: a preset with missing/invalid colors never yields undefined CSS variables", () => {
  const broken = { defaultTheme: "x", presets: { original: { colors: { accent: "javascript:1" } }, x: { colors: { text: 5 } } } };
  const vars = themeToCssVars(buildTheme(broken, "x"));
  for (const [k, v] of Object.entries(vars)) assert.ok(v && v !== "undefined", `${k} = ${v}`);
  assert.equal(vars["--kz-accent"], "#65f6d1");
});
test("shipped config: example events and ads are OFF; sections match the current baseline", () => {
  const raw = loadConfig();
  assert.ok(raw.events.every((e) => e.enabled === false));
  assert.equal(JSON.stringify(raw.sections.filter((s) => s.enabled !== false).map((s) => s.id)), JSON.stringify(["hero", "projects", "resources", "shop", "contact"]));
  assert.ok(raw.advertisements.items.every((a) => a.enabled === false));
});

import { decideTheme as _decide, pickableThemes as _pick, shortCode as _short } from "../src/core/theme.mjs";
const _cfg = { defaultTheme: "kuzy", presets: { kuzy: { label: "KUZY signature", short: "KZ", colors: { accent: "#b66bff" } }, original: { label: "Original dark", colors: {} }, off: { label: "Off", enabled: false, colors: {} } } };
test("disabled themes are hidden from the picker and never chosen", () => {
  assert.deepEqual(_pick(_cfg).map((x) => x.id), ["kuzy", "original"]);
  assert.equal(_decide({ themesConfig: _cfg, events: [], userTheme: "off" }).theme.name, "kuzy");
  assert.equal(_decide({ themesConfig: { ..._cfg, defaultTheme: "off" }, events: [] }).theme.name, "kuzy");
});
test("default theme is used and a visitor can pick another enabled one", () => {
  assert.equal(_decide({ themesConfig: _cfg, events: [] }).theme.name, "kuzy");
  assert.equal(_decide({ themesConfig: _cfg, events: [], userTheme: "original" }).theme.name, "original");
});
test("letter badge comes from short or the label", () => { assert.equal(_short("kuzy", _cfg.presets.kuzy), "KZ"); assert.equal(_short("original", _cfg.presets.original), "OD"); });
