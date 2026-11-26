// Email shield: ONE definition used by build.mjs (-> dist/config/links.config.js) and server.js (self-hosting).
// links.config.js -> shieldEmail: true  = the address is NOT written in plain text in the published config file;
// it is stored encoded (emailEnc) and decoded in the visitor's browser, so the section still shows it.
// shieldEmail: false = plain text, exactly as typed. (This stops simple scrapers, not people or full browsers.)
'use strict';
const KEY = 'q7#vK-shield';
const encode = (s) => Buffer.from(Array.from(String(s), (c, i) => c.charCodeAt(0) ^ KEY.charCodeAt(i % KEY.length)).map((n) => String.fromCharCode(n)).join(''), 'latin1').toString('base64');
function shieldLinksConfig(src) {
  const on = !/shieldEmail\s*:\s*false\b/.test(src);
  if (!on) return src;
  let out = src;
  out = out.replace(/(^|[\s,{])email\s*:\s*(["'])([^"'\n]*)\2\s*,?/, (m, pre, q, addr) => (addr ? `${pre}emailEnc: "${encode(addr)}",` : m));
  return out.replace(/(["'])[^"'\n]*@[^"'\n]*\1/g, (m) => (/^["'][^"'\s@]+@[^"'\s@]+\.[^"'\s@]+["']$/.test(m) ? '""' : m));   // no other plain address may remain in this file
}
module.exports = { shieldLinksConfig, encode, KEY };
