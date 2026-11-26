// Stats cards under the hero. Controlled by config/stats.config.js (visible / value / label per card).
// Falls back to the original four cards when the config file is missing, so old installs keep working.
import { getConfig } from "./runtimeConfig.js";

const DEFAULTS = [
  { id: "followers", value: "5M+", labelKey: "statFollowers" }, { id: "projects", value: "4+", labelKey: "statActiveProjects" },
  { id: "ideas", value: "\u221E", labelKey: "statIdeas" }, { id: "dedication", value: "24/7", labelKey: "statDedication" }
];
const has = (v) => v !== null && v !== undefined && String(v).trim() !== "";

/** -> { show: boolean, cards: [{ id, value, label }] } ; `metrics` = live data/site-state.json metrics, `t` = translations. */
export function statCards(metrics, t) {
  const cfg = getConfig("stats") || {};
  const src = Array.isArray(cfg.items) && cfg.items.length ? cfg.items : DEFAULTS;
  const cards = src.filter((it) => it && it.visible !== false && it.hidden !== true).map((it, i) => {
    const d = DEFAULTS.find((x) => x.id === it.id) || {};
    const live = metrics && has(metrics[it.id]) ? metrics[it.id] : undefined;
    return { id: it.id || `stat-${i}`, value: has(it.value) ? it.value : (live ?? d.value ?? ""), label: has(it.label) ? it.label : ((d.labelKey && t && t[d.labelKey]) || "") };
  });
  return { show: cfg.enabled !== false && cards.length > 0, cards };
}
