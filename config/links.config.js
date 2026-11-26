/* ==========================================================================
   LINKS  -  one place for outside links used by sections.
   Projects, the featured card and social buttons read from here.
   Icons you can use: tiktok (music note), tiktok-logo, youtube, whatsapp, x, facebook, twitch,
   discord, valhalla, news, instagram, telegram, mail, sparkles, link  (all follow the site theme color)
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.links = {
  shieldEmail: true,                      // true = address is hidden from page/config source (still shown in the Contact section). false = plain text.
  emailReveal: true,                      // true = Contact shows a "Show email" button; the address is only in the page after a real click (and can be hidden again). false = always visible.
  emailShowLabel: "Show email",
  emailHideLabel: "Hide email",
  email: "kuzypromo@gmail.com",
  featured: { enabled: false, title: " My Payhip", subtitle: "payhip.com/kuzyfx", url: "https://payhip.com/kuzyfx" },
  projects: [
  {
    id: "tiktok",
    enabled: true,
    name: "TikTok",
    icon: "tiktok-logo",
    eyebrow: "Short-Form Anime Edits",
    actions: [
      { label: "KUZY FX", url: "https://tiktok.com/@kuzyfx" },
      { label: "KUZY AE", url: "https://tiktok.com/@kuzy_ae" }
    ]
  },
  {
    id: "youtube",
    enabled: true,
    name: "YouTube",
    icon: "youtube",
    eyebrow: "Anime Edits & Videos",
    actions: [
      { label: "Explore My Channel", url: "https://youtube.com/@kuzyfx" }
    ]
  },
  {
    id: "telegram",
    enabled: true,
    name: "Telegram",
    icon: "telegram",
    eyebrow: "Resources & Updates",
    actions: [
      { label: "Join Me on Telegram", url: "https://t.me/xkuzy" }
    ]
  },
  {
    id: "instagram",
    enabled: true,
    name: "Instagram",
    icon: "instagram",
    eyebrow: "Visuals & Creative Updates",
    actions: [
      { label: "Follow on Instagram", url: "https://www.instagram.com/kuzyvfx" }
    ]
  },
  {
    id: "whatsapp",
    enabled: true,
    name: "WhatsApp Community",
    icon: "whatsapp",
    eyebrow: "Connect, Share & Grow",
    actions: [
      { label: "Join the Community", url: "https://chat.whatsapp.com/HG1VkMbeEZRExbOtw8daRB" }
    ]
  },
  {
    id: "discord",
    enabled: false,
    name: "Discord",
    icon: "discord",
    eyebrowKey: "projectDiscordEyebrow",
    actions: [
      { label: "kuzyfx.com/discord", url: "https://kuzyfx.com/discord" }
    ]
  },
  {
    id: "valhalla",
    enabled: false,
    name: "Valhalla",
    icon: "valhalla",
    eyebrowKey: "projectValhallaEyebrow",
    actions: [
      { label: "kuzyfx.com/valhalla", url: "https://kuzyfx.com/valhalla" }
    ]
  }
  ]
};
