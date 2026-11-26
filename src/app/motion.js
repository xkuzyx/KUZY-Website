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

const { createElement: e, forwardRef, useContext, createContext, useRef, useCallback } = H;

/** { scale: 0..1 theme motion intensity, reduced: true when motion must be calm (OS setting) } */
export const MotionContext = createContext({ scale: 1, reduced: false });

// ---- PRESETS (edit to taste) -------------------------------------------------------------------------------
export const PRESETS = {
  ease: [0.22, 1, 0.36, 1],                                   // smooth "out-expo"-like curve
  slide: { type: "spring", duration: 0.62, bounce: 0.04 },   // text / rows: soft, light slide (+0.1s vs before)
  pop: { type: "spring", duration: 0.6, bounce: 0.18 },     // zoom-in (scale) on cards and text
  fade: { duration: 0.75 },
  hover: { type: "spring", stiffness: 420, damping: 24, mass: 0.6 },
  minSlide: 16, maxSlide: 38,        // px a reveal travels (before theme scaling)
  cardPop: 0.07,                     // cards start 7% smaller and zoom to full size
  textPop: 0.025,                    // text/rows start 2.5% smaller (a little zoom)
  viewportAmount: 0.12,              // how much of an element must be visible to start
  viewportMargin: "0px 0px -6% 0px"  // start slightly before it is fully on screen
};

const CARD = /rounded-\[(2\d|3\d)px\]|rounded-(2xl|3xl)|panel-card/;
const isNum = (v) => typeof v === "number" && isFinite(v);
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

/** Upgrade the props of ONE motion element. Pure: returns the same object when nothing needs to change. */
export function enhance(props, ctx, doneRef) {
  const k = ctx && ctx.reduced ? 0 : clamp(isNum(ctx && ctx.scale) ? ctx.scale : 1, 0, 1);
  let out = props;
  const wi = props.whileInView, init = props.initial;
  const reveal = wi && typeof wi === "object" && init && typeof init === "object" && !props.variants;

  if (reveal) {
    const moving = isNum(init.x) || isNum(init.y) || isNum(init.scale);
    const next = { ...init };
    if (moving) {
      const card = CARD.test(String(props.className || ""));
      const dist = (d) => (d === 0 ? 0 : Math.sign(d) * clamp(Math.abs(d) * 1.35, PRESETS.minSlide, PRESETS.maxSlide) * k);
      if (isNum(init.y)) next.y = dist(init.y);
      if (isNum(init.x)) next.x = dist(init.x);
      if (isNum(init.scale) && init.scale < 1) next.scale = 1 - (1 - init.scale) * k;
      else if (init.scale == null && k > 0) next.scale = 1 - (card ? PRESETS.cardPop : PRESETS.textPop) * k;
      const delay = (props.transition && props.transition.delay) || 0;
      const transition = {
        delay,
        opacity: { ...PRESETS.fade, ease: PRESETS.ease, delay },
        y: { ...PRESETS.slide, delay }, x: { ...PRESETS.slide, delay },
        scale: { ...PRESETS.pop, delay },
        default: { duration: 0.8, ease: PRESETS.ease, delay }
      };
      const vp = props.viewport || {};
      const viewport = { ...vp, amount: isNum(vp.amount) ? Math.min(vp.amount, PRESETS.viewportAmount + 0.04) : PRESETS.viewportAmount, margin: vp.margin || PRESETS.viewportMargin };
      // the target must name scale too, otherwise a zoomed-out start would never return to full size
      const target = isNum(next.scale) && !isNum(wi.scale) ? { ...wi, scale: 1 } : wi;
      out = { ...out, initial: next, whileInView: target, transition, viewport,
        style: { willChange: "transform, opacity", transform: "translateZ(0)", ...(props.style || {}) },
        onAnimationComplete: (def) => { const n = doneRef && doneRef.current; if (n && n.style) n.style.willChange = "auto"; if (props.onAnimationComplete) props.onAnimationComplete(def); } };
    }
  }

  const spring = (t) => (t && typeof t === "object" && !("transition" in t) ? { ...t, transition: PRESETS.hover } : t);
  if (props.whileHover && typeof props.whileHover === "object") { if (out === props) out = { ...props }; out.whileHover = spring(props.whileHover); }
  if (props.whileTap && typeof props.whileTap === "object") { if (out === props) out = { ...props }; out.whileTap = spring(props.whileTap); }
  return out;
}

/** Wraps framer-motion's `motion` proxy: ft.div / ft.a / ... keep the exact same API. */
export function createMotionProxy(rawMotion, _React) {
  const cache = new Map();
  const make = (tag) => {
    const Raw = rawMotion[tag];
    const Wrapped = forwardRef(function KzMotion(props, ref) {
      const ctx = useContext(MotionContext);
      const node = useRef(null);
      const setRef = useCallback((n) => { node.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }, [ref]);
      return e(Raw, { ...enhance(props, ctx, node), ref: setRef });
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
