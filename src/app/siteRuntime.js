// Builds the validated runtime configuration from window.SITE_CONFIG (with safe defaults).
import { getConfig } from "./runtimeConfig.js";
import { validateAll, validateContentList, resolveNavigation } from "../core/validate.mjs";
import { debug } from "../utils/debug.js";

const DEFAULT_SITE = { name: "Site", title: "Site", assets: {}, debug: { enabled: false, allowUrlFlag: true, consoleLogs: false },
  features: { smoothScroll: true, themeSwitcher: true, reloadOnLayoutChange: true }, tracking: { enabled: false } };

export function buildRuntime(knownTypes) {
  const site = { ...DEFAULT_SITE, ...(getConfig("site") || {}) };
  site.debug = { ...DEFAULT_SITE.debug, ...(site.debug || {}) };
  site.features = { ...DEFAULT_SITE.features, ...(site.features || {}) };
  const raw = { sections: getConfig("sections"), navigation: getConfig("navigation"), themes: getConfig("themes") || { presets: {} },
    events: getConfig("events") || [], advertisements: getConfig("advertisements") || { items: [] },
    resources: getConfig("resources") || [], products: getConfig("products") || [] };
  const { sections, issues } = validateAll(raw, knownTypes);
  const resources = validateContentList(raw.resources, "resources").items;
  const products = validateContentList(raw.products, "products").items;
  debug.configure(site.debug); debug.addIssues(issues);
  return { site, sections, navigation: raw.navigation || [], themes: raw.themes, events: raw.events, ads: raw.advertisements, resources, products, links: getConfig("links") || {}, issues };
}
export { resolveNavigation };
