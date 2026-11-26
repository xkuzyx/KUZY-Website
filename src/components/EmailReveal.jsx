// Contact email with a real Show/Hide toggle (config: links.emailReveal true/false).
// ON: the address is not in the page at all until a person clicks "Show email" (scripts that just load the page and read the text find nothing;
//     only a genuine click - event.isTrusted - reveals it). Clicking again removes it from the page. OFF: plain text, as before.
import { h } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { getConfig, siteEmail } from "../app/runtimeConfig.js";

export function EmailReveal() {
  const links = getConfig("links") || {};
  const [shown, setShown] = H.useState(false);
  const addr = () => siteEmail("contact@kuzyfx.com");
  if (links.emailReveal === false) return h("div", { className: "break-all text-white/90" }, addr());
  const onClick = (e) => { if (e && e.isTrusted === false) return; setShown((s) => !s); };
  return h("div", { className: "flex flex-wrap items-center gap-3" },
    h("div", { className: "break-all text-white/90", "aria-live": "polite" }, shown ? addr() : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022@\u2022\u2022\u2022\u2022\u2022.\u2022\u2022\u2022"),
    h("button", { type: "button", onClick, "aria-pressed": shown, className: "rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/80 transition hover:bg-white/[0.12]" },
      shown ? (links.emailHideLabel || "Hide email") : (links.emailShowLabel || "Show email")));
}
