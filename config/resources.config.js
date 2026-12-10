/* ==========================================================================
   FREE RESOURCES  -  downloads shown by the "resources" section.

   EVERY CARD can offer up to four ways to get its file, each with its OWN link, its OWN description
   and its OWN on/off switch (true/false):

       downloads: {
         direct:   { enabled: true,  url: "./KUZY-CC/pack.zip",             note: "Fastest. Downloads from this website." },
         telegram: { enabled: true,  url: "https://t.me/yourbot?start=pack", note: "Delivered by the bot. Needs Telegram." },
         drive:    { enabled: false, url: "https://drive.google.com/...",    note: "Backup link." },
         mirror:   { enabled: false, url: "https://mega.nz/...",             note: "Another backup." }
       },
       instructions: "How to use this pack ..."      // shown at the top of this card's download panel

   * enabled: true/false  -> shows/hides that option for THIS card only. Delete a block you never use, or keep it with enabled:false.
   * url  (or file)       -> local file ("./KUZY-CC/pack.zip") or an https link on a host listed in allowlist.config.js.
   * note                 -> the description/instructions line shown under that option in the panel (different on every card).
   * label (optional)     -> rename that option on this card only, e.g. label: "Telegram (fast)".
   * One working option -> the Download button downloads directly. Two or more -> Download opens the panel where the visitor chooses.
     (Set downloadChooser.always:true below to open the panel even for one option.)
   * An option that is disabled, empty, invalid, not on the allowlist, or whose local file is missing is hidden automatically.
   Per-card panel overrides:  chooser: { title: "...", subtitle: "...", always: true }

   Other card fields: id, enabled, title, description, type (free text label), category (filter buttons), tags,
     thumbnail, updated ("YYYY-MM-DD"), downloadLabel (button text), thumbRatio/thumbFit,
     size + format are AUTO-DETECTED from the first local file (set them only to override).
   Old formats still work: a card with just  file: "./x.zip"  or  url: "https://..."  , or a  sources: [ ... ]  list
   ({ id, type, enabled, label, note, url|file } - use it if you need two mirrors).
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};

/* The download PANEL (what opens when the visitor taps Download). Everything here is optional. */
window.SITE_CONFIG.downloadChooser = {
  always: true,       // true = every card opens the panel, even with only ONE option
  title: "",           // panel title ("" = the card's own title)
  subtitle: "",        // line under the title ("" = the site's default "Choose how you want to download")
  order: ["direct", "telegram", "drive", "mirror"],      // order of the options in the panel
  labels: {            // default names (a card can still rename an option with label:)
    direct: "Direct download", telegram: "Telegram bot", drive: "Google Drive", mirror: "Mirror link"
  },
  types: { direct: true, telegram: true, drive: true, mirror: true }   // false hides that option type on EVERY card (e.g. telegram: false until your bot is ready)
};

/* TUTORIAL BUTTON  -  shown next to Download only when the card has a link.
     tutorial: "https://youtu.be/xxxx"     (YouTube links only: youtube.com, youtu.be, youtube-nocookie.com)
   * Link added  -> the button opens the video in a new tab.
   * No link yet -> no button.
   * Per card you can also write:  tutorial: { url: "...", label: "Watch tutorial" }
   * Global switches are right below. */
window.SITE_CONFIG.tutorialButton = {
  enabled: true,          // false = no Tutorial button on any card
  label: "Tutorial"      // button text ("" = built-in text)
};

window.SITE_CONFIG.resources = [
  {
    id: "bright-cc",
    enabled: true,
    title: "Bright CC Pack",
    description: "Free bright color-correction XMLs for Alight Motion (AMZ), made to enhance your anime edits.",
    type: "Color Correction",
    category: "CC Packs",
    tags: ["bright", "color correction", "alight motion", "amz", "xml"],
    thumbnail: "./Thumbnails/tmbBrightCC.webp",
    tutorial: "https://youtu.be/8eTbTroG6eM",
    instructions: "1. Download the ZIP and extract it.\n2. Open the files in Alight Motion.\n3. Tweak the settings to match your clip.",
    downloads: {
      direct:   { enabled: true,  url: "./KUZY-CC/KUZY-CCB.zip", note: "Fastest. Downloads straight from this website." },
      telegram: { enabled: false, url: "https://t.me/yourbot?start=bright-cc", note: "Delivered by the Telegram bot. Needs the Telegram app." },
      drive:    { enabled: false, url: "https://drive.google.com/file/d/XXXX/view", note: "Backup link if the other options do not work." }
    }
  },
  {
    id: "dark-cc",
    enabled: true,
    title: "Dark CC Pack",
    description: "The same color-correction style with darker settings, made for Alight Motion (AMZ) anime edits.",
    type: "Color Correction",
    category: "CC Packs",
    tags: ["dark", "color correction", "alight motion", "amz", "xml"],
    thumbnail: "./Thumbnails/tmbDarkCC.webp",
    tutorial: "",      // YouTube tutorial link (empty = no button)
    instructions: "1. Download the from the kuzyfxbot ZIP  and extract its files.\n2. Open the .xml file in Alight Motion.\n3. Tweak the settings to match your clip.",
    downloads: {
      direct:   { enabled: false,  url: "./KUZY-CC/Dark-CC-@Kuzyfx.zip", note: "Fastest. Downloads straight from this website." },
      telegram: { enabled: true, url: "https://t.me/kuzyfxbot?start=dark-cc", note: "Delivered by the Telegram bot. Needs the Telegram app." },
      drive:    { enabled: false, url: "https://drive.google.com/file/d/XXXX/view", note: "Backup link if the other options do not work." }
    }
  },
  {
    id: "kuzy-sfx",
    enabled: true,   // OFF until ./Free-SFX/SFX-Kuzy.zip is uploaded (the build fails if an enabled item points at a missing file)
    title: "Kuzy SFX Pack",
    description: "Free sound effects, including some of the SFX I use in my own edits.",
    type: "Sound Effects",
    category: "SFX",
    tags: ["sound effects", "anime", "editing", "sfx"],
    thumbnail: "./Thumbnails/tmbSFX.webp",
    tutorial: "",      // YouTube tutorial link (empty = no button)
    instructions: "Extract the ZIP and drag the sounds into your editor.",
    downloads: {
      direct:   { enabled: false,  url: "./Free-SFX/SFX-Kuzy.zip", note: "Fastest. Downloads straight from this website." },
      telegram: { enabled: true, url: "https://t.me/kuzyfxbot?start=sfx", note: "Delivered by the Telegram bot." },
      drive:    { enabled: false, url: "https://drive.google.com/file/d/XXXX/view", note: "Backup link." }
    }
  }
];
