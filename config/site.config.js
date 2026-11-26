/* ==========================================================================
   SITE CONFIG  -  branding, assets, debug switch and optional features.
   Edit, save, refresh the browser. No rebuild needed.
   (This file is PUBLIC: anyone can read it. Never put passwords/keys here.)
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.site = {
  name: "KUZY | Anime Editor ",                         // Brand name (used in titles, alt texts)
  title: "KUZY • Anime Video Editor & Free Alight Motion CC Packs",
  description: "Kuzy  is an anime video editor and visual artist creating short-form anime edits for TikTok, YouTube and Instagram. Download free Alight Motion color-correction (CC) packs, presets and sound effects, and join the creator community on Telegram and WhatsApp.",
  keywords: "Kuzy, , KUZYFX, KUZY FX,Kuzy AE, anime edits, anime video editor, AMV, anime editor, Alight Motion, Alight Motion CC, color correction pack, free CC pack, Alight Motion presets, AMZ, free SFX, sound effects pack, visual effects, TikTok anime edits, short-form edits, motion graphics",
  sameAs: ["https://www.tiktok.com/@kuzyfx", "https://www.tiktok.com/@kuzy_ae", "https://youtube.com/@kuzyfx", "https://www.instagram.com/kuzyvfx", "https://t.me/xkuzy", "https://payhip.com/kuzyfx"],   // used for search-engine structured data
  url: "https://kuzyfx.com",
  turnstileSiteKey: "0x4AAAAAAFrfz8CVKHUeIuk5",                  // Cloudflare Turnstile SITE key (public, safe here) for the contact-form spam check. Empty = off.
                                         // Also set TURNSTILE_SECRET in Netlify (Site settings -> Environment variables).
  themeColor: "#000000",                 // Mobile browser bar color
  favicon: "./favicon.png",
  faviconPng: "./favicon.png",           // square 1:1 PNG for search results (also needs favicon-48.png + favicon-192.png beside it). "" = SVG only
  socialPreview: "./poster.jpg",         // Default image for link previews (og:image)

  // Image/video files used by the built-in layout.
  assets: {
    avatar: "./avatar.webp",              // Round avatar in the header
    headerLogo: "./header-logo.webp",     // Small header wordmark
    heroLogo: "./logo.webp",              // Big logo in the hero (880 px wide)
    heroLogoWidth: 880,                   // real pixel width of heroLogo (needed for the phone/desktop srcset below)
    heroLogoSmall: "./logo-480.webp",     // OPTIONAL smaller copy of the same logo for phones (saves ~20 KB). "" = off
    heroLogoSmallWidth: 480,              // real pixel width of heroLogoSmall
    heroVideo: "./motion.mp4",           // Scroll-scrubbed hero video (server needs HTTP range support)
    heroPoster: "./poster.webp",          // Shown before the video loads / if it fails
    mobileBackground: "./mobile-cosmos-global.svg"
  },

    footerText: "kuzyfx (where FX = Visual Effects) is an anime video editing and motion graphics portfolio, strictly focused on digital media production and unaffiliated with financial or trading platforms.\n\nKUZY. All rights reserved.", // "(c) <year> " is added automatically

  // ---- Debugging (see DEBUGGING_GUIDE.md) ----------------------------------
  debug: {
    enabled: false,        // true = diagnostic panel always on. Keep FALSE in production.
    allowUrlFlag: false,    // true = visiting /?debug=1 turns the panel on for that visitor only
    consoleLogs: false     // true = also print diagnostics to the browser console
  },

  // ---- Optional features ---------------------------------------------------
  features: {
    smoothScroll: true,          // Lenis smooth scrolling on desktop
    themeSwitcher: true,        // letter-badge theme button in the header (lets visitors choose a theme)
    reloadOnLayoutChange: true   // reload when the window crosses the desktop/mobile breakpoint (safety net)
  },

  // ---- Motion (animations) -------------------------------------------------
  // The feel of the pop / slide animations lives in src/app/motion.js; each theme scales it with its own `motion` value.
  motion: {
    respectReducedMotion: false   // true = visitors whose phone/computer has "reduce motion" ON see a calm fade only.
                                 // false = everyone sees the full animations (turn off if animations look missing on your own device)
  },

  // ---- Optional ad/click tracking (off by default) ---------------------------
  // When enabled, ads that also have tracking:true send one impression and one click
  // event to POST ./api/track. The server appends them to data/ad-events.jsonl
  // (timestamp, ad id, event type, page path). No cookies, no IP address stored.
  tracking: { enabled: false }
};
