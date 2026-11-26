// LOCAL / SELF-HOST ONLY. The production site is the static dist/ on Netlify (+ netlify/functions/contact.js);
// this server exists for local testing and for hosting on your own machine/VPS.
// Zero-dependency Node.js server.   Run:  node server.js     (PORT=3000 by default)
// Serves the site, supports HTTP range requests (needed for hero-video seeking), and provides:
//   GET  /api/site-state   counters shown in the hero (data/site-state.json)
//   POST /api/contact      contact form -> data/messages.jsonl   (rate limited, validated)
//   POST /api/track        optional ad impression/click log      (only when AD_TRACKING=1)
//   short links from data/redirects.json  (e.g. /discord -> https://...)
// PRIVATE (never served): data/, src/, tests/, node_modules/, server.js, package*.json, build.mjs, *.md, dotfiles.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const spam = require('./netlify/lib/spam.js'), gates = require('./netlify/lib/gate.js');
const PORT = process.env.PORT || 3000;
const ROOT = __dirname, DATA = path.join(ROOT, 'data');
const WEBHOOK = process.env.CONTACT_WEBHOOK_URL || '';       // optional Discord/Slack-style webhook
const AD_TRACKING = process.env.AD_TRACKING === '1';          // must be "1" for /api/track to store anything
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ttf': 'font/ttf', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.zip': 'application/zip', '.pdf': 'application/pdf' };
const SECURITY = require('./netlify/lib/headers.js').securityHeaders({ local: true });   // same CSP etc. as production (no HSTS/https-upgrade on plain http)
const PRIVATE_TOP = new Set(['data', 'src', 'tests', 'node_modules', 'netlify', 'dist', 'scripts', '.github']);
const PRIVATE_FILE = /^(server\.js|site-meta\.js|netlify\.toml|_.*|package(-lock)?\.json|build\.mjs|.*\.md|\..*)$/i;

const readJson = (f) => { try { return JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')); } catch { return {}; } };
const send = (res, code, body, type = 'application/json', extra = {}) => { res.writeHead(code, { 'Content-Type': type, ...SECURITY, ...extra }); res.end(body); };

/** Store (and optionally forward) a validated contact message, then answer 200. */
function finishContact(v, ip, res) {
  const rec = { at: new Date().toISOString(), ...v.rec };
  fs.mkdirSync(DATA, { recursive: true });
  fs.appendFileSync(path.join(DATA, 'messages.jsonl'), JSON.stringify(rec) + '\n');
  spam.record(v.rec, ip); gates.recordSent();
  if (WEBHOOK) fetch(WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: `\u{1F4E9} **${rec.name}** <${rec.email}>\n${rec.message}`.slice(0, 1900) }) }).catch(() => {});
  send(res, 200, '{"ok":true}');
}

// --- tiny per-IP rate limiter (and periodic cleanup so the map cannot grow forever) ---
const buckets = new Map();
const limited = (key, max, windowMs) => { const n = Date.now(), a = (buckets.get(key) || []).filter((t) => n - t < windowMs); a.push(n); buckets.set(key, a); return a.length > max; };
setInterval(() => { const n = Date.now(); for (const [k, a] of buckets) if (!a.some((t) => n - t < 600000)) buckets.delete(k); }, 300000).unref();

// --- <head> metadata generated from config/site.config.js (title/description/social preview are config-driven) ---
const { siteMetaHtml, applyMeta } = require('./site-meta.js');
let metaCache = { mtime: 0, html: null };
function siteMeta() {
  try { const st = fs.statSync(path.join(ROOT, 'config', 'site.config.js')); if (st.mtimeMs !== metaCache.mtime) metaCache = { mtime: st.mtimeMs, html: siteMetaHtml(ROOT) }; return metaCache.html; } catch { return null; }
}
function serveIndex(req, res) {
  fs.readFile(path.join(ROOT, 'index.html'), 'utf8', (e, html) => {
    if (e) return send(res, 500, 'Server error', 'text/plain');
    html = applyMeta(html, siteMeta());
    send(res, 200, req.method === 'HEAD' ? '' : html, 'text/html; charset=utf-8', { 'Cache-Control': 'no-cache' });
  });
}

function serveFile(req, res, file, versioned) {
  fs.stat(file, (e, st) => {
    if (e || !st.isFile()) return send(res, 404, 'Not found', 'text/plain');
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const isConfig = file.startsWith(path.join(ROOT, 'config') + path.sep);
    const cache = isConfig ? 'no-cache' : versioned ? 'public,max-age=31536000,immutable' : 'public,max-age=3600';
    const h = { 'Content-Type': type, 'Cache-Control': cache, 'Accept-Ranges': 'bytes', ...SECURITY };
    if (isConfig && path.basename(file) === 'links.config.js') {   // email shield (netlify/lib/shield.js): same output as the built site
      return fs.readFile(file, 'utf8', (er, txt) => { if (er) return send(res, 404, 'Not found', 'text/plain');
        const body = Buffer.from(require('./netlify/lib/shield.js').shieldLinksConfig(txt));
        res.writeHead(200, { ...h, 'Content-Length': body.length }); res.end(req.method === 'HEAD' ? undefined : body); });
    }
    const range = req.headers.range;
    if (range) {                                              // required so the hero video can seek/scrub
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!m || (m[1] === '' && m[2] === '')) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      let s, en;
      if (m[1] === '') { s = Math.max(0, st.size - +m[2]); en = st.size - 1; }   // suffix range: last N bytes
      else { s = +m[1]; en = m[2] ? +m[2] : st.size - 1; }
      if (s >= st.size || s > en) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      en = Math.min(en, st.size - 1);
      res.writeHead(206, { ...h, 'Content-Range': `bytes ${s}-${en}/${st.size}`, 'Content-Length': en - s + 1 });
      return req.method === 'HEAD' ? res.end() : fs.createReadStream(file, { start: s, end: en }).on('error', () => res.destroy()).pipe(res);
    }
    const ae = String(req.headers['accept-encoding'] || '');       // text files are sent brotli/gzip-compressed (images/video/zip are already compressed)
    if (req.method === 'GET' && st.size > 1024 && /^(text\/|application\/(json|javascript)|image\/svg)/.test(type) && /\b(br|gzip)\b/.test(ae)) {
      const br = /\bbr\b/.test(ae); delete h['Accept-Ranges'];
      res.writeHead(200, { ...h, 'Content-Encoding': br ? 'br' : 'gzip', Vary: 'Accept-Encoding' });
      return fs.createReadStream(file).on('error', () => res.destroy()).pipe(br ? zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }) : zlib.createGzip()).pipe(res);
    }
    res.writeHead(200, { ...h, 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
}

/** Resolve a URL path to a file inside ROOT, or null if it is outside / private. */
function resolvePublic(p) {
  const file = path.resolve(ROOT, '.' + path.posix.normalize('/' + p));
  const rel = path.relative(ROOT, file);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null;       // outside the site folder
  const parts = rel.split(path.sep);
  if (PRIVATE_TOP.has(parts[0].toLowerCase()) || parts.some((x) => x.startsWith('.')) || (parts.length === 1 && PRIVATE_FILE.test(parts[0]))) return null;
  return file;
}

function readBody(req, res, limit, cb) {
  let b = '', dead = false;
  req.on('data', (c) => {
    if (dead) return; b += c;
    if (b.length > limit) { dead = true; res.on('finish', () => req.destroy()); send(res, 413, '{"ok":false}', 'application/json', { Connection: 'close' }); }
  });
  req.on('end', () => { if (!dead) cb(b); });
}

http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://x'); let p;
    try { p = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Bad request', 'text/plain'); }
    const ip = req.socket.remoteAddress || 'unknown';

    if (p === '/api/site-state' && req.method === 'GET')
      return send(res, 200, JSON.stringify(readJson('site-state.json')), 'application/json', { 'Cache-Control': 'no-store' });

    if (p === '/api/contact' && req.method === 'POST') {
      return readBody(req, res, 20000, (b) => {
        try {
          const d = JSON.parse(b); const v = spam.validate(d);
          const fail = (f) => send(res, f.status, JSON.stringify(spam.body(f)), 'application/json', f.retryAfter ? { 'Retry-After': String(f.retryAfter) } : {});
          if (v.error) return fail(v.error);
          const bl = spam.check(v.rec, d, ip); if (bl) return fail(bl);
          return gates.gate(d, ip).then((g) => { if (g) return fail(g); finishContact(v, ip, res); }).catch(() => send(res, 500, '{"ok":false,"reason":"server","message":"Server error. Please try again."}'));
        } catch { send(res, 400, '{"ok":false,"reason":"invalid","message":"Invalid request."}'); }
      });
    }

    if (p === '/api/track' && req.method === 'POST') {          // optional ad tracking: stores only ad id, campaign, event type, page path, time
      if (!AD_TRACKING) return send(res, 204, '');
      if (limited('t:' + ip, 60, 60000)) return send(res, 429, '{"ok":false}');
      return readBody(req, res, 2000, (b) => {
        try {
          const d = JSON.parse(b); const s = (v, n) => String(v || '').slice(0, n);
          if (d.type !== 'impression' && d.type !== 'click') return send(res, 400, '{"ok":false}');
          fs.mkdirSync(DATA, { recursive: true });
          fs.appendFileSync(path.join(DATA, 'ad-events.jsonl'), JSON.stringify({ at: new Date().toISOString(), ad: s(d.ad, 64), campaign: s(d.campaign, 64), type: d.type, page: s(d.page, 200) }) + '\n');
          send(res, 204, '');
        } catch { send(res, 400, '{"ok":false}'); }
      });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', 'text/plain', { Allow: 'GET, HEAD, POST' });

    const red = readJson('redirects.json'), key = p.replace(/\/$/, '');
    if (key && typeof red[key] === 'string' && /^https?:\/\//i.test(red[key])) return send(res, 302, '', 'text/plain', { Location: red[key] });

    if (p === '/robots.txt') return send(res, 200, 'User-agent: *\nAllow: /\n', 'text/plain');
    if (p === '/' || p === '/index.html') return serveIndex(req, res);
    const file = resolvePublic(p);
    if (file && fs.existsSync(file) && fs.statSync(file).isFile()) return serveFile(req, res, file, url.searchParams.has('v'));
    if (path.extname(p)) return send(res, 404, 'Not found', 'text/plain');
    serveIndex(req, res);                                       // SPA fallback for extension-less paths
  } catch (err) {
    console.error('request error:', err && err.message);          // details stay in the server log, never sent to the browser
    if (!res.headersSent) send(res, 500, 'Server error', 'text/plain'); else res.destroy();
  }
}).listen(PORT, () => console.log(`Site running on http://localhost:${PORT}`));
