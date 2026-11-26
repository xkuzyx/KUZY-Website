// Renders promotional banners for one placement. All rules live in src/core/ads.mjs.
//   <AdvertisementSlot placement="after:projects" runtime={...} ctx={...} />
// Ad types: image | text | video | card. Ads are always labelled ("Promo") and never overlay content.
import { h, Fragment } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { selectAds, safeUrl, isExternal } from "../core/ads.mjs";
import { useLanguage } from "../app/i18n.js";
import { debug } from "../utils/debug.js";

export const AdContext = H.createContext({ runtime: null, now: Date.now(), device: "desktop", visibleSectionIds: new Set(), activeCampaigns: new Set(), eventCampaigns: new Set() });

/** Ads eligible for `placement` right now. */
export function useAds(placement) {
  const c = H.useContext(AdContext);
  if (!c.runtime) return [];
  return selectAds(c.runtime.ads, placement, { now: c.now, device: c.device, visibleSectionIds: c.visibleSectionIds,
    activeEventCampaigns: c.activeCampaigns, eventCampaigns: c.eventCampaigns });
}

function track(c, ad, type) {
  if (!ad.tracking || !c.runtime || !c.runtime.site.tracking || !c.runtime.site.tracking.enabled) return;
  try {
    const body = JSON.stringify({ ad: ad.id, campaign: ad.campaign || "", type, page: location.pathname });
    if (navigator.sendBeacon) navigator.sendBeacon("./api/track", new Blob([body], { type: "application/json" }));
    else fetch("./api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch { /* tracking must never break the page */ }
}

function Ad({ ad }) {
  const c = H.useContext(AdContext); const { t } = useLanguage();
  const ref = H.useRef(null);
  const [imgFailed, setImgFailed] = H.useState(false);
  const [videoFailed, setVideoFailed] = H.useState(false);
  const url = safeUrl(ad.url); const external = url && isExternal(url);
  const isMobile = c.device === "mobile";
  const src = (isMobile && ad.imageMobile) || ad.image;
  const wantsImage = (ad.type === "image" || ad.type === "card") && src && !imgFailed;
  const wantsVideo = ad.type === "video" && ad.video && !videoFailed;
  const hasText = !!(ad.headline || ad.description || ad.cta);

  H.useEffect(() => { // one impression per page view, only when at least half visible
    if (!ad.tracking || !ref.current || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { track(c, ad, "impression"); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(ref.current); return () => io.disconnect();
  }, [ad.id]);
  H.useEffect(() => { // detect a broken image even while the <img> is lazy and off-screen (browser caches it, so no double download)
    if (!src || !(ad.type === "image" || ad.type === "card")) return;
    const probe = new Image(); probe.onerror = () => setImgFailed(true); probe.src = src; return () => { probe.onerror = null; };
  }, [src]);
  H.useEffect(() => { if (imgFailed) debug.add("warn", `ad:${ad.id}`, `image failed to load (${src}); showing text fallback`); }, [imgFailed]);
  H.useEffect(() => { if (videoFailed) debug.add("warn", `ad:${ad.id}`, "video failed to load; showing poster/text fallback"); }, [videoFailed]);

  const hasPoster = ad.type === "video" && !!ad.poster;
  if (!wantsImage && !wantsVideo && !hasText && !hasPoster) return null; // nothing usable: render nothing instead of an empty box
  const ratio = isMobile ? (ad.aspectMobile || "16 / 9") : (ad.aspectDesktop || "16 / 4");
  const media = wantsImage
    ? h("picture", null, ad.imageMobile ? h("source", { media: "(max-width: 767px)", srcSet: ad.imageMobile }) : null,
        h("img", { src: ad.image, alt: ad.headline || ad.campaign || "", loading: "lazy", onError: () => setImgFailed(true) }))
    : wantsVideo
      ? h("video", { src: ad.video, poster: ad.poster, muted: true, loop: true, autoPlay: true, playsInline: true, preload: "metadata", onError: () => setVideoFailed(true) })
      : ad.poster && ad.type === "video" ? h("img", { src: ad.poster, alt: "", loading: "lazy" }) : null;
  const showMediaOnly = (ad.type === "image" || ad.type === "video") && media && !hasText;
  const body = h(Fragment, null,
    media ? h("div", { className: "kz-ad__media", style: { aspectRatio: showMediaOnly || ad.type === "image" || ad.type === "video" ? ratio : undefined } }, media) : null,
    hasText ? h("div", { className: "kz-ad__text" },
      ad.headline ? h("strong", { className: "kz-ad__headline" }, ad.headline) : null,
      ad.description ? h("span", { className: "kz-ad__desc" }, ad.description) : null,
      ad.cta ? h("span", { className: "kz-ad__cta" }, ad.cta) : null) : null);
  const label = h("span", { className: "kz-ad__label" }, ad.label || t.promoLabel || "Promo");
  const cls = `kz-ad kz-ad--${ad.type}${media ? " kz-ad--has-media" : ""}`;
  const attrs = { className: cls, "data-ad-id": ad.id, ref };
  if (!url) return h("aside", attrs, label, body);
  return h("aside", attrs, label,
    h("a", { className: "kz-ad__link", href: url, ...(external ? { target: "_blank", rel: "noopener noreferrer sponsored" } : {}),
      onClick: () => track(c, ad, "click"), "aria-label": ad.headline || ad.campaign || "Promotion" }, body));
}

export function AdvertisementSlot({ placement, className = "" }) {
  const ads = useAds(placement);
  if (!ads.length) return null;
  return h("div", { className: `kz-ad-slot ${className}`, "data-ad-slot": placement }, ads.map((ad) => h(Ad, { ad, key: ad.id })));
}

/** For card grids: interleave inline ads ("inline:<sectionId>", afterItem: N) between items. */
export function withInlineAds(items, ads, renderItem, renderAd) {
  const out = []; const pending = ads.slice().sort((a, b) => (a.afterItem || 2) - (b.afterItem || 2));
  items.forEach((item, i) => {
    out.push(renderItem(item, i));
    pending.filter((ad) => (ad.afterItem || 2) === i + 1).forEach((ad) => out.push(renderAd(ad)));
  });
  pending.filter((ad) => (ad.afterItem || 2) > items.length).forEach((ad) => out.push(renderAd(ad))); // short lists: put at the end
  return out;
}
export function InlineAdCard({ ad }) { return h("div", { className: "kz-grid-ad" }, h(Ad, { ad })); }
