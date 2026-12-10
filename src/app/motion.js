// MOTION LAYER - one place that decides how everything on the site moves.
//
// Every animated element in the site is a framer-motion element (`ft.div`, `ft.a` ...). `ft` is wrapped here
// (see src/vendor/vendor.js) so that, without touching any section code:
//   * scroll reveals ("whileInView") use springs: a soft SLIDE for text/rows and a SLIDE + POP (slight scale-up)
//     for cards. Same feel on desktop and mobile; mobile no longer gets a weaker variant.
//   * hover / tap get a springy pop.
//   * how far things slide and how big the pop is scales with the ACTIVE THEME's `motion` value
//     (config/themes.config.js). motion 0 = fade only. OS "reduce motion" = calm fade only.
//   * the browser is told which properties will change only while the animation runs (smoother on phones).
//
// Tune the feel in the PRESETS block below - nothing else needs to change.
import { H } from "../vendor/vendor.raw.js";

const { createElement: e, forwardRef, useContext, createContext, useRef, useCallback, useState, useEffect } = H;

/** { scale: 0..1 theme motion intensity, reduced: true when motion must be calm (OS setting) } */
export const MotionContext = createContext({ scale: 1, reduced: false });

// ---- PRESETS (edit to taste) -------------------------------------------------------------------------------
export const PRESETS = {
  ease: [0.22, 1, 0.36, 1],                                   // smooth "out-expo"-like curve
  slide: { type: "spring", duration: 0.72, bounce: 0.04 },   // text / rows: soft, light slide 
  pop: { type: "spring", duration: 0.7, bounce: 0.16 },     // zoom-in (scale) on cards and text
  fade: { duration: 0.5 },
  hover: { type: "spring", stiffness: 300, damping: 24, mass: 0.7 },
  minSlide: 16, maxSlide: 38,        // px a reveal travels (before theme scaling)
  cardPop: 0.07,                     // cards start 7% smaller and zoom to full size
  textPop: 0.025,                    // text/rows start 2.5% smaller (a little zoom)
  // ---- CLEAN REVEAL GATE (see "reveal gate" below) ----
  showAmount: 0.5,        // share of an element that must be on screen before it reveals (so it is never animating while cut off by the screen edge)
  showScreen: 0.3,       // ...but for tall elements, never more than this share of the SCREEN height (a tall form must not wait to be 70% visible)
  groupStagger: 0.05,     // seconds between neighbouring cards of the same group (a row, a grid) so they cascade as ONE movement
  maxStagger: 0.25,       // the cascade never takes longer than this, however many cards arrive together
  imageWait: 500,         // ms to wait for the images inside a card to load + decode before revealing it (then it reveals anyway)
};

const CARD = /rounded-\[(2\d|3\d)px\]|rounded-(2xl|3xl)|panel-card/;
const isNum = (v) => typeof v === "number" && isFinite(v);
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

/** The reveal recipe of ONE element: where it starts, where it ends, how it moves. null = not a (moving) scroll reveal. */
export function revealPlan(props, ctx) {
  const k = ctx && ctx.reduced ? 0 : clamp(isNum(ctx && ctx.scale) ? ctx.scale : 1, 0, 1);
  const wi = props.whileInView, init = props.initial;
  if (!(wi && typeof wi === "object" && init && typeof init === "object" && !props.variants && props.animate == null)) return null;
  if (!(isNum(init.x) || isNum(init.y) || isNum(init.scale))) return null;
  const next = { ...init };
  const card = CARD.test(String(props.className || ""));
  const dist = (d) => (d === 0 ? 0 : Math.sign(d) * clamp(Math.abs(d) * 1.35, PRESETS.minSlide, PRESETS.maxSlide) * k);
  if (isNum(init.y)) next.y = dist(init.y);
  if (isNum(init.x)) next.x = dist(init.x);
  if (isNum(init.scale) && init.scale < 1) next.scale = 1 - (1 - init.scale) * k;
  else if (init.scale == null && k > 0) next.scale = 1 - (card ? PRESETS.cardPop : PRESETS.textPop) * k;
  // the target must name scale too, otherwise a zoomed-out start would never return to full size
  const target = isNum(next.scale) && !isNum(wi.scale) ? { ...wi, scale: 1 } : wi;
  return { init: next, target, own: (props.transition && props.transition.delay) || 0 };
}

/** The springs for a reveal that starts after `delay` seconds (instant = skip the animation, just show it). */
const revealTransition = (delay, instant) => instant ? { duration: 0 } : ({
  delay,
  opacity: { ...PRESETS.fade, ease: PRESETS.ease, delay },
  y: { ...PRESETS.slide, delay }, x: { ...PRESETS.slide, delay },
  scale: { ...PRESETS.pop, delay },
  default: { duration: 0.8, ease: PRESETS.ease, delay }
});

/** Hover / tap springs (the reveal itself is handled by the gate below). Pure: returns the same object when nothing changes. */
export function enhance(props) {
  let out = props;
  const spring = (t) => (t && typeof t === "object" && !("transition" in t) ? { ...t, transition: PRESETS.hover } : t);
  if (props.whileHover && typeof props.whileHover === "object") { if (out === props) out = { ...props }; out.whileHover = spring(props.whileHover); }
  if (props.whileTap && typeof props.whileTap === "object") { if (out === props) out = { ...props }; out.whileTap = spring(props.whileTap); }
  return out;
}

// ---- REVEAL GATE -------------------------------------------------------------------------------------------------
// Why this exists: framer's own `whileInView` starts every element on its own the moment a sliver of it is visible, with a
// fixed per-card delay. On a real scroll that meant cards sliding while still half cut off by the screen edge, neighbours at
// different stages of the same slide, and images popping in mid-animation (they were still loading) - it looked glitchy.
// Now ONE gate decides when things start:
//   1. an element waits until a good part of it is on screen (PRESETS.showAmount / showScreen), not when a sliver peeks in;
//   2. it waits (max PRESETS.imageWait) for its images to load + decode, so it never animates half-drawn;
//   3. everything that becomes ready together (a row, a whole grid) is revealed as ONE cascade, in reading order;
//   4. anything the visitor has already scrolled past (anchor jumps, reload mid-page) just appears, with no animation;
//   5. at the very bottom of the page, whatever is on screen is revealed even if it can never reach the trigger line.
// The animation itself (slide + pop + fade springs above) is unchanged.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const gate = (() => {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return null;
  const subs = new Map();            // element -> callback({ delay, instant })
  let pending = [];                  // elements that reached the trigger line, waiting for the next group flush
  let flushing = false, sweepTimer = 0, fontsDone = false;

  // Start loading + decoding an element's images the moment it mounts (long before it is revealed), so by reveal time they are ready.
  const prewarm = (el) => el.querySelectorAll("img").forEach((im) => { if (im.loading === "lazy" && !im.complete) im.loading = "eager"; if (im.decode) im.decode().catch(() => {}); });
  const settle = (els) => {          // resolve when every image in these elements is decoded (or after the time limit)
    const imgs = els.flatMap((el) => Array.from(el.querySelectorAll("img")));
    imgs.forEach((im) => { if (im.loading === "lazy" && !im.complete) im.loading = "eager"; });
    const work = imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()));
    if (!fontsDone && document.fonts && document.fonts.ready) { fontsDone = true; work.push(document.fonts.ready.catch(() => {})); }
    return work.length ? Promise.race([Promise.all(work), wait(PRESETS.imageWait)]) : Promise.resolve();
  };
  const fire = (el, opts) => { const cb = subs.get(el); if (!cb) return; subs.delete(el); io.unobserve(el); cb(opts); };
  const flush = async () => {
    if (flushing) return; flushing = true;
    while (pending.length) {
      const group = pending.splice(0).filter((el) => subs.has(el));
      const box = (el) => el.getBoundingClientRect();
      group.sort((a, b) => { const A = box(a), B = box(b); const rowA = Math.round(A.top / 40), rowB = Math.round(B.top / 40); return rowA - rowB || A.left - B.left; });
      await settle(group);
      group.forEach((el, i) => fire(el, { delay: Math.min(i * PRESETS.groupStagger, PRESETS.maxStagger), instant: false }));
    }
    flushing = false;
  };
  const queue = (el) => { if (!subs.has(el) || pending.includes(el)) return; pending.push(el); Promise.resolve().then(flush); };

  const steps = Array.from({ length: 21 }, (_, i) => i / 20);
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!subs.has(en.target)) continue;
      const r = en.boundingClientRect, vh = en.rootBounds ? en.rootBounds.height : window.innerHeight;
      if (en.isIntersecting) {
        const need = Math.min(PRESETS.showAmount, (PRESETS.showScreen * vh) / Math.max(r.height, 1));
        if (en.intersectionRatio >= need - 0.001) queue(en.target);
      } else if (r.bottom < (en.rootBounds ? en.rootBounds.top : 0)) fire(en.target, { delay: 0, instant: true });   // already scrolled past
    }
  }, { threshold: steps, rootMargin: "0px" });

  // Catches what the observer cannot: elements skipped by a fast scroll / anchor jump, and the bottom of the page.
  const sweep = () => {
    sweepTimer = 0;
    const vh = window.innerHeight, atEnd = vh + window.scrollY >= document.documentElement.scrollHeight - 4;
    for (const el of Array.from(subs.keys())) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) fire(el, { delay: 0, instant: true });
      else if (atEnd && r.top < vh && r.bottom > 0) queue(el);
    }
  };
  const kick = () => { if (!sweepTimer) sweepTimer = setTimeout(sweep, 120); };
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });

  return {
    watch(el, cb) { prewarm(el); subs.set(el, cb); io.observe(el); kick(); return () => { subs.delete(el); io.unobserve(el); pending = pending.filter((x) => x !== el); }; }
  };
})();

/** Wraps framer-motion's `motion` proxy: ft.div / ft.a / ... keep the exact same API. */
export function createMotionProxy(rawMotion, _React) {
  const cache = new Map();
  const make = (tag) => {
    const Raw = rawMotion[tag];
    const Wrapped = forwardRef(function KzMotion(props, ref) {
      const ctx = useContext(MotionContext);
      const node = useRef(null);
      const plan = useRef(undefined);
      if (plan.current === undefined) plan.current = revealPlan(props, ctx);   // decided once, at mount
      const pl = plan.current;
      const [go, setGo] = useState(null);                                        // null = waiting, {delay, instant} = reveal now
      const setRef = useCallback((n) => { node.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }, [ref]);
      useEffect(() => {
        if (!pl) return;
        if (!gate) { setGo({ delay: 0, instant: true }); return; }
        return gate.watch(node.current, setGo);
      }, []);
      let p = enhance(props);
      if (pl) {
        const { whileInView, viewport, ...rest } = p;
        p = { ...rest, initial: pl.init, animate: go ? pl.target : pl.init,
          transition: go ? revealTransition(go.delay + (go.delay === 0 ? Math.min(pl.own, 0.1) : 0), go.instant) : { duration: 0 },
          style: { willChange: "transform, opacity", transform: "translateZ(0)", ...(props.style || {}) },
          onAnimationComplete: (def) => { const n = node.current; if (go && n && n.style) n.style.willChange = "auto"; if (props.onAnimationComplete) props.onAnimationComplete(def); } };
      }
      return e(Raw, { ...p, ref: setRef });
    });
    Wrapped.displayName = `kz.${String(tag)}`;
    return Wrapped;
  };
  return new Proxy(rawMotion, {
    get(target, tag) {
      if (typeof tag !== "string" || typeof target[tag] === "undefined") return target[tag];
      if (!cache.has(tag)) cache.set(tag, make(tag));
      return cache.get(tag);
    }
  });
}
