/* ==========================================================================
   NAVIGATION  -  the header menu (desktop bar + mobile panel).
   Each item:
     id        unique id
     label     text, or labelKey: a key from translations (editable in translations.config.js)
     section   id of a section from sections.config.js. If that section is disabled
               or missing, the item is hidden automatically (no dead links).
     selector  optional CSS selector inside the page to scroll to (default: the section)
     spySelector optional selector used to highlight the item while scrolling
     offset    optional extra pixels when scrolling
     --- or, for outside destinations ---
     href      "https://..." external link  (newTab: true opens a new tab)
     desktop / mobile : false hides the item on that layout
     enabled   false hides the item
     needs     "promoVideo" = hide this item when the hero promo video is switched off (see sections.config.js)
   Order in this list = order in the menu.
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.navigation = [
  { id: "promo",    labelKey: "promo",    section: "hero",     selector: "#promo", needs: "promoVideo" },
  { id: "home",     labelKey: "home",     section: "hero",     selector: "#home-anchor", spySelector: "#home", offset: 44 },
  { id: "projects", labelKey: "projects", section: "projects" },
  { id: "resources",labelKey: "resources",section: "resources" },
  { id: "shop",     labelKey: "shop",     section: "shop" },
  { id: "mylife",   labelKey: "myLife",   section: "mylife" },
  { id: "contact",  labelKey: "contact",  section: "contact" }
];
