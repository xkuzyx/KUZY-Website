/* Contact form client: anti-spam + visible feedback. Loaded before app.js (see index.html).
   Exposes window.KuzyContact.submit(form) -> Promise<{ok, reason}>. Never throws, never fails silently. */
(function () {
  var ENDPOINT = '/api/contact', TIMEOUT = 15000, COOLDOWN = 20000, MAX = 3, WINDOW = 10 * 60000, KEY = 'kuzy_contact_log';
  var timer, TS_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  function siteKey() { var k = window.SITE_CONFIG && window.SITE_CONFIG.site && window.SITE_CONFIG.site.turnstileSiteKey; return typeof k === 'string' && /^[0-9A-Za-z_-]{10,80}$/.test(k) ? k : ''; }
  function loadTurnstile(cb) {
    if (window.turnstile) return cb();
    var s = document.querySelector('script[data-turnstile]');
    if (!s) { s = document.createElement('script'); s.src = TS_URL; s.async = true; s.defer = true; s.setAttribute('data-turnstile', '1'); document.head.appendChild(s); }
    s.addEventListener('load', cb);
  }

  function readLog() { try { return JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (t) { return Date.now() - t < WINDOW; }); } catch (e) { return []; } }
  function writeLog(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function str(v) { return String(v == null ? '' : v).trim(); }

  function show(form, type, text) {
    var box = form.querySelector('.contact-msg');
    if (!box) { box = document.createElement('div'); box.setAttribute('role', 'alert'); box.setAttribute('aria-live', 'polite'); form.appendChild(box); }
    box.className = 'contact-msg contact-msg--' + type;
    box.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, type === 'success' ? 8000 : 15000);
  }
  function clearMsg(form) { var b = form.querySelector('.contact-msg'); if (b && b.parentNode) b.parentNode.removeChild(b); }

  // Hidden honeypot + "time since form appeared" marker (real visitors never see or fill the honeypot).
  function arm() {
    var form = document.querySelector('#contact form');
    if (!form || form.dataset.kt) return;
    form.dataset.kt = String(Date.now());
    var w = document.createElement('div');
    w.setAttribute('aria-hidden', 'true');
    w.style.cssText = 'position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden';
    w.innerHTML = '<label>Leave this field empty<input type="text" name="website_url" tabindex="-1" autocomplete="off"></label>';
    form.appendChild(w);
    var key = siteKey();
    if (key) {   // Cloudflare Turnstile spam check (verified on the server when TURNSTILE_SECRET is set)
      var slot = document.createElement('div'); slot.className = 'contact-turnstile'; form.appendChild(slot);
      // Lazy: the third-party script (~40 KB + iframe) is fetched only when the form is close to the screen or touched,
      // not for every visitor. The server still verifies the token, so this does not weaken the spam check.
      var started = false;
      var start = function () {
        if (started) return; started = true;
        loadTurnstile(function () { try { form._ts = window.turnstile.render(slot, { sitekey: key, theme: 'dark', callback: function (t) { form.dataset.ts = t; }, 'expired-callback': function () { delete form.dataset.ts; }, 'error-callback': function () { delete form.dataset.ts; } }); } catch (e) {} });
      };
      form._tsStart = start;
      form.addEventListener('focusin', start, { once: true }); form.addEventListener('pointerdown', start, { once: true });
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: '500px 0px' }); io.observe(form); }
      else start();
    }
  }
  new MutationObserver(arm).observe(document.documentElement, { childList: true, subtree: true });
  arm();

  function fallback(status) {
    if (status === 400) return 'Please check your details and try again.';
    if (status === 404 || status === 405) return 'The mail service could not be reached (error ' + status + '). Please try again later or email me directly using the address shown above.';
    if (status === 429) return 'Too many messages. Please wait a few minutes and try again.';
    return 'Your message could not be sent because of a server problem. Please try again later or email me directly using the address shown above.';
  }

  async function submit(form) {
    clearMsg(form);
    var fd = new FormData(form);
    var rec = { name: str(fd.get('name')), email: str(fd.get('email')), message: str(fd.get('message')), website_url: str(fd.get('website_url')) };
    var kt = Number(form.dataset.kt); rec.t = kt ? Date.now() - kt : 10000;
    if (!rec.name || !rec.email || !rec.message) { show(form, 'error', 'Please fill in your name, email and message.'); return { ok: false, reason: 'invalid' }; }

    if (siteKey()) {
      if (!window.turnstile) { if (form._tsStart) form._tsStart(); show(form, 'error', 'The spam check could not load yet. Wait a moment and press Send again. If it keeps failing, turn off content blockers for this site and reload, or email me directly using the address shown above.'); return { ok: false, reason: 'captcha_unavailable' }; }
      if (!form.dataset.ts) { show(form, 'warn', 'Please complete the spam check below the form, then press Send again.'); return { ok: false, reason: 'captcha' }; }
      rec.turnstile = form.dataset.ts;
    }
    var log = readLog();
    if (log.length && Date.now() - log[log.length - 1] < COOLDOWN) {
      var s = Math.ceil((COOLDOWN - (Date.now() - log[log.length - 1])) / 1000);
      show(form, 'warn', 'Please wait ' + s + ' second' + (s === 1 ? '' : 's') + ' before sending another message.');
      return { ok: false, reason: 'cooldown' };
    }
    if (log.length >= MAX) {
      var m = Math.max(1, Math.ceil((WINDOW - (Date.now() - log[0])) / 60000));
      show(form, 'warn', 'You have sent ' + MAX + ' messages in the last 10 minutes. To prevent spam, please try again in about ' + m + ' minute' + (m === 1 ? '' : 's') + '.');
      return { ok: false, reason: 'rate' };
    }

    var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, TIMEOUT);
    try {
      var r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec), signal: ctl.signal });
      var data = null; try { data = await r.json(); } catch (e) {}
      if (r.ok && data && data.ok) {
        log.push(Date.now()); writeLog(log);
        show(form, 'success', 'Message sent. Thank you! I will reply by email.');
        return { ok: true };
      }
      var spamBlock = data && (data.reason === 'spam' || data.reason === 'too_fast' || data.reason === 'links' || data.reason === 'rate' || data.reason === 'duplicate' || data.reason === 'captcha' || data.reason === 'daily_cap');
      show(form, spamBlock ? 'warn' : 'error', (data && data.message) || fallback(r.status));
      return { ok: false, reason: (data && data.reason) || 'http_' + r.status };
    } catch (e) {
      show(form, 'error', e && e.name === 'AbortError' ? 'The server took too long to respond. Please try again.' : 'Could not reach the server. Check your internet connection and try again.');
      return { ok: false, reason: 'network' };
    } finally { clearTimeout(to); if (siteKey() && window.turnstile && form._ts != null) { delete form.dataset.ts; try { window.turnstile.reset(form._ts); } catch (e) {} } }
  }

  window.KuzyContact = { submit: submit };
})();
