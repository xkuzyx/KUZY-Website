/* ==========================================================================
   ALLOWLIST  -  which outside websites buttons may point to.
   Download sources and checkout links whose address is NOT listed here are hidden
   (visitors never see them) and "npm run validate" / the build fails with a clear message.
   This protects visitors if a link is mistyped or someone tampers with a config file.
   A host entry also covers its subdomains: "gumroad.com" allows "you.gumroad.com".
   Local files (./downloads/x.zip) are always fine and need no entry.
   (This file is PUBLIC. Never put secrets in config files.)
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.allowlist = {
  download: {
    direct:   [],                                            // external direct-file hosts, e.g. "cdn.kuzyfx.com", "pub-xxxx.r2.dev"
    telegram: ["t.me", "telegram.me"],
    drive:    ["drive.google.com", "docs.google.com"],
    mirror:   ["mega.nz", "mediafire.com", "dropbox.com", "onedrive.live.com", "1drv.ms", "github.com"]
  },
  checkout: ["gumroad.com", "gum.co", "paddle.com", "polar.sh", "lemonsqueezy.com", "payhip.com", "getsafepay.com"],
  proof:    ["t.me", "wa.me", "api.whatsapp.com", "wa.link"]  // "send proof" buttons (mailto: links are allowed automatically)
};
