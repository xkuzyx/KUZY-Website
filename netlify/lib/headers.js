// Security headers: ONE definition used by build.mjs (-> dist/_headers for Netlify) and server.js (self-hosting).
// CSP: scripts only from this site (+ Cloudflare Turnstile); no inline scripts, no inline event handlers, no eval. Inline STYLES
// stay allowed on purpose: the Cloudflare Turnstile widget (spam check) styles its own container, and a stricter style-src could
// silently break the contact form. Images may come from https (ad / thumbnail links).
'use strict';
const TURNSTILE = 'https://challenges.cloudflare.com';

function csp({ local = false } = {}) {
  return [
    "default-src 'self'",
    `script-src 'self' ${TURNSTILE}`,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:",
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE}`,
    `frame-src ${TURNSTILE}`,
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(local ? [] : ['upgrade-insecure-requests'])
  ].join('; ');
}

function securityHeaders({ local = false } = {}) {
  return {
    'Content-Security-Policy': csp({ local }),
    ...(local ? {} : { 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' }),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    // Only features every current Chrome recognises. 'interest-cohort' (FLoC, retired), 'browsing-topics' and 'serial' make Chrome log
    // "Error with Permissions-Policy header: Unrecognized feature" / "Origin trial controlled feature not enabled" in the console,
    // which PageSpeed Insights reports as "Browser errors were logged to the console".
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=()',
    'X-Permitted-Cross-Domain-Policies': 'none',
    'Cross-Origin-Opener-Policy': 'same-origin'
  };
}

/** Text of a Netlify _headers file. */
function headersFile() {
  const lines = ['/*', ...Object.entries(securityHeaders()).map(([k, v]) => `  ${k}: ${v}`)];
  for (const p of ['/', '/index.html', '/config/*', '/site-state.json']) lines.push(p, '  Cache-Control: no-cache');
  // Everything under /assets/ (JS, CSS, fonts, images) has a content hash in its file name (see build.mjs): a changed file gets a
  // NEW name, so the old one can be cached for a year and returning visitors download nothing.
  lines.push('/assets/*', '  Cache-Control: public, max-age=31536000, immutable');
  // Fixed-name files (favicons, og:image) cannot be fingerprinted - crawlers and browsers cache them by URL - so they get a week in the browser
  // (+ a month of stale-while-revalidate) instead of a revalidation request on every visit.
  for (const p of ['/favicon*', '/poster.jpg']) lines.push(p, '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000');
  lines.push('');
  return lines.join('\n');
}
module.exports = { csp, securityHeaders, headersFile };
