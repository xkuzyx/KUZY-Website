import { featuredCard } from "../app/runtimeConfig.js";
import { Le, ft, v } from "../vendor/vendor.js";
import { Ha, da } from "../app/i18n.js";
import { A3, Er, Fg, Hf, O3, T3, Uf, ha, x3 } from "./icons.js";
import { Vi } from "./cosmos.js";

const G3 = (e) => {
  const i = Le.c(8), { action: s } = e;
  let o, u;
  i[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (o = { y: -1 }, u = { scale: 0.98 }, i[0] = o, i[1] = u) : (o = i[0], u = i[1]);
  let h;
  i[2] !== s.label ? (h = v.jsx("span", { className: "truncate", children: s.label }), i[2] = s.label, i[3] = h) : h = i[3];
  let f;
  i[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (f = v.jsx(ha, { className: "h-3.5 w-3.5 shrink-0" }), i[4] = f) : f = i[4];
  let m;
  return i[5] !== s.url || i[6] !== h ? (m = v.jsxs(ft.a, { href: s.url, target: "_blank", rel: "noopener noreferrer", onClick: P3, whileHover: o, whileTap: u, className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3.5 py-2 text-sm text-white/76 transition-colors duration-300 hover:border-white/18 hover:bg-white/[0.09] hover:text-white", children: [h, f] }), i[5] = s.url, i[6] = h, i[7] = m) : m = i[7], m;
};
const X3 = (e) => {
  const i = Le.c(52), { project: s, index: o, isMobile: u } = e, h = s.actions.length > 1, f = s.actions[0];
  let m;
  i[0] !== h || i[1] !== f ? (m = () => {
    typeof window > "u" || h || window.open(f.url, "_blank", "noopener,noreferrer");
  }, i[0] = h, i[1] = f, i[2] = m) : m = i[2];
  const y = m;
  let p;
  i[3] !== u ? (p = u ? false : { opacity: 0, y: 28 }, i[3] = u, i[4] = p) : p = i[4];
  let g;
  i[5] !== u ? (g = u ? void 0 : { opacity: 1, y: 0 }, i[5] = u, i[6] = g) : g = i[6];
  let x;
  i[7] !== u ? (x = u ? void 0 : { once: true }, i[7] = u, i[8] = x) : x = i[8];
  let S;
  i[9] !== o || i[10] !== u ? (S = u ? void 0 : { duration: 0.5, delay: o * 0.06 }, i[9] = o, i[10] = u, i[11] = S) : S = i[11];
  let E;
  i[12] !== u ? (E = u ? void 0 : { y: -4 }, i[12] = u, i[13] = E) : E = i[13];
  const _ = h ? void 0 : y;
  let N;
  i[14] !== h || i[15] !== y ? (N = h ? void 0 : (mt) => {
    (mt.key === "Enter" || mt.key === " ") && (mt.preventDefault(), y());
  }, i[14] = h, i[15] = y, i[16] = N) : N = i[16];
  const M = h ? void 0 : "link", R = h ? void 0 : 0, U = `group relative flex min-h-[190px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] p-5 shadow-[0_22px_44px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:min-h-[220px] sm:rounded-[30px] sm:p-7 ${h ? "" : "cursor-pointer"}`;
  let B;
  i[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (B = v.jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/16 via-white/8 to-transparent" }), i[17] = B) : B = i[17];
  let k;
  i[18] !== s.icon ? (k = v.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.06] text-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-14 sm:w-14 sm:rounded-[20px]", children: s.icon }), i[18] = s.icon, i[19] = k) : k = i[19];
  let Q;
  i[20] !== h || i[21] !== y || i[22] !== s.name ? (Q = !h && v.jsx("button", { type: "button", "aria-label": `Open ${s.name}`, onClick: (mt) => {
    mt.stopPropagation(), y();
  }, className: "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/52 transition-colors duration-300 group-hover:border-white/18 group-hover:bg-white/[0.09] group-hover:text-white", children: v.jsx(ha, { className: "h-[18px] w-[18px]" }) }), i[20] = h, i[21] = y, i[22] = s.name, i[23] = Q) : Q = i[23];
  let tt;
  i[24] !== k || i[25] !== Q ? (tt = v.jsxs("div", { className: "relative z-10 mb-6 flex items-start justify-between gap-4 sm:mb-7", children: [k, Q] }), i[24] = k, i[25] = Q, i[26] = tt) : tt = i[26];
  let J;
  i[27] !== s.eyebrow ? (J = v.jsx("div", { className: "mb-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/42", children: s.eyebrow }), i[27] = s.eyebrow, i[28] = J) : J = i[28];
  let P;
  i[29] !== s.name ? (P = v.jsx("h3", { className: "text-[1.65rem] font-semibold leading-none text-white sm:text-[2rem]", children: s.name }), i[29] = s.name, i[30] = P) : P = i[30];
  let I;
  i[31] !== J || i[32] !== P ? (I = v.jsxs("div", { className: "relative z-10 mb-5 sm:mb-6", children: [J, P] }), i[31] = J, i[32] = P, i[33] = I) : I = i[33];
  let F;
  i[34] !== s.actions ? (F = s.actions.map(F3), i[34] = s.actions, i[35] = F) : F = i[35];
  let nt;
  i[36] !== F ? (nt = v.jsx("div", { className: "relative z-10 mt-auto flex flex-wrap gap-2.5", children: F }), i[36] = F, i[37] = nt) : nt = i[37];
  let ut;
  return i[38] !== R || i[39] !== U || i[40] !== tt || i[41] !== I || i[42] !== p || i[43] !== nt || i[44] !== g || i[45] !== x || i[46] !== S || i[47] !== E || i[48] !== _ || i[49] !== N || i[50] !== M ? (ut = v.jsxs(ft.div, { initial: p, whileInView: g, viewport: x, transition: S, whileHover: E, onClick: _, onKeyDown: N, role: M, tabIndex: R, className: U, children: [B, tt, I, nt] }), i[38] = R, i[39] = U, i[40] = tt, i[41] = I, i[42] = p, i[43] = nt, i[44] = g, i[45] = x, i[46] = S, i[47] = E, i[48] = _, i[49] = N, i[50] = M, i[51] = ut) : ut = i[51], ut;
};
const Z3 = (e) => {
  const i = Le.c(32), { isMobile: s } = e, { t: o } = Ha();
  let u;
  i[0] !== s ? (u = s ? false : { opacity: 0, y: 24 }, i[0] = s, i[1] = u) : u = i[1];
  let h;
  i[2] !== s ? (h = s ? void 0 : { opacity: 1, y: 0 }, i[2] = s, i[3] = h) : h = i[3];
  let f;
  i[4] !== s ? (f = s ? void 0 : { once: true }, i[4] = s, i[5] = f) : f = i[5];
  let m;
  i[6] !== s ? (m = s ? void 0 : { duration: 0.55 }, i[6] = s, i[7] = m) : m = i[7];
  let y;
  i[8] !== s ? (y = s ? void 0 : { y: -4 }, i[8] = s, i[9] = y) : y = i[9];
  let p, g;
  i[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (p = v.jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/18 via-white/10 to-transparent" }), g = v.jsx("div", { className: "pointer-events-none absolute inset-0 kz-card-glow opacity-70" }), i[10] = p, i[11] = g) : (p = i[10], g = i[11]);
  let x;
  i[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (x = v.jsx("div", { className: "flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-16 sm:w-16 sm:rounded-[22px]", children: v.jsx(Fg, { className: "h-8 w-8" }) }), i[12] = x) : x = i[12];
  let S;
  i[13] !== o.featured ? (S = v.jsx("div", { className: "mb-2 text-[0.78rem] font-medium uppercase tracking-[0.2em] text-white/45", children: o.featured }), i[13] = o.featured, i[14] = S) : S = i[14];
  let E, _;
  i[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (E = v.jsx("h3", { className: "text-[1.8rem] font-semibold leading-none text-white sm:text-[2.35rem]", children: featuredCard().title }), _ = v.jsx("div", { className: "mt-2 text-sm text-white/58 sm:mt-3 sm:text-base", children: featuredCard().subtitle }), i[15] = E, i[16] = _) : (E = i[15], _ = i[16]);
  let N;
  i[17] !== S ? (N = v.jsxs("div", { className: "flex items-center gap-4 sm:gap-5", children: [x, v.jsxs("div", { children: [S, E, _] })] }), i[17] = S, i[18] = N) : N = i[18];
  let M;
  i[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (M = v.jsx(ha, { className: "h-4 w-4" }), i[19] = M) : M = i[19];
  let R;
  i[20] !== o.openPayhip ? (R = v.jsxs("div", { className: "inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-sm text-white/84 transition-colors duration-300 group-hover:bg-white/[0.11] group-hover:text-white sm:px-5 sm:py-2.5", children: [o.openPayhip, M] }), i[20] = o.openPayhip, i[21] = R) : R = i[21];
  let U;
  i[22] !== N || i[23] !== R ? (U = v.jsxs("div", { className: "relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between", children: [N, R] }), i[22] = N, i[23] = R, i[24] = U) : U = i[24];
  let B;
  return i[25] !== u || i[26] !== U || i[27] !== h || i[28] !== f || i[29] !== m || i[30] !== y ? (B = v.jsxs(ft.a, { href: featuredCard().url, target: "_blank", rel: "noopener noreferrer", initial: u, whileInView: h, viewport: f, transition: m, whileHover: y, className: "group relative mb-6 block overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.05] p-5 text-inherit no-underline shadow-[0_26px_54px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:rounded-[32px] sm:p-7", children: [p, g, U] }), i[25] = u, i[26] = U, i[27] = h, i[28] = f, i[29] = m, i[30] = y, i[31] = B) : B = i[31], B;
};
const Q3 = () => {
  const e = Le.c(15), { t: i } = Ha();
  let s, o;
  e[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (s = v.jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/18 via-white/10 to-transparent" }), o = v.jsx("div", { className: "pointer-events-none absolute inset-0 kz-card-glow opacity-70" }), e[0] = s, e[1] = o) : (s = e[0], o = e[1]);
  let u;
  e[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (u = v.jsx("div", { className: "flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]", children: v.jsx(Fg, { className: "h-8 w-8" }) }), e[2] = u) : u = e[2];
  let h;
  e[3] !== i.featured ? (h = v.jsx("div", { className: "mb-2 text-[0.78rem] font-medium uppercase tracking-[0.2em] text-white/45", children: i.featured }), e[3] = i.featured, e[4] = h) : h = e[4];
  let f, m;
  e[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (f = v.jsx("h3", { className: "text-[1.8rem] font-semibold leading-none text-white", children: featuredCard().title }), m = v.jsx("div", { className: "mt-2 text-sm text-white/58", children: featuredCard().subtitle }), e[5] = f, e[6] = m) : (f = e[5], m = e[6]);
  let y;
  e[7] !== h ? (y = v.jsxs("div", { className: "flex items-center gap-4", children: [u, v.jsxs("div", { children: [h, f, m] })] }), e[7] = h, e[8] = y) : y = e[8];
  let p;
  e[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (p = v.jsx(ha, { className: "h-4 w-4" }), e[9] = p) : p = e[9];
  let g;
  e[10] !== i.openPayhip ? (g = v.jsxs("div", { className: "inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-sm text-white/84", children: [i.openPayhip, p] }), e[10] = i.openPayhip, e[11] = g) : g = e[11];
  let x;
  return e[12] !== y || e[13] !== g ? (x = v.jsxs("a", { href: featuredCard().url, target: "_blank", rel: "noopener noreferrer", className: "group relative mb-6 block overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.05] p-5 text-inherit no-underline shadow-[0_26px_54px_rgba(0,0,0,0.2)] backdrop-blur-2xl", children: [s, o, v.jsxs("div", { className: "relative z-10 flex flex-col gap-5", children: [y, g] })] }), e[12] = y, e[13] = g, e[14] = x) : x = e[14], x;
};
const K3 = (e) => {
  const i = Le.c(30), { project: s } = e, o = s.actions.length > 1, u = s.actions[0];
  let h;
  i[0] !== o || i[1] !== u ? (h = o ? {} : { role: "link", tabIndex: 0, onClick: () => window.open(u.url, "_blank", "noopener,noreferrer"), onKeyDown: (U) => {
    (U.key === "Enter" || U.key === " ") && (U.preventDefault(), window.open(u.url, "_blank", "noopener,noreferrer"));
  } }, i[0] = o, i[1] = u, i[2] = h) : h = i[2];
  const f = h, m = `group relative flex min-h-[190px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] p-5 shadow-[0_22px_44px_rgba(0,0,0,0.18)] backdrop-blur-2xl ${o ? "" : "cursor-pointer"}`;
  let y;
  i[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel") ? (y = v.jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/16 via-white/8 to-transparent" }), i[3] = y) : y = i[3];
  let p;
  i[4] !== s.icon ? (p = v.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.06] text-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]", children: s.icon }), i[4] = s.icon, i[5] = p) : p = i[5];
  let g;
  i[6] !== o || i[7] !== u || i[8] !== s.name ? (g = !o && v.jsx("button", { type: "button", "aria-label": `Open ${s.name}`, onClick: (U) => {
    U.stopPropagation(), window.open(u.url, "_blank", "noopener,noreferrer");
  }, className: "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/52", children: v.jsx(ha, { className: "h-[18px] w-[18px]" }) }), i[6] = o, i[7] = u, i[8] = s.name, i[9] = g) : g = i[9];
  let x;
  i[10] !== p || i[11] !== g ? (x = v.jsxs("div", { className: "relative z-10 mb-6 flex items-start justify-between gap-4", children: [p, g] }), i[10] = p, i[11] = g, i[12] = x) : x = i[12];
  let S;
  i[13] !== s.eyebrow ? (S = v.jsx("div", { className: "mb-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/42", children: s.eyebrow }), i[13] = s.eyebrow, i[14] = S) : S = i[14];
  let E;
  i[15] !== s.name ? (E = v.jsx("h3", { className: "text-[1.65rem] font-semibold leading-none text-white", children: s.name }), i[15] = s.name, i[16] = E) : E = i[16];
  let _;
  i[17] !== S || i[18] !== E ? (_ = v.jsxs("div", { className: "relative z-10 mb-5", children: [S, E] }), i[17] = S, i[18] = E, i[19] = _) : _ = i[19];
  let N;
  i[20] !== s.actions ? (N = s.actions.map($3), i[20] = s.actions, i[21] = N) : N = i[21];
  let M;
  i[22] !== N ? (M = v.jsx("div", { className: "relative z-10 mt-auto flex flex-wrap gap-2.5", children: N }), i[22] = N, i[23] = M) : M = i[23];
  let R;
  return i[24] !== f || i[25] !== M || i[26] !== m || i[27] !== x || i[28] !== _ ? (R = v.jsxs("div", { ...f, className: m, children: [y, x, _, M] }), i[24] = f, i[25] = M, i[26] = m, i[27] = x, i[28] = _, i[29] = R) : R = i[29], R;
};
function P3(e) {
  return e.stopPropagation();
}
function F3(e) {
  return v.jsx(G3, { action: e }, e.url);
}
function W3(e) {
  return e.stopPropagation();
}
function $3(e) {
  return v.jsxs("a", { href: e.url, target: "_blank", rel: "noopener noreferrer", onClick: W3, className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3.5 py-2 text-sm text-white/76", children: [v.jsx("span", { className: "truncate", children: e.label }), v.jsx(ha, { className: "h-3.5 w-3.5 shrink-0" })] }, e.url);
}
function I3(e, i) {
  return v.jsx(ft.div, { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.08 }, transition: { duration: 0.38, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }, className: "mobile-reveal", children: v.jsx(K3, { project: e }) }, e.name);
}
export { G3, X3, Z3, Q3, K3, P3, F3, W3, $3, I3 };
