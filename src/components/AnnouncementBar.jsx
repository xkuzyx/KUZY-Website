// Small dismissible pill shown while an event with an `announcement` is active.
// Fixed just under the header, narrow, never covers the menu; dismissal is remembered per event.
import { h } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { useLanguage } from "../app/i18n.js";
import { safeUrl } from "../core/ads.mjs";

export function AnnouncementBar({ event }) {
  const { t } = useLanguage();
  const key = event ? `kz-dismiss-${event.id}` : "";
  const [hidden, setHidden] = H.useState(() => { try { return !!key && sessionStorage.getItem(key) === "1"; } catch { return false; } });
  H.useEffect(() => { try { setHidden(!!key && sessionStorage.getItem(key) === "1"); } catch { setHidden(false); } }, [key]);
  const a = event && event.announcement;
  if (!a || !a.text || hidden) return null;
  const link = a.link && safeUrl(a.link.url);
  const close = () => { try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } setHidden(true); };
  return h("div", { className: "kz-announce", role: "status" },
    event.banner ? h("img", { className: "kz-announce__img", src: event.banner, alt: "", onError: (e) => { e.currentTarget.style.display = "none"; } }) : null,
    h("span", { className: "kz-announce__text" }, a.text),
    link ? h("a", { className: "kz-announce__link", href: link, ...(/^https?:/.test(link) ? { target: "_blank", rel: "noopener noreferrer" } : {}) }, a.link.label || t.openLink) : null,
    h("button", { type: "button", className: "kz-announce__close", onClick: close, "aria-label": t.announcementClose || "Dismiss" }, "\u00D7"));
}
