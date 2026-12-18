/* The About page: the opening with the cut-out portrait, the bio, education, experience, the tools,
   the contact block and the category cards. Every word and every image comes from the site's settings,
   which the panel edits, in both languages. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'pf_api';
  const apiUrl = () => { try { return localStorage.getItem(KEY) || (window.SITE_CONFIG || {}).apiUrl || ''; } catch (e) { return (window.SITE_CONFIG || {}).apiUrl || ''; } };
  let lang = 'en';
  try { lang = localStorage.getItem('pf_lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}

  /* what a fresh install shows. The lists are written as "when | what | where", one per line,
     so the panel can edit them as plain text in both languages. */
  const EN_ABOUT = {
    hello: 'HELLO.',
    intro: 'I produce and edit video content for brands, creators and agencies — from short-form reels to full campaigns.',
    bio: 'I am a video editor and producer. I handle everything from the first rough cut to the final colour grade and sound mix, so you get one person who owns the whole post-production pipeline.\n\nMy work covers social-first content — reels, stories, ad spots — as well as longer brand films and documentary pieces. Every project starts with understanding the story, then building the rhythm, then dialling in the grade, so picture and sound land together.\n\nI work fast, communicate clearly, and deliver files ready for every platform.',
    education: '',
    experience: '',
    skills: 'Premiere Pro, DaVinci Resolve, After Effects, CapCut, Photoshop, Audition',
    images: { hero: '../img/about-hero.png', duotone: '../img/about-duotone.png', band: '../img/about-band.png' },
    cards: 'Reels & short form | ../works/\nAd campaigns | ../works/\nBrand films | ../works/\nMotion & effects | ../works/'
  };
  const AR_ABOUT = {
    hello: 'أهلاً.',
    intro: 'بنتج وبمنتج محتوى فيديو للبراندات وصنّاع المحتوى والوكالات — من ريلز قصيرة لكامبينات كاملة.',
    bio: 'أنا مونتير ومنتج فيديو. بعمل كل حاجة من أول القص لحد التلوين والصوت، فبتتعامل مع شخص واحد ماسك كل الـ post-production.\n\nشغلي بيغطي المحتوى القصير — ريلز وستوريز وإعلانات — وكمان براند فيلمز وأفلام وثائقية. كل مشروع بيبدأ بفهم الحكاية، وبعدين بناء الإيقاع، وبعدين ظبط التلوين، عشان الصورة والصوت يوصلوا مع بعض.\n\nبشتغل بسرعة، بتواصل بوضوح، وبسلّم ملفات جاهزة لكل منصة.',
    education: '',
    experience: '',
    skills: 'بريمير برو، دافنشي ريزولف، أفتر إفكتس، كاب كت، فوتوشوب، أوديشن',
    images: { hero: '../img/about-hero.png', duotone: '../img/about-duotone.png', band: '../img/about-band.png' },
    cards: 'ريلز وشورت فورم | ../works/\nكامبينات إعلانية | ../works/\nبراند فيلمز | ../works/\nموشن وإفكتس | ../works/'
  };
  let DATA = { settings: { email: '', phone: '', socials: [], about: EN_ABOUT, ar: { about: AR_ABOUT } } };

  const isAr = () => lang === 'ar';
  const AB = () => {
    const s = DATA.settings || {};
    const en = Object.assign({}, EN_ABOUT, s.about || {});
    const ar = Object.assign({}, AR_ABOUT, (s.ar || {}).about || {});
    if (!isAr()) return en;
    /* a field he has not translated yet falls back to the English one instead of going blank */
    const out = {};
    Object.keys(en).forEach(k => { const v = ar[k]; out[k] = (v == null || v === '' || (Array.isArray(v) && !v.length)) ? en[k] : v; });
    out.images = Object.assign({}, en.images, ar.images || {});
    return out;
  };
  const lines = t => String(t || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const parts = t => String(t || '').split('|').map(x => x.trim());
  const ICONS = [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="M8 6v12M16 6v12M4 10h4M4 14h4M16 10h4M16 14h4"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a9 9 0 0 1 0 17 9 9 0 0 1 0-17z"/><path d="M12 3.5v17M3.5 12h17"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12v3a4 4 0 0 0 4 4h1"/><path d="M4 8h3v8H4zM17 8h3v8h-3z"/><path d="M7 10h3v4H7zM14 10h3v4h-3z"/></svg>'
  ];
  const socialIcons = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17"/></svg>';

  function draw() {
    const s = DATA.settings || {};
    const a = AB();
    document.documentElement.lang = isAr() ? 'ar' : 'en';
    document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', isAr());
    const brand = 'SHAHIN VISUALS';
    document.title = brand + (isAr() ? ' — عني' : ' — about');
    $('brand').textContent = brand;
    const navAr = ['الرئيسية', 'المعرض', 'عني', 'تواصل'], navEn = ['Home', 'Gallery', 'About', 'Contact'];
    document.querySelectorAll('#links a').forEach((x, i) => { x.textContent = isAr() ? navAr[i] : navEn[i]; });
    $('abeyebrow').textContent = isAr() ? 'عني' : 'About';
    $('abhello').textContent = a.hello || '';
    $('abintro').textContent = a.intro || '';
    const hero = (a.images || {}).hero;
    $('abhero').hidden = !hero;
    if (hero) { $('abhero').src = hero; $('abhero').alt = isAr() ? 'عمر شاهين' : 'Omar Shaheen'; }
    $('abbio').innerHTML = lines(a.bio).map(p => '<p>' + esc(p) + '</p>').join('');
    $('abeduh').textContent = isAr() ? 'التعليم' : 'Education';
    $('abexph').textContent = isAr() ? 'الخبرة' : 'Working experience';
    $('abskillsh').textContent = isAr() ? 'البرامج' : 'Software skill';
    $('abcontacth').textContent = isAr() ? 'نشتغل مع بعض' : "Let's work together";
    $('abcardsh').textContent = isAr() ? 'بشتغل على إيه' : 'What I work on';
    const dated = (list, kind) => lines(list).map(row => {
      const p = parts(row);
      const when = p[0] || '';
      const what = p[1] || '';
      const where = p[2] || '';
      return '<li><span class="abwhen">' + esc(when) + '</span><span><b>' + esc(what) + '</b>' + (where ? '<small>' + esc(where) + '</small>' : '') + '</span></li>';
    }).join('');
    const eduHTML = dated(a.education);
    const expHTML = dated(a.experience);
    $('abedu').innerHTML = eduHTML;
    $('abexp').innerHTML = expHTML;
    $('abedu').parentNode.hidden = !eduHTML;
    $('abexp').parentNode.hidden = !expHTML;
    $('abedu').closest('.abgrid2').hidden = !eduHTML && !expHTML;
    $('abskills').innerHTML = String(a.skills || '').split(/[,،]/).map(x => x.trim()).filter(Boolean).map(x => '<li>' + esc(x) + '</li>').join('');
    const contact = [];
    if (s.email) contact.push('<li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4.5 8 7.5 5 7.5-5"/></svg><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></li>');
    if (s.phone) contact.push('<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5z"/></svg><a href="tel:' + esc(String(s.phone).replace(/\s+/g, '')) + '" dir="ltr">' + esc(s.phone) + '</a></li>');
    /* the same social links the home page carries, from the same setting */
    (Array.isArray(s.social) ? s.social : []).filter(x => x && x.label).forEach(x => {
      const url = x.href || '';
      if (!url || url === '#') return;   /* a link with no address is a dead link */
      const ext = url !== '#' ? ' target="_blank" rel="noopener"' : '';
      contact.push('<li>' + socialIcons + '<a href="' + esc(url) + '"' + ext + '>' + esc(x.label) + '</a></li>');
    });
    $('abcontact').innerHTML = contact.join('') || '<li>' + esc(isAr() ? 'ضيف إيميلك من الإدارة' : 'Add your email from the panel') + '</li>';
    const band = (a.images || {}).band;
    $('abband').parentNode.hidden = !band;
    if (band) $('abband').src = band;
    $('abcards').innerHTML = lines(a.cards).map((row, i) => {
      const p = parts(row);
      const label = p[0] || '';
      const href = p[1] || '../works/';
      return '<a class="abcard" href="' + esc(href) + '"><span class="abico">' + ICONS[i % ICONS.length] + '</span><b>' + esc(label) + '</b></a>';
    }).join('');
    $('cta').textContent = isAr() ? 'تواصل معايا' : 'Get in touch';
    $('langbtn').textContent = isAr() ? 'English' : 'العربية';
    if ($('credit')) $('credit').textContent = (window.SITE_CREDIT || {})[isAr() ? 'ar' : 'en'] || '';
    /* the panel can ask for a repaint after it saves, exactly like the other pages */
    window.PF = window.PF || {};
    window.PF.state = window.PF.state || { items: [] };
    window.PF.DATA = DATA;
    /* the panel asks for a repaint after it saves: re-read the settings, then draw */
    window.PF.repaint = () => { load(); };
    window.PF.renderAll = () => { load(); };
    window.PF.isAr = isAr;
  }

  function toggle() {
    lang = isAr() ? 'en' : 'ar';
    try { localStorage.setItem('pf_lang', lang); } catch (e) {}
    draw();
  }

  async function load() {
    const base = apiUrl();
    /* what the site already knows is drawn first, so the page never opens on the
       built-in sample words when the visitor has been here before */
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
