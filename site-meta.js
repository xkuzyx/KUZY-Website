// Builds the <head> tags (title, description, favicon, social preview) from config/site.config.js.
// Used by server.js (at request time) and build.mjs (baked into dist/index.html for static hosts like Netlify).
const fs = require('fs'), path = require('path'), vm = require('vm');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Favicons: ONE vector icon (SVG) + ONE 48px PNG (a multiple of 48px, which Google Search wants; also the fallback for browsers without SVG icons) + the apple-touch-icon.
// Every extra <link rel="icon"> is another request: crawlers and speed-test browsers fetch ALL of them after the page has loaded, which stretched "fully loaded" by ~0.6 s.
// config: site.faviconPng = "./favicon.png" (base name; -48 / -192 variants sit next to it). Empty = SVG only.
function faviconTags(s) {
  const svg = s.favicon || './favicon.svg', png = s.faviconPng === undefined ? './favicon.png' : s.faviconPng, t = [];
  if (png) { const b = String(png).replace(/\.png$/i, ''); t.push(`<link rel="icon" type="image/png" sizes="48x48" href="${esc(b)}-48.png" />`, `<link rel="apple-touch-icon" href="${esc(b)}-192.png" />`); }
  t.push(`<link rel="icon" type="image/svg+xml" sizes="any" href="${esc(svg)}" />`);
  return t.join('\n    ');
}
// Facebook/X/Discord/Telegram crawlers need an ABSOLUTE og:image URL; "./poster.jpg" is resolved against site.url (when it is a valid https address).
function absUrl(p, base) {
  try { const b = new URL(String(base || '')); if (b.protocol !== 'https:') return p; return new URL(p, b.href.endsWith('/') ? b.href : b.href + '/').href; } catch { return p; }
}
function siteMetaHtml(root) {
  try {
    const f = path.join(root, 'config', 'site.config.js');
    const box = { window: {} }; vm.createContext(box); vm.runInContext(fs.readFileSync(f, 'utf8'), box, { timeout: 500 });
    const s = (box.window.SITE_CONFIG || {}).site || {};
    const url = String(s.url || '').replace(/\/?$/, '/'), img = s.socialPreview ? absUrl(s.socialPreview, s.url) : '';
    const rc = {}; try { const lf = path.join(root, 'config', 'resources.config.js'); const b2 = { window: {} }; vm.createContext(b2); vm.runInContext(fs.readFileSync(lf, 'utf8'), b2, { timeout: 500 }); Object.assign(rc, { list: (b2.window.SITE_CONFIG || {}).resources || [] }); } catch {}
    const items = (rc.list || []).filter((r) => r && r.enabled !== false && r.title).map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, description: r.description || undefined }));
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', '@id': url + '#website', url, name: 'KUZY', alternateName: ['KUZYFX', 'KUZY FX'], description: s.description, inLanguage: 'en', publisher: { '@id': url + '#kuzy' } },
      { '@type': ['Person', 'Organization'], '@id': url + '#kuzy', name: 'Kuzy', alternateName: ['KUZY FX', 'KUZYFX'], url, logo: absUrl('./favicon-192.png', s.url), image: img || undefined,
        jobTitle: 'Anime Video Editor & Visual Artist', description: 'Digital creator and mobile editor focused on anime edits, visual effects, motion graphics and social media content.',
        knowsAbout: ['Anime edits', 'AMV', 'Video editing', 'Visual effects', 'Motion graphics', 'Color correction', 'Alight Motion'], sameAs: Array.isArray(s.sameAs) ? s.sameAs : undefined },
      items.length ? { '@type': 'ItemList', name: 'Free resources by KUZY', itemListElement: items } : null
    ].filter(Boolean) };
    return [`<title>${esc(s.title || s.name || 'Site')}</title>`, `<meta name="description" content="${esc(s.description)}" />`,
      `<meta name="theme-color" content="${esc(s.themeColor || '#000000')}" />`, faviconTags(s),
      s.url ? `<link rel="canonical" href="${esc(url)}" />` : '', `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
      `<meta name="author" content="Kuzy" />`, s.keywords ? `<meta name="keywords" content="${esc(s.keywords)}" />` : '',
      `<meta property="og:type" content="website" />`, `<meta property="og:site_name" content="KUZY" />`, `<meta property="og:locale" content="en_US" />`, s.url ? `<meta property="og:url" content="${esc(url)}" />` : '',
      `<meta property="og:title" content="${esc(s.title || s.name)}" />`, `<meta property="og:description" content="${esc(s.description)}" />`,
      img ? `<meta property="og:image" content="${esc(img)}" />` : '', `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(s.title || s.name)}" />`, `<meta name="twitter:description" content="${esc(s.description)}" />`, img ? `<meta name="twitter:image" content="${esc(img)}" />` : '',
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`].filter(Boolean).join('\n    ');
  } catch { return null; }                      // on any problem the static tags in index.html stay
}
function applyMeta(html, meta) {
  return meta ? html.replace(/<!--SITE_META-->[\s\S]*?<!--\/SITE_META-->/, `<!--SITE_META-->\n    ${meta}\n    <!--/SITE_META-->`) : html;
}
module.exports = { siteMetaHtml, applyMeta };
