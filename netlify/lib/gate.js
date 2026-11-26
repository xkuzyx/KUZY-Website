// Server-side gates that run after the spam heuristics and BEFORE a message is sent:
//   1. Cloudflare Turnstile (only when env TURNSTILE_SECRET is set; the browser needs turnstileSiteKey in site.config.js)
//   2. a daily send cap (env CONTACT_DAILY_CAP, default 100; per server instance on Netlify, so it is a safety net, not exact accounting)
// Returns null (ok) or { status, reason, message }. Shared by netlify/functions/contact.js and server.js.
'use strict';
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const fail = (status, reason, message) => ({ status, reason, message });
let daily = { day: '', n: 0 };
const today = (now) => new Date(now).toISOString().slice(0, 10);

async function verifyTurnstile(token, ip, fetchImpl = fetch) {
  if (!token || typeof token !== 'string' || token.length > 2048)
    return fail(422, 'captcha', 'Please complete the spam check below the form, then press Send again.');
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 5000);
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET, response: token });
    if (ip && ip !== 'unknown') body.set('remoteip', ip);
    const r = await fetchImpl(SITEVERIFY, { method: 'POST', body, signal: ctl.signal });
    const j = await r.json();
    return j && j.success ? null : fail(422, 'captcha', 'The spam check failed or expired. Please complete it again and press Send.');
  } catch (e) {
    console.error('contact: turnstile verification unavailable:', e && e.message);
    return fail(503, 'captcha_unavailable', 'The spam check service is not reachable right now, so your message was not sent. Please try again in a minute or email me directly.');
  } finally { clearTimeout(timer); }
}

async function gate(d, ip, opts = {}) {
  const now = opts.now || Date.now();
  if (process.env.TURNSTILE_SECRET) { const t = await verifyTurnstile(d && d.turnstile, ip, opts.fetch); if (t) return t; }
  const cap = Number(process.env.CONTACT_DAILY_CAP || 100);
  if (daily.day === today(now) && daily.n >= cap)
    return fail(429, 'daily_cap', "Today's message limit has been reached. Please email me directly or try again tomorrow.");
  return null;
}
function recordSent(now = Date.now()) { const d = today(now); if (daily.day !== d) daily = { day: d, n: 0 }; daily.n++; }
const resetDaily = () => { daily = { day: '', n: 0 }; };
module.exports = { gate, recordSent, resetDaily, verifyTurnstile };
