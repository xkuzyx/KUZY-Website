/* ==========================================================================
   SECTIONS  -  what appears on the page, and in which order.
   The page is built from this list, top to bottom.

   Each section:
     id        unique name (letters, numbers, dashes). Used by navigation and ads.
     type      which built-in component draws it:
                 hero | projects | mylife | contact          (original sections)
                 resources | shop | custom | announcement    (new reusable sections)
     enabled   false = not rendered, no gap, nav link + its ads disappear
     title / description   optional text overrides (otherwise translations are used)
     content   type-specific settings (see CONFIGURATION_GUIDE.md)

   To reorder: move the line. To hide: enabled:false. To remove: delete the entry.
   To add a section of an EXISTING type: copy an entry, give it a new unique id.
   A brand-new TYPE needs a component (see CONFIGURATION_GUIDE.md, "New section type").
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.sections = [
  { id: "hero",      type: "hero",      enabled: true,
    content: { promoVideo: false,          // MASTER switch. false = no promo video anywhere (Promo menu link hides too, motion.mp4 never downloaded)
               promoVideoDesktop: true,   // false = no promo video on the desktop layout (window wider than 767px, mouse devices)
               promoVideoMobile: false } },  // false = no promo video on the mobile layout only (window <= 767px or touch devices)
  { id: "projects",  type: "projects",  enabled: true },
  { id: "resources", type: "resources", enabled: true,   // sample content: set true after adding real downloads
    title: "Resources",
    description: "Limited-time Presets, color corrections and other things you can use in your own edits.",
    content: { source: "resources", columns: 3,
               thumbRatio: "1 / 1",      // card preview shape: "16 / 9", "1 / 1", "4 / 5", "3 / 4" or "auto" (natural image shape)
               thumbFit: "cover" } },    // "cover" = fill & crop, "contain" = show whole image,
  { id: "shop",      type: "shop",      enabled: true,
    title: "Shop",
    description: "Digital products will be available soon.",
    content: { source: "products" } },
  { id: "mylife",    type: "mylife",    enabled: false },
  { id: "contact",   type: "contact",   enabled: true }
];
