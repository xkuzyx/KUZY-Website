// Pure advertisement logic: which ads may render in which slot right now.
import { parseZonedTime } from "./events.mjs";

/** Only http(s) and relative URLs are allowed (blocks javascript:, data:, etc.). Returns "" if unsafe. */
export function safeUrl(url) {
  if (typeof url !== "string") return "";
  const u = url.trim();
  if (!u) return "";
  const flat = u.replace(/[\t\n\r]/g, "");                       // browsers drop tabs/newlines inside URLs
  if (/[\u0000-\u001f\\]/.test(u) || /^\/[\/\\]/.test(flat)) return ""; // blocks "//evil.com", "/\\evil.com", control chars
  if (/^(\.{0,2}\/|#|\?)/.test(u)) return u;                    // relative
  if (/^https?:\/\//i.test(u)) { try { new URL(u); return u; } catch { return ""; } }
  return "";
}

export const isExternal = (url) => /^https?:\/\//i.test(url) && (typeof location === "undefined" || new URL(url).origin !== location.origin);

/** Is this ad allowed to show (enabled, in its date window, right device, campaign rule)? */
export function isAdLive(ad, ctx) {
  const { now = Date.now(), device = "desktop", activeEventCampaigns = new Set(), eventCampaigns = new Set() } = ctx || {};
  if (!ad || ad.enabled !== true || !ad.id || !ad.placement) return false;
  if (ad.device && ad.device !== "all" && ad.device !== device) return false;
  if (ad.start) { const s = parseZonedTime(ad.start, ad.timeZone || "UTC"); if (Number.isNaN(s) || now < s) return false; }
  if (ad.end) { const e = parseZonedTime(ad.end, ad.timeZone || "UTC"); if (Number.isNaN(e) || now >= e) return false; }
  // Campaigns that belong to an event only run while that event is active.
  if (ad.campaign && eventCampaigns.has(ad.campaign) && !activeEventCampaigns.has(ad.campaign)) return false;
  if (ad.type !== "text" && ad.type !== "image" && ad.type !== "video" && ad.type !== "card") return false;
  if (ad.url && !safeUrl(ad.url)) return false;
  return true;
}

/**
 * Ads for one placement, best first. `visibleSectionIds` is a Set of rendered sections;
 * ads pointing at a hidden/missing section ("after:x", "inline:x") are dropped (no orphans).
 */
export function selectAds(config, placement, ctx) {
  const items = (config && config.items) || [];
  const max = (config && config.maxPerSlot) || 1;
  const visible = ctx && ctx.visibleSectionIds;
  return items
    .filter((ad) => ad && ad.placement === placement)
    .filter((ad) => {
      const m = /^(?:after|before|inline):(.+)$/.exec(ad.placement);
      return !m || !visible || visible.has(m[1]);
    })
    .filter((ad) => isAdLive(ad, ctx))
    .sort((a, b) => (b.priority || 0) - (a.priority || 0))
    .slice(0, max);
}

/** All placements that exist in config (for validation / debug). */
export const listPlacements = (config) => [...new Set(((config && config.items) || []).map((a) => a.placement))];
