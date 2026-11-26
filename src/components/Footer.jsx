import { h } from "../app/jsx.js";
import { useIsMobile } from "../app/i18n.js";
import { AdvertisementSlot } from "./AdvertisementSlot.jsx";

export function Footer({ site }) {
  const isMobile = useIsMobile();
  const year = new Date().getFullYear();
  return h("div", null,
    h(AdvertisementSlot, { placement: "footer", className: "kz-ad-slot--footer" }),
    h("footer", { className: `relative z-[2] border-t border-white/10 px-4 py-5 sm:px-6 lg:px-8 ${isMobile ? "bg-transparent" : "bg-[#020508]"}` },
      h("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" }),
      h("div", { className: "relative z-10 mx-auto flex max-w-6xl items-center justify-center" },
        h("p", { className: "text-sm text-white/55" }, `\u00A9 ${year} ${site.footerText || site.name}`))));
}
