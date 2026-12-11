/* Cloudflare Access helpers: shows who is signed in, adds a Log out link, and greys out pages a guest cannot open.
   The real protection is Cloudflare Access (per-page rules in the dashboard). This file only makes the menu friendlier.
   Edit access-config.json to say which signed-in email can see which pages. */
(function () {
  const TXT = {
    en: { logout: 'Log out', signed: 'Signed in as', locked: 'This page is private. Ask Teja for access.' },
    te: { logout: 'లాగ్ అవుట్', signed: 'సైన్ ఇన్:', locked: 'ఈ పేజీ ప్రైవేట్. యాక్సెస్ కోసం తేజను అడగండి.' },
  };
  const lang = () => (document.documentElement.lang === 'te' ? 'te' : 'en');
  const norm = (s) => String(s || '').trim().toLowerCase();
  const pageOf = (href) => { const p = new URL(href, location.href).pathname.replace(/\/+$/, ''); const n = p.split('/').pop() || 'index.html'; return /\.html$/.test(n) ? n : (n || 'index') + '.html'; };

  async function sha256(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; }
  }
  async function listHas(list, email) {
    const h = await sha256(email);
    return (list || []).some((v) => { v = String(v).trim().toLowerCase(); return v === email || (h && v === 'sha256:' + h); });
  }
  // returns null (no restriction) or a Set of allowed page names
  async function allowedPages(cfg, email) {
    if (!cfg || !email) return null;
    if (await listHas(cfg.owners, email)) return null;
    const ok = new Set((cfg.public || []).map(pageOf));
    for (const [who, pages] of Object.entries(cfg.guests || {})) {
      if (await listHas([who], email)) (pages || []).forEach((p) => ok.add(pageOf(p)));
    }
    return ok;
  }
  window.__allowedPages = allowedPages; // exposed for testing

  async function getIdentity() {
    try {
      const r = await fetch('/cdn-cgi/access/get-identity', { credentials: 'include', cache: 'no-store' });
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.email ? norm(j.email) : null;
    } catch (e) { return null; }
  }
  async function getConfig() {
    try { const r = await fetch('access-config.json', { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch (e) { return null; }
  }

  function toast(msg) {
    let t = document.querySelector('.access-toast');
    if (!t) { t = document.createElement('div'); t.className = 'access-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }

  async function init() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const email = await getIdentity();
    if (!email) return; // not behind Cloudflare Access (e.g. GitHub Pages) - nothing to show

    const account = document.createElement('div');
    account.className = 'nav-auth';
    account.setAttribute('aria-label', 'Account');

    const who = document.createElement('div');
    who.className = 'nav-user';
    who.setAttribute('role', 'status');

    const avatar = document.createElement('span');
    avatar.className = 'nav-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = email.charAt(0).toUpperCase();

    const details = document.createElement('span');
    details.className = 'nav-user-details';

    const label = document.createElement('span');
    label.className = 'nav-user-label';

    const address = document.createElement('span');
    address.className = 'nav-user-email';
    address.textContent = email;

    details.append(label, address);
    who.append(avatar, details);

    const out = document.createElement('a');
    out.className = 'nav-logout';
    out.href = '/cdn-cgi/access/logout';
    out.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg><span></span>';
    const logoutLabel = out.querySelector('span');

    const paint = () => {
      const t = TXT[lang()];
      label.textContent = t.signed;
      logoutLabel.textContent = t.logout;
      out.setAttribute('aria-label', t.logout);
    };
    paint();
    account.append(who, out);
    nav.appendChild(account);
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    const ok = await allowedPages(await getConfig(), email);
    if (!ok) return;
    nav.querySelectorAll('a[href]').forEach((a) => {
      if (a === out) return;
      if (!ok.has(pageOf(a.getAttribute('href')))) {
        a.classList.add('locked'); a.setAttribute('aria-disabled', 'true');
        a.addEventListener('click', (e) => { e.preventDefault(); toast(TXT[lang()].locked); });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
