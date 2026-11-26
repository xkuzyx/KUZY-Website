# Testing report

Environment: Node 22, Playwright 1.56 with its bundled headless Chromium (Linux), emulated 1280x800 desktop and 390x844 touch
mobile. Run date: 2026-10-19. Everything below was actually executed; "unverified" lists what was not.

## Results
* Unit tests (`npm test`): **20/20 passed** - config validation, time-zone parsing (Moscow, New York DST), event windows, manual
  override, overlap priority, daily schedule (overnight), theme choice order, invalid-color safety, all 6 presets complete, ad
  rules (disabled/expired/not-started/orphan/device/priority/max/unsafe URL/event campaign), shipped defaults.
* Browser tests (`node tests/e2e.cjs`): **57/57 passed**, run repeatedly (a flaky scroll test was found and fixed in the test).
  Covered: baseline render desktop+mobile with zero JS errors and zero failed HTTP requests; disable / remove / reorder sections;
  hero disabled; custom section added from config only (+ menu link + scroll); unknown type, duplicate and invalid ids; a crashing
  section contained by its error boundary; nav click scroll + highlight; external/unsafe/mobile-only menu items; mobile menu
  open/Escape/select; EN<->RU persisted; every theme preset; invalid theme/color fallback; visitor theme switcher persistence;
  scheduled theme; reduced-motion; events (start, end, before start, dismiss, manual on/off, `?event=` preview, overlap priority,
  Moscow time zone, section override, campaign ad only during event); ads (live, 6 never-render cases, orphan, broken image
  fallback, mobile image variant, priority/max, four types, hero/footer/before/inline, no overlap with header, no horizontal
  overflow); Free Resources (existing file, missing file, broken thumbnail, bad URL, disabled item, filters, empty state);
  Shop independent and off by default; debug off by default, `?debug=1`, `allowUrlFlag:false`, `enabled:true`, diagnostics for
  bad config/asset/nav/ad, contact-API failure logged and form error state, no stack traces/paths in the panel; a corrupted
  config file does not blank the page; resizing desktop<->mobile 4 times without reload; hero video element wired to config.
* Server (in the same suite): range requests (206, suffix, 416), HEAD, private files and traversal attempts (`/server.js`,
  `/data/*`, `/src/*`, `..%2f`, `.env`, `README.md` ...) all refused, malformed URL -> 400, config served `no-cache`, versioned
  assets `immutable`, SPA fallback, 404, redirects, 405, `/api/site-state`, config-driven `<title>`/og tags, contact validation
  (400s), storage, oversize rejection, rate limit (429), `/api/track` stores nothing unless `AD_TRACKING=1`.
* Extra manual runs: ad tracking **enabled** (impression + click written to `data/ad-events.jsonl`); production-style copy
  without `src/`, `tests/`, `node_modules/`, `build.mjs` serves and renders with no errors.
* Visual regression vs the original: page height and all section anchor positions identical (desktop 5895px, mobile 6017px);
  Projects, My Life and Contact screenshots **0.0 % differing pixels** on desktop and mobile (reduced-motion, deterministic scroll).

## Netlify build (added in 2.0.1)
* Your Netlify log showed the build itself succeeding and the deploy failing only because `dist/` did not exist. Fixed and checked
  locally: `npm run build` creates `dist/`; `npm run test:dist` (4 checks) passes; `dist/` served as plain static files (no Node
  server) renders desktop and mobile with no JavaScript errors. The only failing request there is `/api/site-state`, which Netlify
  answers through the generated `_redirects` rule (a plain static server cannot, so that rule was **not** exercised locally).
* `netlify/functions/contact.js` tested with mocked requests: 405 (GET), 400 (invalid), 503 (no webhook), 200 (webhook ok), 502 (webhook failed).
  **Not tested on real Netlify**: the actual deploy, redirects, headers and function invocation.

## Not verified / limitations (please read)
1. **Video playback and scrubbing were not tested in a real browser.** Playwright's Chromium cannot decode H.264 (`canPlayType`
   is empty), so the hero video cannot play there - the original behaves the same. Verified instead: server range support and
   that the `<video>` is wired to the configured path/poster. Test seeking on a real phone and desktop browser.
2. Not tested on real Android/iOS devices, real touch gestures beyond emulated taps, Safari or Firefox, or low-end performance.
3. Accessibility: focus outlines, Escape, labels and reduced-motion were added/tested; a full keyboard-tab and screen-reader audit was not done.
4. Opening `index.html` from disk (`file://`) was not tested; use the server or a host.
5. Original hero/My Life/contact code is recovered from compiled output (see README); its behaviour matches visually and
   functionally in the tests above, but it is not as tidy as the new code. Text of the hero, bio and contact form is edited via
   `translations.config.js` keys.
6. Themes re-tint all colors, accents, section panels and the background glow. Some effects inside the recovered animated background
   (star/planet shapes) keep their own greys; the card shapes and spacing are not theme-controlled.
7. No admin dashboard on purpose: nothing could be saved securely without authentication. Editing config files is the supported way.
8. Social-preview tags are config-driven only when served by `server.js` (crawlers do not run JavaScript).
9. `features.reloadOnLayoutChange` defaults to `true` (the original workaround). The suite passes with it `false`, which is
   recommended to try on your devices.
10. `data/redirects.json` targets are still the original guesses; set your real links.
11. Contact messages are stored in `data/messages.jsonl` only; there is no email delivery except the optional webhook (not tested).
