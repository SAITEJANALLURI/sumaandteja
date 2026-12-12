/* Cloudflare Access account UI.
   Cloudflare Access policies in the dashboard are the only source of page-level access rules.
   This file only displays the signed-in identity and logout link. */
(function () {
  const TXT = {
    en: { logout: 'Log out', signed: 'Signed in as' },
    te: { logout: 'లాగ్ అవుట్', signed: 'సైన్ ఇన్:' },
    ta: { logout: 'வெளியேறு', signed: 'உள்நுழைந்தவர்:' },
  };
  const lang = () => (['te', 'ta'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
  const norm = (s) => String(s || '').trim().toLowerCase();

  async function getIdentity() {
    try {
      const r = await fetch('/cdn-cgi/access/get-identity', { credentials: 'include', cache: 'no-store' });
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.email ? norm(j.email) : null;
    } catch (e) {
      return null;
    }
  }

  async function init() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const email = await getIdentity();
    if (!email) return; // No Cloudflare Access identity available.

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
    new MutationObserver(paint).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
