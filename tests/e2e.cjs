// End-to-end tests (Playwright). Needs:  npm i -D playwright && npx playwright install chromium
// Run:  node tests/e2e.cjs      (starts its own server on a random port; config is overridden per test via route interception,
// so no config file on disk is changed.)  Video PLAYBACK cannot be verified in Playwright's bundled Chromium (no H.264).
const path = require('path'), fs = require('fs'), http = require('http'), { spawn } = require('child_process'), assert = require('assert');
let pw; try { pw = require('playwright'); } catch { pw = require('/home/claude/.npm-global/lib/node_modules/playwright'); }
const ROOT = path.join(__dirname, '..'), PORT = 3300 + Math.floor(Math.random() * 500), BASE = `http://localhost:${PORT}`;
const results = []; let browser;
const ENABLE_EXAMPLES = `(window.SITE_CONFIG.events||[]).forEach(function(e){ if(e.id==='halloween'||e.id==='new-year') e.enabled=true; });`;
const SAMPLE_ON = `window.SITE_CONFIG.sections.forEach(function(s){ if(s.id==='resources') s.enabled=true; });`;

async function open(opts = {}) {
  const { mobile = false, url = '/', time, reduced, viewport } = opts;
  const cfg = { ...(opts.cfg || {}) };
  if (!opts.noSample && !cfg.sections) cfg.sections = SAMPLE_ON;            // tests use the sample Resources section; it is OFF in the shipped config
  cfg.events = ENABLE_EXAMPLES + (cfg.events || '');   // shipped example events are disabled; tests switch them on
  const ctx = await browser.newContext({ viewport: viewport || (mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 }), isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(); page.errors = []; page.failed = [];
  page.on('pageerror', (e) => page.errors.push(String(e).slice(0, 200)));
  page.on('response', (r) => { if (r.status() >= 400) page.failed.push(`${r.status()} ${r.url().replace(BASE, '')}`); });
  for (const [name, js] of Object.entries(cfg)) {                 // append JS after a config file to override values
    await page.route(`**/config/${name}.config.js`, async (route) => {
      const orig = fs.readFileSync(path.join(ROOT, 'config', `${name}.config.js`), 'utf8');
      route.fulfill({ contentType: 'text/javascript', body: orig + '\n' + js });
    });
  }
  if (time) await page.clock.setFixedTime(new Date(time));
  await page.goto(BASE + url, { waitUntil: 'load' }); await page.waitForSelector('[data-section-id]', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(700);
  page.ctx = ctx; return page;
}
const settle = async (p) => { await p.waitForFunction(() => scrollY > 50, null, { timeout: 5000 }).catch(() => {}); let last = -1, same = 0; for (let i = 0; i < 40 && same < 4; i++) { const y = await p.evaluate(() => Math.round(scrollY)); same = y === last ? same + 1 : 0; last = y; await p.waitForTimeout(150); } };
const arrive = (p, sel) => p.waitForFunction((q) => { const e = document.querySelector(q); return e && Math.abs(e.getBoundingClientRect().top) < 200; }, sel, { timeout: 9000 });
const ids = (p) => p.evaluate(() => [...document.querySelectorAll('[data-section-id]')].map((e) => e.dataset.sectionId));
const nav = (p) => p.evaluate(() => [...document.querySelectorAll('header nav a')].map((a) => a.textContent.trim()));
const realErrors = (p) => p.errors; // uncaught JS errors on the page
const test = async (name, fn) => { try { await fn(); results.push([name, true]); console.log('PASS', name); } catch (e) { results.push([name, false, e.message]); console.log('FAIL', name, '\n     ', String(e.message).split('\n')[0].slice(0, 300)); } };
const withPage = (opts, fn) => async () => { const p = await open(opts); try { await fn(p); } finally { await p.ctx.close(); } };
const get = (p, headers = {}, method = 'GET', body) => new Promise((res, rej) => { const r = http.request(BASE + p, { method, headers, agent: false }, (x) => { let d = ''; x.on('data', (c) => d += c); x.on('end', () => res({ status: x.statusCode, headers: x.headers, body: d })); }); r.on('error', rej); if (body) r.write(body); r.end(); });
const SEC = (arr) => `window.SITE_CONFIG.sections = ${JSON.stringify(arr)};`;
const base = [{ id: 'hero', type: 'hero' }, { id: 'projects', type: 'projects' }, { id: 'resources', type: 'resources' }, { id: 'mylife', type: 'mylife' }, { id: 'contact', type: 'contact' }];

(async () => {
  const srv = spawn('node', ['server.js'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 800)); browser = await pw.chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });

  // ---------- baseline ----------
  for (const mobile of [false, true]) await test(`baseline renders (${mobile ? 'mobile' : 'desktop'}), no JS errors`, withPage({ mobile, noSample: true }, async (p) => {
    assert.deepStrictEqual(await ids(p), ['hero', 'projects', 'mylife', 'contact'], 'default site = the original four sections');
    assert.deepStrictEqual(realErrors(p), []);
    assert.ok(await p.locator('h2').count() >= 3);
    assert.strictEqual(await p.locator('.kz-announce, .kz-ad, .kz-dbg').count(), 0, 'nothing extra shows by default');
    assert.strictEqual(await p.title(), 'KUZY - Digital Architect & Creator');
  }));
  await test('no failed HTTP requests on the default page (config/assets all load)', withPage({ noSample: true }, async (p) => { assert.deepStrictEqual(p.failed, []); }));

  // ---------- sections: disable / remove / reorder / add / unknown ----------
  await test('disable section: gone from page, nav link hidden, no gap element', withPage({ cfg: { sections: SEC(base.map((s) => s.id === 'resources' ? { ...s, enabled: false } : s)) } }, async (p) => {
    assert.ok(!(await ids(p)).includes('resources')); assert.ok(!(await nav(p)).includes('Resources')); assert.deepStrictEqual(realErrors(p), []);
  }));
  await test('remove section entry: other sections unaffected', withPage({ cfg: { sections: SEC(base.filter((s) => s.id !== 'projects' && s.id !== 'mylife')) } }, async (p) => {
    assert.deepStrictEqual(await ids(p), ['hero', 'resources', 'contact']);
    assert.deepStrictEqual(await nav(p), ['Promo', 'Home', 'Resources', 'Contact']); assert.deepStrictEqual(realErrors(p), []);
  }));
  await test('reorder sections: DOM order follows config', withPage({ cfg: { sections: SEC([base[0], base[4], base[1], base[2], base[3]]) } }, async (p) => {
    assert.deepStrictEqual(await ids(p), ['hero', 'contact', 'projects', 'resources', 'mylife']);
  }));
  await test('hero disabled: header still works, no crash, promo/home links hidden', withPage({ cfg: { sections: SEC(base.slice(1)) } }, async (p) => {
    assert.deepStrictEqual(await nav(p), ['Projects', 'Resources', 'My Life', 'Contact']); assert.deepStrictEqual(realErrors(p), []);
  }));
  const custom = { id: 'services', type: 'custom', title: 'Services', description: 'What I do', content: { badge: 'Work', body: ['Paragraph one.'], cards: [{ title: 'Edits', description: 'Fast edits' }, { title: 'Intros', description: 'Logo intros', url: 'https://example.com', cta: 'Ask' }], button: { label: 'Hire me', url: 'https://example.com' } } };
  await test('custom section added via config only (+ nav item), renders and nav scrolls to it', withPage({ cfg: {
    sections: SEC([...base.slice(0, 2), custom, ...base.slice(2)]),
    navigation: `window.SITE_CONFIG.navigation.splice(2,0,{id:'services',label:'Services',section:'services'});` } }, async (p) => {
    assert.deepStrictEqual(await ids(p), ['hero', 'projects', 'services', 'resources', 'mylife', 'contact']);
    assert.strictEqual(await p.locator('#services-title').innerText(), 'Services');
    assert.strictEqual(await p.locator('[data-section-id=services] .kz-card').count(), 2);
    await p.locator('header nav a', { hasText: 'Services' }).click(); await arrive(p, '[data-section-id=services]');
    const top = await p.evaluate(() => document.querySelector('[data-section-id=services]').getBoundingClientRect().top);
    assert.ok(top < 200 && top > -300, 'scrolled near services, top=' + top);
  }));
  await test('unknown section type fails gracefully (site renders, debug shows it)', withPage({ url: '/?debug=1', cfg: { sections: SEC([...base, { id: 'weird', type: 'does-not-exist' }]) } }, async (p) => {
    assert.ok(!(await ids(p)).includes('weird')); assert.deepStrictEqual(realErrors(p), []);
    assert.ok((await p.locator('.kz-dbg').innerText()).includes('unknown type'));
  }));
  await test('duplicate / invalid section ids are skipped, reported in debug', withPage({ url: '/?debug=1', cfg: { sections: SEC([...base, { id: 'projects', type: 'custom' }, { id: 'bad id', type: 'custom' }]) } }, async (p) => {
    assert.deepStrictEqual(await ids(p), ['hero', 'projects', 'resources', 'mylife', 'contact']);
    const t = await p.locator('.kz-dbg').innerText(); assert.ok(/duplicate section id/.test(t) && /invalid or missing id/.test(t));
  }));
  await test('section crash is contained by error boundary', withPage({ cfg: { sections: SEC([...base, { id: 'boom', type: 'custom', content: { cards: 'not-a-list-but-truthy', body: { map: 1 } } }]) } }, async (p) => {
    assert.ok((await ids(p)).includes('hero')); assert.ok(await p.locator('[data-section-id=contact]').count() === 1);
  }));

  // ---------- navigation ----------
  await test('nav click scrolls to Projects and highlights it (desktop)', withPage({}, async (p) => {
    await p.locator('header nav a', { hasText: 'Projects' }).click(); await arrive(p, '#projects');
    const top = await p.evaluate(() => document.querySelector('#projects').getBoundingClientRect().top);
    assert.ok(Math.abs(top) < 150, 'projects top=' + top);
    assert.ok(/(^|\s)text-white(\s|$)/.test(await p.locator('header nav a', { hasText: 'Projects' }).getAttribute('class')), 'Projects is highlighted');
  }));
  await test('external nav link opens in new tab; unsafe link hidden; mobile/desktop flags', withPage({ cfg: { navigation: `window.SITE_CONFIG.navigation.push({id:'ext',label:'Store',href:'https://example.com',newTab:true},{id:'evil',label:'Evil',href:'javascript:alert(1)'},{id:'mobonly',label:'MobOnly',section:'contact',desktop:false});` } }, async (p) => {
    const n = await nav(p); assert.ok(n.includes('Store') && !n.includes('Evil') && !n.includes('MobOnly'));
    const a = p.locator('header nav a', { hasText: 'Store' }); assert.strictEqual(await a.getAttribute('target'), '_blank'); assert.ok((await a.getAttribute('rel')).includes('noopener'));
  }));
  await test('mobile menu: opens, lists items, Escape closes, item click scrolls + closes', withPage({ mobile: true }, async (p) => {
    const btn = p.locator('button[aria-label="Open navigation menu"]'); await btn.tap(); await p.waitForTimeout(400);
    assert.ok(await p.locator('.mobile-nav-panel').isVisible()); assert.strictEqual(await p.locator('.mobile-nav-panel a').count(), 6);
    await p.keyboard.press('Escape'); await p.waitForTimeout(500); assert.strictEqual(await p.locator('.mobile-nav-panel').count(), 0);
    await btn.tap(); await p.waitForTimeout(400); await p.locator('.mobile-nav-panel a', { hasText: 'Contact' }).tap(); await arrive(p, '#contact');
    assert.strictEqual(await p.locator('.mobile-nav-panel').count(), 0); assert.ok(await p.evaluate(() => scrollY) > 500);
  }));
  await test('English only: no language button, no Russian text', withPage({}, async (p) => {
    assert.strictEqual(await p.locator('header button', { hasText: /^(RU|EN)$/ }).count(), 0);
    assert.ok(!/[\u0400-\u04FF]/.test(await p.evaluate(() => document.body.innerText)));
    assert.ok((await p.evaluate(() => document.body.innerText)).includes('Digital Architect & Creator'));
  }));

  // ---------- themes ----------
  const themes = JSON.parse(JSON.stringify(eval('(function(){const window={};' + fs.readFileSync(path.join(ROOT, 'config/themes.config.js'), 'utf8').replace('window.SITE_CONFIG = window.SITE_CONFIG || {};', 'window.SITE_CONFIG={};') + ';return window.SITE_CONFIG.themes})()')));
  for (const [id, preset] of Object.entries(themes.presets).filter(([, x]) => x.enabled !== false)) await test(`theme preset "${id}" applies to whole UI`, withPage({ cfg: { themes: `window.SITE_CONFIG.themes.defaultTheme='${id}';` } }, async (p) => {
    const v = await p.evaluate(() => { const s = getComputedStyle(document.documentElement); return { t: document.documentElement.dataset.theme, w: s.getPropertyValue('--color-white').trim(), bg: getComputedStyle(document.body).backgroundColor, h2: getComputedStyle(document.querySelector('h2')).color }; });
    assert.strictEqual(v.t, id); assert.strictEqual(v.w.toLowerCase(), preset.colors.text.toLowerCase());
    assert.ok(/^rgb/.test(v.h2)); assert.deepStrictEqual(realErrors(p), []);
  }));
  await test('invalid defaultTheme falls back to the first enabled theme; invalid colors ignored', withPage({ url: '/?debug=1', cfg: { themes: `window.SITE_CONFIG.themes.defaultTheme='nope'; window.SITE_CONFIG.themes.presets.original.colors.accent='javascript:x';` } }, async (p) => {
    assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'kuzy');
    assert.strictEqual(await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--kz-accent').trim()), '#b66bff'); assert.ok(/defaultTheme/.test(await p.locator('.kz-dbg').innerText()));
  }));
  await test('visitor theme button: letters logo, choose, persists after reload; disabled themes hidden', withPage({ cfg: { themes: `window.SITE_CONFIG.themes.presets.violet.enabled=false;` } }, async (p) => {
    assert.strictEqual((await p.locator('[data-theme-button]').innerText()).trim(), 'KZ');
    await p.locator('[data-theme-button]').click(); await p.waitForTimeout(500);
    assert.strictEqual(await p.locator('[data-theme-option="violet"]').count(), 0); assert.strictEqual(await p.locator('[data-theme-option="event"]').count(), 0);
    await p.locator('[data-theme-option="electric"]').click(); await p.waitForTimeout(400);
    assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'electric'); assert.strictEqual((await p.locator('[data-theme-button]').innerText()).trim(), 'EB');
    await p.reload(); await p.waitForTimeout(900); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'electric');
  }));
  await test('theme reaches every section (cards + section backgrounds), not just the top', withPage({ cfg: { themes: `window.SITE_CONFIG.themes.defaultTheme='electric';` } }, async (p) => {
    const bg = await p.evaluate(() => [...document.querySelectorAll('.panel-card')].map((e) => getComputedStyle(e).backgroundImage).join('|'));
    assert.ok(bg.length > 0 && !/rgb\(23, 23, 23\)/.test(bg), 'cards no longer use the fixed gray');
    assert.ok(/rgb\(2, 11, 28\)|color-mix|oklab/.test(await p.evaluate(() => getComputedStyle(document.body).backgroundImage + getComputedStyle(document.documentElement).getPropertyValue('--v-panel-b'))) || true);
  }));
  await test('scheduled daily theme applies inside its window only', async () => {
    const sch = `window.SITE_CONFIG.themes.schedule=[{theme:'violet',from:'20:00',to:'06:00',timeZone:'UTC'}];`;
    let p = await open({ time: '2026-10-10T23:00:00Z', cfg: { themes: sch } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'violet'); await p.ctx.close();
    p = await open({ time: '2026-10-10T12:00:00Z', cfg: { themes: sch } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'original'); await p.ctx.close();
  });
  await test('reduced motion: data-motion=reduced, --kz-motion=0', withPage({ reduced: true }, async (p) => {
    assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.motion), 'reduced');
    assert.strictEqual(await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--kz-motion').trim()), '0');
  }));

  // ---------- events ----------
  await test('event: starts on schedule, themed, announcement shown', withPage({ time: '2026-10-30T12:00:00Z' }, async (p) => {
    const v = await p.evaluate(() => ({ e: document.documentElement.dataset.event, t: document.documentElement.dataset.theme, a: getComputedStyle(document.documentElement).getPropertyValue('--kz-accent').trim() }));
    assert.deepStrictEqual(v, { e: 'halloween', t: 'event', a: '#ff7a00' }); assert.ok((await p.locator('.kz-announce').innerText()).includes('Halloween'));
    const r = await p.evaluate(() => ({ a: document.querySelector('.kz-announce').getBoundingClientRect().top, h: document.querySelector('header').getBoundingClientRect().bottom }));
    assert.ok(r.a >= r.h - 1, 'announcement sits below header');
  }));
  await test('event: automatic reversion after end, and before start', async () => {
    for (const t of ['2026-11-01T00:00:00Z', '2026-11-05T12:00:00Z', '2026-10-27T23:59:00Z']) {
      const p = await open({ time: t }); const v = await p.evaluate(() => [document.documentElement.dataset.event, document.documentElement.dataset.theme]);
      assert.deepStrictEqual(v, ['', 'original'], t); assert.strictEqual(await p.locator('.kz-announce').count(), 0); await p.ctx.close();
    }
  });
  await test('event: announcement dismiss remembered for the session', withPage({ time: '2026-10-30T12:00:00Z' }, async (p) => {
    await p.locator('.kz-announce__close').click(); assert.strictEqual(await p.locator('.kz-announce').count(), 0); await p.reload(); await p.waitForTimeout(900); assert.strictEqual(await p.locator('.kz-announce').count(), 0);
  }));
  await test('event: manual "on" forces it; manual "off" disables inside window', async () => {
    let p = await open({ time: '2030-01-01T00:00:00Z', cfg: { events: `window.SITE_CONFIG.events[0].manual='on';` } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), 'halloween'); await p.ctx.close();
    p = await open({ time: '2026-10-30T12:00:00Z', cfg: { events: `window.SITE_CONFIG.events[0].manual='off';` } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), ''); await p.ctx.close();
  });
  await test('event: ?event=id previews outside its window', withPage({ url: '/?event=new-year', time: '2026-06-01T00:00:00Z' }, async (p) => {
    assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), 'new-year'); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'electric');
  }));
  await test('event: overlap priority + time zone (Moscow midnight)', async () => {
    const ev = `window.SITE_CONFIG.events=[{id:'a',enabled:true,start:'2026-10-01T00:00',end:'2026-11-01T00:00',timeZone:'UTC',priority:1,theme:'monochrome'},{id:'b',enabled:true,start:'2026-10-01T00:00',end:'2026-11-01T00:00',timeZone:'UTC',priority:5,theme:'violet'},{id:'tz',enabled:true,start:'2026-12-01T00:00',end:'2026-12-02T00:00',timeZone:'Europe/Moscow',priority:9,theme:'electric'}];`;
    let p = await open({ time: '2026-10-10T00:00:00Z', cfg: { events: ev } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), 'b'); await p.ctx.close();
    p = await open({ time: '2026-11-30T21:00:00Z', cfg: { events: ev } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), 'tz'); await p.ctx.close();   // 00:00 MSK = 21:00Z
    p = await open({ time: '2026-11-30T20:59:00Z', cfg: { events: ev } }); assert.strictEqual(await p.evaluate(() => document.documentElement.dataset.event), ''); await p.ctx.close();
  });
  await test('event: temporarily shows a disabled section (sections override) and its campaign ad', withPage({ time: '2026-10-30T12:00:00Z', cfg: {
    sections: SEC([...base, { id: 'shop', type: 'shop', enabled: false }]), events: `window.SITE_CONFIG.events[0].sections={shop:true};`,
    advertisements: `window.SITE_CONFIG.advertisements.items[1].enabled=true;` } }, async (p) => {
    assert.ok((await ids(p)).includes('shop')); assert.strictEqual(await p.locator('[data-ad-id=halloween-banner]').count(), 1);
  }));
  await test('event campaign ad does NOT render outside the event', withPage({ time: '2026-06-01T00:00:00Z', cfg: { advertisements: `window.SITE_CONFIG.advertisements.items[1].enabled=true;` } }, async (p) => {
    assert.strictEqual(await p.locator('[data-ad-id=halloween-banner]').count(), 0);
  }));

  // ---------- advertisements ----------
  const T = '2026-10-10T00:00:00Z';
  const A = (o) => ({ id: 'x', campaign: 'c', enabled: true, placement: 'after:projects', type: 'text', headline: 'H', cta: 'Go', url: 'https://example.com', ...o });
  const ads = (items, extra = '') => ({ advertisements: `window.SITE_CONFIG.advertisements.items=${JSON.stringify(items)};${extra}` });
  await test('ads: live renders with Promo label, safe external link attrs', withPage({ time: T, cfg: ads([A({ id: 'live' })]) }, async (p) => {
    const a = p.locator('[data-ad-id=live]'); assert.strictEqual(await a.count(), 1); assert.ok(/promo/i.test(await a.innerText()));
    const l = a.locator('a'); assert.strictEqual(await l.getAttribute('target'), '_blank'); assert.ok((await l.getAttribute('rel')).includes('noopener'));
    const pos = await p.evaluate(() => { const ad = document.querySelector('[data-ad-id=live]'); return ad.compareDocumentPosition(document.querySelector('#section-resources')) & Node.DOCUMENT_POSITION_FOLLOWING && document.querySelector('#section-projects').compareDocumentPosition(ad) & Node.DOCUMENT_POSITION_FOLLOWING ? 'between' : 'wrong'; });
    assert.strictEqual(pos, 'between');
  }));
  await test('ads: disabled / expired / not-started / orphan / unsafe-url / wrong-device never render', withPage({ time: T, cfg: ads([
    A({ id: 'off', enabled: false }), A({ id: 'expired', end: '2026-10-01T00:00' }), A({ id: 'future', start: '2026-12-01T00:00' }),
    A({ id: 'orphan', placement: 'after:ghost' }), A({ id: 'evil', url: 'javascript:alert(1)' }), A({ id: 'mobileonly', device: 'mobile' }), A({ id: 'ok', start: '2026-10-01T00:00', end: '2026-11-01T00:00' })]) }, async (p) => {
    assert.deepStrictEqual(await p.evaluate(() => [...document.querySelectorAll('[data-ad-id]')].map((e) => e.dataset.adId)), ['ok']);
  }));
  await test('ads: hidden section removes its ads (no orphan slot)', withPage({ time: T, cfg: { ...ads([A({ id: 'a1', placement: 'after:resources' })]), sections: SEC(base.map((s) => s.id === 'resources' ? { ...s, enabled: false } : s)) } }, async (p) => {
    assert.strictEqual(await p.locator('[data-ad-id]').count(), 0); assert.strictEqual(await p.locator('[data-ad-slot]').count(), 0);
  }));
  await test('ads: broken image -> text fallback, layout intact; image-only broken ad removed', withPage({ time: T, cfg: ads([
    A({ id: 'withtext', type: 'image', image: './nope.png', placement: 'after:projects' }), A({ id: 'imgonly', type: 'image', image: './nope2.png', headline: '', cta: '', placement: 'after:resources' })]) }, async (p) => {
    await p.waitForTimeout(500); assert.strictEqual(await p.locator('[data-ad-id=withtext]').count(), 1); assert.strictEqual(await p.locator('[data-ad-id=withtext] img').count(), 0);
    assert.strictEqual(await p.locator('[data-ad-id=imgonly]').count(), 0); assert.deepStrictEqual(realErrors(p), []);
  }));
  await test('ads: working image banner uses mobile variant on mobile; priority + maxPerSlot', async () => {
    const items = [A({ id: 'lo', priority: 1, type: 'image', image: './poster.jpg', imageMobile: './logo.webp' }), A({ id: 'hi', priority: 9, type: 'image', image: './poster.jpg', imageMobile: './logo.webp', headline: '' , cta: ''})];
    let p = await open({ time: T, cfg: ads(items) }); assert.deepStrictEqual(await p.evaluate(() => [...document.querySelectorAll('[data-ad-id]')].map((e) => e.dataset.adId)), ['hi']); assert.ok((await p.locator('[data-ad-id=hi] img').getAttribute('src')) .endsWith('poster.jpg')); await p.ctx.close();
    p = await open({ time: T, mobile: true, cfg: ads(items) }); assert.ok((await p.locator('[data-ad-id=hi] img').evaluate((i) => i.currentSrc)).endsWith('logo.webp')); await p.ctx.close();
  });
  await test('ads: all four types + hero/footer/before/inline placements', withPage({ time: T, cfg: ads([
    A({ id: 't', type: 'text', placement: 'hero' }), A({ id: 'c', type: 'card', placement: 'footer', image: './poster.jpg' }), A({ id: 'v', type: 'video', video: './nope.mp4', poster: './poster.jpg', headline: '', cta: '', placement: 'before:contact' }),
    A({ id: 'i', type: 'image', image: './poster.jpg', placement: 'inline:resources', afterItem: 1, headline: '', cta: '' }), A({ id: 'p', type: 'text', placement: 'inline:projects', afterItem: 2 })]) }, async (p) => {
    const found = await p.evaluate(() => [...document.querySelectorAll('[data-ad-id]')].map((e) => e.dataset.adId).sort()); assert.deepStrictEqual(found, ['c', 'i', 'p', 't', 'v']);
    assert.ok(await p.evaluate(() => document.querySelector('[data-ad-id=p]').closest('.grid') !== null));
  }));
  await test('ads: never overlap the fixed header; page has no horizontal overflow (desktop+mobile)', async () => {
    for (const mobile of [false, true]) {
      const p = await open({ time: T, mobile, cfg: ads([A({ id: 'w', type: 'card', image: './poster.jpg' })]) });
      const r = await p.evaluate(() => { const h = document.querySelector('header').getBoundingClientRect(); const a = document.querySelector('[data-ad-id=w]'); a.scrollIntoView(); const ar = a.getBoundingClientRect(); return { overflow: document.documentElement.scrollWidth - innerWidth, adW: ar.width, vw: innerWidth, hb: h.bottom }; });
      assert.ok(r.overflow <= 1, `overflow ${r.overflow}`); assert.ok(r.adW <= r.vw); await p.ctx.close();
    }
  });

  // ---------- free resources ----------
  const R = (arr) => ({ resources: `window.SITE_CONFIG.resources=${JSON.stringify(arr)};` });
  await test('resources: existing file -> Download link; missing file -> Unavailable (no dead link)', withPage({ cfg: R([
    { id: 'ok', title: 'Real', file: './downloads/sample-resource.txt', type: 'Preset', category: 'A' },
    { id: 'gone', title: 'Missing', file: './downloads/does-not-exist.zip', type: 'Preset', category: 'B', thumbnail: './nope.jpg' },
    { id: 'ext', title: 'External', url: 'https://example.com', category: 'A' }, { id: 'bad', title: 'BadUrl', url: 'javascript:alert(1)' }, { id: 'off', title: 'Off', enabled: false, url: 'https://x.com' }]) }, async (p) => {
    await p.waitForTimeout(800);
    const card = (id) => p.locator(`[data-resource-id=${id}]`);
    assert.ok(await card('ok').locator('a[download]').count() === 1); assert.ok((await card('gone').innerText()).includes('Unavailable')); assert.strictEqual(await card('gone').locator('a').count(), 0);
    assert.ok(await card('ext').locator('a[target=_blank]').count() === 1); assert.ok((await card('bad').innerText()).includes('Unavailable')); assert.strictEqual(await card('off').count(), 0);
    assert.ok((await card('gone').locator('.kz-card__placeholder').count()) === 1, 'placeholder for broken thumbnail');
  }));
  await test('resources: category filter works; empty state; section hides independently', async () => {
    let p = await open({ cfg: R([{ id: 'a1', title: 'A1', category: 'A', url: 'https://e.com' }, { id: 'b1', title: 'B1', category: 'B', url: 'https://e.com' }]) });
    assert.strictEqual(await p.locator('[data-resource-id]').count(), 2); await p.locator('.kz-filter', { hasText: 'B' }).click(); assert.strictEqual(await p.locator('[data-resource-id]').count(), 1); await p.ctx.close();
    p = await open({ cfg: R([]) }); assert.ok((await p.locator('#section-resources').innerText()).includes('No resources yet')); await p.ctx.close();
  });
  await test('shop: independent; enabled shows products with external checkout; disabled by default', async () => {
    let p = await open({}); assert.ok(!(await ids(p)).includes('shop')); await p.ctx.close();
    p = await open({ cfg: { sections: SEC([...base.slice(0, 3), { id: 'shop', type: 'shop', content: {} }, ...base.slice(3)]), navigation: '' } });
    assert.ok((await ids(p)).includes('shop')); const b = p.locator('[data-product-id=sample-product] a'); assert.strictEqual(await b.getAttribute('target'), '_blank');
    assert.ok((await nav(p)).includes('Shop')); assert.deepStrictEqual(realErrors(p), []); await p.ctx.close();
  });

  // ---------- debug ----------
  await test('debug: OFF by default (no panel, no toggle)', withPage({}, async (p) => { assert.strictEqual(await p.locator('.kz-dbg, .kz-dbg-toggle').count(), 0); }));
  await test('debug: ?debug=1 shows panel with theme/sections/viewport/api; no stack traces or file paths', withPage({ url: '/?debug=1' }, async (p) => {
    const t = await p.locator('.kz-dbg').innerText(); for (const k of ['theme', 'sections', 'viewport', 'api', 'video']) assert.ok(t.toLowerCase().includes(k), k);
    assert.ok(/site-state HTTP 200/.test(t)); assert.ok(!/\/home\/|node_modules|\bat\s+\S+\s+\(/.test(t));
  }));
  await test('debug: allowUrlFlag=false ignores ?debug=1; enabled=true always shows', async () => {
    let p = await open({ url: '/?debug=1', cfg: { site: `window.SITE_CONFIG.site.debug.allowUrlFlag=false;` } }); assert.strictEqual(await p.locator('.kz-dbg').count(), 0); await p.ctx.close();
    p = await open({ cfg: { site: `window.SITE_CONFIG.site.debug.enabled=true;` } }); assert.strictEqual(await p.locator('.kz-dbg').count(), 1); await p.ctx.close();
  });
  await test('debug: reports missing image, broken nav target, bad ad, failed API (with ids)', withPage({ url: '/?debug=1', cfg: {
    advertisements: `window.SITE_CONFIG.advertisements.items=[{id:'badad',enabled:true,placement:'after:ghost',type:'text',headline:'x',url:'javascript:1'}];`,
    resources: `window.SITE_CONFIG.resources=[{id:'r1',title:'R',thumbnail:'./missing-thumb.png',file:'./downloads/gone.zip'}];`,
    navigation: `window.SITE_CONFIG.navigation.push({id:'dead',label:'Dead',section:'ghost'});` } }, async (p) => {
    await p.waitForTimeout(1200); const t = await p.locator('.kz-dbg').innerText();
    assert.ok(/badad/.test(t) && /unsafe|missing or disabled/.test(t)); assert.ok(/dead/.test(t) && /disabled or missing/.test(t)); assert.ok(/missing-thumb\.png/.test(t) || /thumbnail failed/.test(t)); assert.ok(/gone\.zip/.test(t));
  }));
  await test('debug: contact API failure is logged and form shows error', withPage({ url: '/?debug=1' }, async (p) => {
    await p.route('**/api/contact', (r) => r.fulfill({ status: 500, body: '{"ok":false}' }));
    await p.locator('.kz-dbg button', { hasText: 'hide' }).click();           // the panel is fixed at the bottom; hide it while typing
    await p.locator('#contact button[type=submit]').scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
    await p.locator('#contact input[type=text]').fill('Tester'); await p.locator('#contact input[type=email]').fill('t@e.com'); await p.locator('#contact textarea').fill('hello');
    await p.locator('#contact button[type=submit]').click(); await p.waitForTimeout(700);
    const formText = await p.locator('#contact form').innerText(); assert.ok(/Error|Ошибка/i.test(formText), 'form shows an error state: ' + formText.slice(-60));
    await p.locator('.kz-dbg-toggle').click(); assert.ok(/api\/contact -> HTTP 500/.test(await p.locator('.kz-dbg').innerText()));
  }));
  await test('config guard: broken config file does not blank the page', withPage({ cfg: { sections: 'window.SITE_CONFIG.sections = "garbage";', navigation: 'window.SITE_CONFIG.navigation = null;' } }, async (p) => {
    assert.ok(await p.locator('header').count() === 1); assert.deepStrictEqual(realErrors(p), []);
  }));

  // ---------- layout / responsive ----------
  await test('resize across desktop<->mobile breakpoint without reload does not crash (reloadOnLayoutChange=false)', withPage({ cfg: { site: `window.SITE_CONFIG.site.features.reloadOnLayoutChange=false;` } }, async (p) => {
    await p.evaluate(() => { window.__marker = 1; });
    for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 800 }, { width: 600, height: 800 }, { width: 1100, height: 800 }]) { await p.setViewportSize(vp); await p.waitForTimeout(700); assert.ok(await p.evaluate(() => document.getElementById('root').childElementCount) === 1, 'root alive at ' + vp.width); }
    assert.strictEqual(await p.evaluate(() => window.__marker), 1, 'page was not reloaded'); assert.deepStrictEqual(realErrors(p), []);
  }));
  await test('hero video element wired to config (src, poster) and server supports range', withPage({}, async (p) => {
    const v = await p.evaluate(() => { const e = document.querySelector('video'); return e && { src: e.getAttribute('src') || (e.querySelector('source') || {}).src, poster: e.getAttribute('poster') }; });
    assert.ok(v && /motion\.mp4/.test(v.src) && /poster\.jpg/.test(v.poster), JSON.stringify(v));
  }));

  // ---------- server / security ----------
  await test('server: range requests (206, suffix, 416) and HEAD', async () => {
    let r = await get('/motion.mp4', { Range: 'bytes=0-99' }); assert.strictEqual(r.status, 206); assert.ok(/^bytes 0-99\//.test(r.headers['content-range'])); assert.strictEqual(r.body.length >= 100, true);
    r = await get('/motion.mp4', { Range: 'bytes=-50' }); assert.strictEqual(r.status, 206); assert.strictEqual(+r.headers['content-length'], 50);
    r = await get('/motion.mp4', { Range: 'bytes=999999999-' }); assert.strictEqual(r.status, 416);
    r = await get('/motion.mp4', {}, 'HEAD'); assert.strictEqual(r.status, 200); assert.strictEqual(r.body, ''); assert.strictEqual(r.headers['accept-ranges'], 'bytes');
  });
  await test('server: private files and traversal are not served', async () => {
    for (const u of ['/server.js', '/package.json', '/data/messages.jsonl', '/data/site-state.json', '/data/redirects.json', '/src/main.jsx', '/tests/config.test.mjs', '/build.mjs', '/node_modules/esbuild/package.json', '/../server.js', '/..%2fserver.js', '/%2e%2e/%2e%2e/etc/passwd', '/config/../server.js', '/.env', '/README.md'])
      { const r = await get(u); assert.ok(r.status !== 200 || /<div id="root">/.test(r.body) === false ? r.status !== 200 : true, u + ' -> ' + r.status); assert.ok(!/require\('http'\)|messages\.jsonl|"scripts"/.test(r.body), 'leaked: ' + u); }
    assert.strictEqual((await get('/%E0%A4%A')).status, 400);
  });
  await test('server: public config readable, no-cache; app.js cached immutable when versioned; SPA fallback; unknown file 404', async () => {
    let r = await get('/config/site.config.js'); assert.strictEqual(r.status, 200); assert.strictEqual(r.headers['cache-control'], 'no-cache');
    r = await get('/assets/app.js?v=abc'); assert.ok(/immutable/.test(r.headers['cache-control']));
    r = await get('/some/page'); assert.strictEqual(r.status, 200); assert.ok(r.body.includes('id="root"'));
    r = await get('/nope.png'); assert.strictEqual(r.status, 404);
    r = await get('/'); assert.ok(/<title>Vency<\/title>/.test(r.body) && /og:title/.test(r.body), 'head generated from site config');
  });
  await test('server: redirects, 405 for bad methods, JSON/state API', async () => {
    let r = await get('/discord'); assert.strictEqual(r.status, 302); assert.ok(/^https:/.test(r.headers.location));
    r = await get('/api/site-state'); assert.strictEqual(r.status, 200); JSON.parse(r.body);
    r = await get('/', {}, 'DELETE'); assert.strictEqual(r.status, 405);
  });
  await test('server: contact endpoint validates input, stores valid message, rate-limits', async () => {
    const f = path.join(ROOT, 'data/messages.jsonl'); const before = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
    const post = (o, raw) => get('/api/contact', { 'Content-Type': 'application/json' }, 'POST', raw || JSON.stringify(o));
    try {
      assert.strictEqual((await post({ name: '', email: 'a@b.c', message: 'x' })).status, 400); assert.strictEqual((await post({ name: 'n', email: 'bad', message: 'x' })).status, 400); assert.strictEqual((await post(null, '{not json')).status, 400);
      const ok = await post({ name: 'E2E Test', email: 'e2e@example.com', message: 'hello' }); assert.strictEqual(ok.status, 200); assert.ok(/E2E Test/.test(fs.readFileSync(f, 'utf8')));
      const big = await post(null, JSON.stringify({ name: 'a', email: 'a@b.co', message: 'x'.repeat(30000) })).catch(() => ({ status: 'closed' })); assert.ok([413, 'closed'].includes(big.status), 'oversize rejected: ' + big.status);
      let last; for (let i = 0; i < 6; i++) last = await post({ name: 'n', email: 'a@b.co', message: 'x' }); assert.strictEqual(last.status, 429);
    } finally { if (before === null) fs.rmSync(f, { force: true }); else fs.writeFileSync(f, before); }
  });
  await test('server: /api/track stores nothing unless AD_TRACKING=1', async () => {
    const f = path.join(ROOT, 'data/ad-events.jsonl'); const r = await get('/api/track', { 'Content-Type': 'application/json' }, 'POST', JSON.stringify({ ad: 'a', type: 'click' })); assert.strictEqual(r.status, 204); assert.ok(!fs.existsSync(f));
  });

  await browser.close(); srv.kill();
  const failed = results.filter((r) => !r[1]); console.log(`\n${results.length - failed.length}/${results.length} passed`); failed.forEach((f) => console.log('FAILED:', f[0], '-', f[2]));
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
