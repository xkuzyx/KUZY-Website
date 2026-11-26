/* ==========================================================================
   TEXT OVERRIDES  -  change any built-in English text. Only list keys you change.
   The site is English-only. Built-in keys (bio, project text, contact form labels ...)
   live in src/content/defaultTranslations.js; copy a key name from there and set it here.
   BIO: set  bio: "your text"  (or an array of strings) and it replaces ALL bio paragraphs. A blank line inside the
   string starts a new paragraph. Empty paragraphs are never rendered.
   Example:  EN: { heroRole: "Digital Architect & Creator", contactTitle: "Say hello" }
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.translations = {
  EN: {
    // BIO - replaces all four default paragraphs. Blank line = new paragraph.
    bio: "Kuzy is a digital creator passionate about anime edits, visual design, and creative innovation. Through KuzyFX, he shares selected free resources to help mobile editors improve, alongside premium creative work. Join the Telegram and WhatsApp communities to discover useful resources, explore new trends, exchange editing ideas, discuss techniques, and connect with creators who share your passion. Whether you're learning or leveling up your edits, there's always something new to bring to your creative journey.",
    heroRole: "Anime Editor • Visual Artist",
    resources: "Resources", shop: "Shop", announcementClose: "Dismiss",
    resourcesEmpty: "No resources yet.", shopEmpty: "No products yet.",
    download: "Download", openLink: "Open Link", unavailable: "Unavailable",
    allCategories: "All", buy: "Buy", promoLabel: "Promo"
  }
};
