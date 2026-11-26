# KUZY site - modular edition

A configurable version of your existing site. Same look and animations as before (verified pixel-identical on Projects,
My Life and Contact, desktop and mobile), but sections, menu, themes, events, banners, resources and shop are now controlled
from plain files in `config/`.

Branding is **KUZY** (kuzyfx.com). The site is English-only. Themes: default is "KUZY signature"; switch any theme on/off with `enabled` in `config/themes.config.js`. Animation feel lives in `src/app/motion.js`.

## Run it

```
node server.js          # then open http://localhost:3000   (PORT=8080 node server.js to change the port)
```
Needs Node 18+. **No `npm install` is needed to run the site** - the built files are already in `assets/`.

## Change things (no rebuild)

Edit a file in `config/`, save, refresh the browser. See **CONFIGURATION_GUIDE.md** for copy-paste examples.

| I want to...                         | Edit                                   |
|--------------------------------------|----------------------------------------|
| Change name, title, logo, hero video | `config/site.config.js`                |
| Add / hide / reorder / remove a section | `config/sections.config.js`         |
| Change menu items                    | `config/navigation.config.js`          |
| Change colors / make a theme         | `config/themes.config.js`              |
| Schedule a holiday look              | `config/events.config.js`              |
| Add a banner / promo                 | `config/advertisements.config.js`      |
| Add free downloads                   | `config/resources.config.js` (+ files in `downloads/`) |
| Add shop products                    | `config/products.config.js`            |
| Change social/project links          | `config/links.config.js`               |
| Edit / hide the stats cards (5M+ followers ...) | `config/stats.config.js` |
| Change My Life photos                | `config/mylife.config.js`              |
| Change any built-in text             | `config/translations.config.js`        |
| Short links like /discord            | `data/redirects.json` (restart server) |
| Turn debug mode on/off               | `config/site.config.js` -> `debug`     |

**Config files are public** (visitors can read them). Never put passwords or keys in them.

## What needs a rebuild or restart

| Change                                          | Needed |
|-------------------------------------------------|--------|
| Anything in `config/`, images, videos, downloads | nothing (refresh) |
| `data/redirects.json`, `data/site-state.json`     | nothing (read per request) |
| `server.js`, environment variables (`PORT`, `AD_TRACKING`, `CONTACT_WEBHOOK_URL`) | restart `node server.js` |
| Anything in `src/` (new section type, new component, styles) | `npm install` once, then `npm run build` (no server restart) |

Rebuild: `npm install` (installs esbuild, dev-only) then `npm run build`. Output: `assets/app.js`, `assets/site-extras.css`
(`index.html` is stamped with a cache-busting hash) and the static-hosting folder `dist/`. `npm run watch` rebuilds on save.

### Speed: what `dist/` does differently (the source stays modular)
`dist/` (what Netlify publishes) is optimized by `build.mjs`: one config script instead of 16, one stylesheet instead of 3, the app split
into a few ES-module chunks, WOFF2 fonts, and content-hashed file names that are cached for a year. You do **not** edit anything in `dist/`.
On the live site a config change goes live with the next build, which Netlify runs on every push. Locally `node server.js` still serves
the separate files, so "edit config, refresh" keeps working there.
* **New image?** `npm i -D sharp` once, then `npm run optimize:images Thumbnails/my-new-card.png` (writes a WebP, keeps the original in `_originals/`). Keep images under 250 KB (the build warns).
* **Originals** of everything that was compressed are in `_originals/` (never deployed).

## Deploy

### Netlify (static hosting)
1. Put the project folder in your repo/upload it as is. `netlify.toml` is included: build command `npm run build`, publish folder `dist`.
2. `npm run build` bundles the code **and creates `dist/`** (the complete site: pages, assets, config, media, `_redirects`, `_headers`).
   (An earlier deploy failed with "Deploy directory 'dist' does not exist" because the build did not create that folder; it now does.)
3. What replaces `server.js` on Netlify:
   | Feature | On Netlify |
   |---|---|
   | Hero video seeking | Netlify supports range requests itself |
   | `/api/site-state` | `dist/site-state.json` (copied from `data/site-state.json` at build) |
   | Short links `/discord` ... | `dist/_redirects`, generated from `data/redirects.json` at build |
   | Title / description / social preview | baked into `dist/index.html` at build from `config/site.config.js` |
   | Contact form | `netlify/functions/contact.js` forwards messages to a webhook. **Set `CONTACT_WEBHOOK_URL`** in Netlify (Site settings > Environment variables) or the form shows its error message (503) |
   | Ad click/impression tracking | **not available** on Netlify (needs `server.js`); leave tracking off |
   Config files, images and downloads are copied as they are: edit, push, Netlify rebuilds. Edits to `data/*.json` also need a rebuild there.
4. You will see an npm notice about esbuild's install script; it is only a warning, the build runs.

### Your own Node host
Upload everything except `node_modules/`, run `node server.js` (PORT env var). Keep `data/` writable: messages go to `data/messages.jsonl`.
The server blocks `data/`, `src/`, `tests/`, `netlify/`, `dist/`, `*.md` and dotfiles.

## How it is organised

```
config/            what you edit (public)            data/       server data (private, never served)
src/app/           App shell, registry, theme hook   src/core/   pure logic: events, ads, themes, validation (unit-tested)
src/components/    Header, Footer, ads, debug panel  src/sections/ one file per section type
src/legacy/        recovered original code (hero, My Life, contact, background, icons)
src/vendor/        React + framer-motion + Lenis, extracted from the original bundle
tests/             unit tests + browser tests        server.js   zero-dependency server
```
Honest note on `src/legacy` and `src/vendor`: the original project shipped only a compiled bundle. The shell, header, footer,
projects section, ads, themes, events, debug panel and the new sections are clean readable source. The hero, My Life and contact
sections, icons and animated background were *recovered from the compiled code* (same behaviour, but cryptic names and compiler
boilerplate). React/framer-motion/Lenis are vendored from that bundle because no package registry was available.

## Tests

```
npm test               # 20 unit tests (config validation, events, time zones, ads, themes)
npm run build && npm run test:dist   # checks that dist/ is complete and leaks nothing private
npm run validate                     # checks every config file (links, files, duplicates, payment settings); also runs inside the build
npm run payments:approve             # after YOU edit payments/products/allowlist config: records the new fingerprint
npm test                             # unit tests; npm run test:browser = browser tests (needs playwright)
See LAUNCH_CHECKLIST.md for the Netlify environment variables and account-security steps.
node tests/e2e.cjs     # 57 browser tests (needs: npm i -D playwright && npx playwright install chromium)
```

## Troubleshooting

* Blank page: open `/?debug=1` (see DEBUGGING_GUIDE.md). Most often a typo in a config file (missing comma/quote).
* Edited config but nothing changed: hard-refresh (Ctrl+F5); check the browser console for a syntax error in that file.
* Section missing: it is `enabled:false`, has a duplicate/invalid `id`, or an unknown `type` (debug panel says which).
* Nav link missing: its `section` is disabled/missing - by design (no dead links).
* Hero video does not scrub: the server must answer range requests; behind a proxy keep `Accept-Ranges`/`Range` headers.
* `Unavailable` on a download: the file path in `resources.config.js` does not exist on the server.
