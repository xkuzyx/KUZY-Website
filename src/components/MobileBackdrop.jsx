// Animated, theme-aware background for phones / narrow screens (the desktop uses the "cosmos" component instead).
// Layers: themed deep gradient  ->  two slowly drifting color glows  ->  the star/ring artwork from
// site.config.js -> assets.mobileBackground (blended on top).  Only transforms are animated (GPU friendly);
// everything is switched off for reduced-motion users via the CSS in src/styles/motion.css.
import { h } from "../app/jsx.js";

export function MobileBackdrop({ image }) {
  return h("div", { className: "kz-mbg pointer-events-none fixed inset-0 z-0 overflow-hidden", "aria-hidden": true },
    h("div", { className: "kz-mbg__base" }),
    h("div", { className: "kz-mbg__glow kz-mbg__glow--a" }),
    h("div", { className: "kz-mbg__glow kz-mbg__glow--b" }),
    h("div", { className: "kz-mbg__art", style: { backgroundImage: `url('${image || "./mobile-cosmos-global.svg"}')` } }));
}
