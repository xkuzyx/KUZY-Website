# Security and favicon update

- Favicons now use the existing `avatar.webp`, square-cropped and exported as `favicon.png`, `favicon-48.png`, and `favicon-192.png`.
- The HTML fallback and site configuration point to the PNG avatar icons.
- Production diagnostic console logging remains disabled (`debug.consoleLogs: false`) and the debug URL flag remains disabled. Browser DevTools can still show browser-generated errors, network errors, and third-party script messages; hiding those messages is not a security fix.
- The Content Security Policy remains strict: no `unsafe-inline` or `unsafe-eval` was added. The reported `about:srcdoc` inline-script violation may originate inside the Cloudflare Turnstile challenge iframe. Do not add the suggested hash or loosen `script-src` without identifying the exact blocked script and confirming it is site-controlled. If Turnstile works and the warning only appears in PageSpeed, retain the policy and document the test-only warning.
- A favicon is a public asset; it does not expose a secret. The Turnstile secret must remain only in Netlify environment variables as `TURNSTILE_SECRET`.

After deployment, clear browser/site cache or use a hard refresh if the previous favicon remains cached. Search engines may take time to refresh their favicon cache.
