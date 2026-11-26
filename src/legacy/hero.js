import { siteAsset, logoSet } from "../app/runtimeConfig.js";
import { Al, Dl, H, Le, M4, P4, W4, ft, v } from "../vendor/vendor.js";
import { Ha, da } from "../app/i18n.js";
import { k3 } from "./siteState.js";
import { Vi } from "./cosmos.js";
import { Tl, wl } from "./motionPresets.js";
import { statCards } from "../app/stats.js";
import { heroVideoVisible } from "../core/hero.mjs";
import { F1, P1, Uf, ha, j3, v3, z3 } from "./icons.js";
const $1 = siteAsset("heroVideo", "./motion.mp4");
const Y3 = () => {
  const e = Le.c(1);
  let i;
  return e[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (i = v.jsx(ft.div, { id: "hero-full-logo", className: "mb-10 flex justify-center", initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 }, children: v.jsx("img", { src: siteAsset("heroLogo", "./logo.webp"), ...logoSet(), alt: "KUZY", width: 880, height: 318, decoding: "async", fetchPriority: "high", className: "h-[clamp(92px,15vw,152px)] w-auto" }) }), e[0] = i) : i = e[0], i;
};
const I1 = () => {
  const e = Le.c(1);
  let i;
  return e[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (i = v.jsx("svg", { viewBox: "0 0 64 32", "aria-hidden": "true", className: "mx-auto h-[1.05em] w-[1.9em]", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: v.jsx("path", { d: "M4 16C8.8 8.4 13.2 6 17.5 6C25 6 28.5 16 32 16C35.5 16 39 6 46.5 6C50.8 6 55.2 8.4 60 16C55.2 23.6 50.8 26 46.5 26C39 26 35.5 16 32 16C28.5 16 25 26 17.5 26C13.2 26 8.8 23.6 4 16Z", stroke: "currentColor", strokeWidth: "3.2", strokeLinecap: "round", strokeLinejoin: "round" }) }), e[0] = i) : i = e[0], i;
};
const ty = (e) => {
  const i = e.trim().toLowerCase();
  return i === "\u221E" || i === "infinity" || i === "inf";
};
const q3 = ({ content } = {}) => {
  const { t: e, language: i } = Ha(), s = da(), o = H.useRef(null), u = H.useRef(null), h = H.useRef(null), f = H.useRef(null), { state: m } = k3("kuzy"), [y, p] = H.useState(true), [g, x] = H.useState(0.55), [S, E] = H.useState(false), [_, N] = H.useState(false), [M, R] = H.useState(false), [U, B] = H.useState(false), [k, Q] = H.useState(true), { scrollYProgress: tt } = P4({ target: o, offset: ["start start", "end start"] }), J = Al(tt, [0, 0.28, 0.52], [1, 0.88, 0]), P = Al(tt, [0, 0.22, 0.52], [0.04, 0.38, 0.95]), I = Al(tt, [0, 0.52], [1, 1.42]), F = Al(tt, [0, 0.52], [0, 30]), nt = W4`blur(${F}px)`, ut = Al(tt, [0, 0.15, 0.28], [1, 1, 0]), mt = H.useRef(null), [gt, yt] = H.useState(false);
  H.useEffect(() => {
    if (s) {
      yt(true);
      return;
    }
    const Z = mt.current;
    if (!Z) return;
    const at = new IntersectionObserver(([vt]) => {
      vt.isIntersecting ? yt(true) : vt.boundingClientRect.top > 0 && yt(false);
    }, { threshold: 0.35 });
    return at.observe(Z), () => at.disconnect();
  }, [s]);
  const z = H.useCallback((Z) => {
    const at = u.current;
    if (!at) return;
    R(Z > 0.42);
    const vt = Z >= 0.58;
    vt && !at.paused && at.pause(), !vt && at.paused && at.play().catch(() => {
    });
    const St = 0.1, Et = 0.52, Ht = Z <= St ? 1 : Z >= Et ? 0 : 1 - (Z - St) / (Et - St), Ot = y ? 0 : Math.max(0, Math.min(1, g * Ht));
    at.volume = Ot, at.muted = y || Ot <= 1e-3 || vt;
  }, [y, g]);
  H.useEffect(() => {
    s || z(tt.get());
  }, [z, tt, s]), M4(tt, "change", (Z) => {
    s || z(Z);
  }), H.useEffect(() => {
    if (!s) return;
    const Z = h.current, at = f.current;
    if (!Z || !at) return;
    const vt = (Et) => {
      if (!Et) {
        Z.pause();
        return;
      }
      U || Z.play().catch(() => {
      });
    };
    vt(true);
    const St = new IntersectionObserver(([Et]) => {
      vt(Et.isIntersecting && Et.intersectionRatio > 0.35);
    }, { threshold: [0.1, 0.35, 0.6] });
    return St.observe(at), () => St.disconnect();
  }, [s, U]), H.useEffect(() => {
    if (!s) return;
    const Z = h.current;
    if (!Z) return;
    const at = () => {
      B(Z.paused);
    }, vt = () => B(false), St = () => B(true);
    return Z.addEventListener("play", vt), Z.addEventListener("playing", vt), Z.addEventListener("pause", St), Z.addEventListener("ended", St), document.addEventListener("fullscreenchange", at), Z.addEventListener("webkitbeginfullscreen", vt), Z.addEventListener("webkitendfullscreen", at), () => {
      Z.removeEventListener("play", vt), Z.removeEventListener("playing", vt), Z.removeEventListener("pause", St), Z.removeEventListener("ended", St), document.removeEventListener("fullscreenchange", at), Z.removeEventListener("webkitbeginfullscreen", vt), Z.removeEventListener("webkitendfullscreen", at);
    };
  }, [s]), H.useEffect(() => {
    if (!s) return;
    const Z = h.current;
    Z && (Z.muted = k, Z.volume = k ? 0 : 1);
  }, [s, k]);
  const K = () => {
    const Z = h.current;
    Z && (Z.paused ? (B(false), Z.play().catch(() => {
    })) : (B(true), Z.pause()));
  }, $ = () => {
    Q((Z) => !Z);
  }, lt = async () => {
    const Z = h.current;
    if (Z) try {
      if (Z.requestFullscreen) {
        await Z.requestFullscreen();
        return;
      }
      if (Z.webkitRequestFullscreen) {
        await Z.webkitRequestFullscreen();
        return;
      }
      Z.webkitEnterFullscreen && Z.webkitEnterFullscreen();
    } catch {
    }
  }, ct = () => p((Z) => !Z), w = (Z) => {
    const at = Number(Z.target.value);
    x(at), p(at === 0), N(true), setTimeout(() => N(false), 350);
  }, vid = heroVideoVisible(content, s), C = y ? 0 : g, X = m?.news?.find((Z) => Z.active !== false), W = X?.title?.en, et = X?.message?.en, it = X?.link?.url?.trim() || "", st = statCards(m?.metrics, e), ot = st.show ? st.cards : []; const sg = { "--kz-stat-n": Math.min(Math.max(ot.length, 1), 4), ...(ot.length ? {} : { display: "none" }) }
  return s ? v.jsxs(v.Fragment, { children: [v.jsxs("section", { id: "promo", className: "relative overflow-hidden bg-transparent px-4 pb-10 pt-24", children: [v.jsx(Vi, { variant: "home" }), v.jsxs(ft.div, { initial: { opacity: 0, y: 22, scale: 0.985 }, whileInView: { opacity: 1, y: 0, scale: 1 }, viewport: wl, transition: Tl, className: "mobile-reveal relative z-10 mx-auto max-w-xl", children: [vid && v.jsxs(ft.div, { ref: f, className: "mobile-reveal mobile-video-card relative mb-8 overflow-hidden rounded-[25px] border border-white/10 bg-black shadow-[0_22px_52px_rgba(0,0,0,0.28)]", initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: wl, transition: { ...Tl, delay: 0.04 }, children: [v.jsx("video", { ref: h, autoPlay: true, loop: true, playsInline: true, preload: "metadata", poster: siteAsset("heroPoster", "./poster.webp"), className: "block w-full h-auto bg-black", children: v.jsx("source", { src: $1, type: "video/mp4" }) }), v.jsx("div", { className: "pointer-events-none absolute inset-0 kz-video-shade" }), v.jsxs("div", { className: "absolute right-2 top-2 z-10 flex items-center gap-3 rounded-full border border-white/12 bg-black/48 px-1 py-1 backdrop-blur-xl", children: [v.jsx("button", { type: "button", onClick: $, className: "inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/80", "aria-label": k ? "Unmute video" : "Mute video", children: k ? v.jsx(F1, { className: "h-[12px] w-[12px]" }) : v.jsx(P1, { className: "h-[12px] w-[12px]" }) }), v.jsx("button", { type: "button", onClick: lt, className: "inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/80", "aria-label": "Open video fullscreen", children: v.jsx(v3, { className: "h-[12px] w-[12px]" }) })] }), v.jsx("button", { type: "button", onClick: K, className: "absolute bottom-2 right-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white backdrop-blur-xl", "aria-label": U ? "Play video" : "Pause video", children: U ? v.jsx(z3, { className: "h-4 w-4" }) : v.jsx(j3, { className: "h-4 w-4" }) })] }), v.jsxs(ft.div, { className: "mobile-reveal text-center", initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: wl, transition: { ...Tl, delay: 0.08 }, children: [v.jsx("div", { children: v.jsx("div", { id: "hero-full-logo", className: "mb-10 flex justify-center", children: v.jsx("img", { src: siteAsset("heroLogo", "./logo.webp"), ...logoSet(), alt: "KUZY", width: 880, height: 318, decoding: "async", fetchPriority: "high", className: "h-[clamp(92px,15vw,152px)] w-auto" }) }) }), v.jsxs("div", { className: "mb-8 flex items-center justify-center gap-3", children: [v.jsx("div", { className: "h-px w-7 bg-gradient-to-r from-transparent to-white/45" }), v.jsx("p", { className: "text-sm tracking-[0.08em] text-white/58", children: e.heroRole }), v.jsx("div", { className: "h-px w-7 bg-gradient-to-r from-white/45 to-transparent" })] }), et && v.jsxs(ft.div, { className: "mobile-reveal rounded-[28px] border border-white/10 bg-white/[0.05] p-4 text-left shadow-[0_18px_40px_rgba(0,0,0,0.16)] backdrop-blur-2xl", initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: wl, transition: { ...Tl, delay: 0.14 }, children: [v.jsxs("div", { className: "mb-4 flex items-start gap-3", children: [v.jsx("div", { className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]", children: v.jsx(Uf, { className: "h-5 w-5" }) }), v.jsxs("div", { className: "min-w-0", children: [v.jsx("div", { className: "mb-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/48", children: e.newsBadge }), v.jsx("div", { className: "text-[1.15rem] font-semibold text-white", children: W || e.newsBadge })] })] }), it && v.jsxs("a", { href: it, target: "_blank", rel: "noopener noreferrer", className: "mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/78 transition-colors duration-300 hover:border-white/18 hover:bg-white/[0.1] hover:text-white", children: [e.openLink, v.jsx(ha, { className: "h-4 w-4" })] }), v.jsx("p", { className: "leading-8 text-white/88", children: et })] })] })] })] }), v.jsxs("section", { id: "home", className: "relative z-[2] overflow-hidden bg-transparent px-4 pb-20 pt-4", children: [v.jsxs("div", { ref: mt, className: "mobile-section-bg absolute inset-0", children: [v.jsx(Vi, { variant: "home" })] }), v.jsxs("div", { id: "home-anchor", className: "relative z-10 mx-auto max-w-xl", children: [v.jsx(ft.div, { initial: { opacity: 0, y: 22, scale: 0.985 }, whileInView: { opacity: 1, y: 0, scale: 1 }, viewport: wl, transition: Tl, className: "mobile-reveal rounded-[28px] border border-white/10 bg-white/[0.045] p-5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl", children: v.jsx("div", { className: "space-y-5", children: e.bioParagraphs.map((Z, at) => v.jsx("p", { className: "leading-8 text-white/92", children: Z }, at)) }) }), v.jsx(ft.div, { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: wl, transition: { ...Tl, delay: 0.08 }, className: "mobile-reveal kz-stats mt-5 grid grid-cols-2 gap-3", style: sg, children: ot.map((Z, zi) => v.jsxs("div", { className: `${ot.length % 2 === 1 && zi === ot.length - 1 ? "kz-stat-wide " : ""}rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-5 text-center shadow-[0_16px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl`, children: [v.jsx("div", { className: "mb-1 flex min-h-[2rem] items-center justify-center text-[1.9rem] font-semibold text-white", children: ty(Z.value) ? v.jsx(I1, {}) : Z.value }), v.jsx("div", { className: "text-[0.68rem] tracking-[0.08em] text-white/72", children: Z.label })] }, Z.label)) })] })] })] }) : v.jsxs(v.Fragment, { children: [v.jsx("section", { id: "promo", ref: o, className: vid ? "relative h-[200vh]" : "relative h-0" }), vid && v.jsxs("div", { className: "pointer-events-none fixed inset-0 z-[1] overflow-hidden", children: [v.jsx(ft.video, { ref: u, autoPlay: true, loop: true, playsInline: true, preload: "auto", poster: siteAsset("heroPoster", "./poster.webp"), className: "absolute inset-0 h-full w-full object-cover", style: { opacity: J, scale: I, filter: nt, willChange: "transform, filter, opacity" }, children: v.jsx("source", { src: $1, type: "video/mp4" }) }), v.jsx(ft.div, { className: "absolute inset-0 bg-black", style: { opacity: P } }), v.jsx(ft.div, { style: { opacity: ut }, className: "absolute bottom-9 left-1/2 z-20 -translate-x-1/2", children: v.jsxs(ft.div, { animate: { y: [0, 8, 0] }, transition: { duration: 2, repeat: 1 / 0, ease: "easeInOut" }, className: "flex flex-col items-center gap-2", children: [v.jsx("span", { className: "text-xs uppercase tracking-[0.18em] text-white/78", children: e.scroll }), v.jsx("div", { className: "h-9 w-px bg-gradient-to-b from-white/70 to-transparent" })] }) })] }), v.jsx(Dl, { children: vid && !M && v.jsx(ft.div, { initial: { opacity: 0, y: 16, scale: 0.88 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 12, scale: 0.92 }, transition: { duration: 0.4, ease: "easeOut" }, className: "fixed bottom-5 right-5 z-50", onMouseEnter: () => E(true), onMouseLeave: () => E(false), children: v.jsxs(ft.div, { className: "flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-black/50 px-2.5 py-2 backdrop-blur-xl", animate: { scale: S ? 1.06 : 1, borderColor: S ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.12)", boxShadow: _ ? "0 10px 28px rgba(0,0,0,0.4), 0 0 18px rgba(255,255,255,0.08)" : S ? "0 12px 32px rgba(0,0,0,0.45), 0 0 12px rgba(255,255,255,0.04)" : "0 8px 20px rgba(0,0,0,0.3)" }, transition: { duration: 0.25 }, children: [v.jsx(ft.button, { type: "button", onClick: ct, className: "inline-flex h-[26px] w-[26px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/60", whileHover: { scale: 1.18, backgroundColor: "rgba(255,255,255,0.12)" }, whileTap: { scale: 0.85 }, "aria-label": y ? "Unmute video" : "Mute video", children: v.jsx(Dl, { mode: "wait", initial: false, children: y ? v.jsx(ft.div, { initial: { scale: 0.4, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.4, opacity: 0 }, transition: { duration: 0.15 }, children: v.jsx(F1, { size: 12 }) }, "off") : v.jsx(ft.div, { initial: { scale: 0.4, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.4, opacity: 0 }, transition: { duration: 0.15 }, children: v.jsx(P1, { size: 12 }) }, "on") }) }), v.jsxs("div", { className: "relative flex w-[84px] items-center", children: [v.jsx("input", { type: "range", min: 0, max: 1, step: 0.01, value: C, onChange: w, className: "relative z-10 block h-5 w-full cursor-pointer opacity-0", "aria-label": "Video volume" }), v.jsxs("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/[0.12]", children: [v.jsx(ft.div, { className: "absolute inset-y-0 left-0 rounded-full bg-white/60", animate: { width: `${C * 100}%`, boxShadow: _ ? "0 0 14px rgba(255,255,255,0.35)" : `0 0 ${4 + C * 6}px rgba(255,255,255,${0.08 + C * 0.1})` }, transition: { duration: 0.2, ease: "easeOut" } }), v.jsx(ft.div, { className: "pointer-events-none absolute top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.3)]", animate: { left: `calc(${C * 100}% - 4.5px)`, scale: S ? 1.35 : 1, boxShadow: S ? "0 0 10px rgba(255,255,255,0.4)" : "0 0 6px rgba(255,255,255,0.3)" }, transition: { duration: 0.2, ease: "easeOut" } })] })] })] }) }, "vol-ctrl") }), v.jsx("section", { id: "home", className: vid ? "relative z-[2] -mt-[100vh]" : "relative z-[2]", children: v.jsxs("div", { ref: mt, className: "relative overflow-hidden", children: [v.jsxs(ft.div, { className: "absolute inset-0", initial: { opacity: 0, filter: "blur(20px)" }, animate: gt ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(20px)" }, transition: { duration: 2.3, ease: "easeOut" }, children: [v.jsx(Vi, { variant: "home" })] }), v.jsx("div", { id: "home-anchor", className: "relative z-10 px-4 pb-38 pt-32 sm:px-6 lg:px-8", children: v.jsxs(ft.div, { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "mx-auto max-w-5xl text-center", children: [v.jsx(Y3, {}), v.jsxs(ft.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.15 }, className: "mb-10 flex items-center justify-center gap-3", children: [v.jsx("div", { className: "h-px w-8 bg-gradient-to-r from-transparent to-white/45" }), v.jsx("p", { className: "text-base tracking-[0.08em] text-white/55 sm:text-lg", children: e.heroRole }), v.jsx("div", { className: "h-px w-8 bg-gradient-to-r from-white/45 to-transparent" })] }), et && v.jsxs(ft.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.18 }, className: "mx-auto mb-8 max-w-4xl rounded-[30px] border border-white/10 bg-white/[0.05] p-5 text-left shadow-[0_18px_44px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:p-6", children: [v.jsxs("div", { className: "mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between", children: [v.jsxs("div", { className: "flex items-start gap-4", children: [v.jsx("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]", children: v.jsx(Uf, { className: "h-5 w-5" }) }), v.jsxs("div", { children: [v.jsx("div", { className: "mb-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/48", children: e.newsBadge }), v.jsx("div", { className: "text-lg font-semibold text-white", children: W || e.newsBadge })] })] }), it && v.jsxs("a", { href: it, target: "_blank", rel: "noopener noreferrer", className: "inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/78 transition-colors duration-300 hover:border-white/18 hover:bg-white/[0.1] hover:text-white", children: [e.openLink, v.jsx(ha, { className: "h-4 w-4" })] })] }), v.jsx("p", { className: "leading-8 text-white/88", children: et })] }), v.jsx(ft.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.2 }, className: "mx-auto max-w-4xl rounded-[30px] border border-white/10 bg-white/[0.045] p-6 text-left shadow-[0_18px_44px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:p-8", children: v.jsx("div", { className: "space-y-5", children: e.bioParagraphs.map((Z, at) => v.jsx(ft.p, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: at * 0.1 }, className: "leading-8 text-white/94", children: Z }, at)) }) }), v.jsx(ft.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.1 }, className: "kz-stats mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4", style: sg, children: ot.map((Z, at) => v.jsxs(ft.div, { className: `${ot.length % 2 === 1 && at === ot.length - 1 ? "kz-stat-wide " : ""}stat-card rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-center shadow-[0_16px_34px_rgba(0,0,0,0.14)] backdrop-blur-2xl`, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: at * 0.1 }, whileHover: { y: -4, scale: 1.01 }, children: [v.jsx("div", { className: "mb-1 flex min-h-[2.35rem] items-center justify-center text-3xl font-semibold text-white", children: ty(Z.value) ? v.jsx(I1, {}) : Z.value }), v.jsx("div", { className: "text-xs tracking-[0.08em] text-white/72", children: Z.label })] }, Z.label)) })] }) })] }) })] });
};
export { $1, Y3, I1, ty, q3 };
