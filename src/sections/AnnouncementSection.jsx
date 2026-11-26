// A single highlighted message strip inside the page flow. content: { text, link:{label,url}, image }
import { h } from "../app/jsx.js";
import { safeUrl, isExternal } from "../core/ads.mjs";

export function AnnouncementSection({ section }) {
  const c = section.content || {};
  if (!c.text && !section.title) return null;
  const url = c.link && safeUrl(c.link.url);
  return h("section", { id: section.id, className: "kz-announce-section" },
    h("div", { className: "kz-announce-section__inner" },
      section.title ? h("strong", null, section.title) : null, c.text ? h("span", null, c.text) : null,
      url ? h("a", { className: "kz-btn", href: url, ...(isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {}) }, c.link.label || "Open") : null));
}
