// Shared anti-spam + validation for the contact form (used by netlify/functions/contact.js and server.js).
// Every rejection carries a human-readable `message`; the form shows it to the visitor (never silent).
// NOTE: counters live in memory. On Netlify they are per warm function instance (best effort, not global).
'use strict';
const crypto = require('crypto');

const MIN_FILL_MS = 2500;          // humans need more than this to fill a form
const RATE_MAX = 5, RATE_WINDOW = 10 * 60 * 1000;   // max accepted messages per IP per 10 min
const DUP_WINDOW = 60 * 60 * 1000; // same message from same IP blocked for 1 h
const MAX_LINKS = 2;

const hits = new Map(), seen = new Map();
const clean = (v) => String(v || '').trim().slice(0, 5000);
const mins = (ms) => Math.max(1, Math.ceil(ms / 60000));
const fresh = (arr, win, now) => (arr || []).filter((t) => now - t < win);
const prune = (map) => { if (map.size > 5000) map.clear(); };

const fail = (status, reason, message, extra) => ({ status, reason, message, ...extra });
const body = (f) => ({ ok: false, reason: f.reason, message: f.message, ...(f.retryAfter ? { retryAfter: f.retryAfter } : {}) });

function validate(d) {
  d = d && typeof d === 'object' ? d : {};
  const rec = { name: clean(d.name), email: clean(d.email), message: clean(d.message) };
  if (!rec.name) return { error: fail(400, 'invalid', 'Please enter your name.') };
  if (!/^\S+@\S+\.\S+$/.test(rec.email)) return { error: fail(400, 'invalid', 'Please enter a valid email address so I can reply.') };
  if (rec.message.length < 5) return { error: fail(400, 'invalid', 'Your message is too short. Please write a little more.') };
  return { rec };
}

// Returns null when the message may be sent, otherwise a failure object.
function check(rec, d, ip, now = Date.now()) {
  d = d || {};
  if (clean(d.website_url)) // hidden honeypot field: only bots fill it
    return fail(422, 'spam', 'Your message was blocked as suspected spam (a hidden field was filled in). If you are a real person, reload the page and try again.');
  const t = Number(d.t);
  if (!Number.isFinite(t))
    return fail(422, 'spam', 'Your message was blocked as suspected spam (the form check is missing). Reload the page, make sure JavaScript is on, and try again.');
  if (t < MIN_FILL_MS)
    return fail(422, 'too_fast', 'That was sent too quickly and looks automated. Wait a few seconds and press Send again.');
  const links = (rec.message.match(/https?:\/\/|www\./gi) || []).length;
  if (links > MAX_LINKS)
    return fail(422, 'links', `Messages with more than ${MAX_LINKS} links are blocked as spam. Remove some links and try again.`);
  const rk = 'r:' + ip, recent = fresh(hits.get(rk), RATE_WINDOW, now);
  if (recent.length >= RATE_MAX) {
    const wait = Math.ceil((RATE_WINDOW - (now - recent[0])) / 1000);
    return fail(429, 'rate', `Too many messages from your connection. To prevent spam, please try again in about ${mins(wait * 1000)} minute(s).`, { retryAfter: wait });
  }
  const dk = ip + ':' + crypto.createHash('sha1').update(rec.message.toLowerCase()).digest('hex'), last = seen.get(dk);
  if (last && now - last < DUP_WINDOW)
    return fail(409, 'duplicate', 'You already sent this exact message. There is no need to send it twice, I will reply by email.');
  return null;
}

// Call only after the message was really delivered, so failed deliveries never use up the visitor's allowance.
function record(rec, ip, now = Date.now()) {
  prune(hits); prune(seen);
  const rk = 'r:' + ip; hits.set(rk, [...fresh(hits.get(rk), RATE_WINDOW, now), now]);
  seen.set(ip + ':' + crypto.createHash('sha1').update(rec.message.toLowerCase()).digest('hex'), now);
}

const reset = () => { hits.clear(); seen.clear(); };
module.exports = { validate, check, record, body, reset, MIN_FILL_MS, RATE_MAX, MAX_LINKS };
