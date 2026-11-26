import { photosFromConfig } from "../app/runtimeConfig.js";
import { Dl, H, Le, ft, v } from "../vendor/vendor.js";
import { Ha, da } from "../app/i18n.js";
import { U3, h3, m3 } from "./icons.js";
import { Vi } from "./cosmos.js";
const Ri = photosFromConfig([{ src: "./photos/img_8131.jpg", w: 2e3, h: 1125, x: 3, y: 0, s: 56, rot: -2.5, z: 3 }, { src: "./photos/img_8018.jpg", w: 1125, h: 2e3, x: 61, y: 0, s: 31, rot: 3, z: 2 }, { src: "./photos/img_8138.jpg", w: 2e3, h: 1125, x: 1, y: 25, s: 40, rot: 2.2, z: 4 }, { src: "./photos/img_7369.jpg", w: 1500, h: 2e3, x: 44, y: 26, s: 34, rot: -1.8, z: 5 }, { src: "./photos/img_7400.jpg", w: 1501, h: 2e3, x: 8, y: 43, s: 32, rot: 1.5, z: 7 }, { src: "./photos/img_8136.jpg", w: 2e3, h: 1125, x: 4, y: 72, s: 52, rot: -2.8, z: 3 }, { src: "./photos/img_8080.jpg", w: 1126, h: 2e3, x: 60, y: 48, s: 32, rot: 2, z: 4 }]);
const ey = (e) => {
  const i = Le.c(34), { idx: s, onClose: o, onPrev: u, onNext: h } = e;
  let f, m, y;
  i[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (f = { opacity: 0 }, m = { opacity: 1 }, y = { opacity: 0 }, i[0] = f, i[1] = m, i[2] = y) : (f = i[0], m = i[1], y = i[2]);
  let p;
  i[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (p = v.jsx(U3, { size: 22 }), i[3] = p) : p = i[3];
  let g;
  i[4] !== o ? (g = v.jsx("button", { onClick: o, className: "lb-btn absolute right-5 top-5", type: "button", children: p }), i[4] = o, i[5] = g) : g = i[5];
  let x;
  i[6] !== u ? (x = (F) => {
    F.stopPropagation(), u();
  }, i[6] = u, i[7] = x) : x = i[7];
  let S;
  i[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (S = v.jsx(h3, { size: 22 }), i[8] = S) : S = i[8];
  let E;
  i[9] !== x ? (E = v.jsx("button", { onClick: x, className: "lb-btn absolute left-5 top-1/2 -translate-y-1/2", type: "button", children: S }), i[9] = x, i[10] = E) : E = i[10];
  let _;
  i[11] !== h ? (_ = (F) => {
    F.stopPropagation(), h();
  }, i[11] = h, i[12] = _) : _ = i[12];
  let N;
  i[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (N = v.jsx(m3, { size: 22 }), i[13] = N) : N = i[13];
  let M;
  i[14] !== _ ? (M = v.jsx("button", { onClick: _, className: "lb-btn absolute right-5 top-1/2 -translate-y-1/2", type: "button", children: N }), i[14] = _, i[15] = M) : M = i[15];
  const R = Ri[s];
  let U, B, k, Q;
  i[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (U = { opacity: 0, scale: 0.92 }, B = { opacity: 1, scale: 1 }, k = { opacity: 0, scale: 0.92 }, Q = { duration: 0.25 }, i[16] = U, i[17] = B, i[18] = k, i[19] = Q) : (U = i[16], B = i[17], k = i[18], Q = i[19]);
  let tt;
  i[20] !== s || i[21] !== R.src ? (tt = v.jsx(Dl, { mode: "wait", children: v.jsx(ft.img, { src: R.src, initial: U, animate: B, exit: k, transition: Q, onClick: eT, className: "max-h-[85vh] max-w-[90vw] rounded-2xl object-contain" }, s) }), i[20] = s, i[21] = R.src, i[22] = tt) : tt = i[22];
  let J;
  i[23] !== s ? (J = Ri.map((F, nt) => v.jsx("div", { className: `h-1.5 rounded-full transition-all duration-300 ${nt === s ? "w-6 bg-white" : "w-1.5 bg-white/30"}` }, nt)), i[23] = s, i[24] = J) : J = i[24];
  let P;
  i[25] !== J ? (P = v.jsx("div", { className: "absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-1.5", children: J }), i[25] = J, i[26] = P) : P = i[26];
  let I;
  return i[27] !== o || i[28] !== M || i[29] !== tt || i[30] !== P || i[31] !== g || i[32] !== E ? (I = v.jsxs(ft.div, { initial: f, animate: m, exit: y, className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl", onClick: o, children: [g, E, M, tt, P] }), i[27] = o, i[28] = M, i[29] = tt, i[30] = P, i[31] = g, i[32] = E, i[33] = I) : I = i[33], I;
};
const tT = () => {
  const e = Le.c(63), { t: i } = Ha(), s = da(), [o, u] = H.useState(null), [h, f] = H.useState(0), m = H.useRef(null);
  let y;
  e[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (y = () => u(null), e[0] = y) : y = e[0];
  const p = y;
  let g;
  e[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (g = () => u(nT), e[1] = g) : g = e[1];
  const x = g;
  let S;
  e[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (S = () => u(iT), e[2] = S) : S = e[2];
  const E = S;
  let _, N;
  e[3] !== s || e[4] !== o ? (_ = () => {
    if (o === null) return;
    const w = (ot) => {
      ot.key === "Escape" && p(), ot.key === "ArrowLeft" && x(), ot.key === "ArrowRight" && E();
    }, C = document.body.style.overflow, X = document.body.style.position, W = document.body.style.top, et = document.body.style.width, it = document.documentElement.style.overflow;
    if (window.addEventListener("keydown", w), window.dispatchEvent(new Event("kuzy:scroll-lock")), document.documentElement.style.overflow = "hidden", document.body.style.overflow = "hidden", s) {
      const ot = window.scrollY;
      document.body.dataset.lightboxScrollY = String(ot), document.body.style.position = "fixed", document.body.style.top = `-${ot}px`, document.body.style.width = "100%";
    }
    return () => {
      if (window.removeEventListener("keydown", w), window.dispatchEvent(new Event("kuzy:scroll-unlock")), document.documentElement.style.overflow = it, document.body.style.overflow = C, document.body.style.position = X, document.body.style.top = W, document.body.style.width = et, s) {
        const ot = Number(document.body.dataset.lightboxScrollY || "0");
        delete document.body.dataset.lightboxScrollY, window.scrollTo({ top: ot, behavior: "auto" });
      }
    };
  }, N = [s, o, p, x, E], e[3] = s, e[4] = o, e[5] = _, e[6] = N) : (_ = e[5], N = e[6]), H.useEffect(_, N);
  let M;
  e[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (M = (w) => {
    const C = m.current;
    if (!C) return;
    const X = C.children[w];
    X && (C.scrollTo({ left: X.offsetLeft - 4, behavior: "smooth" }), f(w));
  }, e[7] = M) : M = e[7];
  const R = M;
  let U;
  e[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (U = (w) => {
    const C = w.currentTarget, X = C.clientWidth * 0.86;
    if (!X) return;
    const W = Math.round(C.scrollLeft / X);
    f(Math.max(0, Math.min(Ri.length - 1, W)));
  }, e[8] = U) : U = e[8];
  const B = U;
  if (s) {
    let w;
    e[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (w = v.jsx(Vi, { variant: "mylife" }), e[9] = w) : w = e[9];
    let C, X, W;
    e[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (X = { opacity: 0, y: 22, scale: 0.985 }, W = { opacity: 1, y: 0, scale: 1 }, C = { once: true, amount: 0.16 }, e[10] = C, e[11] = X, e[12] = W) : (C = e[10], X = e[11], W = e[12]);
    let et;
    e[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (et = { duration: 0.44, ease: [0.22, 1, 0.36, 1] }, e[13] = et) : et = e[13];
    let it;
    e[14] !== i.myLifeTitle ? (it = v.jsx("h2", { className: "mb-3 text-[clamp(2rem,10vw,3rem)] text-white", children: i.myLifeTitle }), e[14] = i.myLifeTitle, e[15] = it) : it = e[15];
    let ot;
    e[16] !== i.myLifeDescription ? (ot = v.jsx("p", { className: "mb-8 text-base text-white/52", children: i.myLifeDescription }), e[16] = i.myLifeDescription, e[17] = ot) : ot = e[17];
    let Z;
    e[18] !== it || e[19] !== ot ? (Z = v.jsxs(ft.div, { initial: X, whileInView: W, viewport: C, transition: et, className: "mobile-reveal relative z-10 mx-auto max-w-xl text-center", children: [it, ot] }), e[18] = it, e[19] = ot, e[20] = Z) : Z = e[20];
    let at, vt, St;
    e[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (at = { opacity: 0, y: 18 }, vt = { opacity: 1, y: 0 }, St = { once: true, amount: 0.16 }, e[21] = at, e[22] = vt, e[23] = St) : (at = e[21], vt = e[22], St = e[23]);
    let Et;
    e[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (Et = { duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }, e[24] = Et) : Et = e[24];
    let Ht;
    e[25] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (Ht = v.jsx("div", { ref: m, onScroll: B, className: "flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", children: Ri.map((Pt, kt) => v.jsxs("button", { type: "button", onClick: () => u(kt), className: "group relative aspect-[0.78] w-[86%] shrink-0 snap-center overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] shadow-[0_16px_34px_rgba(0,0,0,0.22)]", children: [v.jsx("img", { src: Pt.src, alt: "", loading: "lazy", className: "block h-full w-full object-cover transition-transform duration-500 group-active:scale-[1.02]" }), v.jsx("div", { className: "pointer-events-none absolute inset-0 kz-card-sheen" }), v.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-[26px] border border-white/8" })] }, kt)) }), e[25] = Ht) : Ht = e[25];
    let Ot;
    e[26] !== h ? (Ot = Ri.map((Pt, kt) => v.jsx("button", { type: "button", onClick: () => R(kt), "aria-label": `Go to photo ${kt + 1}`, className: `rounded-full transition-all duration-300 ${kt === h ? "h-2 w-6 bg-white" : "h-2 w-2 bg-white/28"}` }, kt)), e[26] = h, e[27] = Ot) : Ot = e[27];
    let ae;
    e[28] !== Ot ? (ae = v.jsx(ft.div, { initial: at, whileInView: vt, viewport: St, transition: Et, className: "mobile-reveal relative z-10 mx-auto max-w-[430px]", children: v.jsxs("div", { className: "rounded-[30px] border border-white/10 bg-white/[0.035] px-2 py-3 shadow-[0_18px_44px_rgba(0,0,0,0.18)] backdrop-blur-xl", children: [Ht, v.jsx("div", { className: "mt-4 flex items-center justify-center gap-2", children: Ot })] }) }), e[28] = Ot, e[29] = ae) : ae = e[29];
    let Kt;
    e[30] !== o ? (Kt = o !== null && v.jsx(ey, { idx: o, onClose: p, onPrev: x, onNext: E }), e[30] = o, e[31] = Kt) : Kt = e[31];
    let ee;
    e[32] !== Kt ? (ee = v.jsx(Dl, { children: Kt }), e[32] = Kt, e[33] = ee) : ee = e[33];
    let Jt;
    return e[34] !== Z || e[35] !== ae || e[36] !== ee ? (Jt = v.jsxs("section", { id: "mylife", className: "relative z-[2] overflow-hidden bg-transparent px-4 pb-20 pt-20", children: [w, Z, ae, ee] }), e[34] = Z, e[35] = ae, e[36] = ee, e[37] = Jt) : Jt = e[37], Jt;
  }
  let k;
  e[38] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (k = v.jsx(Vi, { variant: "mylife" }), e[38] = k) : k = e[38];
  let Q, tt, J, P;
  e[39] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (J = { opacity: 0, y: 20 }, P = { opacity: 1, y: 0 }, Q = { once: true }, tt = { duration: 0.5 }, e[39] = Q, e[40] = tt, e[41] = J, e[42] = P) : (Q = e[39], tt = e[40], J = e[41], P = e[42]);
  let I;
  e[43] !== i.myLifeTitle ? (I = v.jsx(ft.h2, { initial: J, whileInView: P, viewport: Q, transition: tt, className: "mb-3 text-[clamp(2.2rem,5vw,3.5rem)] text-white", children: i.myLifeTitle }), e[43] = i.myLifeTitle, e[44] = I) : I = e[44];
  let F, nt, ut, mt;
  e[45] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (F = { opacity: 0, y: 14 }, nt = { opacity: 1, y: 0 }, ut = { once: true }, mt = { duration: 0.5, delay: 0.1 }, e[45] = F, e[46] = nt, e[47] = ut, e[48] = mt) : (F = e[45], nt = e[46], ut = e[47], mt = e[48]);
  let gt;
  e[49] !== i.myLifeDescription ? (gt = v.jsx(ft.p, { initial: F, whileInView: nt, viewport: ut, transition: mt, className: "mb-12 text-lg text-white/48", children: i.myLifeDescription }), e[49] = i.myLifeDescription, e[50] = gt) : gt = e[50];
  let yt;
  e[51] !== I || e[52] !== gt ? (yt = v.jsxs("div", { className: "relative z-10 mx-auto max-w-6xl text-center", children: [I, gt] }), e[51] = I, e[52] = gt, e[53] = yt) : yt = e[53];
  let z;
  e[54] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (z = v.jsx("div", { className: "relative z-10 mx-auto box-border w-full max-w-[1100px] px-2 sm:px-4", children: v.jsx("div", { className: "relative w-full pb-[115%]", children: Ri.map((w, C) => v.jsxs(ft.div, { className: "scatter-card absolute cursor-pointer overflow-hidden rounded-2xl bg-[#111]", initial: { opacity: 0, scale: 0.7, rotate: w.rot * 3 }, whileInView: { opacity: 1, scale: 1, rotate: w.rot }, viewport: { once: true, margin: "-40px" }, transition: { duration: 0.7, delay: C * 0.09, ease: [0.16, 1, 0.3, 1] }, whileHover: { scale: 1.08, rotate: 0, zIndex: 30, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }, onClick: () => u(C), style: { top: `${w.y}%`, left: `${w.x}%`, width: `${w.s}%`, aspectRatio: `${w.w} / ${w.h}`, zIndex: w.z }, children: [v.jsx("img", { src: w.src, alt: "", loading: "lazy", className: "block h-full w-full object-cover transition-[transform,filter] duration-500", onMouseEnter: aT, onMouseLeave: lT }), v.jsx("div", { className: "scatter-shine" }), v.jsx("div", { className: "pointer-events-none absolute inset-0 rounded-2xl border border-white/8" })] }, C)) }) }), e[54] = z) : z = e[54];
  let K;
  e[55] !== o ? (K = o !== null && v.jsx(ey, { idx: o, onClose: p, onPrev: x, onNext: E }), e[55] = o, e[56] = K) : K = e[56];
  let $;
  e[57] !== K ? ($ = v.jsx(Dl, { children: K }), e[57] = K, e[58] = $) : $ = e[58];
  let lt;
  e[59] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (lt = v.jsx("style", { children: `
        .lb-btn {
          width: 48px;
          height: 48px;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 9999px;
          background: rgba(255,255,255,0.08);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background .2s, transform .2s;
          backdrop-filter: blur(8px);
        }

        .lb-btn:hover {
          background: rgba(255,255,255,0.16);
          transform: scale(1.08);
        }

        .scatter-card {
          box-shadow:
            0 14px 44px rgba(0,0,0,0.62),
            0 0 0 1px rgba(255,255,255,0.06);
          transition: box-shadow .4s ease;
        }

        .scatter-card:hover {
          box-shadow:
            0 24px 64px rgba(0,0,0,0.75),
            0 0 0 1px rgba(255,255,255,0.12),
            0 0 80px -20px rgba(255,255,255,0.06) !important;
        }

        .scatter-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.11) 0%,
            rgba(255,255,255,0.02) 35%,
            transparent 60%
          );
          opacity: 0;
          transition: opacity .4s ease;
          pointer-events: none;
        }

        .scatter-card:hover .scatter-shine {
          opacity: 1;
        }

        @media (max-width: 639px) {
          .scatter-card {
            border-radius: 12px !important;
          }
        }
      ` }), e[59] = lt) : lt = e[59];
  let ct;
  return e[60] !== yt || e[61] !== $ ? (ct = v.jsxs("section", { id: "mylife", className: "relative z-[2] -mt-8 overflow-hidden bg-[#020508] px-4 pb-24 pt-26 sm:px-6 lg:px-8", children: [k, yt, z, $, lt] }), e[60] = yt, e[61] = $, e[62] = ct) : ct = e[62], ct;
};
function eT(e) {
  return e.stopPropagation();
}
function nT(e) {
  return e !== null ? (e - 1 + Ri.length) % Ri.length : null;
}
function iT(e) {
  return e !== null ? (e + 1) % Ri.length : null;
}
function aT(e) {
  e.currentTarget.style.transform = "scale(1.06)", e.currentTarget.style.filter = "brightness(1.12)";
}
function lT(e) {
  e.currentTarget.style.transform = "scale(1)", e.currentTarget.style.filter = "brightness(1)";
}
export { Ri, ey, tT, eT, nT, iT, aT, lT };
