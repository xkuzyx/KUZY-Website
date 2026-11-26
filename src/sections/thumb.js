// Preview/thumbnail shape for cards. Priority: card setting > section setting > fallback.
//   thumbRatio: "4 / 5" | "4:5" | 0.8 | "auto"      thumbFit: "cover" | "contain"
export function normRatio(v) {
  if (v === "auto") return "auto";
  if (typeof v === "number" && v > 0) return String(v);
  if (typeof v !== "string") return null;
  const m = v.trim().match(/^(\d+(?:\.\d+)?)\s*[\/:]\s*(\d+(?:\.\d+)?)$/);
  return m && +m[1] > 0 && +m[2] > 0 ? `${m[1]} / ${m[2]}` : null;
}
export function thumbProps(item, section, fallback) {
  const c = (section && section.content) || {};
  const ratio = normRatio(item.thumbRatio) || normRatio(c.thumbRatio) || fallback || null;
  const fit = [item.thumbFit, c.thumbFit].find((x) => x === "cover" || x === "contain") || "cover";
  const style = { "--kz-thumb-fit": fit };
  if (ratio && ratio !== "auto") style["--kz-thumb-ratio"] = ratio;
  return { className: "kz-card__thumb" + (ratio === "auto" ? " kz-card__thumb--auto" : "") + (fit === "contain" ? " kz-card__thumb--contain" : ""), style };
}
