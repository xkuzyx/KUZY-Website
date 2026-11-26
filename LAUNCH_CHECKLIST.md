# Launch checklist (things only you can do)

## 1. Netlify
* Site settings -> Environment variables (mark secrets as secret):
  * `GMAIL_USER`, `GMAIL_APP_PASSWORD` (Google App Password; use a dedicated sending Gmail), optional `CONTACT_TO`
  * `TURNSTILE_SECRET` (Cloudflare Turnstile secret key) - and put the matching SITE key in `config/site.config.js` -> `turnstileSiteKey`
  * optional `CONTACT_DAILY_CAP` (default 100)
  * `PAYMENTS_FINGERPRINT` (only if you edit payment/product/allowlist config without Node on your computer: paste the value shown in the failed build log)
* Deploy from Git (or "Deploy with Git") so Netlify runs `npm run build`; dragging `dist/` alone would skip the contact function.
* Run `npm install` once locally and commit `package-lock.json`.

## 2. Accounts (most real-world hacks start here)
* 2FA / passkeys on Netlify, GitHub, Google (sending Gmail), your domain registrar; lock the domain; unique passwords.
* Turn on Netlify deploy notifications so you see every deploy.

## 3. Content
* Upload `Free-SFX/SFX-Kuzy.zip`, then set `enabled: true` for `kuzy-sfx` in `resources.config.js`.
* Real payment details in `payments.config.js` (set `enabled: true`), checkout links in `products.config.js`, then `npm run payments:approve`.
* Terms, Privacy and Refund pages live before applying to payment providers.

## 4. After deploying
* Open the site, test: contact form, a download chooser, a checkout link, the manual-payment panel, on phone and desktop.
* securityheaders.com and Mozilla Observatory scan; confirm the CSP shows no violations in the browser console.
