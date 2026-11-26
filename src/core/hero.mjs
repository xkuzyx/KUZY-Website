// Hero promo-video switch. Config (sections.config.js, hero entry):
//   content: { promoVideo: true|false, promoVideoDesktop: true|false, promoVideoMobile: true|false }
//   promoVideo false         -> no promo video anywhere (master switch)
//   promoVideoDesktop false  -> no promo video on desktop layout (any desktop window width)
//   promoVideoMobile false   -> no promo video on the mobile layout only
// NOTE: "mobile" = window <= 767px wide OR touch-first device (see MOBILE_QUERY in app/i18n.js), NOT "a phone".
// A desktop Chrome window wider than 767px uses the desktop layout, so promoVideoMobile:false never affects it.
const off = (v) => v === false || v === 0 || v === "false" || v === "off";   // tolerate "false" typed as text
export function heroVideoVisible(content, isMobile) {
  const c = content && typeof content === "object" ? content : {};
  if (off(c.promoVideo)) return false;
  return isMobile ? !off(c.promoVideoMobile) : !off(c.promoVideoDesktop);
}
/** { desktop, mobile } for the first enabled hero section (used to hide the "Promo" menu link). */
export function heroVideoFlags(sections) {
  const hero = (Array.isArray(sections) ? sections : []).find((s) => s && s.type === "hero" && s.enabled !== false);
  const c = hero && hero.content;
  return { desktop: heroVideoVisible(c, false), mobile: heroVideoVisible(c, true) };
}
