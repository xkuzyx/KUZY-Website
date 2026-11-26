# Debugging guide

## Turn it on / off
* Per visit: open `https://yoursite/?debug=1` (works only if `site.config.js` -> `debug.allowUrlFlag` is `true`).
* Always on: `debug.enabled: true`. **Keep it `false` in production.** To block the `?debug=1` trick: `allowUrlFlag: false`.
* Also print to the browser console: `debug.consoleLogs: true` (messages are de-duplicated).
The panel sits at the bottom; "hide" collapses it (it can cover the form while you test), "copy" copies the log.

## What the panel shows
theme and why (default / schedule / event:id / user), active event, viewport + desktop/mobile layout, enabled sections, menu items,
API status, hero video state (readyState, error code, seekable range, time), and a log of problems with the id of the entry
responsible (`config:...`, `section:...`, `ad:...`, `resource:...`, `nav:...`, `asset:img`, `api`).
It never shows stack traces, server paths, environment variables, messages or secrets.

## Common problems
| You see | Cause | Fix |
|---|---|---|
| `config:<id> duplicate section id` / `invalid or missing id` | two sections same id, or id with spaces | ids: letters, numbers, `-`, `_` only; unique |
| `section:<id> unknown type "x"` | typo in `type` | use `hero projects mylife contact resources shop custom announcement` |
| `nav:<id> section "x" is disabled or missing` | menu item points at hidden/removed section | enable the section or delete the menu item |
| `ad:<id> ... missing or disabled` | ad placed after/before/inline a hidden section | change placement or enable the section |
| `ad:<id> image failed to load` | wrong image path | path is relative to the site folder, case-sensitive on Linux |
| `resource ... file not found` | download path wrong | check `downloads/` and the exact file name |
| `config:events ... start/end must look like 2026-10-31T00:00` | bad date or `timeZone` | use `YYYY-MM-DDTHH:mm` and an IANA zone like `Europe/Moscow` |
| `theme defaultTheme "x" not found` | typo | use a key from `presets` |
| `api api/contact -> HTTP 429` | contact rate limit (5 per 10 min per IP) | wait; limit is in `server.js` |
| `asset:video failed to load` | video missing / codec unsupported | check `assets.heroVideo` path; MP4 H.264 |
| video does not seek | server not sending `206`/`Accept-Ranges` | serve with `server.js`, or enable range requests on your proxy |
| page blank, no panel | syntax error in a config file | open browser console (F12): the file/line is shown; fix comma/quote |

## Reproduce an issue
1. Open `/?debug=1` on the device/browser that has the problem (phone: same URL).
2. Do the action that fails. 3. Tap "copy" and send the text. 4. Remove `?debug=1` (or set `enabled:false`) when done.
Preview an event without waiting: `/?event=<id>`.
