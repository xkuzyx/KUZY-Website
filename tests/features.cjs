// Browser tests for the v1.0 features. node tests/features.cjs   (playwright + chromium; starts server.js itself)
const assert = require('assert'), fs = require('fs'), path = require('path'), { start } = require('./smoke.cjs');
const results = []; const test = async (name, fn) => { try { await fn(); results.push([true, name]); console.log('PASS', name); } catch (e) { results.push([false, name]); console.log('FAIL', name, '-', String(e.message).split('\n')[0].slice(0, 220), '\n   at', (String(e.stack).match(/features\.cjs:\d+/) || [''])[0]); } };
const J = (v) => JSON.stringify(v);
const RES = (items) => `window.SITE_CONFIG.resources=${J(items)};`;
const PROD = (items) => `window.SITE_CONFIG.products=${J(items)};`;
const PAY = `window.SITE_CONFIG.payments={methods:[{id:'ep',label:'Easypaisa',bank:'Easypaisa',accountTitle:'Test Seller',accountNumber:'0300-1112223',instructions:'Send exact amount.'},{id:'mcb',label:'MCB Bank',accountTitle:'Test Seller',accountNumber:'PK11MUCB0000000000001'}],proof:{telegram:'https://t.me/testproof',email:'me@example.com'}};`;
const MULTI = { id: 'multi', enabled: true, title: 'Multi Pack', description: 'd', type: 'Preset', category: 'X', sources: [
  { id: 'd', type: 'direct', label: 'Direct download', note: 'Fastest', file: './KUZY-CC/KUZY-CCB.zip' },
  { id: 't', type: 'telegram', label: 'Telegram bot', note: 'Needs Telegram', url: 'https://t.me/testbot?start=1' },
  { id: 'g', type: 'drive', label: 'Google Drive', note: 'Backup', url: 'https://drive.google.com/file/d/abc/view' },
  { id: 'evil', type: 'drive', label: 'Evil', url: 'https://evil.example/x' }, { id: 'off', enabled: false, type: 'mirror', url: 'https://mega.nz/x' }] };
const card = (p, id) => p.locator(`[data-resource-id="${id}"]`), pcard = (p, id) => p.locator(`[data-product-id="${id}"]`);

(async () => {
  const t = await start();
  try {
    await test('default page: no JS errors, no CSP violations (desktop + mobile)', async () => {
      for (const mobile of [false, true]) { const p = await t.page({ mobile }); assert.deepEqual(p.errors, []); assert.deepEqual(p.csp, []); assert.ok(await p.locator('video').count() >= 1, 'video present by default'); await p.context().close(); }
    });
    await test('download chooser: lists valid sources only, accessible, Esc closes and restores focus', async () => {
      const p = await t.page({ cfg: { 'resources.config.js': RES([MULTI]) } }); const c = card(p, 'multi');
      await p.waitForTimeout(500); const btn = c.locator('button.kz-btn'); assert.equal(await btn.count(), 1);
      await btn.click(); const dlg = p.locator('[role=dialog]'); await dlg.waitFor();
      assert.equal(await dlg.getAttribute('aria-modal'), 'true'); const rows = dlg.locator('.kz-sheet__row'); assert.equal(await rows.count(), 3);
      assert.deepEqual(await rows.locator('strong').allInnerTexts(), ['Direct download', 'Telegram bot', 'Google Drive']);
      assert.ok((await dlg.innerText()).includes('Fastest'));
      assert.equal(await rows.nth(0).getAttribute('download') !== null, true);
      assert.equal(await rows.nth(1).getAttribute('target'), '_blank'); assert.match(await rows.nth(1).getAttribute('rel'), /noopener/); assert.match(await rows.nth(1).getAttribute('rel'), /noreferrer/);
      assert.ok(await p.evaluate(() => document.querySelector('[role=dialog]').contains(document.activeElement)), 'focus moved into dialog');
      for (let i = 0; i < 8; i++) await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => document.querySelector('[role=dialog]').contains(document.activeElement)), 'focus trapped');
      await p.keyboard.press('Escape'); assert.equal(await p.locator('[role=dialog]').count(), 0);
      assert.ok(await btn.evaluate((b) => document.activeElement === b), 'focus restored'); assert.deepEqual(p.errors, []);
    });
    await test('download chooser: bottom sheet on phone, closes on backdrop tap', async () => {
      const p = await t.page({ mobile: true, cfg: { 'resources.config.js': RES([MULTI]) } }); await p.waitForTimeout(400);
      await card(p, 'multi').locator('button.kz-btn').tap(); await p.locator('[role=dialog]').waitFor();
      const box = await p.locator('.kz-sheet').boundingBox(), vp = p.viewportSize(); assert.ok(box.width >= vp.width - 1 && box.y + box.height >= vp.height - 2, 'sheet docked to bottom, full width');
      await p.mouse.click(10, 10); await p.waitForTimeout(200); assert.equal(await p.locator('[role=dialog]').count(), 0);
    });
    await test('downloads format: each card has its own links/notes/instructions; flags hide options; panel shows instructions', async () => {
      const items = [
        { id: 'c1', enabled: true, title: 'Card One', instructions: 'Step A\nStep B', downloads: { direct: { enabled: true, url: './KUZY-CC/KUZY-CCB.zip', note: 'Note direct 1' }, telegram: { enabled: true, url: 'https://t.me/bot?start=one', note: 'Note tg 1' }, drive: { enabled: false, url: 'https://drive.google.com/d/one' } } },
        { id: 'c2', enabled: true, title: 'Card Two', downloads: { direct: { enabled: false, url: './KUZY-CC/KUZY-CCB.zip' }, telegram: { enabled: true, url: 'https://t.me/bot?start=two', note: 'Note tg 2' }, drive: { enabled: true, url: 'https://drive.google.com/d/two', label: 'Drive backup', note: 'Note drive 2' } } },
        { id: 'c3', enabled: true, title: 'Card Three', downloads: { telegram: { enabled: true, url: 'https://t.me/bot?start=three' } } }];
      const p = await t.page({ cfg: { 'resources.config.js': RES(items) } }); await p.waitForTimeout(600);
      await card(p, 'c1').locator('button.kz-btn').click(); let dlg = p.locator('[role=dialog]'); await dlg.waitFor();
      assert.equal(await dlg.locator('.kz-sheet__row').count(), 2); const instr = await dlg.locator('.kz-sheet__instructions').innerText(); assert.match(instr, /Step A/); assert.match(instr, /Step B/);
      const txt1 = await dlg.innerText(); assert.ok(txt1.includes('Note direct 1') && txt1.includes('Note tg 1') && !txt1.includes('Google Drive'));
      assert.equal(await dlg.locator('a[href="https://t.me/bot?start=one"]').count(), 1); await p.keyboard.press('Escape');
      await card(p, 'c2').locator('button.kz-btn').click(); dlg = p.locator('[role=dialog]'); await dlg.waitFor(); const txt2 = await dlg.innerText();
      assert.ok(txt2.includes('Drive backup') && txt2.includes('Note tg 2') && txt2.includes('Note drive 2') && !txt2.includes('Direct download') && !txt2.includes('Note direct 1'));
      assert.equal(await dlg.locator('.kz-sheet__instructions').count(), 0); assert.equal(await dlg.locator('a[href="https://drive.google.com/d/two"]').count(), 1); assert.equal(await dlg.locator('a[href="https://t.me/bot?start=one"]').count(), 0); await p.keyboard.press('Escape');
      const single = card(p, 'c3').locator('a.kz-btn'); assert.equal(await single.getAttribute('href'), 'https://t.me/bot?start=three'); assert.equal(await card(p, 'c3').locator('button.kz-btn').count(), 0); assert.deepEqual(p.errors, []);
    });
    await test('downloadChooser: always opens panel for one option; order, labels, title/subtitle and hidden types apply', async () => {
      const items = [{ id: 'o1', enabled: true, title: 'Only One', downloads: { telegram: { url: 'https://t.me/bot?start=o' } } },
        { id: 'o2', enabled: true, title: 'Two Ways', chooser: { title: 'Custom title' }, downloads: { direct: { file: './KUZY-CC/KUZY-CCB.zip' }, telegram: { url: 'https://t.me/bot?start=o2' }, drive: { url: 'https://drive.google.com/d/o2' } } }];
      const gcfg = `window.SITE_CONFIG.downloadChooser={always:true,subtitle:'Pick your way',order:['drive','telegram','direct','mirror'],labels:{drive:'Drive (backup)'},types:{telegram:true,direct:false}};`;
      const p = await t.page({ cfg: { 'resources.config.js': RES(items) + gcfg } }); await p.waitForTimeout(600);
      await card(p, 'o1').locator('button.kz-btn').click(); let dlg = p.locator('[role=dialog]'); await dlg.waitFor(); assert.equal(await dlg.locator('.kz-sheet__row').count(), 1); assert.ok((await dlg.innerText()).includes('Pick your way')); await p.keyboard.press('Escape');
      await card(p, 'o2').locator('button.kz-btn').click(); dlg = p.locator('[role=dialog]'); await dlg.waitFor();
      assert.deepEqual(await dlg.locator('.kz-sheet__row strong').allInnerTexts(), ['Drive (backup)', 'Telegram']); assert.equal(await dlg.locator('.kz-sheet__title').innerText(), 'Custom title'); assert.deepEqual(p.errors, []);
    });
    await test('one usable source = plain link, no chooser; missing local file + disabled/off-list sources are dropped', async () => {
      const items = [{ id: 'one', enabled: true, title: 'One', file: './KUZY-CC/KUZY-CCB.zip' },
        { id: 'drop', enabled: true, title: 'Drop', sources: [{ id: 'm', type: 'direct', file: './nope/missing.zip' }, { id: 't', type: 'telegram', url: 'https://t.me/b?start=1' }, { id: 'e', type: 'drive', url: 'https://evil.example' }] },
        { id: 'none', enabled: true, title: 'None', sources: [{ id: 'm', type: 'direct', file: './nope/missing.zip' }] },
        { id: 'legacy', enabled: true, title: 'Legacy', url: 'https://example.org/page' }, { id: 'bad', enabled: true, title: 'Bad', url: 'javascript:alert(1)' }];
      const p = await t.page({ cfg: { 'resources.config.js': RES(items) } }); await p.waitForTimeout(600);
      const a1 = card(p, 'one').locator('a.kz-btn'); assert.equal(await a1.getAttribute('href'), './KUZY-CC/KUZY-CCB.zip'); assert.ok(await a1.getAttribute('download') !== null);
      const a2 = card(p, 'drop').locator('a.kz-btn'); assert.equal(await a2.getAttribute('href'), 'https://t.me/b?start=1'); assert.equal(await a2.getAttribute('target'), '_blank');
      for (const id of ['none', 'bad']) assert.ok((await card(p, id).innerText()).includes('Unavailable'), id);
      assert.equal(await card(p, 'legacy').locator('a.kz-btn').getAttribute('href'), 'https://example.org/page');
      assert.equal(await p.locator('[role=dialog]').count(), 0); assert.deepEqual(p.errors, []);
    });
    await test('shop: several options -> chooser; hosted link attrs; manual panel with copy + proof + back', async () => {
      const prod = [{ id: 'p', enabled: true, title: 'Pack', price: '$9', checkoutOptions: [
        { id: 'card', type: 'hosted', label: 'Card / PayPal', note: 'Visa, Mastercard', url: 'https://polar.sh/x' },
        { id: 'local', type: 'manual', label: 'Pay locally', note: 'Easypaisa, MCB', methods: ['ep', 'mcb'] }, { id: 'evil', type: 'hosted', url: 'https://evil.example' }] }];
      const p = await t.page({ cfg: { 'products.config.js': PROD(prod), 'payments.config.js': PAY } }); await p.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
      await p.waitForTimeout(500); const c = pcard(p, 'p'); await c.locator('button.kz-btn').click(); const dlg = p.locator('[role=dialog]'); await dlg.waitFor();
      const rows = dlg.locator('.kz-sheet__row'); assert.equal(await rows.count(), 2);
      assert.equal(await rows.nth(0).getAttribute('href'), 'https://polar.sh/x'); assert.equal(await rows.nth(0).getAttribute('target'), '_blank'); assert.match(await rows.nth(0).getAttribute('rel'), /noopener/);
      await rows.nth(1).click(); const txt = await dlg.innerText();
      for (const s of ['Easypaisa', '0300-1112223', 'Test Seller', 'PK11MUCB0000000000001', '$9', 'Send proof']) assert.ok(txt.includes(s), s);
      assert.equal(await dlg.locator('a[href="https://t.me/testproof"]').count(), 1); assert.equal(await dlg.locator('a[href="mailto:me@example.com"]').count(), 1);
      await dlg.locator('.kz-pay__copy').first().click(); await dlg.locator('.kz-pay__copy', { hasText: 'Copied' }).first().waitFor({ timeout: 3000 });
      await dlg.locator('.kz-pay__back').click(); assert.equal(await dlg.locator('.kz-sheet__row').count(), 2); await p.keyboard.press('Escape'); assert.deepEqual(p.errors, []);
    });
    await test('shop: single hosted = plain Buy link; single manual opens panel; legacy checkoutUrl; bad links = Unavailable', async () => {
      const prod = [{ id: 'one', enabled: true, title: 'One', checkoutOptions: [{ id: 'c', type: 'hosted', url: 'https://sub.gumroad.com/l/a' }] },
        { id: 'man', enabled: true, title: 'Man', checkoutOptions: [{ id: 'l', type: 'manual', label: 'Pay locally' }] },
        { id: 'leg', enabled: true, title: 'Leg', checkoutUrl: 'https://payhip.com/b/x' }, { id: 'bad', enabled: true, title: 'Bad', checkoutUrl: 'javascript:alert(1)' }, { id: 'none', enabled: true, title: 'None' }];
      const p = await t.page({ cfg: { 'products.config.js': PROD(prod), 'payments.config.js': PAY } }); await p.waitForTimeout(500);
      assert.equal(await pcard(p, 'one').locator('a.kz-btn').getAttribute('href'), 'https://sub.gumroad.com/l/a');
      assert.equal(await pcard(p, 'leg').locator('a.kz-btn').getAttribute('href'), 'https://payhip.com/b/x');
      for (const id of ['bad', 'none']) assert.ok((await pcard(p, id).innerText()).includes('Unavailable'), id);
      await pcard(p, 'man').locator('button.kz-btn').click(); const dlg = p.locator('[role=dialog]'); await dlg.waitFor(); assert.ok((await dlg.innerText()).includes('0300-1112223')); assert.equal(await dlg.locator('.kz-pay__back').count(), 0);
    });
    const hero = async (opts) => { const p = await t.page({ ...opts, cfg: { 'sections.config.js': `window.SITE_CONFIG.sections.find(function(s){return s.id==='hero'}).content=${J(opts.content)};` } }); p.vreq = []; return p; };
    await test('hero promoVideo:false (desktop): no video element/request, Promo link hidden, home visible, no gap, other sections fine', async () => {
      const reqs = []; const p0 = await t.page({ cfg: { 'sections.config.js': `window.SITE_CONFIG.sections.find(function(s){return s.id==='hero'}).content={promoVideo:false};` }, wait: 0 }).catch((e) => { throw e; });
      await p0.waitForTimeout(1500); assert.equal(await p0.locator('video').count(), 0); assert.equal(await p0.locator('#promo').count(), 1);
      assert.equal(await p0.locator('header a, header button, nav a').filter({ hasText: /^promo$/i }).count(), 0, 'promo nav hidden');
      const top = await p0.locator('#home').evaluate((e) => e.getBoundingClientRect().top); assert.ok(top < 400, 'home starts at the top, got ' + top);
      assert.ok((await p0.locator('#home-anchor').count()) === 1); assert.ok((await p0.locator('#section-resources, [id*=resources]').count()) >= 1); assert.deepEqual(p0.errors, []);
      assert.equal(await p0.evaluate(() => performance.getEntriesByType('resource').filter((r) => /motion\.mp4/.test(r.name)).length), 0, 'motion.mp4 not requested');
    });
    await test('hero promoVideoMobile:false: phone has no video, desktop still has it', async () => {
      const cfg = { 'sections.config.js': `window.SITE_CONFIG.sections.find(function(s){return s.id==='hero'}).content={promoVideoMobile:false};` };
      const m = await t.page({ mobile: true, cfg }); assert.equal(await m.locator('video').count(), 0); assert.deepEqual(m.errors, []); assert.ok(await m.locator('#home').count() === 1);
      const d = await t.page({ cfg }); assert.ok(await d.locator('video').count() >= 1); assert.deepEqual(d.errors, []);
    });
    await test('hero promoVideo:false (phone): no video, logo/stats section intact', async () => {
      const m = await t.page({ mobile: true, cfg: { 'sections.config.js': `window.SITE_CONFIG.sections.find(function(s){return s.id==='hero'}).content={promoVideo:false};` } });
      assert.equal(await m.locator('video').count(), 0); assert.ok(await m.locator('#hero-full-logo').count() >= 1); assert.deepEqual(m.errors, []);
    });
    const fill = async (p) => { await p.fill('#contact form input[name=name]', 'Ann'); await p.fill('#contact form input[name=email]', 'ann@example.com'); await p.fill('#contact form textarea[name=message]', 'Hello, this is a long enough test message.'); };
    const submit = (p) => p.locator('#contact form').evaluate((f) => f.requestSubmit());
    await test('contact: honeypot exists, fields are read by name, too-fast submit shows a visible message', async () => {
      const p = await t.page({ wait: 300 }); assert.equal(await p.locator('#contact form input[name=website_url]').count(), 1);
      await fill(p); await submit(p); await p.locator('.contact-msg').waitFor(); const m = await p.locator('.contact-msg').innerText(); assert.match(m, /too quickly/i); assert.match(await p.locator('.contact-msg').getAttribute('class'), /warn/); assert.equal(await p.locator('.contact-msg').getAttribute('role'), 'alert');
    });
    await test('contact: filling the hidden honeypot is blocked with a visible spam message', async () => {
      const p = await t.page({ wait: 3000 }); await fill(p); await p.evaluate(() => { document.querySelector('#contact form input[name=website_url]').value = 'http://spam.example'; }); await submit(p);
      await p.locator('.contact-msg').waitFor(); assert.match(await p.locator('.contact-msg').innerText(), /blocked as suspected spam/i);
    });
    await test('contact: real send succeeds after the minimum fill time and shows success', async () => {
      const p = await t.page({ wait: 3000 }); await fill(p); await submit(p); await p.locator('.contact-msg--success').waitFor({ timeout: 5000 }); assert.match(await p.locator('.contact-msg').innerText(), /message sent/i);
    });
    await test('contact: server errors and network failure each show a clear message', async () => {
      for (const [status, body, re] of [[503, { ok: false, reason: 'config', message: 'The contact service is not set up yet' }, /not set up yet/], [502, null, /server problem/i], [404, null, /could not be reached/i]]) {
        const p = await t.page({ wait: 3000 }); await p.route('**/api/contact', (r) => r.fulfill({ status, contentType: body ? 'application/json' : 'text/html', body: body ? J(body) : '<h1>x</h1>' }));
        await fill(p); await submit(p); await p.locator('.contact-msg').waitFor(); assert.match(await p.locator('.contact-msg').innerText(), re); assert.match(await p.locator('.contact-msg').getAttribute('class'), /error/); await p.context().close(); }
      const p = await t.page({ wait: 3000 }); await p.route('**/api/contact', (r) => r.abort()); await fill(p); await submit(p); await p.locator('.contact-msg').waitFor(); assert.match(await p.locator('.contact-msg').innerText(), /could not reach the server/i);
    });
    await test('contact + Turnstile: widget renders, token is sent, missing token is blocked client-side', async () => {
      const FAKE = `window.turnstile={render:function(el,o){el.setAttribute('data-ts','1');window.__tsopts=o;if(!window.__never)setTimeout(function(){o.callback('tok-123')},100);return 7},reset:function(){window.__reset=(window.__reset||0)+1}};`;
      const cfg = { 'site.config.js': `window.SITE_CONFIG.site.turnstileSiteKey='1x00000000000000000000AA';` };
      const p = await t.page({ cfg, wait: 3000 }); await p.route('https://challenges.cloudflare.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: FAKE }));
      await p.reload(); await p.waitForTimeout(1500); assert.equal(await p.evaluate(() => !!window.turnstile), false, 'Turnstile is NOT downloaded while the form is far off-screen'); await p.locator('#contact form').scrollIntoViewIfNeeded(); await p.locator('#contact form .contact-turnstile[data-ts]').waitFor({ timeout: 20000 }).catch(() => {}); assert.equal(await p.locator('#contact form .contact-turnstile[data-ts]').count(), 1);
      let sent = null; await p.route('**/api/contact', (r) => { sent = JSON.parse(r.request().postData()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
      await fill(p); await submit(p); await p.locator('.contact-msg--success').waitFor(); assert.equal(sent.turnstile, 'tok-123'); assert.ok(await p.evaluate(() => window.__reset >= 1), 'widget reset after use');
      const q = await t.page({ cfg, wait: 0 }); await q.route('https://challenges.cloudflare.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: 'window.__never=1;' + FAKE }));
      await q.reload(); await q.waitForTimeout(3000); let called = false; await q.route('**/api/contact', (r) => { called = true; r.abort(); });
      await fill(q); await submit(q); await q.locator('.contact-msg').waitFor(); assert.match(await q.locator('.contact-msg').innerText(), /spam check/i); assert.equal(called, false);
    });
  } finally { await t.close(); try { fs.rmSync(path.join(__dirname, '../data/messages.jsonl'), { force: true }); } catch {} }
  const bad = results.filter((r) => !r[0]).length; console.log(`\n${results.length - bad}/${results.length} passed`); process.exit(bad ? 1 : 0);
})();
