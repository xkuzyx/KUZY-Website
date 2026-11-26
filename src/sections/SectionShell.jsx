// Shared wrapper + heading used by the NEW section types (resources, shop, custom, announcement).
// Matches the look of the original sections (same classes, same animated background).
import { h } from "../app/jsx.js";
import { ft } from "../vendor/vendor.js";
import { useIsMobile } from "../app/i18n.js";
import { Vi } from "../legacy/cosmos.js";
import { Er } from "../legacy/icons.js";

export function SectionShell({ id, variant = "projects", badge, title, description, children, className = "", empty = false }) {
  const isMobile = useIsMobile();
  // An empty section (no cards yet) shrinks to just its heading + text instead of a full-height block.
  const cls = isMobile ? (empty ? "relative z-[2] overflow-hidden bg-transparent px-4 pb-8 pt-12" : "relative z-[2] overflow-hidden bg-transparent px-4 pb-24 pt-20")
    : (empty ? "relative z-[2] -mt-10 overflow-hidden bg-[#020508] px-4 pb-10 pt-20 sm:px-6 lg:px-8" : "relative z-[2] -mt-10 overflow-hidden bg-[#020508] px-4 pb-24 pt-30 sm:px-6 lg:px-8");
  return h("section", { id, className: `${cls} ${className}`, "aria-labelledby": title ? `${id}-title` : undefined },
    h(Vi, { variant }),
    h("div", { className: "relative z-10 mx-auto max-w-6xl" },
      (title || description) ? h(ft.div, { initial: isMobile ? { opacity: 0, y: 22 } : { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: 0.44 }, className: `mobile-reveal text-center ${empty ? "mb-0" : "mb-14"}` },
        badge ? h("div", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2" },
          h(Er, { className: "h-[15px] w-[15px] text-white" }), h("span", { className: "font-mono text-xs uppercase tracking-[0.14em] text-white/48" }, badge)) : null,
        title ? h("h2", { id: `${id}-title`, className: "mb-4 text-[clamp(2rem,5vw,3.5rem)] text-white" }, title) : null,
        description ? h("p", { className: "mx-auto max-w-2xl text-white/62" }, description) : null) : null,
      children));
}
