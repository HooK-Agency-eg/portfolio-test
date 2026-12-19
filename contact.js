/* The contact page: the big way in (email, WhatsApp, phone), the social accounts, and a short
   "what to send" list so the first message already has what the edit needs. Every address and
   handle comes from the site's settings, which the panel edits, in both languages. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'pf_api';
  const apiUrl = () => { try { return localStorage.getItem(KEY) || (window.SITE_CONFIG || {}).apiUrl || ''; } catch (e) { return (window.SITE_CONFIG || {}).apiUrl || ''; } };
  let lang = 'en';
  try { lang = localStorage.getItem('pf_lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
  let DATA = { settings: {} };
  const isAr = () => lang === 'ar';
  const T = (en, ar) => (isAr() ? ar : en);

  const ICON = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4.5 8 7.5 5 7.5-5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M8.6 8.9c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6a6 6 0 0 0 2.9 2.5c.3.1.4 0 .6-.1l.6-.7c.2-.2.3-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .6-.3 1.5-.8 1.8-.6.3-1.6.5-2.7.1a9.4 9.4 0 0 1-5.6-4.9c-.3-.7-.4-1.6-.2-2.3z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5z"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17"/></svg>'
  };
  const digits = p => String(p || '').replace(/[^\d+]/g, '');
  /* what counts as a real detail. Placeholder text (example.com, test, 000000, 1234567) is what a
     fresh Sheet carries, and drawing it would send a visitor to a mailbox nobody reads. */
  const PLACE = /(example\.|example$|\btest\b|placeholder|yourname|your-?email|xxx|\.invalid$|\.test$)/i;
  const realEmail = v => {
    const x = String(v || '').trim();
    if (!x || PLACE.test(x)) return false;
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(x)) return false;
    const local = x.split('@')[0];
    if (/^(hello|info|email|name|user|admin)$/i.test(local) && /example|test/i.test(x)) return false;
    return true;
  };
  const realPhone = v => {
    const d = String(v || '').replace(/\D/g, '');
    if (d.length < 8 || d.length > 15) return false;
    if (/^(0+|1+|1234567890|0123456789)$/.test(d)) return false;
    if (/^0+$/.test(d.replace(/^\d{1,3}/, ''))) return false;
    return true;
  };
  const realHref = v => {
    try { const u = new URL(String(v || '')); return /^https?:$/.test(u.protocol) && !PLACE.test(u.hostname) && u.hostname.indexOf('.') > 0; }
    catch (e) { return false; }
  };

  function draw() {
    const s0 = DATA.settings || {};
    const ar = isAr();
    /* his Arabic line when he wrote one, the English one only as a fallback: this page used to
       print the English line on the Arabic page because it read the settings flat */
    const s = ar ? Object.assign({}, s0, s0.ar || {}) : s0;
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    /* the approved wordmark, the same one the About page uses: the settings' brand string is his
       own editable text and can carry suffixes that were never approved for the site */
    const BRAND = 'SHAHIN VISUALS';
    document.title = BRAND + (ar ? ' — تواصل' : ' — contact');
    $('brand').textContent = BRAND;
    $('navwork').textContent = T('Home', 'الرئيسية');
    $('navgallery').textContent = T('Gallery', 'المعرض');
    $('navabout').textContent = T('About', 'عني');
    if ($('cta')) $('cta').textContent = T('Get in touch', 'تواصل معايا');
    $('langbtn').textContent = ar ? 'English' : 'العربية';
    $('cteyebrow').textContent = T('Contact', 'تواصل');
    $('cttitle').innerHTML = ar ? '<span>خلّينا</span><span>نتكلم.</span>' : '<span>LET\'S</span><span>TALK.</span>';
    /* his own line if he wrote one; otherwise a plain description with no promised reply time */
    $('ctintro').textContent = s.contactLine || (ar
      ? 'ابعت نوع الشغل، والميعاد اللي محتاجه فيه، ولينك لحاجة قريبة من اللي في دماغك.'
      : 'Send what the work is, when you need it, and a link to something close to what you have in mind.');
    $('ctsocialh').textContent = T('Elsewhere', 'في مكان تاني');
    $('ctbriefh').textContent = T('What to send', 'ابعت إيه');
    $('ctnote').textContent = T('No brief yet? Send the link and the deadline, and I will ask the rest.',
      'لسه مفيش بريف؟ ابعت اللينك والميعاد وأنا هسأل على الباقي');

    /* a placeholder is worse than nothing: it looks like a way to reach him and it is not.
       Only a value that reads as a real address or number is drawn, and a link only if it leaves
       the page for a real host. */
    const cards = [];
    if (realEmail(s.email)) cards.push({ href: 'mailto:' + String(s.email).trim(), icon: ICON.mail, label: T('Email', 'إيميل'), value: String(s.email).trim(), ltr: true });
    const ph = digits(s.phone);
    if (realPhone(ph)) {
      cards.push({ href: 'https://wa.me/' + ph.replace(/^\+/, ''), icon: ICON.wa, label: 'WhatsApp', value: String(s.phone).trim(), ltr: true, ext: true });
      cards.push({ href: 'tel:' + ph, icon: ICON.phone, label: T('Call', 'اتصال'), value: String(s.phone).trim(), ltr: true });
    }
    $('ctcards').innerHTML = cards.length
      ? cards.map(c =>
        '<a class="ctcard" href="' + esc(c.href) + '"' + (c.ext ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<span class="ctico">' + c.icon + '</span>' +
          '<span class="ctcardtext"><b>' + esc(c.label) + '</b><span' + (c.ltr ? ' dir="ltr"' : '') + '>' + esc(c.value) + '</span></span>' +
          '<span class="ctgo" aria-hidden="true">↗</span>' +
        '</a>').join('')
      : '<p class="ctempty">' + esc(T('The contact details are not published here yet.', 'بيانات التواصل لسه مش منشورة هنا.')) + '</p>';

    const socials = (s.socials || []).filter(x => x && x.label && realHref(x.href));
    $('ctsocialwrap').hidden = !socials.length;
    $('ctsocial').innerHTML = socials.map(x =>
      '<li><a href="' + esc(x.href) + '" target="_blank" rel="noopener">' + ICON.web + esc(x.label) + '</a></li>').join('');

    const steps = ar
      ? ['نوع الشغل: ريل، إعلان، براند فيلم، مونتاج طويل.', 'الميعاد اللي محتاجه فيه، والمقاس أو المنصة.', 'لينك لحاجة من شغلي قريبة من اللي في دماغك.']
      : ['What it is: a reel, an ad, a brand film, a longer edit.', 'When you need it, and the shape or the platform.', 'A link to something of mine close to what you have in mind.'];
    $('ctsteps').innerHTML = steps.map((t, i) =>
      '<li><span class="ctnum">' + (i + 1) + '</span><span>' + esc(t) + '</span></li>').join('');

    if ($('credit')) $('credit').textContent = (window.SITE_CREDIT || {})[ar ? 'ar' : 'en'] || '';
    window.PF = window.PF || {};
    window.PF.state = window.PF.state || { items: [] };
    window.PF.DATA = DATA;
    window.PF.isAr = isAr;
    window.PF.repaint = () => { load(); };
    window.PF.renderAll = () => { load(); };
  }

  function toggle() {
    lang = isAr() ? 'en' : 'ar';
    try { localStorage.setItem('pf_lang', lang); } catch (e) {}
    draw();
  }

  async function load() {
    const base = apiUrl();
    try {
      const raw = localStorage.getItem('pf_api_cache');
      const c = raw ? JSON.parse(raw) : null;
      if (c && c.d && c.d.settings) { DATA = { settings: c.d.settings }; draw(); }
    } catch (e) {}
    if (base) {
      try {
        const r = await fetch(base, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ route: '/api/public', method: 'GET' }) });
        const j = await r.json();
        if (j && j.d && j.d.settings) {
          DATA = { settings: j.d.settings };
          try { localStorage.setItem('pf_api_cache', JSON.stringify(j)); } catch (e) {}
        }
      } catch (e) {}
    }
    draw();
  }

  const lb = $('langbtn');
  if (lb) lb.addEventListener('click', () => { toggle(); if (window.PFAdmin && window.PFAdmin.langChanged) window.PFAdmin.langChanged(); });
  const burger = $('burger'), links = $('links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
    }));
  }
  load();
})();
