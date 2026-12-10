## Back to the first clean reveal, but faster

- **Phone special-casing removed** (early start, no layer hints): the original clean-reveal gate is back for desktop and phones.
- **Faster:** cards reveal once 50% is on screen (30% of the screen for tall blocks; was 70% / 38%), cascade gap 0.05 s (max 0.25 s), image wait 0.5 s (was 0.9 s), and a card's images start loading + decoding the moment it mounts instead of when it reveals. Tune in `PRESETS` (src/app/motion.js). Seamless section joins on desktop are kept.

## Phones: no cut-off cards

- **Cards could show cut off with square corners on phones.** Reveals started too far below the screen (40%) and forced GPU-layer hints (`will-change` + `translateZ(0)`) on every tall card; a phone then repainted the card in tiles while scrolling. Now the lookahead is 15% and phones get no forced layer hints (desktop is unchanged). Tune `touchLookahead` in `PRESETS` (src/app/motion.js).

## Seamless sections (desktop)

- **No more hard lines between sections.** Each section paints its own cosmos (bright violet at its top, near-black at its bottom), so every join showed a horizontal edge. The cosmos now fades into the page colour at both ends (CSS mask, 240 px top / 260 px bottom; the first section fades only at the bottom). (src/styles/motion.css)

## Clean scroll reveals (no half-drawn cards)

- **Reveals now start through one gate instead of per-element `whileInView`.** An element waits until most of it is on screen (`showAmount` 70%, or 38% of the screen height for tall blocks), waits up to 0.9 s for its images to load + decode, and everything that becomes ready together (a row / grid) cascades as ONE group in reading order (`groupStagger`). Content already scrolled past (anchor jumps, reload mid-page) just appears with no animation, and at the very bottom of the page whatever is on screen is revealed. On phones/touch the reveal starts ~40% of a screen BEFORE the card scrolls in (so a finger fling never meets empty space), with a tighter cascade and a 0.45 s image wait. The slide / pop / fade springs, the theme `motion` scaling and the blur settings are unchanged. Tune it in `PRESETS` in src/app/motion.js. (src/app/motion.js)

## Console errors, Projects load speed, Tutorial button

- **PageSpeed "Browser errors were logged to the console".** `Permissions-Policy` no longer lists `interest-cohort`, `browsing-topics` and `serial`: Chrome logs an error for each feature it does not recognise. (netlify/lib/headers.js)
- **PageSpeed "Issues panel".** Contact fields now have `id`, `autocomplete` and an `aria-label` (they only had a placeholder). (src/legacy/contact.js)
- **Projects / Resources cards appeared late.** The cosmos background re-rendered ~90 stars on every mouse move in every section and painted huge CSS blurs; it now moves through refs with one shared listener (only while on screen), without the blur filters. Card `backdrop-filter` is off on desktop too (as it already was on phones). Reveals start 14% before an element scrolls into view and fade in 0.5 s instead of 0.75 s. (src/legacy/cosmos.js, src/app/motion.js, src/styles/*.css)
- **Tutorial button** next to Download on every resource card: `tutorial: "https://youtu.be/..."` in config/resources.config.js. No link = visible but disabled; `tutorialButton.hideWhenEmpty: true` hides it instead. YouTube hosts are allowed in code (src/core/links.mjs) so the guarded allowlist.config.js did not change.

## Performance pass: head order, favicons, image sizes

- **Head order = request order.** `dist/index.html` now requests the stylesheet and the module preloads first, then the tiny theme script, then fonts/images (low priority last), so low-priority files can no longer queue ahead of the app code. (build.mjs)
- **Icons: 5 requests -> 3.** Only the SVG, the 48px PNG and the apple-touch-icon are linked. Speed-test browsers fetch *every* `rel="icon"` after load, which made "fully loaded" ~0.6 s later than "onLoad". (site-meta.js, index.html, tests/dist.test.mjs)
- **Icon / og:image caching.** `/favicon*` and `/poster.jpg` get a 7-day cache + 30-day stale-while-revalidate instead of revalidating on every visit. (netlify/lib/headers.js)
- **Images sized to how they are shown.** avatar 320px -> 144px (12.9 -> 4.6 KB), header logo 360px -> 180px (19.0 -> 7.7 KB), hero logo re-encoded (45.5 -> 36.0 KB), favicon.svg coordinates rounded (20.8 -> 14.4 KB). Originals are in `_originals/` (never published).
- Hero logo `<img>` has explicit width/height (no layout jump). `build.mjs` works from folders whose name contains spaces.
- **Phone-sized logo.** `logo-480.webp` (16.8 KB) is served to phones/desktops that need <=480 px via srcset (full 36 KB logo only for 3x screens); preload uses the same srcset. Config: `site.assets.heroLogoSmall` / `...Width` (set `heroLogoSmall: ""` to turn off). Header logo images got explicit width/height.
- Icon/og:image cache raised to 7 days (+30 days stale-while-revalidate).

# Changelog

## Render-blocking pass (dist/index.html loading order)
- Only ONE parser-blocking script remains: `assets/theme.<hash>.js` (~3 KB: theme presets + theme-boot, so the saved theme never flashes).
- `assets/boot.<hash>.js` (all config + contact-client) is now `defer`: it downloads in parallel and still runs before the app module.
- The entry module (`app.<hash>.js`) now has its own `modulepreload`. Browsers do not fetch `<script type="module">` early, so it used to be requested only after the blocking scripts had finished.
- First-screen fonts (space-grotesk 400/600, manrope 500/600, ibm-plex-mono 400) and the header logo + avatar are preloaded at LOW priority, so they start in idle time instead of after React renders, without competing with the JavaScript.
- No asset was re-encoded or changed. `source` layout (config/, src/, fonts/) is untouched; only `build.mjs` and `tests/dist.test.mjs` changed.

## 1.1.0 - Speed + hardening (site stays fully modular)
**Fewer requests** (first visit, before -> after): 17 JS files -> 3 (config, app, shared libs), 3 CSS files -> 1, 12 TTF fonts -> up to 6 small WOFF2 files, no Cloudflare Turnstile request until the contact form is near the screen.
* `dist/` is now built for speed: all `config/*.config.js` + `theme-boot.js` + `contact-client.js` are merged and minified into ONE `assets/boot.<hash>.js`; `fonts.css` + Tailwind css + `site-extras.css` into ONE `assets/site.<hash>.css`; the app is split into ES-module chunks (`app`, shared libraries, and `c-extras` which is only downloaded if a My Life / Custom / Announcement section or the debug panel is used).
* **The source stays modular**: you still edit `config/*.config.js`, `src/**`, `fonts/fonts.css` exactly as before; `node server.js` still serves the separate files. Only `dist/` (what Netlify publishes) is bundled. Because `dist/config/` no longer exists, config edits reach the live site on the next build/deploy (Netlify does this automatically on every push).
* Every file under `dist/assets/` (JS, CSS, fonts, images, video) has a content hash in its name and is cached for a year (`immutable`); the HTML page is always revalidated. Returning visitors download almost nothing, and a changed file can never be served stale.
* Preloads: the hero logo (LCP image), the main font and the shared JS chunk start downloading while the HTML is still being parsed.
**Smaller assets, same look**
* Fonts: 12 full TTF files (1.15 MB) -> WOFF2 split into `latin` + `ext` files per weight (all 12 latin files = 155 KB). The `ext` file (Latin-Extended, Cyrillic, symbols, arrows) is only fetched when a page actually contains such characters, so no language coverage was lost. Kerning, ligatures and hinting were kept on purpose: text width was measured against the original fonts (36 samples, all weights) and is identical, so lines wrap exactly as before. Originals are in `_originals/fonts/`.
* Images (originals kept in `_originals/`): hero logo 196 KB -> 44 KB, header logo 81 KB -> 19 KB, avatar 111 KB (1280 px for a 36 px circle) -> 6 KB, hero poster 253 KB -> 22 KB (WebP; the `og:image` JPEG is 253 -> 32 KB), favicons 41/12.5/2.5 KB -> 12/4/0.8 KB, favicon.svg 25 -> 21 KB. Measured PSNR vs. the originals: 53-55 dB on the logos (visually identical), 41-44 dB on the photos.
* The three unused 1.1-1.8 MB thumbnail PNGs are no longer deployed (the cards always used the small WebP files); 4.2 MB less in `dist/`.
* `npm run optimize:images <file-or-folder>` (needs `npm i -D sharp` once) converts new images the same way. The build prints a warning for any image over 250 KB.
**Less JavaScript**
* The rarely used section types are one on-demand chunk (`src/sections/extras.js`); Turnstile (third-party script + iframe) loads only when the contact form is within ~500 px of the screen or touched. The server-side token check is unchanged.
**Security**
* CSP: added `script-src-attr 'none'` (no inline event handlers) and `manifest-src 'self'`; `font-src` no longer allows `data:`. Permissions-Policy covers more sensors; `X-Permitted-Cross-Domain-Policies: none`. `style-src 'unsafe-inline'` is kept on purpose (the Turnstile widget needs it).
* `og:image` is now an absolute URL (crawlers ignore relative ones). `_originals/` can never be deployed (build + test).
* dist tests now also check: no `.ttf`, every `assets/` file is content-hashed, every referenced file exists, config bundle evaluates, no plain e-mail address anywhere, first-load JS budget.
* `server.js` (self-hosting) compresses text files with brotli/gzip.

## 1.0.2
* Downloads: simpler per-card format `downloads: { direct, telegram, drive, mirror }` - each way has its own link, `enabled` true/false and `note` (description/instructions), different on every card.
* Per-card `instructions` text shown at the top of the download panel; panel is customizable via `downloadChooser` (always, title, subtitle, order, labels, per-type on/off) and per-card `chooser` overrides.
* The real cards (Bright CC, Dark CC, SFX) now ship with all three options ready: direct is on, Telegram and Drive are off until you add links and set `enabled: true`.
* Validator warns about misspelled option names.

## 1.0.1
* Fix: the payment-guard fingerprint was a hidden dotfile (`config/.payments.sha`) that upload/drop tools strip, which failed the first Netlify deploy. It is now the normal file `config/payments.approved.txt`, and the approval can alternatively be given with the Netlify env var `PAYMENTS_FINGERPRINT` (the failed-build message prints the value to paste).

## 1.0.0 - Launch release (from mailfix v2)
**Security**
* Strict Content-Security-Policy, HSTS, Permissions-Policy, COOP, X-Frame-Options DENY - one definition (`netlify/lib/headers.js`) used for `dist/_headers` and `server.js`.
* `safeUrl` fix: `//evil.com`, `/\evil.com` and URLs with control characters were treated as "relative" links; now rejected.
* Host allowlist (`config/allowlist.config.js`) for download sources, checkout links and proof links; off-list links are hidden and fail the build.
* Contact form: Cloudflare Turnstile (optional, server-verified), daily send cap, honeypot + minimum fill time + link limit + per-IP rate limit + duplicate block. Every block shows the visitor a clear message (never silent).
* Payment tamper guard (config/payments.approved.txt or env PAYMENTS_FINGERPRINT): build fails if `payments`/`products`/`allowlist` config changed without `npm run payments:approve`.
* Build refuses to publish private/temporary files (`_*.mjs`, source maps, tests, data, dotfiles ...).
**Features**
* Downloads: one or several `sources` per file (direct / Telegram / Drive / mirror), each with a label + description; chooser = bottom sheet on phones, popover on desktop (focus trap, Esc, aria-modal). Old `file`/`url` still work.
* Shop: `checkoutOptions` (hosted, hosted-local, manual) with the same chooser; "Pay locally" panel (copy buttons, QR, send-proof links). Old `checkoutUrl` still works.
* Hero: `content.promoVideo` / `promoVideoMobile` switches in `sections.config.js` (video, its request and the Promo menu link all disappear).
**Fixes**
* `npm run validate` (also runs inside the build): checks sections, nav, themes, events, ads, duplicate ids, local files, placeholders.
* Contact form reads fields by name (not by position) and posts to `/api/contact` (no relative-path bug).
* Restored `photos/` (they existed only in the old `dist/`, so a fresh build would have dropped them).
* `Free-SFX/SFX-Kuzy.zip` is not uploaded, so that card is switched off until you add the file.
* CI workflow + Dependabot; new tests (core, validator, headers, spam gate, browser features).

## KUZY edition
- Rebrand Vency/Nevency -> KUZY / kuzyfx.com; new tagline and bio; Russian removed (English only).
- Language pill replaced by a letter-badge theme button (KZ/OG/MN/EB/VC) with a pop-up list; default theme "kuzy"; per-theme `enabled` flag.
- Themes now reach every section (cards, section backgrounds, body, buttons, mobile background).
- New motion layer (`src/app/motion.js`): spring slide + pop reveals for desktop and mobile, scaled by theme `motion`.

# Changelog

## 2.0.1 - Netlify support
* `npm run build` now also creates `dist/` (the deployable site) - fixes Netlify "Deploy directory 'dist' does not exist".
* Added `netlify.toml`, `_redirects`/`_headers` generation, `netlify/functions/contact.js` (webhook forwarding), build-time social/title tags.
* Shared `site-meta.js`; `tests/dist.test.mjs`.

## 2.0.0 - modular edition
* Rebuilt the project from its compiled bundle into source (`src/`) with a build step (esbuild). Original ZIP untouched.
* New `config/` system (plain scripts, no rebuild): site, navigation, sections, themes, events, advertisements, links, resources,
  products, My Life, translations. Runtime validation with friendly fallbacks.
* Section registry + reusable templates (`custom`, `announcement`, `resources`, `shop`); add/hide/reorder/remove without touching code.
* Theme engine with 6 presets, schedule, visitor switcher, reduced-motion support.
* Event system: time-zone-aware windows, priority, manual on/off, preview `?event=`, automatic reversion, announcement, section
  and ad-campaign overrides.
* Advertisement system (image/text/video/card, 6 placement kinds, dates, device, priority, safe links, optional first-party tracking).
* Free Resources (file existence check, categories) and Shop (external checkout) sections.
* Debug system: off by default, `?debug=1` panel, asset/config/API/video diagnostics. Replaces the old inline debug box.
* Fixed: hook-order bug in the animated background that crashed React when the window crossed the desktop/mobile breakpoint
  (the old workaround, an automatic page reload, is kept as the option `features.reloadOnLayoutChange`).
* Server: safe path resolution (the old prefix check could be bypassed by sibling folders), malformed-URL crash fixed, HEAD support,
  suffix ranges, 413/405 handling, private paths blocked (data, src, tests, md, dotfiles), security headers, rate-limit cleanup,
  config-driven `<title>`/description/social tags, optional `/api/track`.
* Defaults reproduce the original site (sample Resources/Shop, example events and ads are OFF).

## Theme bubble, stats cards, smoother motion
- Theme bubble: dot removed, letters truly centered, soft glow in the selected theme's color. Short press = next theme, long press (0.45s) = theme menu. Menu badges glow in each theme's own color.
- New `config/stats.config.js`: edit value/label and show/hide each of the 4 stats cards (no rebuild).
- Motion: slightly more zoom and lighter slides on reveals, +0.1s on big (reveal/hero) and navigation (header, menu, logo) animations, reveal zoom now returns to full size.

## Brand icon bank
- New `src/legacy/brandIcons.js`: youtube, whatsapp, tiktok-logo, x, facebook, twitch, drawn in the site's outline style (follow theme color).
- `config/links.config.js`: YouTube and WhatsApp Community entries added (disabled; set enabled: true and paste your link).

## Bio
- `bio` in config/translations.config.js (string or array) replaces ALL bio paragraphs; blank line = new paragraph.
- Empty bio paragraphs (bioP1..bioP4 set to "") are no longer rendered, so no blank gaps.
