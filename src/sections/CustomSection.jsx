// Reusable template for any extra section you invent (Services, Tutorials, Testimonials, About ...).
// No code needed: add an entry with type:"custom" and a `content` block in sections.config.js.
//   content: { badge, body:["paragraph", ...], image, cards:[{title,description,image,url,cta}],
//              button:{label,url}, columns:3, adSlots:["name"] }   (adSlots render ads placed at "custom:<name>")
import { h } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { SectionShell } from "./SectionShell.jsx";
import { AdvertisementSlot, useAds, withInlineAds, InlineAdCard } from "../components/AdvertisementSlot.jsx";
import { safeUrl, isExternal } from "../core/ads.mjs";

function Img({ src, alt = "" }) {
  const [failed, setFailed] = H.useState(false);
  return src && !failed ? h("img", { src, alt, loading: "lazy", onError: () => setFailed(true) }) : null;
}
const linkProps = (url) => (url && isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Card({ c }) {
  const url = safeUrl(c.url);
  const inner = [c.image ? h("div", { className: "kz-card__thumb", key: "i" }, h(Img, { src: c.image })) : null,
    h("div", { className: "kz-card__body", key: "b" }, h("h3", { className: "kz-card__title" }, c.title), c.description ? h("p", { className: "kz-card__desc" }, c.description) : null,
      url && c.cta ? h("div", { className: "kz-card__actions" }, h("span", { className: "kz-btn" }, c.cta)) : null)];
  return url ? h("a", { className: "kz-card kz-card--link", href: url, ...linkProps(url) }, inner) : h("article", { className: "kz-card" }, inner);
}

export function CustomSection({ section }) {
  const c = section.content || {};
  const ads = useAds("inline:" + section.id);
  const cards = (c.cards || []).filter((x) => x && x.title && x.enabled !== false);
  const nodes = withInlineAds(cards, ads, (x, i) => h(Card, { c: x, key: x.id || i }), (ad) => h(InlineAdCard, { ad, key: "ad-" + ad.id }));
  const button = c.button && safeUrl(c.button.url) ? c.button : null;
  return h(SectionShell, { id: section.id, variant: c.variant || "projects", badge: c.badge, title: section.title, description: section.description },
    c.body || c.image ? h("div", { className: `kz-prose${c.image ? " kz-prose--with-image" : ""}` },
      c.image ? h("div", { className: "kz-prose__img" }, h(Img, { src: c.image })) : null,
      h("div", null, (c.body || []).map((p, i) => h("p", { key: i }, p)))) : null,
    cards.length ? h("div", { className: "kz-grid", style: { "--kz-cols": c.columns || 3 } }, nodes) : null,
    button ? h("div", { className: "kz-center" }, h("a", { className: "kz-btn kz-btn--lg", href: safeUrl(button.url), ...linkProps(button.url) }, button.label || "Open")) : null,
    (c.adSlots || []).map((name) => h(AdvertisementSlot, { key: name, placement: `custom:${name}` })));
}
