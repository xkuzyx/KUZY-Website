/* ==========================================================================
   EVENTS  -  temporary visual changes that start and stop by themselves.
   Each event:
     id, name
     enabled     false = ignored completely
     manual      "auto" (follow the dates) | "on" (force active now) | "off" (force inactive)
     start / end local date-time "YYYY-MM-DDTHH:mm" in `timeZone` (or add an explicit offset/Z)
     timeZone    IANA name, e.g. "UTC", "Europe/Moscow", "America/New_York"
     priority    when events overlap, the HIGHER number wins
     theme       preset name from themes.config.js   (optional)
     colors      partial color overrides on top of that theme   (optional)
     forceTheme  true = event theme also overrides a visitor's own theme choice
     announcement { text, link?: {label,url} }   banner shown at the top while active  (optional)
     banner      image path shown inside the announcement                                (optional)
     sections    { "<sectionId>": true|false }   temporarily show/hide sections          (optional)
     adCampaign  ad "campaign" name that is only eligible while this event is active   (optional)
   When the end time passes, every override stops by itself. The normal theme/config is untouched.
   Preview without waiting:  open the site with  ?event=<id>   (e.g. /?event=halloween)
   ========================================================================== */
window.SITE_CONFIG = window.SITE_CONFIG || {};
window.SITE_CONFIG.events = [
  { id: "halloween", name: "Halloween", enabled: false, manual: "auto",   // example event: set enabled:true to use it
    start: "2026-10-28T00:00", end: "2026-11-01T00:00", timeZone: "UTC", priority: 10,
    theme: "event", colors: { accent: "#ff7a00", accent2: "#7a2cff" },
    announcement: { text: "Halloween edits are live." }, adCampaign: "halloween" },
  { id: "new-year", name: "New Year", enabled: false, manual: "auto",
    start: "2026-12-30T00:00", end: "2027-01-03T00:00", timeZone: "UTC", priority: 10,
    theme: "electric", announcement: { text: "Happy New Year!" } }
];
