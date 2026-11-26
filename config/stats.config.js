/* ==========================================================================
   STATS CARDS  -  the 4 cards under the hero (5M+ followers, projects ...).
   Edit, save, refresh. No rebuild needed.

   For each card:
     visible : true / false   -> SHOW or HIDE the card (hidden cards leave no gap; the rest re-flow)
     value   : the big text   -> EDIT it (e.g. "5M+", "6.2M"). Set to null to use the live value from
                                 data/site-state.json -> metrics.<id> (or the built-in default).
     label   : the small text -> EDIT it. Set to null to use the built-in text.
   Order here = order on the page. Set  enabled: false  to hide the whole stats row.
   (This file is PUBLIC: anyone can read it.)
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.stats = {
  enabled: false,
  items: [
    { id: "followers",  visible: true, value: "1k",  label: "TikTok Followers" },
    { id: "projects",   visible: true, value: "4+",   label: "Active Projects" },
    { id: "ideas",      visible: true, value: "\u221E", label: "Ideas" },
    { id: "dedication", visible: true, value: "24/7", label: "Dedication" }
  ]
};
