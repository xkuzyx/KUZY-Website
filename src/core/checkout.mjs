// Shop checkout options: hosted checkout pages (Gumroad, Paddle ...), local manual payments (bank/wallet details)
// and local hosted gateways. Old products with only  checkoutUrl  keep working. Pure functions.
import { checkUrl, mergeAllow } from "./links.mjs";
import { safeUrl } from "./ads.mjs";

export const CHECKOUT_TYPES = ["hosted", "hosted-local", "manual"];
const str = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ID_RE = /^[a-z0-9][a-z0-9_-]*$/i;

/** Manual payment methods + proof links from config/payments.config.js -> { methods, proof, issues } */
export function normalizePayments(payments, allowCfg) {
  const allow = mergeAllow(allowCfg), issues = [], methods = [], seen = new Set(), p = payments && typeof payments === "object" ? payments : {};
  (Array.isArray(p.methods) ? p.methods : []).forEach((m, i) => {
    const id = (m && m.id) || `methods[${i}]`;
    if (!m || typeof m !== "object") return issues.push({ level: "error", id, message: "payment method is not an object; skipped" });
    if (m.enabled === false) return;
    if (!m.id || !ID_RE.test(m.id)) return issues.push({ level: "error", id, message: "payment method needs an id; skipped" });
    if (seen.has(m.id)) return issues.push({ level: "error", id, message: "duplicate payment method id; skipped" }); seen.add(m.id);
    if (!str(m.accountNumber) || !str(m.accountTitle)) return issues.push({ level: "error", id, message: "needs accountTitle and accountNumber; skipped" });
    let qr = "";
    if (m.qr) { qr = safeUrl(str(m.qr, 300)); if (!qr || /^https?:/i.test(qr)) { issues.push({ level: "warn", id, message: "qr must be a local image path (./...); QR hidden" }); qr = ""; } }
    methods.push({ id: m.id, label: str(m.label, 60) || m.id, bank: str(m.bank, 80), accountTitle: str(m.accountTitle, 80), accountNumber: str(m.accountNumber, 60),
      instructions: str(m.instructions, 400), qr });
  });
  const proof = [];
  [["telegram", "Telegram"], ["whatsapp", "WhatsApp"], ["email", "Email"]].forEach(([k, label]) => {
    const raw = p.proof && p.proof[k]; if (!raw) return;
    const url = k === "email" && !/^mailto:/i.test(raw) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw).trim()) ? "mailto:" + String(raw).trim() : raw;
    const r = checkUrl(url, "proof", allow);
    if (r.ok) proof.push({ id: k, label, href: r.href }); else issues.push({ level: "error", id: `proof.${k}`, message: `${r.reason}; button hidden` });
  });
  return { methods, proof, issues };
}

/** -> { options: [{id,type,label,note,href?|methods?}], issues } for one product */
export function normalizeCheckout(item, payments, allowCfg) {
  const allow = mergeAllow(allowCfg), issues = [], options = [], seen = new Set(), pid = (item && item.id) || "product";
  const add = (level, oid, message) => issues.push({ level, id: `${pid}/${oid}`, message });
  if (!item || typeof item !== "object") return { options, issues };
  const pay = normalizePayments(payments, allowCfg);
  if (Array.isArray(item.checkoutOptions)) {
    item.checkoutOptions.forEach((o, i) => {
      const oid = (o && o.id) || `#${i + 1}`;
      if (!o || typeof o !== "object") return add("error", oid, "option is not an object; skipped");
      if (o.enabled === false) return;
      if (!o.id || !ID_RE.test(o.id)) return add("error", oid, "option needs an id; skipped");
      if (seen.has(o.id)) return add("error", oid, "duplicate option id; skipped"); seen.add(o.id);
      if (!CHECKOUT_TYPES.includes(o.type)) return add("error", oid, `unknown type "${o.type}" (use ${CHECKOUT_TYPES.join(", ")}); skipped`);
      const base = { id: o.id, type: o.type, label: str(o.label, 60), note: str(o.note, 140) };
      if (o.type === "manual") {
        const want = Array.isArray(o.methods) ? o.methods : null;
        const ms = want ? want.map((id) => pay.methods.find((m) => m.id === id)).filter(Boolean) : pay.methods;
        if (want) want.filter((id) => !pay.methods.some((m) => m.id === id)).forEach((id) => add("warn", oid, `payment method "${id}" is missing or disabled in payments.config.js`));
        if (!ms.length) return add("error", oid, "no usable payment methods; option hidden");
        return options.push({ ...base, methods: ms, proof: pay.proof });
      }
      const r = checkUrl(o.url, "checkout", allow);
      if (!r.ok) return add("error", oid, `${r.reason}; option hidden`);
      options.push({ ...base, href: r.href });
    });
  } else if (typeof item.checkoutUrl === "string" && item.checkoutUrl.trim()) {
    const r = checkUrl(item.checkoutUrl, "checkout", allow);
    if (r.ok) options.push({ id: "checkout", type: "hosted", label: "", note: "", href: r.href });
    else { const loose = safeUrl(item.checkoutUrl);   // legacy: any https link still works, but warn
      if (loose && /^https:/i.test(loose)) { options.push({ id: "checkout", type: "hosted", label: "", note: "", href: loose, legacy: true }); add("warn", "checkout", `${r.reason}; allowed for now because it is the old checkoutUrl format`); }
      else add("error", "checkout", `${r.reason}; link hidden`); }
  }
  return { options, issues };
}
