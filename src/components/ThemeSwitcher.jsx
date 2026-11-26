// Theme bubble in the header.
//   SHORT press -> switch to the next enabled theme.
//   LONG press (~0.45s) -> open the theme menu and pick any theme.
// The bubble shows only the theme's letters (centered) with a soft glow in the selected theme's color.
// Which themes appear (and which one is the default) is controlled in config/themes.config.js.
import { h } from "../app/jsx.js";
import { H, ft, Dl } from "../vendor/vendor.js";

const LONG_PRESS_MS = 450, MOVE_CANCEL_PX = 10;
const glowVar = (colors) => ({ "--b": colors.accent || "#fff" });

export function ThemeSwitcher({ themes, current, onChange }) {
  const [open, setOpen] = H.useState(false);
  const box = H.useRef(null);
  const press = H.useRef({ timer: null, x: 0, y: 0, down: false });
  const list = themes || [];
  const idx = Math.max(0, list.findIndex((t) => t.id === current));
  const active = list[idx];

  H.useEffect(() => {
    if (!open) return;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away); window.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); window.removeEventListener("keydown", key); };
  }, [open]);
  H.useEffect(() => () => clearTimeout(press.current.timer), []);

  if (!active || list.length < 1) return null;
  const choose = (id) => { onChange(id); setOpen(false); };
  const cycle = () => { if (list.length > 1) onChange(list[(idx + 1) % list.length].id); };
  const stop = () => { clearTimeout(press.current.timer); press.current.timer = null; };

  const onDown = (e) => {
    if (e.button > 0) return;
    const p = press.current; stop(); p.x = e.clientX; p.y = e.clientY; p.down = true;
    p.timer = setTimeout(() => { p.timer = null; setOpen(true); try { navigator.vibrate && navigator.vibrate(12); } catch { /* ignore */ } }, LONG_PRESS_MS);
  };
  const onMove = (e) => { const p = press.current; if (p.timer && Math.hypot(e.clientX - p.x, e.clientY - p.y) > MOVE_CANCEL_PX) stop(); };
  const onUp = () => {
    const p = press.current; if (!p.down) return; p.down = false;
    if (p.timer) { stop(); if (open) setOpen(false); else cycle(); }   // timer still running = it was a SHORT press
  };
  const onCancel = () => { press.current.down = false; stop(); };
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cycle(); }
    else if (e.key === "ArrowDown" || e.key === "ContextMenu") { e.preventDefault(); setOpen(true); }
  };

  const button = h(ft.button, { type: "button", whileTap: { scale: 0.94 }, "data-theme-button": "", "aria-haspopup": "listbox", "aria-expanded": open,
    onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onCancel, onPointerLeave: onCancel, onKeyDown: onKey, onContextMenu: (e) => e.preventDefault(),
    "aria-label": `Theme: ${active.label}. Tap to switch theme, long-press for the theme menu`, title: `Theme: ${active.label} (tap: next, hold: menu)`,
    className: "kz-theme-btn", style: glowVar(active.colors) },
    h(ft.span, { key: active.id, className: "kz-theme-code", initial: { opacity: 0, scale: 0.8, y: 3 }, animate: { opacity: 1, scale: 1, y: 0 }, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }, active.short));

  const menu = open && h(ft.div, { key: "menu", role: "listbox", "aria-label": "Theme", initial: { opacity: 0, y: -8, scale: 0.92 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -6, scale: 0.96 },
    transition: { type: "spring", duration: 0.46, bounce: 0.12 }, className: "kz-theme-menu" },
    list.map((t, i) => h(ft.button, { key: t.id, type: "button", role: "option", "aria-selected": t.id === active.id, onClick: () => choose(t.id), "data-theme-option": t.id, style: glowVar(t.colors),
      initial: { opacity: 0, x: 10 }, animate: { opacity: 1, x: 0 }, transition: { type: "spring", duration: 0.42, bounce: 0.12, delay: 0.05 + i * 0.04 },
      className: `kz-theme-option ${t.id === active.id ? "is-active" : ""}` },
      h("span", { className: "kz-theme-badge" }, t.short),
      h("span", { className: "kz-theme-label" }, t.label),
      t.id === active.id ? h("span", { className: "kz-theme-check", "aria-hidden": true }, "\u2713") : null)));

  return h("div", { ref: box, className: "relative" }, button, h(Dl, null, menu));
}
