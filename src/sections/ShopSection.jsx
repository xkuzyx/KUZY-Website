// Shop: product cards from config/products.config.js. No payments happen on this site.
// A product offers one or several ways to pay (checkoutOptions): hosted checkout pages (Gumroad, Paddle ...),
// local manual payments (account details + "send proof"), or local hosted gateways. Old  checkoutUrl  still works.
import { h } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { useLanguage } from "../app/i18n.js";
import { SectionShell } from "./SectionShell.jsx";
import { useAds, withInlineAds, InlineAdCard } from "../components/AdvertisementSlot.jsx";
import { ChooserSheet, ChooserRow } from "../components/ChooserSheet.jsx";
import { normalizeCheckout } from "../core/checkout.mjs";
import { getConfig } from "../app/runtimeConfig.js";
import { debug } from "../utils/debug.js";
import { thumbProps } from "./thumb.js";

function ManualPanel({ option, item, t, onBack }) {
  const [copied, setCopied] = H.useState("");
  const copy = async (key, text) => {
    try { await navigator.clipboard.writeText(text); }
    catch { const a = document.createElement("textarea"); a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch { /* ignore */ } a.remove(); }
    setCopied(key); setTimeout(() => setCopied((c) => (c === key ? "" : c)), 1600);
  };
  const line = (key, label, value, canCopy) => value ? h("div", { className: "kz-pay__line", key },
    h("div", null, h("span", null, label + ": "), h("b", null, value)),
    canCopy ? h("button", { type: "button", className: "kz-pay__copy", onClick: () => copy(key, value) }, copied === key ? t.copied : t.copy) : null) : null;
  return h("div", { className: "kz-pay" },
    onBack ? h("button", { type: "button", className: "kz-pay__back", onClick: onBack }, "\u2039 " + t.back) : null,
    h("div", { className: "kz-pay__sum" }, h("span", null, item.title), item.price ? h("strong", null, item.price) : null),
    option.methods.map((m) => h("div", { className: "kz-pay__method", key: m.id },
      h("h4", null, m.label),
      line(m.id + "b", t.payBank, m.bank, false), line(m.id + "t", t.payAccountTitle, m.accountTitle, true), line(m.id + "n", t.payAccountNumber, m.accountNumber, true),
      m.qr ? h("img", { className: "kz-pay__qr", src: m.qr, alt: `${m.label} QR`, loading: "lazy" }) : null,
      m.instructions ? h("p", { className: "kz-pay__note" }, m.instructions) : null)),
    h("p", { className: "kz-pay__note" }, t.payHow),
    option.proof.length ? h("div", { className: "kz-pay__proof" }, option.proof.map((p) => h("a", { key: p.id, className: "kz-btn", href: p.href, target: "_blank", rel: "noopener noreferrer" }, `${t.sendProof} \u00b7 ${p.label}`))) : null);
}

function ProductCard({ item, section }) {
  const { t } = useLanguage();
  const [thumbFailed, setThumbFailed] = H.useState(false);
  const norm = H.useMemo(() => normalizeCheckout(item, getConfig("payments"), getConfig("allowlist")), [item]);
  const options = norm.options;
  const [open, setOpen] = H.useState(false), [view, setView] = H.useState("");
  H.useEffect(() => { norm.issues.forEach((i) => debug.add(i.level === "info" ? "info" : i.level, `checkout:${i.id}`, i.message)); }, [norm]);
  const close = () => { setOpen(false); setView(""); };
  const label = (o) => o.label || (o.type === "manual" ? t.payLocally : t.buy);
  const manual = options.find((o) => o.id === view);
  let action;
  if (!options.length) action = h("span", { className: "kz-btn kz-btn--disabled", "aria-disabled": true }, t.unavailable);
  else if (options.length === 1 && options[0].type !== "manual") action = h("a", { className: "kz-btn", href: options[0].href, target: "_blank", rel: "noopener noreferrer" }, t.buy);
  else action = h(H.Fragment, null,
    h("button", { type: "button", className: "kz-btn", "aria-haspopup": "dialog", onClick: () => { setView(options.length === 1 ? options[0].id : ""); setOpen(true); } }, t.buy),
    h(ChooserSheet, { open, onClose: close, title: manual ? label(manual) : item.title, subtitle: manual ? item.title : t.choosePayment },
      manual ? h(ManualPanel, { option: manual, item, t, onBack: options.length > 1 ? () => setView("") : null })
        : options.map((o) => o.type === "manual"
          ? h(ChooserRow, { key: o.id, type: o.type, label: label(o), note: o.note, onClick: () => setView(o.id) })
          : h(ChooserRow, { key: o.id, type: o.type, label: label(o), note: o.note, href: o.href, onNavigate: () => setTimeout(close, 150) }))));
  return h("article", { className: "kz-card", "data-product-id": item.id },
    h("div", thumbProps(item, section, null),
      item.badge ? h("span", { className: "kz-badge" }, item.badge) : null,
      item.thumbnail && !thumbFailed ? h("img", { src: item.thumbnail, alt: "", loading: "lazy", onError: () => { setThumbFailed(true); debug.add("warn", `product:${item.id}`, "thumbnail failed to load"); } })
        : h("span", { className: "kz-card__placeholder" }, item.category || "Product")),
    h("div", { className: "kz-card__body" },
      h("h3", { className: "kz-card__title" }, item.title),
      item.description ? h("p", { className: "kz-card__desc" }, item.description) : null,
      h("div", { className: "kz-card__actions kz-card__actions--split" },
        item.price ? h("strong", { className: "kz-price" }, item.price) : h("span"), action)));
}

export function ShopSection({ section, runtime }) {
  const { t } = useLanguage();
  const ads = useAds("inline:" + section.id);
  const items = runtime.products;
  const nodes = withInlineAds(items, ads, (p) => h(ProductCard, { item: p, section, key: p.id }), (ad) => h(InlineAdCard, { ad, key: "ad-" + ad.id }));
  const cols = (section.content && section.content.columns) || 3;
  return h(SectionShell, { id: "shop", empty: !items.length, variant: "mylife", badge: t.shop, title: section.title || t.shop, description: section.description },
    items.length ? h("div", { className: "kz-grid" + (cols === 1 ? " kz-grid--single" : ""), style: { "--kz-cols": cols } }, nodes) : (section.description ? null : h("p", { className: "text-center text-white/55" }, t.shopEmpty)));
}
