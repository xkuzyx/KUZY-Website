/* ==========================================================================
   ADVERTISEMENTS / PROMO BANNERS  -  your own promotions, no ad network needed.
   Each ad:
     id, campaign (name), enabled
     placement   where it shows:
                   "hero"                      under the hero area
                   "after:<sectionId>"         between sections (after that section)
                   "before:<sectionId>"
                   "inline:<sectionId>"        inside a card grid (projects / resources / shop);
                                               use afterItem: N to choose the position
                   "footer"                    just above the footer
                   "custom:<name>"             a slot you place in a custom section
     type        "image" | "text" | "video" | "card"
     image / imageMobile / video / poster      file paths (mobile variants optional)
     headline, description, cta (button text), url (destination, https:// or relative)
     start / end   optional "YYYY-MM-DDTHH:mm" (+ timeZone). Outside this window it is not shown.
     priority      higher = shown first
     device        "all" | "desktop" | "mobile"
     tracking      true = count impressions/clicks (also needs site.tracking.enabled)
     label         small tag text (default "Promo") so ads are never mistaken for content
   Disabled, expired, not-started, orphaned (section missing/hidden) or broken ads are skipped.
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.advertisements = {
  maxPerSlot: 1,
  items: [
    { id: "-text", campaign: "example", enabled: false, placement: "after:projects", type: "text",
      headline: "Your promotion here", description: "Turn this on and edit the text, link and dates.",
      cta: "Learn more", url: "https://example.com", priority: 1, device: "all", label: "Promo" },
    { id: "halloween-banner", campaign: "halloween", enabled: false, placement: "hero", type: "card",
      headline: "Halloween pack", description: "Limited-time edit pack.", cta: "Open", url: "https://payhip.com/kuzyfx",
      priority: 5, device: "all" }
  ]
};
