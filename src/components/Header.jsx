// Header + navigation. Port of the original compiled header with the SAME animations
// (slide-in, logo cross-fade when the hero logo scrolls away, sliding underline, mobile panel),
// but the menu items come from config/navigation.config.js.
import { h, Fragment } from "../app/jsx.js";
import { H, ft, Dl } from "../vendor/vendor.js";
import { useLanguage, useIsMobile } from "../app/i18n.js";
import { logoSet } from "../app/runtimeConfig.js";

const EASE = [0.22, 1, 0.36, 1];

/** Element a nav item points to (scroll target). */
const targetElement = (item) => item.selector ? document.querySelector(item.selector) : document.querySelector(`[data-section-id="${item.section}"]`);
const spyElement = (item) => document.querySelector(item.spySelector || item.selector || `[data-section-id="${item.section}"]`);

export function Header({ items, site, themeSwitcher }) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [scrolled, setScrolled] = H.useState(false);
  const [menuOpen, setMenuOpen] = H.useState(false);
  const [activeId, setActiveId] = H.useState(items[0] ? items[0].id : "");
  const [heroLogoVisible, setHeroLogoVisible] = H.useState(true);
  const [indicator, setIndicator] = H.useState({ left: 0, width: 0 });
  const navRef = H.useRef(null);
  const a = site.assets || {};
  const label = (it) => it.label || (it.labelKey && t[it.labelKey]) || it.id;

  // scroll state + which nav item is "current"
  H.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = window.scrollY + window.innerHeight / 3;
      for (const it of [...items].reverse()) {
        if (it.kind !== "section") continue;
        const el = spyElement(it); if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probe >= top && probe < top + el.offsetHeight) { setActiveId(it.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // header logo swaps depending on whether the big hero logo is on screen
  H.useEffect(() => {
    const el = document.getElementById("hero-full-logo");
    if (!el) { setHeroLogoVisible(false); return; }
    const io = new IntersectionObserver(([e]) => setHeroLogoVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);

  // sliding underline under the active item
  H.useEffect(() => {
    const measure = () => {
      if (!navRef.current) return;
      const el = navRef.current.querySelector(`[data-section="${activeId}"]`); if (!el) return;
      const box = navRef.current.getBoundingClientRect(), r = el.getBoundingClientRect(), w = Math.max(24, r.width - 16);
      setIndicator({ left: r.left - box.left + (r.width - w) / 2, width: w });
    };
    const tm = setTimeout(measure, 60); window.addEventListener("resize", measure);
    return () => { clearTimeout(tm); window.removeEventListener("resize", measure); };
  }, [activeId, items]);

  // Escape closes the mobile menu; page scroll locks while it is open
  H.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  H.useEffect(() => {
    if (!isMobile || !menuOpen) return;
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isMobile, menuOpen]);

  const goTo = (it) => (e) => {
    if (it.kind === "link") { setMenuOpen(false); return; }          // external links behave like normal links
    e.preventDefault();
    const el = targetElement(it);
    if (el) {
      const headerH = (document.querySelector("header") || { getBoundingClientRect: () => ({ height: 72 }) }).getBoundingClientRect().height;
      const top = window.scrollY + el.getBoundingClientRect().top - headerH + (it.offset || 0);
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
    setMenuOpen(false);
  };
  const hrefFor = (it) => it.kind === "link" ? it.href : (it.selector && it.selector[0] === "#" ? it.selector : `#section-${it.section}`);
  const linkAttrs = (it) => it.kind === "link" && it.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const firstItem = items[0];
  const home = () => { window.scrollTo({ top: 0, behavior: "smooth" }); setMenuOpen(false); };
  const shortMs = isMobile ? 0.24 : 0.30;   // quicker, lighter logo cross-fade

  const barClass = `border-b backdrop-blur-xl transition-all duration-[400ms] ${scrolled ? "border-white/14 bg-black/70 shadow-[0_14px_40px_rgba(0,0,0,0.4)]" : "border-white/10 bg-black/42"}`;
  const logo = h("div", { className: "relative mt-[1px] h-6 w-[4.8rem] overflow-visible sm:mt-[2px] sm:h-7 sm:w-[7.1rem]" },
    h(ft.img, { src: a.headerLogo, width: 180, height: 115, decoding: "async", alt: "", "aria-hidden": true, className: "pointer-events-none absolute left-[2px] top-1/2 h-5 w-auto -translate-y-1/2 opacity-20 blur-[6px] sm:h-6",
      animate: { opacity: heroLogoVisible ? 0.18 : 0.06, scale: heroLogoVisible ? 1.025 : 0.97, filter: heroLogoVisible ? "blur(6px)" : "blur(8px)" }, transition: { duration: shortMs, ease: "easeOut" } }),
    h(ft.img, { src: a.headerLogo, width: 180, height: 115, decoding: "async", alt: site.name, className: "absolute left-0 top-1/2 h-4 w-auto -translate-y-1/2 sm:h-5",
      animate: { opacity: heroLogoVisible ? 1 : 0.22, scale: heroLogoVisible ? 1 : 0.98, x: heroLogoVisible ? 0 : -2, filter: heroLogoVisible ? "blur(0px)" : "blur(4px)" }, transition: { duration: shortMs, ease: "easeOut" } }),
    h(ft.img, { src: a.heroLogo, ...logoSet(), width: 880, height: 318, decoding: "async", alt: site.name, className: "absolute left-0 top-1/2 h-5 w-auto -translate-y-1/2 sm:h-6",
      animate: { opacity: heroLogoVisible ? 0.10 : 1, scale: heroLogoVisible ? 0.98 : 1, x: heroLogoVisible ? 3 : 0, y: heroLogoVisible ? 0 : 1, filter: heroLogoVisible ? "blur(4px)" : "blur(0px)" }, transition: { duration: shortMs, ease: "easeOut" } }));
  const brand = h("div", { className: "flex items-center" },
    h(ft.a, { href: firstItem ? hrefFor(firstItem) : "#", onClick: firstItem ? goTo(firstItem) : home, className: "group relative inline-flex h-9 items-center gap-1 sm:h-10 sm:gap-1.5",
      whileHover: isMobile ? undefined : { x: 2 }, whileTap: { scale: 0.98 } },
      h("span", { className: "relative flex h-[32px] w-[32px] items-center justify-center overflow-hidden rounded-full border border-white/14 bg-white/[0.03] shadow-[0_0_18px_rgba(255,255,255,0.06)] sm:h-[36px] sm:w-[36px]" },
        h("img", { src: a.avatar, alt: `${site.name} avatar`, width: 36, height: 36, decoding: "async", className: "h-full w-full object-cover" })), logo));
  const desktopNav = h("nav", { ref: navRef, "aria-label": "Main", className: "relative hidden items-center gap-1 justify-self-center lg:flex" },
    items.map((it) => h(ft.a, { key: it.id, href: hrefFor(it), "data-section": it.id, onClick: goTo(it), ...linkAttrs(it),
      className: `group relative rounded-full px-3 py-1 text-sm transition-colors ${activeId === it.id ? "text-white" : "text-white/62 hover:text-white"}`,
      whileHover: isMobile ? undefined : { y: -1 }, whileTap: { scale: 0.98 } },
      label(it), h("span", { className: "pointer-events-none absolute inset-x-3 -bottom-[7px] h-px origin-left scale-x-0 bg-gradient-to-r from-[#65f6d1] via-white to-[#ff6b4a] transition-transform duration-300 group-hover:scale-x-100" }))),
    h("div", { className: "pointer-events-none absolute -bottom-[7px] h-[2px] rounded-full bg-white transition-[left,width] duration-300", style: { left: `${indicator.left}px`, width: `${indicator.width}px` } }));
  const bar = (y, rot, top, ease) => h(ft.span, { className: `absolute left-0 top-[${top}px] h-[1.5px] w-[18px] rounded-full bg-current`, animate: { y, rotate: rot }, transition: { duration: 0.22, ease: EASE } });
  const burger = h(ft.button, { type: "button", onClick: () => setMenuOpen((o) => !o), whileTap: { scale: 0.96 }, "aria-expanded": menuOpen, "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
    className: "kz-menu-toggle touch-manipulation relative z-[60] inline-flex h-12 w-12 min-h-12 min-w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden" },
    h("span", { className: "relative block h-[18px] w-[18px]" },
      bar(menuOpen ? 6 : 0, menuOpen ? 45 : 0, 2),
      h(ft.span, { className: "absolute left-0 top-[8px] h-[1.5px] w-[18px] rounded-full bg-current", animate: { opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0.65 : 1 }, transition: { duration: 0.20, ease: EASE } }),
      bar(menuOpen ? -6 : 0, menuOpen ? -45 : 0, 14)));
  const panel = menuOpen && [
    h(ft.button, { key: "scrim", type: "button", "aria-label": "Close navigation menu", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18, ease: EASE }, className: "fixed inset-0 z-40 bg-black/22 lg:hidden", onClick: () => setMenuOpen(false) }),
    h(ft.div, { key: "panel", initial: { opacity: 0, y: -10, scale: 0.92 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -8, scale: 0.96 }, transition: { type: "spring", duration: 0.32, bounce: 0.08 },
      className: "mobile-nav-panel fixed right-3 top-[68px] z-50 w-[min(16rem,calc(100vw-1.5rem))] origin-top-right overflow-hidden rounded-[26px] border border-white/10 bg-black/84 p-2.5 shadow-[0_26px_56px_rgba(0,0,0,0.46)] backdrop-blur-2xl lg:hidden" },
      h("div", { className: "pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" }),
      h("div", { className: "mb-2 px-2 pt-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-white/34" }, "Navigation"),
      h("div", { className: "flex flex-col gap-1.5" }, items.map((it, i) => h(ft.a, { key: it.id, href: hrefFor(it), onClick: goTo(it), ...linkAttrs(it),
        className: `group flex items-center justify-between rounded-[18px] px-4 py-3 text-[15px] transition-colors ${activeId === it.id ? "bg-white/[0.09] text-white" : "text-white/72 hover:bg-white/[0.05] hover:text-white"}`,
        initial: { opacity: 0, x: 14 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 8 }, transition: { type: "spring", duration: 0.28, bounce: 0.06, delay: 0.025 + i * 0.025 } },
        h("span", null, label(it)), h("span", { className: `h-1.5 w-1.5 rounded-full transition-all duration-200 ${activeId === it.id ? "bg-white/90" : "bg-white/0 group-hover:bg-white/40"}` })))))
  ];
  return h(ft.header, { initial: { y: -72, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { type: "spring", duration: 0.5, bounce: 0.08, opacity: { duration: 0.6 } }, className: "fixed inset-x-0 top-0 z-50" },
    h("div", { className: barClass }, h("div", { className: "w-full px-2 sm:px-3 lg:px-4" }, h("div", { className: "py-1.5" },
      h("div", { className: "grid min-h-[48px] grid-cols-[1fr_auto] items-center gap-2 lg:grid-cols-[1fr_auto_1fr]" },
        brand, desktopNav, h("div", { className: "flex items-center justify-end gap-3" }, themeSwitcher, burger))))),
    h(Dl, null, panel));
}
