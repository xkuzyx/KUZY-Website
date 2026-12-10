// URL allowlist logic shared by the site, the validator and the tests. Pure functions, never throw.
import { safeUrl } from "./ads.mjs";

export const DEFAULT_ALLOW = {
  download: { direct: [], telegram: ["t.me", "telegram.me"], drive: ["drive.google.com", "docs.google.com"],
    mirror: ["mega.nz", "mediafire.com", "dropbox.com", "onedrive.live.com", "1drv.ms", "github.com"] },
  checkout: ["gumroad.com", "gum.co", "paddle.com", "polar.sh", "lemonsqueezy.com", "payhip.com", "getsafepay.com"],
  proof: ["t.me", "wa.me", "api.whatsapp.com", "wa.link"],
  tutorial: ["youtube.com", "youtu.be", "youtube-nocookie.com"]   // Tutorial buttons on resource cards (config/allowlist.config.js may override with a  tutorial: [...]  list)
};

const list = (v, d) => (Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim().toLowerCase()) : d);
/** Merge the config allowlist over the defaults (config wins when it provides a list). */
export function mergeAllow(cfg) {
  const c = cfg && typeof cfg === "object" ? cfg : {}, cd = c.download || {};
  return { download: { direct: list(cd.direct, DEFAULT_ALLOW.download.direct), telegram: list(cd.telegram, DEFAULT_ALLOW.download.telegram),
      drive: list(cd.drive, DEFAULT_ALLOW.download.drive), mirror: list(cd.mirror, DEFAULT_ALLOW.download.mirror) },
    checkout: list(c.checkout, DEFAULT_ALLOW.checkout), proof: list(c.proof, DEFAULT_ALLOW.proof), tutorial: list(c.tutorial, DEFAULT_ALLOW.tutorial) };
}
export const hostAllowed = (host, patterns) => { host = String(host || "").toLowerCase(); return patterns.some((p) => host === p || host.endsWith("." + p)); };
export const isLocal = (u) => /^(\.{0,2}\/|#|\?)/.test(u) && !/^\/\//.test(u);

/**
 * kind: "download:<type>" | "checkout" | "proof" | "tutorial".  Returns { ok, href, local, host, reason }.
 * External links must be https and on the allowlist; local paths are fine for downloads and images only.
 */
export function checkUrl(url, kind, allow) {
  const raw = typeof url === "string" ? url.trim() : "";
  if (!raw) return { ok: false, reason: "empty address" };
  if (kind === "proof" && /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+(\?[^\s]*)?$/i.test(raw)) return { ok: true, href: raw, local: false, host: "mailto" };
  const u = safeUrl(raw);
  if (!u) return { ok: false, reason: "not a valid http(s) or relative address" };
  if (isLocal(u)) return kind.startsWith("download:") && kind !== "download:telegram" && kind !== "download:drive"
    ? { ok: true, href: u, local: true } : { ok: false, reason: "a local path is not allowed here" };
  let parsed; try { parsed = new URL(u); } catch { return { ok: false, reason: "invalid address" }; }
  if (parsed.protocol !== "https:") return { ok: false, reason: "external links must use https" };
  if (parsed.username || parsed.password) return { ok: false, reason: "address must not contain a login" };
  const patterns = kind === "checkout" ? allow.checkout : kind === "proof" ? allow.proof : kind === "tutorial" ? allow.tutorial : allow.download[kind.split(":")[1]] || [];
  if (!hostAllowed(parsed.hostname, patterns))
    return { ok: false, reason: `host "${parsed.hostname}" is not in config/allowlist.config.js (${kind})`, host: parsed.hostname, notAllowed: true };
  return { ok: true, href: u, local: false, host: parsed.hostname };
}
