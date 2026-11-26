# Configuration guide (copy-paste recipes)

All files are in `config/`. Save, refresh. A syntax error (missing comma, quote) breaks only that file's settings and is
reported in the debug panel; the site falls back to defaults where it can.

## Branding
`site.config.js`: change `name`, `title`, `description`, `favicon`, `socialPreview`, `assets.*`, `footerText`.
Put new image/video files in the site folder and reference them as `./myfile.png`.
(Title/description/social-preview tags are written into the page by `server.js`; static hosts use the fallback tags in `index.html`.)

## Sections
Hide: `{ id: "mylife", type: "mylife", enabled: false }`. Reorder: move the line. Remove: delete the line.
Menu links and ads that belong to a hidden/removed section disappear automatically.

**Add a Services section (no code):** in `sections.config.js` add
```js
{ id: "services", type: "custom", title: "Services", description: "What I offer",
  content: { badge: "Work",
    body: ["Short intro paragraph."],
    cards: [ { title: "Edits", description: "Fast turnaround" },
             { title: "Intros", description: "Logo intros", url: "https://example.com", cta: "Ask" } ],
    button: { label: "Hire me", url: "https://example.com" }, columns: 3 } }
```
and in `navigation.config.js` add `{ id: "services", label: "Services", section: "services" }`.
Use `type: "custom"` for tutorials, testimonials, about, announcements - same template, different `content`.
`type: "announcement"` shows a highlighted strip: `content: { text: "New pack!", link: { label: "Get it", url: "https://..." } }`.

**What needs code?** Config can arrange/fill the built-in types (`hero projects mylife contact resources shop custom announcement`).
A *new kind* of section (e.g. an interactive tool) needs a component: create `src/sections/MySection.jsx`, add one line in
`src/app/registry.js`, run `npm run build`. A JSON value alone cannot create new behaviour.

Titles/descriptions of original sections: set `title`/`description` on the entry, or change text keys in `translations.config.js`.

## Menu
```js
{ id: "store", label: "Store", href: "https://example.com", newTab: true }      // outside link
{ id: "tips", labelKey: "myLife", section: "mylife", mobile: false }              // desktop only
{ id: "home", label: "Home", section: "hero", selector: "#home-anchor", offset: 44 }  // scroll to a spot inside a section
```
Order = menu order. `enabled:false` hides. `javascript:` and other unsafe links are rejected.

## Themes
Pick: `themes.config.js` -> `defaultTheme: "electric"`. Presets: `original kuzy monochrome electric violet event`.
New theme: copy a preset inside `presets`, rename, change colors. Colors may be `#hex`, `rgb()`, `rgba()`, `hsl()`.
`colors.text` re-tints all text/borders; `base`/`bgDeep` are the dark backgrounds; `accent`/`accent2` the gradients;
`glow` a colored light over the animated background; `effects.cosmosOpacity` and `motion` (0-1) tone things down.
Daily schedule: `schedule: [{ theme: "violet", from: "20:00", to: "06:00", timeZone: "UTC" }]`.
Visitor switcher: `site.config.js` -> `features.themeSwitcher: true` (choice is saved in their browser).
Who wins: visitor's choice > active event (unless the event has `forceTheme:true`, then the event) > schedule > default.
Reduced-motion users automatically get no animation intensity.

## Events (holiday looks)
```js
{ id: "eid", name: "Eid", enabled: true, manual: "auto",
  start: "2027-03-30T00:00", end: "2027-04-03T00:00", timeZone: "Asia/Riyadh", priority: 10,
  theme: "violet", colors: { accent: "#ffd45c" },
  announcement: { text: "Eid edits are out", link: { label: "See", url: "https://..." } },
  sections: { shop: true },           // temporarily show a hidden section
  adCampaign: "eid" }                 // ads with campaign "eid" run only during this event
```
It starts and ends by itself (no reload needed; checked every minute). `manual: "on"` forces it now, `"off"` blocks it.
Preview any event: open `/?event=eid`. Higher `priority` wins overlaps.

## Banners / ads
```js
{ id: "pack1", campaign: "autumn", enabled: true, placement: "after:projects", type: "image",
  image: "./banners/pack.jpg", imageMobile: "./banners/pack-m.jpg", headline: "New pack", cta: "Get it",
  url: "https://payhip.com/...", start: "2026-11-01T00:00", end: "2026-11-15T00:00", timeZone: "UTC", priority: 5, device: "all" }
```
Placements: `hero`, `after:<sectionId>`, `before:<sectionId>`, `inline:<sectionId>` (+ `afterItem: 2`, inside project/resource/shop/custom
grids), `footer`, `custom:<name>` (list the name in a custom section's `content.adSlots: ["name"]`).
Types: `image`, `text`, `video` (`video`, `poster`), `card`. Every ad shows a "Promo" label. Disabled, expired, not-yet-started,
wrong-device, unsafe-URL and orphaned (section hidden) ads never render. A broken image falls back to the text (or disappears).
Inline ads take a full row, so set `afterItem` to a multiple of the column count (3, 6 ...) to avoid empty cells.
`maxPerSlot` (top of the file) limits how many show in one place; `priority` decides which.
Tracking (off): set `tracking:true` on the ad **and** `site.tracking.enabled:true` **and** start the server with `AD_TRACKING=1`.
Stored in `data/ad-events.jsonl`: time, ad id, campaign, `impression`/`click`, page path. No cookies, no IP. Nothing is invented:
if it is off, nothing is counted.

## Free resources (downloads)
`resources.config.js`. Every card can offer up to four ways to download, each with its own link, description and true/false switch:
```js
{ id: "pack", enabled: true, title: "My Pack", description: "...", type: "Preset", category: "Packs", thumbnail: "./Thumbnails/x.webp",
  instructions: "1. Download and extract.\n2. Open in Alight Motion.",       // shown at the top of this card's panel
  downloads: {
    direct:   { enabled: true,  url: "./downloads/pack.zip",           note: "Fastest, from this website" },
    telegram: { enabled: true,  url: "https://t.me/yourbot?start=pack", note: "Delivered by the bot. Needs Telegram" },
    drive:    { enabled: false, url: "https://drive.google.com/...",    note: "Backup link", label: "Drive (backup)" } } }
```
* `enabled: true|false` switches that option on or off for this card only. `note` is the description shown under the option (different on every card). `label` renames the option on this card.
* One working option = the Download button downloads directly. Two or more = Download opens the panel where the visitor chooses.
* Options that are off, empty, off the allowlist (`allowlist.config.js`) or whose local file is missing are hidden. Typos in option names (e.g. `telgram`) show a warning in `npm run validate`.
* Panel settings for ALL cards live in the `downloadChooser` block at the top of the file: `always` (open the panel even for one option), `title`, `subtitle`, `order`, default `labels`, and `types` (e.g. `telegram: false` hides Telegram everywhere until your bot is ready). A card can override with `chooser: { title, subtitle, always }`.
* Old formats keep working: just `file:` / `url:`, or a `sources: [ { id, type, enabled, label, note, url } ]` list (use it for two mirrors).

## Shop and payments
No payments happen on this site; buyers pay on your checkout page or send a local payment.
`products.config.js`: `checkoutOptions: [ { id, enabled, type, label, note, url | methods } ]` (old `checkoutUrl` still works).
* `hosted` + `url`: Card / PayPal / UPI / Pix on Gumroad, Paddle, Polar ... (host must be in `allowlist.config.js`).
* `manual` + `methods: ["easypaisa","mcb"]`: opens a panel with the account details from `payments.config.js`, copy buttons, optional QR image and "Send proof" buttons.
* One option = plain Buy button. Several = Buy opens a chooser.
* After editing `payments.config.js`, `products.config.js` or `allowlist.config.js` run `npm run payments:approve` and upload the updated `config/payments.approved.txt` (the build refuses to run otherwise). No Node on your computer? Paste the fingerprint from the failed Netlify build log into the Netlify environment variable `PAYMENTS_FINGERPRINT` instead.
* Always confirm the money arrived in your own app before sending a file.

## Hero promo video
`sections.config.js`, hero entry: `content: { promoVideo: true|false, promoVideoMobile: true|false }`. `promoVideo:false` removes the promo video on every device
(the video file is never downloaded and the "Promo" menu link hides); `promoVideoMobile:false` removes it on phones only.

## Checking your config
`npm run validate` lists every problem (and runs automatically before each build). ERROR lines stop the build; WARN lines are advice.

## Links, My Life, text
`links.config.js` (project cards, featured card, email), `mylife.config.js` (photo positions), `translations.config.js` (English text overrides; the site has no language switch) (.
