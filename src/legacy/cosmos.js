import { H, v } from "../vendor/vendor.js";
import { da } from "../app/i18n.js";
const W1 = { home: { gradient: "radial-gradient(ellipse_at_top,var(--kz-cosmos-core)_0%,var(--kz-cosmos-mid)_36%,var(--kz-bg-deep)_66%,var(--color-black)_100%)", nebulae: [{ pos: "-left-[12%] top-[6%]", color: "color-mix(in srgb, var(--kz-tint) calc(8.0% * var(--kz-tint-strength)), transparent)", size: "h-[28rem] w-[34rem]", mx: 18, my: 12 }, { pos: "right-[-10%] top-[18%]", color: "color-mix(in srgb, var(--kz-tint) calc(8.0% * var(--kz-tint-strength)), transparent)", size: "h-[24rem] w-[28rem]", mx: -14, my: 10 }, { pos: "bottom-[10%] left-[30%]", color: "color-mix(in srgb, var(--kz-tint) calc(5.0% * var(--kz-tint-strength)), transparent)", size: "h-[20rem] w-[24rem]", mx: 10, my: -8 }], discs: [{ pos: "-left-[28%] top-[-8%]", size: "h-[96rem] w-[96rem]", mx: 11, my: 8, glow: "color-mix(in srgb, var(--kz-tint) calc(5.0% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.08, coreOpacity: 0 }, { pos: "right-[-18%] top-[2%]", size: "h-[72rem] w-[72rem]", mx: -16, my: 12, glow: "color-mix(in srgb, var(--kz-tint) calc(4.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.06, coreOpacity: 0 }, { pos: "left-[2%] bottom-[-34%]", size: "h-[110rem] w-[110rem]", mx: 7, my: -7, glow: "color-mix(in srgb, var(--kz-tint) calc(4.0% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.05, coreOpacity: 0 }], dotSize1: 200, dotSize2: 130, dotOpacity1: 0.14, dotOpacity2: 0.08, starSeed: 0 }, projects: { gradient: "radial-gradient(ellipse_at_20%_10%,var(--kz-cosmos-core)_0%,var(--kz-cosmos-mid)_36%,var(--kz-bg-deep)_66%,var(--color-black)_100%)", nebulae: [{ pos: "-left-[8%] top-[14%]", color: "color-mix(in srgb, var(--kz-tint) calc(9.0% * var(--kz-tint-strength)), transparent)", size: "h-[26rem] w-[30rem]", mx: 16, my: 10 }, { pos: "right-[-6%] top-[8%]", color: "color-mix(in srgb, var(--kz-tint) calc(7.0% * var(--kz-tint-strength)), transparent)", size: "h-[22rem] w-[26rem]", mx: -12, my: 8 }, { pos: "bottom-[16%] right-[20%]", color: "color-mix(in srgb, var(--kz-tint) calc(5.0% * var(--kz-tint-strength)), transparent)", size: "h-[18rem] w-[22rem]", mx: -8, my: -10 }], discs: [{ pos: "left-[-18%] top-[-10%]", size: "h-[78rem] w-[78rem]", mx: 10, my: 8, glow: "color-mix(in srgb, var(--kz-tint) calc(4.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.06, coreOpacity: 0 }, { pos: "right-[-16%] bottom-[-28%]", size: "h-[70rem] w-[70rem]", mx: -12, my: -10, glow: "color-mix(in srgb, var(--kz-tint) calc(4.0% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.05, coreOpacity: 0 }], dotSize1: 220, dotSize2: 135, dotOpacity1: 0.12, dotOpacity2: 0.07, starSeed: 100 }, mylife: { gradient: "radial-gradient(ellipse_at_78%_20%,var(--kz-cosmos-core)_0%,var(--kz-cosmos-mid)_36%,var(--kz-bg-deep)_66%,var(--color-black)_100%)", nebulae: [{ pos: "-left-[6%] top-[10%]", color: "color-mix(in srgb, var(--kz-tint) calc(6.0% * var(--kz-tint-strength)), transparent)", size: "h-[24rem] w-[28rem]", mx: 14, my: 11 }, { pos: "right-[-8%] bottom-[12%]", color: "color-mix(in srgb, var(--kz-tint) calc(7.0% * var(--kz-tint-strength)), transparent)", size: "h-[22rem] w-[26rem]", mx: -16, my: -9 }, { pos: "left-[40%] top-[40%]", color: "color-mix(in srgb, var(--kz-tint) calc(4.0% * var(--kz-tint-strength)), transparent)", size: "h-[20rem] w-[24rem]", mx: 8, my: 6 }], discs: [{ pos: "left-[-16%] top-[2%]", size: "h-[68rem] w-[68rem]", mx: 9, my: 9, glow: "color-mix(in srgb, var(--kz-tint) calc(4.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.06, coreOpacity: 0 }, { pos: "right-[-24%] top-[-12%]", size: "h-[86rem] w-[86rem]", mx: -10, my: 6, glow: "color-mix(in srgb, var(--kz-tint) calc(3.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.045, coreOpacity: 0 }], dotSize1: 230, dotSize2: 140, dotOpacity1: 0.12, dotOpacity2: 0.06, starSeed: 200 }, contact: { gradient: "radial-gradient(ellipse_at_50%_80%,var(--kz-cosmos-core)_0%,var(--kz-cosmos-mid)_36%,var(--kz-bg-deep)_66%,var(--color-black)_100%)", nebulae: [{ pos: "-left-[10%] bottom-[10%]", color: "color-mix(in srgb, var(--kz-tint) calc(8.0% * var(--kz-tint-strength)), transparent)", size: "h-[26rem] w-[30rem]", mx: 15, my: -10 }, { pos: "right-[-6%] top-[12%]", color: "color-mix(in srgb, var(--kz-tint) calc(8.0% * var(--kz-tint-strength)), transparent)", size: "h-[22rem] w-[26rem]", mx: -13, my: 9 }, { pos: "left-[25%] top-[20%]", color: "color-mix(in srgb, var(--kz-tint) calc(4.0% * var(--kz-tint-strength)), transparent)", size: "h-[18rem] w-[22rem]", mx: 10, my: 7 }], discs: [{ pos: "-left-[18%] bottom-[-18%]", size: "h-[76rem] w-[76rem]", mx: 10, my: -8, glow: "color-mix(in srgb, var(--kz-tint) calc(4.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.06, coreOpacity: 0 }, { pos: "right-[-12%] top-[-10%]", size: "h-[64rem] w-[64rem]", mx: -11, my: 8, glow: "color-mix(in srgb, var(--kz-tint) calc(4.0% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.05, coreOpacity: 0 }], dotSize1: 240, dotSize2: 145, dotOpacity1: 0.11, dotOpacity2: 0.06, starSeed: 300 }, footer: { gradient: "radial-gradient(ellipse_at_50%_50%,var(--kz-cosmos-core)_0%,var(--kz-cosmos-mid)_36%,var(--kz-bg-deep)_66%,var(--color-black)_100%)", nebulae: [{ pos: "left-[10%] top-[20%]", color: "color-mix(in srgb, var(--kz-tint) calc(6.0% * var(--kz-tint-strength)), transparent)", size: "h-[16rem] w-[20rem]", mx: 12, my: 8 }, { pos: "right-[10%] bottom-[10%]", color: "color-mix(in srgb, var(--kz-tint) calc(5.5% * var(--kz-tint-strength)), transparent)", size: "h-[14rem] w-[18rem]", mx: -10, my: -6 }], discs: [{ pos: "left-[-10%] top-[-18%]", size: "h-[52rem] w-[52rem]", mx: 8, my: 6, glow: "color-mix(in srgb, var(--kz-tint) calc(3.5% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.045, coreOpacity: 0 }, { pos: "right-[-8%] bottom-[-24%]", size: "h-[46rem] w-[46rem]", mx: -8, my: -5, glow: "color-mix(in srgb, var(--kz-tint) calc(3.0% * var(--kz-tint-strength)), transparent)", ringOpacity: 0.04, coreOpacity: 0 }], dotSize1: 260, dotSize2: 148, dotOpacity1: 0.1, dotOpacity2: 0.05, starSeed: 400 } };
function ff(e, i, s, o, u, h) {
  return Array.from({ length: i }, (f, m) => ({ left: `${((m + e) * 37 + 13) % 100}%`, top: `${((m + e) * 53 + 7) % 100}%`, size: s + m % 4 * o, opacity: u + m % 5 * h }));
}
// ---- Cosmos background (desktop only; phones use MobileBackdrop) ------------------------------------------------------
// PERFORMANCE NOTES (why the Projects section used to show only the background for a few seconds, then lag):
//  * every mouse move used to call setState in EVERY cosmos instance (one per section) = re-render of ~90 star <span>s each time;
//    now ONE shared pointer listener moves the layers through refs (no React re-render at all), batched with requestAnimationFrame,
//    and only for cosmos layers that are on screen.
//  * the huge discs / nebulae used CSS blur (blur-3xl / blur-[110px]) on top of a radial gradient that is already soft. Live blur on
//    layers that big is very expensive to paint, which stalled the main thread right when the section scrolled in. The gradient
//    alone looks the same, so the blur filter is gone.
//  * star layers are built once per variant (useMemo) instead of on every render.
const PARALLAX = new Set();            // instances currently on screen: each is a function (x, y) => void
let pointer = { x: 0, y: 0 }, frame = 0, listening = false;
const flush = () => { frame = 0; PARALLAX.forEach((apply) => apply(pointer.x, pointer.y)); };
const onPointer = (g) => {
  pointer = { x: (g.clientX / window.innerWidth - 0.5) * 2, y: (g.clientY / window.innerHeight - 0.5) * 2 };
  if (!frame) frame = requestAnimationFrame(flush);
};
const subscribe = (apply) => {
  PARALLAX.add(apply);
  if (!listening) { listening = true; window.addEventListener("mousemove", onPointer, { passive: true }); }
  apply(pointer.x, pointer.y);
  return () => {
    PARALLAX.delete(apply);
    if (!PARALLAX.size && listening) { listening = false; window.removeEventListener("mousemove", onPointer); if (frame) { cancelAnimationFrame(frame); frame = 0; } }
  };
};
const Vi = ({ variant: e = "home" }) => {
  const i = da(), u = W1[e] || W1.home, root = H.useRef(null);
  H.useEffect(() => {
    const el = root.current;
    if (i || !el) return;
    const layers = Array.from(el.querySelectorAll("[data-mx]"));
    const apply = (x, y) => { for (const n of layers) n.style.transform = `translate(${x * +n.dataset.mx}px, ${y * +n.dataset.my}px)`; };
    let off = null;
    const on = () => { if (!off) off = subscribe(apply); }, stop = () => { if (off) { off(); off = null; } };
    if (!("IntersectionObserver" in window)) { on(); return stop; }
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? on() : stop()), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, [i]);
  const stars = H.useMemo(() => {
    const s = (p) => p.map((g, x) => v.jsx("span", { className: "absolute rounded-full bg-white", style: { left: g.left, top: g.top, width: g.size, height: g.size, opacity: g.opacity, boxShadow: g.size > 2 ? `0 0 ${g.size * 3}px color-mix(in srgb, var(--color-white) 16%, transparent)` : void 0 } }, x));
    return { a: s(ff(u.starSeed, 50, 1, 0.25, 0.1, 0.04)), b: s(ff(u.starSeed + 50, 30, 1.4, 0.3, 0.16, 0.05)), c: s(ff(u.starSeed + 80, 12, 2, 0.45, 0.22, 0.07)) };
  }, [u]);
  if (i) return null; // (after the hooks: returning earlier crashed React when the layout flipped between desktop and mobile)
  const move = "transition-transform ease-out";   // (no permanent will-change: ~10 huge always-promoted layers cost more GPU memory than they save)
  return v.jsxs("div", { ref: root, className: "kz-cosmos pointer-events-none absolute inset-0 overflow-hidden", children: [
    v.jsx("div", { className: "absolute inset-0", style: { background: u.gradient } }),
    u.discs.map((p, g) => v.jsxs("div", { "data-mx": p.mx, "data-my": p.my, className: `absolute ${p.pos} ${p.size} rounded-full ${move} duration-[900ms]`, children: [
      v.jsx("div", { className: "absolute inset-0 rounded-full", style: { background: "transparent", boxShadow: `inset 0 0 0 1px color-mix(in srgb, var(--kz-tint) calc(${(p.ringOpacity * 100).toFixed(1)}% * var(--kz-tint-strength)), transparent)` } }),
      v.jsx("div", { className: "absolute inset-[-2%] rounded-full", style: { background: `radial-gradient(circle, ${p.glow} 0%, transparent 64%)` } }),
      v.jsx("div", { className: "absolute inset-[6%] rounded-full border border-white/6", style: { opacity: p.ringOpacity * 0.55 } })] }, `disc-${g}`)),
    u.nebulae.map((p, g) => v.jsx("div", { "data-mx": p.mx, "data-my": p.my, className: `absolute ${p.pos} ${p.size} rounded-full ${move} duration-700`, style: { background: `radial-gradient(circle, ${p.color}, transparent 62%)` } }, g)),
    v.jsx("div", { "data-mx": 4, "data-my": 3, className: `absolute inset-0 ${move} duration-[600ms]`, children: stars.a }),
    v.jsx("div", { "data-mx": 12, "data-my": 9, className: `absolute inset-0 ${move} duration-500`, children: stars.b }),
    v.jsx("div", { "data-mx": 22, "data-my": 16, className: `absolute inset-0 ${move} duration-[400ms]`, children: stars.c }),
    v.jsx("div", { className: "absolute inset-0", style: { opacity: u.dotOpacity1, backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--color-white) 50%, transparent) 0.8px, transparent 1px)", backgroundSize: `${u.dotSize1}px ${u.dotSize1}px` } }),
    v.jsx("div", { className: "absolute inset-0", style: { opacity: u.dotOpacity2, backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--color-white) 40%, transparent) 0.6px, transparent 1px)", backgroundSize: `${u.dotSize2}px ${u.dotSize2}px` } }),
    v.jsx("div", { className: "absolute inset-0 kz-vignette" })] });
};
export { W1, ff, Vi };
