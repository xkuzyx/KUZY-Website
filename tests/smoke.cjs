// Stable browser smoke test: node tests/smoke.cjs   (needs playwright + chromium; starts server.js itself)
const path = require('path'), { spawn } = require('child_process'), assert = require('assert');
let pw; try { pw = require('playwright'); } catch { pw = require('/home/claude/.npm-global/lib/node_modules/playwright'); }
const ROOT = path.join(__dirname, '..'), PORT = 4100 + Math.floor(Math.random() * 400), BASE = `http://127.0.0.1:${PORT}`;
const ARGS = ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'];
exports.start = async () => {
  const srv = spawn('node', ['server.js'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 900));
  const browser = await pw.chromium.launch({ args: ARGS });
  return { srv, browser, BASE, async page(opts = {}) {
    const ctx = await browser.newContext({ viewport: opts.mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 }, isMobile: !!opts.mobile, hasTouch: !!opts.mobile });
    const page = await ctx.newPage(); page.errors = []; page.failed = []; page.csp = [];
    page.on('pageerror', (e) => page.errors.push(String(e).slice(0, 200)));
    page.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) page.csp.push(m.text().slice(0, 200)); });
    page.on('response', (r) => { if (r.status() >= 400) page.failed.push(`${r.status()} ${r.url().replace(BASE, '')}`); });
    for (const [pat, js] of Object.entries(opts.cfg || {})) await page.route('**/config/' + pat, async (route) => { const res = await route.fetch(); await route.fulfill({ response: res, body: (await res.text()) + '\n' + js }); });
    await page.goto(BASE + (opts.url || '/'), { waitUntil: 'load' }); await page.waitForTimeout(opts.wait ?? 1200);
    return page; }, async close() { await browser.close(); srv.kill(); } };
};
if (require.main === module) (async () => {
  const t = await exports.start(); let bad = 0;
  for (const mobile of [false, true]) { const p = await t.page({ mobile });
    const sections = await p.locator('main section, [id^="section-"]').count();
    console.log(mobile ? 'mobile' : 'desktop', 'sections:', sections, 'errors:', p.errors, 'failed:', p.failed, 'csp:', p.csp.length);
    if (p.errors.length || sections < 3) bad++; }
  await t.close(); process.exit(bad ? 1 : 0);
})();
