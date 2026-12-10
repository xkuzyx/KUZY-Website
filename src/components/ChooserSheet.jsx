// Shared chooser dialog: bottom sheet on phones, centered popover on desktop. Used for download sources and checkout options.
// Portal to <body> (cards sit inside animated/transformed parents, which would trap a fixed element).
// Accessible: role=dialog + aria-modal, focus moves in and is trapped, Esc / backdrop closes, focus returns to the opener.
import { h } from "../app/jsx.js";
import { H, portal } from "../vendor/vendor.js";

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function ChooserSheet({ open, onClose, title, subtitle, children }) {
  const box = H.useRef(null), opener = H.useRef(null), titleId = H.useId();
  // stay mounted briefly after closing so the exit animation can play
  const [mounted, setMounted] = H.useState(open);
  if (open && !mounted) setMounted(true);
  H.useEffect(() => {
    if (open || !mounted) return undefined;
    const t = setTimeout(() => setMounted(false), 320);
    return () => clearTimeout(t);
  }, [open, mounted]);
  H.useEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    const root = document.documentElement, prev = { r: root.style.overflow, b: document.body.style.overflow };
    root.style.overflow = "hidden"; document.body.style.overflow = "hidden"; window.dispatchEvent(new Event("kuzy:scroll-lock"));
    const first = box.current && box.current.querySelector(FOCUSABLE); (first || box.current) && (first || box.current).focus();
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); return; }
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll(FOCUSABLE)]; if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || !box.current.contains(document.activeElement))) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      root.style.overflow = prev.r; document.body.style.overflow = prev.b; window.dispatchEvent(new Event("kuzy:scroll-unlock"));
      if (opener.current && opener.current.focus) opener.current.focus();
    };
  }, [open]);
  if ((!open && !mounted) || typeof document === "undefined") return null;
  return portal(
    h("div", { className: "kz-sheet-root", "data-state": open ? "open" : "closing", onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
      h("div", { className: "kz-sheet", role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, ref: box, tabIndex: -1 },
        h("div", { className: "kz-sheet__grab", "aria-hidden": "true" }),
        h("div", { className: "kz-sheet__head" },
          h("div", null, h("h3", { id: titleId, className: "kz-sheet__title" }, title), subtitle ? h("p", { className: "kz-sheet__sub" }, subtitle) : null),
          h("button", { type: "button", className: "kz-sheet__close", onClick: onClose, "aria-label": "Close" }, "\u00d7")),
        h("div", { className: "kz-sheet__body" }, children))),
    document.body);
}

const I = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" };
const ICONS = {
  direct: [h("path", { key: 1, d: "M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" })],
  telegram: [h("path", { key: 1, d: "M21 4L3 11l6 2m12-9l-5 15-5-6m10-9L9 13m0 0v6l3-3" })],
  drive: [h("path", { key: 1, d: "M8 3h8l6 10-4 7H6l-4-7zM8 3l6 10m-6 0h14M2 13h12l4 7" })],
  mirror: [h("path", { key: 1, d: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" })],
  hosted: [h("rect", { key: 1, x: 3, y: 6, width: 18, height: 12, rx: 2 }), h("path", { key: 2, d: "M3 10h18M7 15h3" })],
  "hosted-local": [h("rect", { key: 1, x: 3, y: 6, width: 18, height: 12, rx: 2 }), h("path", { key: 2, d: "M3 10h18M7 15h3" })],
  manual: [h("path", { key: 1, d: "M4 7h14a2 2 0 012 2v9a2 2 0 01-2 2H4zM4 7l11-3v3M16 14h2" })]
};
export const TypeIcon = ({ type }) => h("svg", I, ICONS[type] || ICONS.mirror);

/** One option row. Renders a link (href) or a button (onClick). */
export function ChooserRow({ type, label, note, meta, href, local, onClick, onNavigate }) {
  const body = [h("span", { className: "kz-sheet__icon", key: "i" }, h(TypeIcon, { type })),
    h("span", { className: "kz-sheet__txt", key: "t" }, h("strong", null, label), note ? h("small", null, note) : null),
    meta ? h("span", { className: "kz-sheet__meta", key: "m" }, meta) : h("span", { className: "kz-sheet__go", key: "g", "aria-hidden": "true" }, "\u203a")];
  if (href) return h("a", { className: "kz-sheet__row", href, ...(local ? { download: true } : { target: "_blank", rel: "noopener noreferrer" }), onClick: onNavigate }, body);
  return h("button", { type: "button", className: "kz-sheet__row", onClick }, body);
}
