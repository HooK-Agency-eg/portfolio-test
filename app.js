/* ============================================================================
   THE ONLY FILE YOU EDIT FOR CONTENT
   Every text has an English value and an Arabic one (the `ar` object). Anything
   without an Arabic value falls back to the English, so nothing breaks.
   title: use "CLIENT / CAMPAIGN" to get the two-line display title.
   video: a YouTube or Vimeo link, or a direct .mp4 / .webm URL. Empty = still only.
   ========================================================================== */
const DATA = {
  settings: {
    brand: 'SHAHIN VISUALS',
    categories: [
      { id: 'short', name: 'Short form', nameAr: 'شورت فورم' },
      { id: 'long', name: 'Long form', nameAr: 'لونج فورم' },
      { id: 'colour', name: 'Colour grade', nameAr: 'تلوين' },
      { id: 'sound', name: 'Sound design', nameAr: 'تصميم صوت' },
      { id: 'ads', name: 'Ad campaign', nameAr: 'إعلان' }
    ],
    note: 'Sample content',
    reelTitle: 'One minute, everything at once.',
    reelText: 'The reel runs through a year of work: spots, campaign cuts and a couple of long-form pieces. Sound on.',
    heroVideoSrc: '',
    aboutTitle: 'Cut for rhythm, graded for mood.',
    aboutText: 'I edit video for brands, creators and independent films: ad spots, social campaigns, and longer documentary cuts. Every job starts with the story, then finds the rhythm, then the grade, so the picture and the sound land together instead of competing.',
    aboutLong: 'I edit video for brands, creators and independent films: ad spots, social campaigns, and longer documentary cuts. Every job starts with the story, then finds the rhythm, then the grade, so the picture and the sound land together instead of competing.\n\nMost of my work is short form for social, cut to be watched with the sound off and again with it on. The rest is longer: brand films, documentary pieces and the occasional music video.\n\nI work in Premiere and DaVinci, I grade my own cuts, and I would rather send you a rough assembly on day two than a surprise on day ten.',
    aboutPhoto: '',
    introPhoto: 'img/portrait-wide.jpg',
    introName: 'OMAR SHAHEEN',
    introRole: 'Video producer',
    introTag: 'Short form, long form, colour and sound',
    introLine: 'I cut ads, campaigns and documentary pieces for brands and creators, and I keep the whole post to myself: edit, grade and sound.',
    skills: ['Short form', 'Long form', 'Colour', 'Sound design'],
    contactTitle: 'Have footage that needs a cut?',
    contactLine: 'Available for freelance work.',
    email: 'hello@example.com',
    social: [
      { label: 'Instagram', href: '#' },
      { label: 'Vimeo', href: '#' },
      { label: 'LinkedIn', href: '#' }
    ],
    accent: '#fe502d',
    /* the tools he works in, floating around his photo. each one carries its own lines; a hover
       picks one at random, so the same icon never says the same thing twice in a row */
    introIcons: [
      { id: 'premiere', mark: 'Pr', label: 'Premiere', icon: 'img/icons/premiere.png', color: '#9a9aff', bg: '#0a0a5b',
        lines: ['The main editing suite — every project is cut, assembled and exported here.',
                'From first rough cut to final delivery, Premiere handles the full timeline.'],
        ar: { lines: ['برنامج المونتاج الأساسي — كل مشروع بيتقص ويتجمع ويتصدّر من هنا.',
                      'من أول قص لآخر تسليم، بريمير بيتحكم في التايم لاين كلها.'] } },
      { id: 'after', mark: 'Ae', label: 'After Effects', icon: 'img/icons/aftereffects.png', color: '#c9a6ff', bg: '#2a0b52',
        lines: ['Motion graphics, titles, compositing — the visual effects layer.',
                'Lower thirds, transitions, screen replacements and anything that moves.'],
        ar: { lines: ['موشن جرافيكس، تايتلات، تركيب — طبقة المؤثرات البصرية.',
                      'الكتابة المتحركة، الانتقالات، تبديل الشاشات وأي حاجة بتتحرك.'] } },
      { id: 'capcut', mark: 'Cc', label: 'CapCut', icon: 'img/icons/capcut.png', color: '#ffffff', bg: '#111318',
        lines: ['Quick vertical edits for reels and stories — same-day turnaround.',
                'Social-first editing: captions, trending cuts, optimised for mobile.'],
        ar: { lines: ['مونتاج عمودي سريع للريلز والستوريز — تسليم نفس اليوم.',
                      'مونتاج للسوشيال: كابشنز، قصات ترند، متظبط للموبايل.'] } }
    ],
    ar: {
      brand: 'SHAHIN VISUALS',
      introName: 'عمر شاهين',
      note: 'محتوى مبدئي',
      reelTitle: 'دقيقة واحدة، كل حاجة مرة واحدة.',
      reelText: 'الشوريل بيعدّي على شغل سنة: إعلانات، كامبينات، وكام حاجة طويلة. الصوت شغال.',
      aboutTitle: 'المونتاج على الإيقاع، والتلوين على المزاج.',
      aboutText: 'بمنتج فيديو للبراندات وصنّاع المحتوى والأفلام المستقلة: إعلانات، كامبينات سوشيال، وحاجات وثائقية طويلة. كل شغل بيبدأ من الحكاية: بتقول إيه، ولمين، وهتتشاف فين. وبعدين الإيقاع، وبعدين التلوين، عشان الصورة والصوت يوصلوا مع بعض مش يتنافسوا.',
      introRole: 'منتج فيديوهات',
      introTag: 'شورت فورم، لونج فورم، تلوين، وصوت',
      introLine: 'بمنتج إعلانات وكامبينات وحاجات وثائقية للبراندات وصنّاع المحتوى، وبعمل المونتاج والتلوين والصوت بنفسي.',
      contactTitle: 'عندك فوتاج محتاج مونتاج؟',
      contactLine: 'متاح لشغل فريلانس.',
      skills: ['شورت فورم', 'لونج فورم', 'تلوين', 'تصميم صوت']
    }
  },
  items: [
    { id: 'p1', category: 'short', created: '2026-12-05', label: 'Short form', title: 'SAMPLE PROJECT / ONE', subtitle: 'One line about the edit goes here.', image: 'img/card-01.jpg', video: '', duration: '0:45', published: true, ar: { label: 'شورت فورم', title: 'مشروع تجريبي / واحد', subtitle: 'سطر واحد عن المونتاج هنا.' } },
    { id: 'p2', category: 'long', created: '2026-12-04', label: 'Long form', title: 'SAMPLE PROJECT / TWO', subtitle: 'One line about the edit goes here.', image: 'img/card-02.jpg', video: '', duration: '1:20', published: true, ar: { label: 'لونج فورم', title: 'مشروع تجريبي / اتنين', subtitle: 'سطر واحد عن المونتاج هنا.' } },
    { id: 'p3', category: 'colour', created: '2026-12-03', label: 'Colour grade', title: 'SAMPLE PROJECT / THREE', subtitle: 'One line about the edit goes here.', image: 'img/card-03.jpg', video: '', duration: '2:10', published: true, ar: { label: 'تلوين', title: 'مشروع تجريبي / تلاتة', subtitle: 'سطر واحد عن المونتاج هنا.' } },
    { id: 'p4', category: 'sound', created: '2026-12-02', label: 'Sound design', title: 'SAMPLE PROJECT / FOUR', subtitle: 'One line about the edit goes here.', image: 'img/card-04.jpg', video: '', duration: '0:30', published: true, ar: { label: 'تصميم صوت', title: 'مشروع تجريبي / أربعة', subtitle: 'سطر واحد عن المونتاج هنا.' } },
    { id: 'p5', category: 'ads', created: '2026-12-01', label: 'Ad campaign', title: 'SAMPLE PROJECT / FIVE', subtitle: 'One line about the edit goes here.', image: 'img/card-05.jpg', video: '', duration: '3:05', published: true, ar: { label: 'إعلان', title: 'مشروع تجريبي / خمسة', subtitle: 'سطر واحد عن المونتاج هنا.' } }
  ]
};
/* ========================================================================== */

const UI = {
  en: { work: 'Selected work', about: 'About', contact: 'Contact', cta: 'Get in touch', lang: 'العربية' },
  ar: { work: 'أعمال مختارة', about: 'عني', contact: 'تواصل', cta: 'تواصل معايا', lang: 'English' }
};

(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  /* every page sits in its own folder now, so a stored path like img/work-01.jpg is resolved
     against the site root (where this script lives) instead of the page that shows it */
  const SITE_ROOT = (() => {
    const src = document.currentScript && document.currentScript.src;
    return src ? new URL('.', src).href : location.href.replace(/[^/]*$/, '');
  })();
  const asset = p => {
    const v = String(p || '');
    if (!v || /^(https?:|data:|blob:|mailto:|#)/i.test(v)) return v;
    return new URL(v.replace(/^\.?\//, ''), SITE_ROOT).href;
  };

  const state = { active: 0, pos: 0, items: [], cards: [], bgIdx: 0, timer: null, lang: 'en' };

  try { state.lang = localStorage.getItem('pf_lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
  const isAr = () => state.lang === 'ar';
  const S = k => { const a = DATA.settings.ar || {}; return isAr() && a[k] != null && a[k] !== '' ? a[k] : DATA.settings[k]; };
  const IT = (it, k) => { const a = it.ar || {}; return isAr() && a[k] != null && a[k] !== '' ? a[k] : it[k]; };
  const U = k => UI[isAr() ? 'ar' : 'en'][k];

  /* One place that decides what a pasted video link is.
     embed = plays in the page with the provider's own player (YouTube, Vimeo, Facebook,
     Instagram, TikTok), file = a direct video file, needs-resolve = a share link that has to
     be followed to its real video first, other = a page that cannot play here, bad = not a URL.
     Only embed and file ever get a play button. */
  const enc = u => encodeURIComponent(u);
  /* he may paste the platform's own embed code instead of a bare link. The iframe's src (or the
     permalink inside a blockquote embed) is what plays; the snippet's own width, height and allow
     attributes are dropped, because the page sizes the player to the clip and sets its own
     permissions. */
  function embedSrc(t) {
    if (!/<(iframe|blockquote)\b/i.test(t)) return '';
    const src = t.match(/<iframe[^>]+src\s*=\s*["']([^"']+)["']/i);
    if (src) return src[1].replace(/&amp;/g, '&').trim();
    const perm = t.match(/data-instgrm-permalink\s*=\s*["']([^"']+)["']/i) || t.match(/<blockquote[^>]+cite\s*=\s*["']([^"']+)["']/i);
    return perm ? perm[1].replace(/&amp;/g, '&').trim() : '';
  }
  function parseVideo(u) {
    let t = String(u == null ? '' : u).trim();
    if (!t) return null;
    const fromEmbed = embedSrc(t);
    if (fromEmbed) t = fromEmbed;
    const yt = t.match(/(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{6,})/);
    if (yt) return { kind: 'embed', type: 'iframe', provider: 'youtube', name: 'YouTube', nameAr: 'يوتيوب',
      src: 'https://www.youtube.com/embed/' + yt[1] + '?autoplay=1&rel=0', thumb: 'https://i.ytimg.com/vi/' + yt[1] + '/maxresdefault.jpg' };
    const vm = t.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { kind: 'embed', type: 'iframe', provider: 'vimeo', name: 'Vimeo', nameAr: 'فيميو', src: 'https://player.vimeo.com/video/' + vm[1] + '?autoplay=1' };
    /* an uploaded file lives on Drive: the video url has no extension, so it is matched here
       before the extension rule and played from the download endpoint that actually serves bytes */
    const dr = t.match(/drive\.google\.com\/(?:uc\?[^#]*id=|file\/d\/|open\?id=)([\w-]{10,})/);
    if (dr) return { kind: 'file', type: 'video', provider: 'file', name: 'MP4', nameAr: 'MP4', src: 'https://drive.google.com/uc?export=download&id=' + dr[1] };
    if (/\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i.test(t)) return { kind: 'file', type: 'video', provider: 'file', name: 'MP4', src: t };
    if (!/^https?:\/\//i.test(t)) return { kind: 'bad', provider: 'bad', name: '', src: t };
    /* facebook: any video url carries its numeric id, which is all the plugin needs */
    if (/facebook\.com|fb\.watch|fb\.me/i.test(t)) {
      const id = (t.match(/[?&]v=(\d{6,})/) || t.match(/\/(?:reel|videos?|watch)\/(?:[^/?#]*\/)?(\d{6,})/) || t.match(/\/(\d{10,})\/?(?:[?#]|$)/) || [])[1];
      if (id) return { kind: 'embed', type: 'iframe', provider: 'facebook', name: 'Facebook', nameAr: 'فيسبوك', ratio: 'video',
        src: 'https://www.facebook.com/plugins/video.php?href=' + enc('https://www.facebook.com/reel/' + id + '/') + '&show_text=false&autoplay=1&width=1280' };
      return { kind: 'needs-resolve', provider: 'facebook', name: 'Facebook', nameAr: 'فيسبوك', src: t };
    }
    /* instagram: /p/<code>/, /reel/<code>/ and /tv/<code>/ — embed with the platform's own script */
    const ig = t.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/i);
    if (ig) return { kind: 'embed', type: 'iframe', provider: 'instagram', name: 'Instagram', nameAr: 'إنستجرام', ratio: 'portrait',
      src: 'https://www.instagram.com/' + ig[1].toLowerCase() + '/' + ig[2] + '/embed/captioned/' };
    if (/instagram\.com|instagr\.am/i.test(t)) return { kind: 'needs-resolve', provider: 'instagram', name: 'Instagram', nameAr: 'إنستجرام', src: t };
    /* tiktok: /@user/video/<id> embeds directly */
    const tt = t.match(/tiktok\.com\/(?:@[\w.]+\/video\/|v\/)(\d{6,})/i);
    if (tt) return { kind: 'embed', type: 'iframe', provider: 'tiktok', name: 'TikTok', nameAr: 'تيك توك', ratio: 'portrait',
      src: 'https://www.tiktok.com/embed/v2/' + tt[1] };
    if (/tiktok\.com/i.test(t)) return { kind: 'needs-resolve', provider: 'tiktok', name: 'TikTok', nameAr: 'تيك توك', src: t };
    let host = ''; try { host = new URL(t).hostname.replace(/^www\./, ''); } catch (e) {}
    return { kind: 'other', provider: 'web', name: host, nameAr: host, host, src: t };
  }
  const plays = v => !!v && (v.kind === 'embed' || v.kind === 'file');
  /* the provider's name in the language on screen */
  const pname = v => (isAr() && v && v.nameAr) ? v.nameAr : (v ? v.name : '');
  /* old name, still used where only a real player makes sense */
  const videoSrc = u => { const v = parseVideo(u); return plays(v) ? v : null; };
  /* a YouTube poster at full size does not exist for every video: fall back to the small 16:9 one */
  const THUMB_FALLBACK = ' onerror="this.onerror=null;this.src=this.src.replace(\'maxresdefault\',\'mqdefault\')"';
  /* a poster for the card, always something: his image, else the video's own thumbnail,
     else the placeholder still, so a card is never an empty frame */
  /* an item can carry its own ratio ("16:9", "9:16", "1:1"); nothing depends on it, but when the
     panel knows the shape it saves the page from guessing */
  function ratioOf(it) {
    const r = String((it && it.ratio) || '');
    const m = r.match(/^(\d+(?:\.\d+)?)\s*[:x\/]\s*(\d+(?:\.\d+)?)$/);
    if (m) { const a = Number(m[1]), b = Number(m[2]); if (a > 0 && b > 0) return a / b; }
    if (/^\d+(\.\d+)?$/.test(r) && Number(r) > 0) return Number(r);
    return 0;
  }
  /* a duration can arrive as "0:30", "30", "1:20:05" or, from a spreadsheet cell, as a whole
     date ("1899-12-29T22:39:51.000Z"). Nothing but a clean m:ss ever reaches the page. */
  function durText(v) {
    if (v == null || v === '') return '';
    const raw = String(v).trim();
    if (!raw) return '';
    const fmt = t => {
      t = Math.max(0, Math.round(t));
      const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), sec = t % 60;
      const pad = n => (n < 10 ? '0' : '') + n;
      return h > 0 ? h + ':' + pad(m) + ':' + pad(sec) : m + ':' + pad(sec);
    };
    /* nothing on this site is longer than a few hours: a value that big is a clock time that got
       into the duration column, so it prints as nothing rather than as a fake length */
    /* a portfolio edit runs seconds to minutes. A value at or over an hour is a unit mistake far
       more often than a real length (2:10 typed in a time cell reads back as 2:10:00), so it is
       refused and the card shows no duration rather than a wrong one. */
    const tooLong = t => !(t > 0) || t >= 3600;
    const iso = raw.match(/^(\d{4})-\d{2}-\d{2}[T ](\d{2}):(\d{2}):(\d{2})/);
    /* 1899 is the spreadsheet's own zero date, so that is a duration cell. Any other year is a
       real timestamp and is never printed as a length. */
    if (iso) { if (Number(iso[1]) > 1900) return ''; const t = +iso[2] * 3600 + +iso[3] * 60 + +iso[4]; return tooLong(t) ? '' : fmt(t); }
    const colon = raw.match(/^(\d{1,3}):(\d{1,2})(?::(\d{1,2}))?$/);
    if (colon) {
      const a = +colon[1], b = +colon[2], c = colon[3] != null ? +colon[3] : null;
      const t = c != null ? a * 3600 + b * 60 + c : a * 60 + b;
      return tooLong(t) ? '' : fmt(t);
    }
    const num = raw.match(/^(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds)?$/i);
    if (num) {
      let n = +num[1];
      /* a fraction below 1 is a spreadsheet day fraction: 0.03125 is 0:45 */
      if (n > 0 && n < 1 && raw.indexOf('.') > -1) n = n * 86400;
      return tooLong(n) ? '' : fmt(n);
    }
    /* anything else is not a length this site can vouch for, so the card shows no duration */
    return '';
  }
  const nShort = n => {
    const v = Number(n || 0);
    if (!(v > 0)) return '';
    if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return String(v);
  };
  /* views, likes and comments under the card, only the numbers that exist */
  function reachRow(it) {
    const s = (it && it.stats) || {};
    const parts = [];
    const I = {
      eye: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/></svg>',
      heart: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 21s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12C19.5 16.4 12 21 12 21z"/></svg>',
      bubble: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1z"/></svg>'
    };
    if (nShort(s.views)) parts.push('<span title="' + esc(isAr() ? 'مشاهدات' : 'Views') + '">' + I.eye + nShort(s.views) + '</span>');
    if (nShort(s.likes)) parts.push('<span title="' + esc(isAr() ? 'لايكات' : 'Likes') + '">' + I.heart + nShort(s.likes) + '</span>');
    if (nShort(s.comments)) parts.push('<span title="' + esc(isAr() ? 'تعليقات' : 'Comments') + '">' + I.bubble + nShort(s.comments) + '</span>');
    return parts.length ? '<span class="creach">' + parts.join('') + '</span>' : '';
  }
  /* a work with no poster at all still gets a designed tile of its own: its initials, the provider
     it plays on, and the site's accent. Never a blank rectangle, and never another item's still. */
  function fallbackPoster(it) {
    const raw = String(IT(it, 'title') || '').trim();
    const v = parseVideo(it && it.video);
    const prov = (pname(v) || '').toUpperCase();
    /* the tile carries the work's own name, so a card with no still yet still says what it is */
    const words = raw.split(/[\s/·|]+/).filter(Boolean);
    const initials = words.slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase() || 'SV';
    const line1 = raw.length > 26 ? raw.slice(0, 25).trim() + '…' : raw;
    const accent = String((DATA.settings && DATA.settings.accent) || '#fe502d');
    const family = isAr() ? 'Cairo,Tahoma,Arial,sans-serif' : 'Poppins,Segoe UI,Arial,sans-serif';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 1000">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1f27"/><stop offset="1" stop-color="#0a0b0e"/></linearGradient></defs>' +
      '<rect width="720" height="1000" fill="url(#g)"/>' +
      '<circle cx="360" cy="360" r="140" fill="' + accent + '" opacity="0.14"/>' +
      '<circle cx="360" cy="360" r="140" fill="none" stroke="' + accent + '" stroke-opacity="0.4" stroke-width="2"/>' +
      '<text x="360" y="405" text-anchor="middle" font-family="' + family + '" font-size="112" font-weight="600" fill="#f6f2ec" fill-opacity="0.92">' + esc(initials) + '</text>' +
      (prov ? '<text x="360" y="590" text-anchor="middle" font-family="' + family + '" font-size="26" letter-spacing="7" fill="' + accent + '">' + esc(prov) + '</text>' : '') +
      (line1 ? '<text x="360" y="700" text-anchor="middle" font-family="' + family + '" font-size="34" fill="#e9e4dc" fill-opacity="0.82">' + esc(line1) + '</text>' : '') +
      '<text x="360" y="930" text-anchor="middle" font-family="' + family + '" font-size="22" letter-spacing="6" fill="#8b8880">' + esc(brandName()) + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function posterOf(it) {
    if (it && it.image) return it.image;
    if (it && it.id && takenStill.has(it.id)) return takenStill.get(it.id);
    const v = parseVideo(it && it.video);
    const fr = v && v.kind === 'file' ? frameCache.get(v.src) : '';
    if (fr) return fr;
    if (v && v.thumb) return v.thumb;
    /* a video we cannot get a still for gets a designed tile of its own, never a blank frame */
    if (v && plays(v)) return fallbackPoster(it);
    const i = Math.max(0, state.items.findIndex(x => x && it && x.id === it.id));
    return 'img/work-0' + ((i % 5) + 1) + '.jpg';
  }
  /* a still taken out of a direct video file, so a card whose video is an mp4 shows a real frame
     of that video instead of a placeholder. the editor uploads this poster when he saves, so a
     visitor normally never needs to do this; it is the fallback for items saved without one. */
  const frameCache = new Map(), frameTry = new Set();
  function grabFrame(url, done) {
    if (!url || frameCache.has(url) || frameTry.has(url)) return;
    frameTry.add(url);
    const v = document.createElement('video');
    v.crossOrigin = 'anonymous'; v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('aria-hidden', 'true');
    v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';
    document.body.appendChild(v);
    let over = false;
    const stop = ok => {
      if (over) return; over = true;
      clearTimeout(timer);
      try { v.removeAttribute('src'); v.load(); v.remove(); } catch (e) {}
      if (ok && done) done();
    };
    const timer = setTimeout(() => stop(false), 12000);
    v.addEventListener('error', () => stop(false));
    v.addEventListener('loadeddata', () => {
      try { v.currentTime = Math.min(1, (v.duration || 2) / 3); } catch (e) { stop(false); }
    });
    v.addEventListener('seeked', () => {
      if (over) return;
      try {
        const c = document.createElement('canvas');
        const k = Math.min(1, 1280 / Math.max(v.videoWidth || 1, v.videoHeight || 1));
        c.width = Math.max(2, Math.round((v.videoWidth || 16) * k));
        c.height = Math.max(2, Math.round((v.videoHeight || 9) * k));
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        frameCache.set(url, c.toDataURL('image/jpeg', .82));
        stop(true);
      } catch (e) { stop(false); }   /* the host did not allow reading its pixels */
    });
    v.src = url;
  }
  /* a still taken from the item's own video, so a card whose item has no poster still shows a
     picture instead of an empty tile. Kept per item and used by every copy of its card. */
  const takenStill = new Map();
  function stillFrom(node, it) {
    if (!it || !it.id || takenStill.has(it.id) || !node) return;
    try {
      const w = node.videoWidth, h = node.videoHeight;
      if (!w || !h) return;
      const k = Math.min(1, 900 / Math.max(w, h));
      const c = document.createElement('canvas');
      c.width = Math.max(2, Math.round(w * k)); c.height = Math.max(2, Math.round(h * k));
      c.getContext('2d').drawImage(node, 0, 0, c.width, c.height);
      takenStill.set(it.id, c.toDataURL('image/jpeg', .82));
      paintPosters();
    } catch (e) {}
  }
  /* put an image on a card that was built without one */
  function ensureImg(card) {
    if (!card) return null;
    let img = card.querySelector('img');
    if (img) return img;
    const holder = card.querySelector('.thumb') || card;
    img = document.createElement('img');
    img.alt = ''; img.decoding = 'async'; img.loading = 'eager';
    const nf = holder.querySelector('.nofr'); if (nf) nf.remove();
    holder.insertBefore(img, holder.firstChild);
    return img;
  }
  /* swap the poster on every card already on the page, without rebuilding the fan */
  function paintPosters() {
    const list = hp();
    document.querySelectorAll('#fan .card').forEach(c => {
      const it = list[(+c.dataset.i) % list.length]; if (!it) return;
      let p = posterOf(it); if (!p) return;
      const img = ensureImg(c); if (!img) return;
      const small = p.match(/work-0(\d)\.jpg$/);
      if (small) p = p.replace(/work-0(\d)\.jpg$/, 'card-0$1.jpg');
      if (img.getAttribute('src') !== p) img.src = p;
    });
    document.querySelectorAll('#grid .wcard').forEach(b => {
      const it = state.items.find(x => x && x.id === b.dataset.id); if (!it) return;
      const p = posterOf(it); if (!p) return;
      const img = ensureImg(b); if (!img) return;
      if (img.getAttribute('src') !== p) img.src = p;
    });
    const cur = list[state.active];
    if (cur) setBg(cur);
  }
  function warmFrames() {
    pub().forEach(it => {
      if (!it || it.image) return;
      const v = parseVideo(it.video);
      if (!v || v.kind !== 'file') return;
      /* only a file on this same origin can be read back here; anything else was already given a
         poster by the panel when it was saved, and asking again would only put a CORS error in
         the console for a visitor who cannot see one */
      let same = false;
      try { same = new URL(v.src, location.href).origin === location.origin; } catch (e) { same = false; }
      if (!same) return;
      grabFrame(v.src, paintPosters);
    });
  }
  const pub = () => state.items.filter(i => i.published !== false);
  /* ---------- categories ---------- */
  const cats = () => (DATA.settings.categories || []).filter(c => c && c.id);
  const catName = c => (isAr() && c.nameAr) ? c.nameAr : (c.name || '');
  function catInUse(id) { return pub().some(i => (i.category || '') === id); }
  /* the category chips are drawn by gallery.js, together with the search box and the density switch */
  function renderChips() { renderGrid(); }
  /* the line under the dots counts the same items the fan and the dots use.
     {n} is the number; the old fixed "5 sample items" wording is treated as a template too. */
  const arDigits = t => String(t).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
  function noteText() {
    const t = String(S('note') || '').trim();
    /* the old seed wrote the person's name into this line, so the stored copy is mapped too */
    const brand = brandName();
    const fix = x => String(x).replace(/omar\s+shaheen/ig, brand).replace(/شاهين\s+فيجوالز/g, brand).replace(/عمر\s+شاهين/g, isAr() ? 'عمر شاهين' : 'OMAR SHAHEEN');
    /* a line he wrote himself is shown as he wrote it, with only the old name corrected */
    const def = !t || /^placeholder content/i.test(t) || /^sample content\b/i.test(t) ||
                /^محتوى مبدئي\s*[—–-]/.test(t) || /^محتوى مبدئي\s*$/.test(t);
    if (!def) return fix(t);
    return [isAr() ? 'محتوى مبدئي' : 'Sample content', String(new Date().getFullYear()), brand].filter(Boolean).join(' · ');
  }
  /* the hero carousel has its own ordered list, separate from the full grid */
  /* the slider fills itself: five slots, newest upload first. A pinned item keeps its slot and is
     never pushed out by a newer upload; the rest of the slots go to the newest unpinned work. */
  const HERO_N = 5;
  /* the slider shows vertical work only: a 9:16 cut gets a tall card, a horizontal cut stays in
     the gallery. The shape comes from the item's stored ratio, or from its poster once it loads. */
  const ratioCache = new Map();
  function isPortrait(it) {
    const r = ratioOf(it) || ratioCache.get(posterOf(it)) || 0;
    if (!r) return true;      /* not known yet: it is judged again as soon as the still loads */
    return r < 1;
  }
  function preloadRatios() {
    const items = pub();
    const batch = items.slice(0, HERO_N * 3);
    batch.forEach(it => {
      const p = posterOf(it);
      if (!p || ratioCache.has(p)) return;
      const im = new Image();
      im.onload = () => {
        if (!im.naturalWidth || !im.naturalHeight) return;
        const before = heroList().map(x => x.id).join(',');
        ratioCache.set(p, im.naturalWidth / im.naturalHeight);
        if (heroList().map(x => x.id).join(',') !== before) renderAll();
      };
      im.src = p;
    });
  }
  function heroList() {
    const all = pub();
    const keyed = all.map((it, i) => {
      const t = it.created ? Date.parse(it.created) : NaN;
      return { it, t: isNaN(t) ? 0 : t, i, portrait: isPortrait(it) };
    });
    const anyTime = keyed.some(k => k.t > 0);
    const byNew = (a, b) => anyTime ? ((b.t - a.t) || (b.i - a.i)) : (b.i - a.i);
    keyed.sort(byNew);
    /* five slots, newest first. A vertical cut fills a slot before a horizontal one, but a new
       upload is never left out of the slider: the newest horizontal work takes the free slots and
       is cropped into the tall card. */
    const pick = (pool, n) => pool.slice(0, n);
    const pinned = keyed.filter(k => k.it.pinned).slice(0, HERO_N);
    const free = HERO_N - pinned.length;
    const rest = keyed.filter(k => !k.it.pinned);
    const chosen = pick(rest.filter(k => k.portrait), free);
    if (chosen.length < free) {
      chosen.push.apply(chosen, pick(rest.filter(k => !k.portrait), free - chosen.length));
    }
    return pinned.concat(chosen).sort(byNew).map(k => k.it);
  }
  const hp = () => heroList();

  function applyContent(c) {
    if (!c) return;
    if (c.settings) Object.keys(c.settings).forEach(k => {
      if (c.settings[k] == null || c.settings[k] === '') return;
      /* the Arabic block is merged, not replaced: a backend that only stores English must not
         leave the Arabic page with English headings */
      if (k === 'ar' && typeof c.settings.ar === 'object') {
        /* an "Arabic" value that is exactly the English one carries no translation: the panel
           copies a field when only the English side is edited, and the built-in Arabic wording is
           better than English words on the Arabic page. The brand is the exception: it is the
           same wordmark in both languages by design. */
        const en = DATA.settings || {};
        const merged = Object.assign({}, DATA.settings.ar || {});
        Object.keys(c.settings.ar).forEach(ak => {
          const v = c.settings.ar[ak];
          if (v == null || v === '') return;
          if (ak !== 'brand' && typeof v === 'string' && String(en[ak] == null ? '' : en[ak]).trim() === v.trim()) return;
          merged[ak] = v;
        });
        DATA.settings.ar = merged;
        return;
      }
      DATA.settings[k] = c.settings[k];
    });
    if (Array.isArray(c.items) && c.items.length) state.items = c.items;
  }

  /* ---------- the tools floating around the photo ---------- */
  function introIcons() {
    const list = DATA.settings.introIcons;
    return Array.isArray(list) ? list.filter(x => x && (x.mark || x.label)) : [];
  }
  function renderIntroIcons() {
    const box = $('introicons'); if (!box) return;
    const list = introIcons();
    box.innerHTML = list.map((ic, i) =>
      '<button class="ico ico-' + i + '" type="button" data-i="' + i + '" aria-describedby="icotip-' + i + '">' +
        '<span class="icoface" style="--c:' + esc(ic.color || '#9a9aff') + ';--b:' + esc(ic.bg || '#0a0a5b') + '">' +
          (ic.icon ? '<img src="' + esc(ic.icon) + '" alt="" width="66" height="66" loading="eager" decoding="async">' : esc(ic.mark || '')) +
        '</span>' +
        '<span class="icotip" id="icotip-' + i + '" role="tooltip" hidden></span>' +
      '</button>').join('');
    box.querySelectorAll('.ico').forEach(b => {
      const ic = list[+b.dataset.i]; if (!ic) return;
      const tip = b.querySelector('.icotip');
      const lines = () => {
        const ar = ic.ar && Array.isArray(ic.ar.lines) ? ic.ar.lines.filter(Boolean) : [];
        const en = Array.isArray(ic.lines) ? ic.lines.filter(Boolean) : [];
        return (isAr() && ar.length) ? ar : en;
      };
      /* the pill opens on the side the icon sits on, so the sentence never crosses the photo.
         It is placed in pixels from the icon's own spot, so the icon does not jump when the
         pill appears, and the sentence types itself in. */
      const face = b.querySelector('.icoface');
      const place = (side, fr, wr) => {
        if (!fr || !wr) return;
        const pad = parseFloat(getComputedStyle(b).paddingLeft) || 8;
        /* the pill hangs off the edge nearest its icon, so the icon never shifts when it opens */
        const roomL = fr.left - wr.left - 8, roomR = wr.right - fr.right - 8;
        const room = Math.round(side === 'right' ? roomR : roomL);
        if (side === 'right') {
          b.style.left = Math.round(fr.left - wr.left - pad) + 'px';
          b.style.right = 'auto';
        } else {
          b.style.right = Math.round(wr.right - fr.right - pad) + 'px';
          b.style.left = 'auto';
        }
        b.style.maxWidth = Math.max(96, Math.min(room, 360)) + 'px';
        b.style.top = Math.round(fr.top - wr.top - (b.offsetHeight - face.offsetHeight) / 2) + 'px';
        b.style.bottom = 'auto';
      };
      const show = () => {
        const l = lines(); if (!l.length) return;
        const sentence = l[Math.floor(Math.random() * l.length)];
        const wrap = $('introicons');
        /* the icon's spot is read before the pill opens: opening it moves the face inside the pill */
        const fr = face.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
        /* the pill opens away from the person in the middle of the photo. When that side has no
           room left, as on a phone, it takes the other side. The icon itself never moves. */
        const mid = wr.left + wr.width / 2;
        const roomL = fr.left - wr.left - 8, roomR = wr.right - fr.right - 8;
        let side = (fr.left + fr.width / 2) < mid ? 'left' : 'right';
        if ((side === 'left' ? roomL : roomR) < 160) side = side === 'left' ? 'right' : 'left';
        b.classList.add('open');
        b.classList.toggle('side-left', side === 'left');
        b.classList.toggle('side-right', side === 'right');
        b.setAttribute('aria-label', sentence);
        /* a fresh span each time, so the typing animation runs on every open */
        tip.innerHTML = '<span class="tw">' + esc(sentence) + '</span>';
        tip.hidden = false;
        place(side, fr, wr);
      };
      const hide = () => {
        tip.hidden = true;
        b.classList.remove('open', 'side-left', 'side-right');
        b.style.left = ''; b.style.right = ''; b.style.top = ''; b.style.bottom = '';
        b.removeAttribute('aria-label');
      };
      b.addEventListener('mouseenter', show);
      b.addEventListener('focus', show);
      b.addEventListener('mouseleave', hide);
      b.addEventListener('blur', hide);
      /* a tap on a phone opens it, and a second tap closes it */
      b.addEventListener('click', e => { e.preventDefault(); if (tip.hidden) show(); else hide(); });
    });
  }

  /* the site's own name. a stored value from the old seed still says OMAR SHAHEEN, which is the
     person, not the portfolio, so it is shown under the new name without him editing anything */
  function brandName() {
    /* the wordmark is SHAHIN VISUALS, in Latin letters, in both languages. A stored value that
       grew a tool suffix ("SHAHIN VISUALS . Ai") or still carries the old person's name is
       corrected here, once, for every place that prints the name. */
    const b = String(S('brand') || DATA.settings.brand || '').trim()
      .replace(/\s*[.·•|\-–—]\s*a\.?\s?i\.?\s*$/i, '')
      .replace(/\s*[.·•|\-–—]\s*$/, '')
      .trim();
    if (!b || /^omar shaheen$/i.test(b) || /^شاهين فيجوالز$/.test(b)) return 'SHAHIN VISUALS';
    return b;
  }
  function personName() {
    const n = String(S('introName') || DATA.settings.introName || '').trim();
    /* the hero holds his name, the wordmark holds the studio: a stored brand name in this slot
       is not a name, so it is replaced with his */
    if (!n || /^omar shaheen$/i.test(n) || /^شاهين فيجوالز$/.test(n) || n === brandName()) return isAr() ? 'عمر شاهين' : 'OMAR SHAHEEN';
    return n;
  }

  function renderChrome() {
    const s = DATA.settings;
    document.documentElement.style.setProperty('--o', s.accent || '#fe502d');
    $('brand').textContent = brandName();
    if ($('footname')) $('footname').textContent = brandName();
    if ($('note')) $('note').textContent = noteText();
    if ($('worktitle')) $('worktitle').textContent = U('work');
    if ($('aboutmore')) $('aboutmore').textContent = isAr() ? 'المزيد عني ←' : 'More about me →';
    const EY = { about: ['About', 'عني'], contact: ['Contact', 'تواصل'] };
    document.querySelectorAll('.eyebrow[data-k]').forEach(el => {
      const pair = EY[el.dataset.k]; if (pair) el.textContent = isAr() ? pair[1] : pair[0];
    });
    renderIntroIcons();
    if ($('introname')) $('introname').textContent = personName();
    if ($('introrole')) $('introrole').textContent = S('introRole') || (isAr() ? 'منتج فيديوهات' : 'Video producer');
    if ($('introtag')) $('introtag').textContent = S('introTag') || (isAr() ? 'شورت فورم، لونج فورم، تلوين، وصوت' : '');
    if ($('introline')) $('introline').textContent = S('introLine') || (isAr() ? 'بمنتج إعلانات وكامبينات وحاجات وثائقية للبراندات وصنّاع المحتوى، وبعمل المونتاج والتلوين والصوت بنفسي.' : '');
    if ($('introcta')) $('introcta').textContent = isAr() ? 'شوف الشغل' : 'See the work';
    if ($('introphotowrap')) {
      const ph = s.introPhoto || '';
      $('introphotowrap').hidden = !ph;
      if (ph) { $('introphoto').src = asset(ph); $('introphoto').alt = personName(); }
    }
    /* the line under the work heading was removed from the pages, so nothing writes one any more */
    if ($('abouttitle')) $('abouttitle').textContent = S('aboutTitle') || '';
    if ($('abouttext')) $('abouttext').textContent = S('aboutText') || '';
    $('contacttitle').textContent = S('contactTitle') || '';
    $('contactline').textContent = S('contactLine') || '';
    /* a seed address is not his inbox: printing it invites mail that goes nowhere */
    const mail = String(s.email || '').trim();
    const seed = !mail || /@example\.(com|org|net)$/i.test(mail) || /^(hello|info|your)@/i.test(mail) && /example/i.test(mail);
    if ($('mail')) {
      $('mail').hidden = seed;
      $('mail').textContent = seed ? '' : mail;
      $('mail').href = seed ? '#' : 'mailto:' + mail;
      $('mail').setAttribute('aria-hidden', seed ? 'true' : 'false');
    }
    if ($('contactline')) $('contactline').textContent = S('contactLine') || '';
    const skills = (isAr() && (s.ar || {}).skills && (s.ar.skills || []).length) ? s.ar.skills : (s.skills || []);
    if ($('skills')) $('skills').innerHTML = skills.map(k => '<li>' + esc(k) + '</li>').join('');
    /* a link with no address behind it is a dead link on a live site, so it stays out */
    $('social').innerHTML = (s.social || []).filter(x => x && x.label && x.href && x.href !== '#').map(x =>
      '<li><a href="' + esc(x.href || '#') + '"' + (x.href && x.href !== '#' ? ' target="_blank" rel="noopener"' : '') + '>' + esc(x.label) + '</a></li>').join('');
    if ($('footyear')) $('footyear').textContent = new Date().getFullYear();
    if ($('credit')) $('credit').textContent = (window.SITE_CREDIT || {})[isAr() ? 'ar' : 'en'] || '';
    document.title = brandName() + (isAr() ? ' — منتج فيديوهات' : ' — video producer');
    if ($('navwork')) $('navwork').textContent = isAr() ? 'الرئيسية' : 'Home';
    if ($('navgallery')) $('navgallery').textContent = isAr() ? 'المعرض' : 'Gallery';
    $('navabout').textContent = U('about');
    if ($('navcontact')) $('navcontact').textContent = U('contact');
    $('cta').textContent = U('cta');
    $('langbtn').textContent = U('lang');
    /* the button says "English" on the Arabic page: its own language is the other one */
    $('langbtn').setAttribute('lang', isAr() ? 'en' : 'ar');
    /* the enlarged view's close button has no text, so its label is the only thing a reader gets */
    if ($('lbclose')) $('lbclose').setAttribute('aria-label', isAr() ? 'اقفل' : 'Close');
    document.documentElement.lang = isAr() ? 'ar' : 'en';
    document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
  }

  /* ---------- hero fan ---------- */
  /* the fan: big cards, tight overlap, a real tilt. x = offset in card widths, s = scale, r = degrees */
  const X = [0, .70, 1.26, 1.76, 2.20, 2.60], S_ = [1, .90, .80, .72, .65, .59], R = [0, 4.6, 9.2, 13.2, 16.6, 19.4];
  const MX = [0, .52, .94, 1.3], MS = [1, .86, .72, .6], MR = [0, 5.5, 10.5, 14];
  const at = (arr, i) => (arr[i] === undefined ? arr[arr.length - 1] : arr[i]);

  function buildFan() {
    const fan = $('fan'); fan.innerHTML = ''; state.cards = []; state.vidKey = '';
    const list = hp(); const n = list.length;
    if (!n) return;
    /* two copies of the whole list, so the fan can slide either way through a full loop.
       layout() must use exactly this number, or the centre card stops matching the copy. */
    state.fanN = n;
    state.pos = ((state.active % n) + n) % n;
    for (let k = 0; k < 2; k++) {
      for (let i = 0; i < n; i++) {
        const it = list[i % n];
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.i = i; card.dataset.k = k;
        let poster = posterOf(it);
        const small = poster.match(/work-0(\d)\.jpg$/);
        if (small) poster = poster.replace(/work-0(\d)\.jpg$/, 'card-0$1.jpg');
        const pv = parseVideo(it.video);
        /* the designed tile always sits under the still: while a poster is still coming over the
           network, or if it never arrives, the card shows the work's name instead of black */
        card.style.backgroundImage = 'url("' + fallbackPoster(it) + '")';
        card.style.backgroundSize = 'cover';
        card.style.backgroundPosition = 'center';
        card.innerHTML = (poster
            ? '<img alt="' + esc(IT(it, 'title')) + '" loading="lazy" decoding="async" width="520" height="924" src="' + esc(asset(poster)) + '"' + THUMB_FALLBACK +
              ' onerror="this.style.display=\'none\'">'
            : '<span class="nofr" aria-hidden="true">' + PLAY + '</span>') +
          (plays(pv) ? '<span class="playbadge" aria-hidden="true">' + PLAY + '</span>' : '') +
          reachRow(it) +
          /* a click catcher above the player: an iframe swallows clicks, so the card would never
             hear one once it is playing. Instagram and TikTok keep their own controls instead. */
          (pv && (pv.provider === 'instagram' || pv.provider === 'tiktok') ? '' : '<span class="hit" aria-hidden="true"></span>');
        card.style.aspectRatio = '0.5625';
        /* Instagram and TikTok cannot autoplay in a card, and their players stay black until they
           finish loading, which left the middle card an empty frame. The card keeps its poster and
           the play badge; their own player opens on click, in the lightbox. */
        if (pv && (pv.provider === 'instagram' || pv.provider === 'tiktok')) card.classList.add('embedcard');
        /* a click on a card in the slider opens it large, the same way a gallery card does */
        card.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (plays(parseVideo(it.video))) openItem(it);
        });
        card.addEventListener('keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          if (!card.classList.contains('center')) return;
          e.preventDefault();
          if (plays(parseVideo(it.video))) openItem(it);
        });
        fan.appendChild(card); state.cards.push(card);
      }
    }
    layout();
  }

  function layout() {
    const n = state.fanN || hp().length; if (!n) return;
    const mob = innerWidth <= 720;
    const c0 = document.querySelector('.card');
    const cw = (c0 || {}).offsetWidth || 220;
    /* the real height of a card, so a tall card is placed as tall as it is drawn */
    const cardAspect = (c0 && c0.offsetWidth) ? (c0.offsetHeight / c0.offsetWidth) : 1.7778;
    const fanEl = $('fan'), fw = (fanEl && fanEl.offsetWidth) || innerWidth;
    const fits = d => {
      const w = cw * S_[d], h = w * cardAspect, r = R[d] * Math.PI / 180;
      return (w * Math.cos(r) + h * Math.sin(r)) / 2 + X[d] * cw <= fw / 2 - 8;
    };
    const maxD = mob ? 1 : (fits(2) ? 2 : 1);
    state.cards.forEach(c => {
      const i = +c.dataset.i, k = +c.dataset.k;
      /* distance from the centre, taken from a running position so a card keeps sliding the same
         way instead of jumping between its two copies when the list wraps */
      let d = ((i + k * n - state.pos) % (2 * n) + 2 * n) % (2 * n);
      if (d >= n) d -= 2 * n;
      const a = Math.min(Math.abs(d), 5), sg = d < 0 ? -1 : 1;
      const xs = mob ? MX : X, ss = mob ? MS : S_, rs = mob ? MR : R;
      c._d = d;
      c.style.transform = 'translate(-50%,-50%) translateX(' + (at(xs, a) * cw * sg).toFixed(1) + 'px) rotate(' + at(rs, a) * sg + 'deg) scale(' + at(ss, a) + ')';
      c.style.opacity = Math.abs(d) <= maxD ? '1' : '0';
      c.style.zIndex = String(20 - Math.abs(d));
      c.classList.toggle('center', d === 0);
      /* only the card in the middle is a control: it opens the player */
      const isC = d === 0;
      c.tabIndex = isC ? 0 : -1;
      c.setAttribute('role', isC ? 'button' : 'presentation');
      if (isC) c.setAttribute('aria-label', IT(hp()[state.active], 'title') || '');
      else c.removeAttribute('aria-label');
    });
    mountCenterVideo(hp()[state.active]);
  }

  /* the centre card plays its own video by itself. It asks for sound first; if the browser refuses
     an unmuted start, the same video starts muted so the picture still moves, and the first touch
     anywhere on the page turns the sound on and reloads a link player with sound. */
  let soundOn = false;
  function unlockSound() {
    if (soundOn) return;
    soundOn = true;
    document.querySelectorAll('.card video.cardvideo').forEach(v => { try { v.muted = false; } catch (e) {} v.play().catch(() => {}); });
    const c = document.querySelector('.card.center');
    const f = c && c.querySelector('iframe.cardvideo');
    if (!f) return;
    if (f.dataset.prov === 'facebook') {
      /* Facebook unmutes in place: reloading it with mute=0 would drop it back to the poster */
      try { f.contentWindow.postMessage(JSON.stringify({ method: 'unmute' }), '*'); } catch (e) {}
      return;
    }
    /* the other link players take their sound from the url, so the card is mounted again */
    state.vidKey = '';
    mountCenterVideo(hp()[state.active]);
  }
  document.addEventListener('pointerdown', unlockSound, { capture: true, once: true });
  document.addEventListener('keydown', unlockSound, { capture: true, once: true });
  document.addEventListener('touchstart', unlockSound, { capture: true, once: true, passive: true });

  function autoSrc(v, sound) {
    if (!v) return null;
    if (v.provider === 'youtube') {
      const id = (v.src.match(/embed\/([\w-]+)/) || [])[1];
      if (!id) return null;
      return 'https://www.youtube.com/embed/' + id + '?autoplay=1&mute=' + (sound ? '0' : '1') + '&loop=1&playlist=' + id +
        '&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3';
    }
    if (v.provider === 'vimeo') {
      const id = (v.src.match(/video\/(\d+)/) || [])[1];
      if (!id) return null;
      return 'https://player.vimeo.com/video/' + id + '?background=1&autoplay=1&muted=' + (sound ? '0' : '1') + '&loop=1&autopause=0';
    }
    if (v.provider === 'facebook') {
      /* Facebook's player only starts on its own muted, and it will not start unmuted even after a
         tap: it goes back to the poster. So it always mounts muted and is unmuted in place instead
         of being reloaded, which keeps the picture moving. */
      let s2 = v.src.replace(/[?&]mute=[01]/g, '');
      if (!/[?&]autoplay=1/.test(s2)) s2 += '&autoplay=1';
      s2 += '&mute=1';
      return s2;
    }
    if (v.provider === 'tiktok') {
      const id = (v.src.match(/embed\/v2\/(\d+)/) || v.src.match(/video\/(\d+)/) || [])[1];
      if (id) return 'https://www.tiktok.com/embed/v2/' + id + '?autoplay=1&mute=' + (sound ? '0' : '1');
    }
    return null;
  }
  /* a gallery card plays its own video while the pointer rests on it, and stops when it leaves.
     Touch has no hover, so there a tap plays the card in place and a second tap opens the player. */
  function cardPlay(box, it) {
    if (!box) return false;
    if (box.querySelector('.cardvideo')) return true;
    /* hovering a card is the visitor's own act, so it plays even when the system asks for reduced
       motion: that setting still stops anything the site starts on its own, like the hero. */
    const v = parseVideo(it && it.video);
    if (!plays(v)) return false;
    let node = null;
    if (v.type === 'video') {
      node = document.createElement('video');
      node.src = fileSrc(v); node.loop = true; node.autoplay = true; node.playsInline = true;
      node.setAttribute('playsinline', '');
      node.muted = !soundOn; if (!soundOn) node.setAttribute('muted', '');
      node.play().catch(() => { node.muted = true; node.setAttribute('muted', ''); node.play().catch(() => {}); });
    } else {
      const src = autoSrc(v, soundOn);
      if (!src) return false;
      node = document.createElement('iframe');
      node.src = src; node.setAttribute('scrolling', 'no'); node.setAttribute('tabindex', '-1');
      node.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    }
    node.className = 'cardvideo cardvideo-hover';
    node.setAttribute('aria-hidden', 'true');
    /* the poster stays visible until the player has a frame: a video that has not painted yet is
       black, and a black rectangle on hover is worse than a still */
    node.style.opacity = '0';
    node.style.transition = 'opacity .25s ease';
    const show = () => { node.style.opacity = '1'; };
    if (v.type === 'video') {
      /* a file is revealed only once it really has a frame; if it never loads the poster stays */
      const ready = () => { if (node.readyState >= 2) show(); };
      node.addEventListener('playing', show, { once: true });
      node.addEventListener('loadeddata', ready, { once: true });
      node.addEventListener('canplay', ready, { once: true });
    } else {
      node.addEventListener('load', show, { once: true });
      setTimeout(show, 3000);
      setTimeout(() => {
        if (node.style.opacity === '1') return;
        node.remove();
        const b2 = box.querySelector('.sndbtn'); if (b2) b2.remove();
        box.classList.remove('playing');
      }, 8000);
    }
    box.appendChild(node);
    box.classList.add('playing');
    addSoundButton(box, node, v);
    return true;
  }
  function cardStop(box) {
    if (!box) return;
    box.querySelectorAll('.cardvideo-hover').forEach(n => n.remove());
    box.querySelectorAll('.sndbtn').forEach(n => n.remove());
    box.classList.remove('playing');
  }
  /* while the pointer rests on a card, a speaker button appears in its top corner. Pressing it
     turns the sound on without touching the video itself, and it never opens the player. */
  const ICON_SND_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const ICON_SND_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  /* sound that can actually be switched, per player. A file is muted in place. YouTube, Vimeo and
     TikTok read their sound from the embed url, so the frame is mounted again with the other value.
     Facebook and Instagram hand the page no mute control and carry their own speaker inside their
     player, so no speaker of ours is drawn over them. */
  function soundCaps(v) {
    if (!v) return '';
    if (v.type === 'video') return 'inplace';
    if (v.provider === 'youtube' || v.provider === 'vimeo' || v.provider === 'tiktok') return 'reload';
    return '';
  }
  function soundSrc(src, on) {
    let s = String(src || '');
    if (/[?&]mute=[01]/.test(s)) return s.replace(/([?&])mute=[01]/g, '$1mute=' + (on ? '0' : '1'));
    if (/[?&]muted=[01]/.test(s)) return s.replace(/([?&])muted=[01]/g, '$1muted=' + (on ? '0' : '1'));
    return s + (s.indexOf('?') >= 0 ? '&' : '?') + 'mute=' + (on ? '0' : '1');
  }
  function addSoundButton(box, node, v) {
    if (!box || box.querySelector('.sndbtn')) return;
    const caps = soundCaps(v);
    if (!caps) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sndbtn';
    let on = false;
    const paint = () => {
      b.innerHTML = on ? ICON_SND_ON : ICON_SND_OFF;
      b.classList.toggle('on', on);
      const label = on ? (isAr() ? 'اقفل الصوت' : 'Turn the sound off') : (isAr() ? 'شغّل الصوت' : 'Turn the sound on');
      b.setAttribute('aria-label', label);
      b.setAttribute('title', label);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    b.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      on = !on;
      if (caps === 'inplace') {
        try {
          node.muted = !on;
          if (on) { node.removeAttribute('muted'); node.play().catch(() => {}); } else node.setAttribute('muted', '');
        } catch (err) {}
      } else {
        const s2 = soundSrc(node.src, on);
        if (s2 !== node.src) node.src = s2;
      }
      paint();
    });
    paint();
    box.appendChild(b);
  }
  function mountCenterVideo(it) {
    const center = state.cards.find(c => c.classList.contains('center'));
    const key = (it && it.id ? it.id : '') + '|' + (center ? center.dataset.i + ':' + center.dataset.k : '') + (soundOn ? '|s' : '|m');
    if (key === state.vidKey) return;
    state.vidKey = key;
    document.querySelectorAll('.card .cardvideo').forEach(n => n.remove());
    document.querySelectorAll('.card.playing').forEach(c => c.classList.remove('playing'));
    /* the centre card is the slider's own focus: whichever card lands there starts itself, muted,
       and starts again on every change. No click and no reduced-motion gate. */
    if (!center || !it) return;
    const v = parseVideo(it.video);
    if (!plays(v)) return;
    /* these two only play inside their own player, which is the lightbox: the card stays a still */
    if (v.provider === 'instagram' || v.provider === 'tiktok') return;
    let node = null;
    if (v.type === 'video') {
      node = document.createElement('video');
      node.src = fileSrc(v); node.muted = true; node.loop = true; node.autoplay = true; node.playsInline = true;
      node.controls = true;
      node.setAttribute('muted', ''); node.setAttribute('playsinline', '');
      node.className = 'cardvideo'; node.setAttribute('preload', 'auto');
      node.muted = true; node.setAttribute('muted', '');
      const go = () => {
        node.play().then(() => {
          if (soundOn) { node.muted = false; node.removeAttribute('muted'); node.play().catch(() => {}); }
        }).catch(() => {});
      };
      go();
      node.addEventListener('canplay', go, { once: true });
      if (!it.image) {
        const snap = () => stillFrom(node, it);
        node.addEventListener('loadeddata', snap, { once: true });
        setTimeout(snap, 900);
      }
    } else {
      const src = autoSrc(v, soundOn);
      if (!src) return;
      node = document.createElement('iframe');
      node.className = 'cardvideo'; node.src = src;
      node.setAttribute('scrolling', 'no');
      if (v.provider) node.dataset.prov = v.provider;
      node.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      node.setAttribute('allowfullscreen', '');
    }
    center.appendChild(node);
    center.classList.add('playing');
  }

  /* the backdrop is a 48px copy of the still, stretched: no full-screen blur to composite */
  const bgCache = new Map(), bgPending = new Set();
  function bgLayer(src) {
    const L = [$('bgA'), $('bgB')], cur = L[state.bgIdx], oth = L[1 - state.bgIdx];
    if (!oth) return;
    oth.style.backgroundImage = src ? 'url("' + src + '")' : 'none';
    oth.classList.add('on'); cur.classList.remove('on');
    state.bgIdx = 1 - state.bgIdx;
  }
  function bgFor(it) {
    const url = posterOf(it);
    if (!url) return '';
    const m = url.match(/work-0(\d)\.jpg$/);
    if (m) return url.replace(/work-0(\d)\.jpg$/, 'bg-0$1.jpg');
    if (bgCache.has(url)) return bgCache.get(url);
    if (!bgPending.has(url)) {
      bgPending.add(url);
      const img = new Image(); img.crossOrigin = 'anonymous'; img.decoding = 'async';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          const w = 48, h = Math.max(24, Math.round(w * img.height / (img.width || 1)));
          c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          bgCache.set(url, c.toDataURL('image/jpeg', .5));
        } catch (e) { bgCache.set(url, url); }
        const cur = hp()[state.active];
        if (cur && posterOf(cur) === url) bgLayer(bgCache.get(url));
      };
      img.onerror = () => { if (/maxresdefault/.test(url)) { bgFor({ image: url.replace('maxresdefault', 'mqdefault') }); return; } bgCache.set(url, url); };
      img.src = url;
    }
    return url;
  }
  const setBg = it => bgLayer(bgFor(it));

  function writeCopy(it) {
    const raw = String(IT(it, 'title') || '');
    const parts = raw.split('/');
    const l1 = (parts[0] || '').trim();
    const l2 = parts.length > 1 ? '/ ' + parts.slice(1).join('/').trim() : '';
    const t = $('title');
    const ltr = isAr() && !/[\u0600-\u06FF]/.test(raw) ? ' dir="ltr"' : '';
    t.innerHTML = '<span' + ltr + '>' + esc(l1) + '</span>' + (l2 ? '<span' + ltr + '>' + esc(l2) + '</span>' : '');
    $('sub').textContent = IT(it, 'subtitle') || '';
    const ws = $('wstats');
    if (ws) {
      const h = (window.PFGallery && window.PFGallery.statsHTML) ? window.PFGallery.statsHTML(it) : '';
      ws.innerHTML = h;
      ws.hidden = !h;
    }
    /* the small line over the cards says whose video this is: the category when the item has one,
       otherwise the small label - and never a placeholder marker */
    const wl = $('wlabel');
    if (wl) {
      const lab = String(IT(it, 'label') || '').trim();
      const cat = cats().filter(c => c.id === (it.category || ''))[0];
      const ph = /^(placeholder|sample|demo|نموذج|عينة|تجريبي)/i.test(lab);
      const line = cat ? catName(cat) : (ph ? '' : lab);
      wl.textContent = line;
      wl.hidden = !line;
    }
  }


  /* the two arrows sit on the middle of the cards, not on the middle of the section: the section
     grows and shrinks with the words around the fan, and the arrows used to ride up and down with
     it every time the slide changed. */
  function placeArrows() {
    const prev = $('prev'), next = $('next'), fan = $('fan');
    if (!prev || !next || !fan) return;
    const sec = prev.parentNode;
    if (!sec) return;
    /* layout boxes, not painted ones: the fan is scaled while a slide moves and the painted rect
       drags the arrows up with it, while offsetTop/offsetHeight stay put */
    let top = 0;
    if (fan.offsetParent === sec) {
      if (!fan.offsetHeight) return;
      top = Math.round(fan.offsetTop + fan.offsetHeight / 2);
    } else {
      const fr = fan.getBoundingClientRect(), sr = sec.getBoundingClientRect();
      if (!fr.height || !sr.height) return;
      top = Math.round(fr.top - sr.top + fr.height / 2);
    }
    prev.style.top = top + 'px';
    next.style.top = top + 'px';
  }
  function setActive(idx) {
    const list = hp(); if (!list.length) return;
    const n = list.length;
    const target = ((idx % n) + n) % n;
    const cur = ((state.pos % n) + n) % n;
    let delta = target - cur;
    if (delta > n / 2) delta -= n;
    if (delta <= -n / 2) delta += n;
    state.pos += delta;
    state.active = target;
    const it = list[state.active];
    layout();
    /* warm only what is coming next */
    const nx = list[(state.active + 1) % list.length];
    const nxUrl = nx && posterOf(nx);
    if (nxUrl) { const im = new Image(); im.decoding = 'async'; im.src = nxUrl; }
    const copies = Array.prototype.slice.call(document.querySelectorAll('.copy'));
    clearTimeout(state.timer);
    /* the words and the backdrop change while the cards are moving, not after */
    const swap = () => { writeCopy(it); setBg(it); };
    if (reduce.matches) swap();
    else {
      copies.forEach(c => c.classList.add('out'));
      state.timer = setTimeout(() => {
        swap();
        copies.forEach(c => { c.classList.remove('out'); c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); });
      }, 170);
    }
    document.querySelectorAll('#dots button').forEach((b, i) => {
      const on = i === state.active;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    /* a reader hears which work is on screen now */
    const ann = $('slideannounce');
    if (ann) ann.textContent = [IT(it, 'title'), IT(it, 'subtitle')].filter(Boolean).join('. ');
    document.dispatchEvent(new CustomEvent('pf:slide', { detail: { item: it } }));
    decorateInline();
    placeArrows();
    /* the cards scale while the slide changes, so the anchor is measured again once the move ends */
    clearTimeout(placeArrows._a); placeArrows._a = setTimeout(placeArrows, 720);
  }

  function buildDots() {
    const list = hp(); const d = $('dots');
    d.innerHTML = list.map((it, i) => '<button type="button" role="tab" aria-label="' + esc(IT(it, 'title')) + '" aria-selected="' + (i === state.active) + '"' + (i === state.active ? ' class="on"' : '') + '></button>').join('');
    d.querySelectorAll('button').forEach((b, i) => {
      b.addEventListener('click', () => setActive(i));
      b.addEventListener('keydown', e => {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        /* the page listens for the same keys: one press moves one slide, not two */
        e.stopPropagation();
        const next = (i + step + list.length) % list.length;
        setActive(next);
        const nb = d.querySelectorAll('button')[next];
        if (nb) nb.focus();
      });
    });
  }

  /* ---------- works gallery ---------- */
  /* gallery.js draws the toolbar, the cards, the three-row cap and the shading. This page only
     hands it the items, the categories and the player to open. */
  function galleryOpts(extra) {
    return Object.assign({
      items: () => state.items,
      cats: () => cats().map(c => ({ id: c.id, name: c.name || '', nameAr: c.nameAr || '' })),
      cap3: true,
      moreHref: 'works/'
    }, extra || {});
  }
  function renderGrid() {
    const el = $('gallery');
    if (!el) return;
    /* the gallery script can land a moment after this one; retry rather than render nothing */
    if (!window.PFGallery) { if (!renderGrid._t) renderGrid._t = setTimeout(() => { renderGrid._t = 0; renderGrid(); }, 30); return; }
    if (el.dataset.mounted === '1') window.PFGallery.refresh();
    else { window.PFGallery.mount(el, galleryOpts()); el.dataset.mounted = '1'; }
  }

  /* ---------- lightbox ---------- */
  let lastFocus = null;
  /* Instagram's own embed: the blockquote markup they document, their embed.js, then
     instgrm.Embeds.process(). The hand-built iframe never played; this is the player they ship. */
  function igPostUrl(url) {
    return String(url || '').split('?')[0].replace(/\/?$/, '/');
  }
  function igEmbedHTML(url) {
    const clean = igPostUrl(url);
    return '<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="' +
      esc(clean + '?utm_source=ig_embed&amp;utm_campaign=loading') + '" data-instgrm-version="14" ' +
      'style="background:#000;border:0;border-radius:8px;margin:0;max-width:540px;min-width:280px;padding:0;width:100%">' +
      '<a href="' + esc(clean) + '" target="_blank" rel="noopener">View this post on Instagram</a></blockquote>';
  }
  /* TikTok's own player embed (player/v1): its controls are the only ones on the card */
  function ttEmbedHTML(url) {
    const m = String(url || '').match(/tiktok\.com\/(?:@[\w.]+\/video\/|v\/|embed\/v2\/)(\d{6,})/i);
    const id = m ? m[1] : '';
    if (!id) return '';
    return '<iframe src="https://www.tiktok.com/player/v1/' + id + '?autoplay=0&loop=0&rel=0&music_info=0&description=0" ' +
      'title="TikTok" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen ' +
      'width="325" height="578" scrolling="no" frameborder="0"></iframe>';
  }
  function loadTTEmbed() { return Promise.resolve(true); }

  /* scale the platform's iframe to the card: it keeps its own shape, the card crops the rest */
  function fitCardEmbeds() {
    document.querySelectorAll('.card.official').forEach(card => {
      const f = card.querySelector('iframe');
      if (!f) return;
      const w = card.clientWidth || 1;
      const nat = Number(f.getAttribute('width')) || f.offsetWidth || 326;
      const h = Number(f.getAttribute('height')) || f.offsetHeight || 580;
      /* fit the whole embed in the frame, never wider than the card */
      const k = Math.min(w / nat, (card.clientHeight || h) / h);
      f.style.width = nat + 'px';
      f.style.height = h + 'px';
      f.style.transform = 'scale(' + k.toFixed(4) + ')';
      /* keep the video area in the frame even when the embed is taller than the card */
      const need = Math.max(h, (card.clientHeight || 0) / k);
      if (need > h) f.style.height = Math.round(need) + 'px';
    });
  }
  window.addEventListener('resize', () => { clearTimeout(fitCardEmbeds._t); fitCardEmbeds._t = setTimeout(fitCardEmbeds, 150); });
  window.addEventListener('resize', () => { clearTimeout(placeArrows._t); placeArrows._t = setTimeout(placeArrows, 120); });

  /* the platform's own player, mounted in place of a poster: its play mark is the only one */
  function officialEmbed(it, host) {
    if (!it || !host) return false;
    const v = parseVideo(it.video);
    if (!v || (v.provider !== 'instagram' && v.provider !== 'tiktok')) return false;
    if (v.provider === 'instagram') {
      host.innerHTML = '<div class="igwrap">' + igEmbedHTML(it.video) + '</div>';
      loadIGEmbed();
    } else {
      const html = ttEmbedHTML(it.video);
      if (!html) return false;
      host.innerHTML = '<div class="ttwrap">' + html + '</div>';
      loadTTEmbed();
    }
    host.classList.add('official');
    setTimeout(fitCardEmbeds, 60); setTimeout(fitCardEmbeds, 900); setTimeout(fitCardEmbeds, 2000);
    return true;
  }
  function loadIGEmbed() {
    return new Promise(resolve => {
      const run = () => {
        try { window.instgrm.Embeds.process(); } catch (e) {}
        resolve(!!window.instgrm);
      };
      if (window.instgrm) return run();
      const done = document.querySelector('script[src*="instagram.com/embed"]');
      if (done) { done.addEventListener('load', run, { once: true }); setTimeout(run, 2500); return; }
      const s = document.createElement('script');
      s.src = 'https://www.instagram.com/embed.js';
      s.async = true;
      s.onload = run;
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }
  /* the blockquote becomes an iframe of Instagram's own height: the box follows it */
  function fitIGBox() {
    const box = $('lbvideo'); if (!box) return;
    const f = box.querySelector('.igwrap iframe');
    if (!f) return;
    /* the embed reports its height a moment after it mounts, and the first report can be the bare
       minimum. The tallest report wins, so the box ends up as tall as the post really is. */
    const reported = Math.max(Number(f.getAttribute('height')) || 0, f.offsetHeight || 0, f.scrollHeight || 0);
    state.igNat = Math.max(state.igNat || 0, reported);
    const natural = state.igNat || 0;
    const w = Math.round(Math.min(420, innerWidth - 32));
    box.style.width = w + 'px';
    if (natural > 40) {
      /* the post keeps its own height; the box shows as much as the screen allows and the rest of
         the embed scrolls inside it, so the clip is never cropped away */
      f.style.height = Math.round(natural) + 'px';
      /* as much of the post as the screen allows, never less than the video area itself */
      const cap = Math.max(innerHeight * 0.78, Math.min(natural, 520));
      box.style.height = Math.round(Math.min(natural, cap)) + 'px';
    }
  }
  function openBox(it) {
    lastFocus = document.activeElement;
    $('lbcaption').textContent = IT(it, 'title') || '';
    $('lightbox').hidden = false;
    document.body.classList.add('lb-open');
    document.body.style.overflow = 'hidden';
    /* the page behind the player is out of reach until it closes */
    const mainEl = document.querySelector('main'), footEl = document.querySelector('footer');
    [mainEl, footEl].forEach(el => { if (el) el.setAttribute('inert', ''); });
    $('lbclose').focus();
  }
  /* the shape of a link player, per host. Only a host that publishes the real ratio gets to decide;
     where it publishes nothing, the host's own format is used and the report says so. */
  function embedRatio(it, v) {
    const raw = String((it && it.video) || '');
    if (!v) return 16 / 9;
    if (v.provider === 'youtube') return /\/shorts\//i.test(raw) ? 9 / 16 : 16 / 9;
    if (v.provider === 'vimeo') return 16 / 9;
    if (v.provider === 'instagram' || v.provider === 'tiktok') return 9 / 16;
    /* a reel is vertical by definition, whatever the poster happens to be; any other Facebook
       video keeps the wide frame */
    if (v.provider === 'facebook') return /\/reel\//i.test(raw) ? 9 / 16 : 16 / 9;
    return v.ratio === 'portrait' ? 9 / 16 : 16 / 9;
  }
  /* the enlarged view takes the video's own shape: a vertical reel stays vertical, a wide cut stays
     wide, nothing is cropped into a fixed frame, and the box is capped by the screen height. */
  function sizeLightbox(ratio) {
    const box = $('lbvideo'); if (!box) return;
    if (box.classList.contains('native')) {
      const w = Math.min(360, innerWidth - 32);
      box.style.aspectRatio = '';
      box.style.width = Math.round(w) + 'px';
      box.style.height = Math.round(w * 1.781) + 'px';
      return;
    }
    const ar = ratio > 0 ? ratio : (state.lbRatio > 0 ? state.lbRatio : 16 / 9);
    state.lbRatio = ar;
    const maxW = Math.min(innerWidth - 48, 1100);
    const maxH = innerHeight * 0.86;
    let h, w;
    if (ar < 1) {
      h = Math.min(maxH, 820);
      w = h * ar;
      if (w > maxW) { w = maxW; h = w / ar; }
    } else {
      w = maxW;
      h = w / ar;
      if (h > maxH) { h = maxH; w = h * ar; }
    }
    box.style.aspectRatio = String(ar);
    box.style.width = Math.round(w) + 'px';
    box.style.height = Math.round(h) + 'px';
  }
  window.addEventListener('resize', () => { if (!$('lightbox').hidden) sizeLightbox(0); }, { passive: true });

  /* a stored relative video path ("img/uploads/x.mp4") has to be resolved from the site root, or a
     page inside a folder asks for /works/img/... and the file 404s */
  function fileSrc(v) {
    if (!v || v.type !== 'video' || !v.src) return v && v.src;
    if (/^(https?:|data:|blob:)/i.test(v.src)) return v.src;
    return (window.PF && PF.asset) ? PF.asset(v.src) : v.src;
  }
  function openItem(it) {
    if (window.PFTrack) PFTrack.view(it);
    const v = parseVideo(it.video);
    if (!plays(v)) {
      /* nothing plays here: a card with an outside link still opens that, otherwise it does nothing */
      if (it.link) window.open(it.link, '_blank', 'noopener');
      return;
    }
    $('lbvideo').className = 'lbvideo' + (v.ratio === 'portrait' ? ' portrait' : '') +
      ((v.provider === 'tiktok' || v.provider === 'instagram') ? ' native' : '');
    if (v.provider === 'instagram' || v.provider === 'tiktok') {
      /* Instagram and TikTok play through their own official embeds, not an iframe we build */
      const isTT = v.provider === 'tiktok';
      $('lbvideo').className = 'lbvideo ' + (isTT ? 'tt' : 'ig');
      $('lbvideo').innerHTML = isTT
        ? '<div class="ttwrap">' + ttEmbedHTML(it.video) + '</div>'
        : '<div class="igwrap">' + igEmbedHTML(it.video) + '</div>';
      const ext0 = $('lbvideo').parentNode.querySelector('.lbextlink');
      if (ext0) ext0.remove();
      const a0 = document.createElement('a');
      a0.className = 'lbextlink'; a0.href = it.video; a0.target = '_blank'; a0.rel = 'noopener';
      a0.textContent = (isTT ? (isAr() ? 'افتح على تيك توك' : 'Open on TikTok') : (isAr() ? 'افتح على إنستجرام' : 'Open on Instagram')) + ' ↗';
      $('lbvideo').parentNode.appendChild(a0);
      state.igNat = 0;
      (isTT ? loadTTEmbed() : loadIGEmbed()).then(() => {
        fitIGBox();
        [400, 900, 1600, 2600].forEach(ms => setTimeout(fitIGBox, ms));
      });
      openBox(it);
      return;
    }
    const embedSrc = v.type === 'iframe' ? (autoSrc(v, true) || v.src) : '';
    $('lbvideo').innerHTML = v.type === 'iframe'
      ? '<iframe src="' + esc(embedSrc) + '" title="' + esc(IT(it, 'title')) + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen scrolling="no"></iframe>'
      : '<video src="' + esc(fileSrc(v)) + '" controls playsinline' + (posterOf(it) ? ' poster="' + esc(asset(posterOf(it))) + '"' : '') + '></video>';
    const extOld = $('lbvideo').parentNode.querySelector('.lbextlink');
    if (extOld) extOld.remove();
    if (v.type === 'iframe' && (v.provider === 'tiktok' || v.provider === 'instagram')) {
      const a = document.createElement('a');
      a.className = 'lbextlink'; a.href = it.video; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = (isAr() ? 'افتح على ' + pname(v) : 'Open on ' + pname(v)) + ' ↗';
      $('lbvideo').parentNode.appendChild(a);
    }
    /* a file tells us its real shape when it loads; an embed can only be trusted for portrait/wide */
    state.lbRatio = 0;
    const poster = posterOf(it);
    if (v.type === 'iframe' && poster && v.provider !== 'facebook' && v.provider !== 'instagram') {
      $('lbvideo').innerHTML = '<div class="lbcover"><img alt="' + esc(IT(it, 'title')) + '" src="' + esc(asset(poster)) + '">' +
        '<button class="lbplay" type="button" aria-label="' + esc(isAr() ? 'شغّل' : 'Play') + '">' + PLAY + '</button></div>';
      sizeLightbox(embedRatio(it, v));
      $('lbvideo').querySelector('.lbplay').onclick = () => {
        const playSrc = autoSrc(v, true) || v.src;
        $('lbvideo').innerHTML = '<iframe src="' + esc(playSrc) + '" title="' + esc(IT(it, 'title')) + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen scrolling="no"></iframe>';
        const extOld2 = $('lbvideo').parentNode.querySelector('.lbextlink');
        if (extOld2) extOld2.remove();
        if (v.provider === 'tiktok' || v.provider === 'instagram') {
          const a2 = document.createElement('a');
          a2.className = 'lbextlink'; a2.href = it.video; a2.target = '_blank'; a2.rel = 'noopener';
          a2.textContent = (isAr() ? 'افتح على ' + pname(v) : 'Open on ' + pname(v)) + ' ↗';
          $('lbvideo').parentNode.appendChild(a2);
        }
      };
      openBox(it);
      return;
    }
    sizeLightbox(v.type === 'iframe' ? embedRatio(it, v) : 0);
    const lv = $('lbvideo').querySelector('video');
    if (lv) {
      const fit = () => { if (lv.videoWidth && lv.videoHeight) sizeLightbox(lv.videoWidth / lv.videoHeight); };
      if (lv.readyState >= 1) fit(); else lv.addEventListener('loadedmetadata', fit, { once: true });
    }
    openBox(it);
  }
  function closeLB() {
    $('lightbox').hidden = true; $('lbvideo').innerHTML = ''; $('lbvideo').className = 'lbvideo'; document.body.style.overflow = '';
    document.body.classList.remove('lb-open');
    document.querySelectorAll('main,footer').forEach(el => el.removeAttribute('inert'));
    const extLink = $('lbvideo').parentNode.querySelector('.lbextlink'); if (extLink) extLink.remove();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- the optional background video in the hero ---------- */
  function heroVideo() {
    const src = DATA.settings.heroVideoSrc;
    if (!src || !/\.(mp4|webm)(\?|#|$)/i.test(src)) return;
    if (document.querySelector('.bgvideo')) return;
    const v = document.createElement('video');
    v.className = 'bgvideo'; v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute('aria-hidden', 'true');
    $('bg').insertBefore(v, $('bgA'));
    const btn = $('sound'); btn.hidden = false;
    const icons = {
      off: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m17 9 4 6m0-6-4 6"/></svg>',
      on: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M16 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>'
    };
    btn.innerHTML = icons.off;
    btn.addEventListener('click', () => {
      v.muted = !v.muted;
      btn.innerHTML = v.muted ? icons.off : icons.on;
      btn.setAttribute('aria-label', v.muted ? 'Unmute the background video' : 'Mute the background video');
      if (!v.muted) v.play().catch(() => {});
    });
    v.play().catch(() => {});
  }

  /* ---------- click-to-edit text on the page ---------- */
  const EK = ['brand', 'introname', 'introrole', 'introtag', 'introline', 'title', 'sub', 'abouttitle', 'contacttitle', 'contactline'];
  function inlineOn() { return document.body.classList.contains('inline-on'); }
  /* the page's own words only turn editable while the "Edit page" button is pressed */
  function textEdit() { return document.body.classList.contains('text-edit'); }

  /* read what he typed without letting CSS uppercase it, keeping the line break as " / " */
  function readEditable(el) {
    const parts = [];
    el.childNodes.forEach(n => {
      if (n.nodeName === 'BR') return;
      const t = (n.nodeType === 3 ? n.nodeValue : n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) parts.push(t);
    });
    return parts.join(' / ').replace(/\s+/g, ' ').trim();
  }

  const typed = {};
  function flushTyped() {
    Object.keys(typed).forEach(k => { const v = typed[k]; delete typed[k]; saveText(k, v); });
  }
  function decorateInline() {
    EK.forEach(id => {
      const el = $(id); if (!el) return;
      el.dataset.ek = id;
      if (el._wired) return;
      el._wired = true;
      el.addEventListener('click', e => {
        if (!textEdit() || el.isContentEditable) return;
        e.preventDefault(); e.stopPropagation();
        el.contentEditable = 'true';
        el.classList.add('editing');
        el.focus();
        const r = document.createRange(); r.selectNodeContents(el);
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      });
      const finish = () => {
        delete typed[id];
        if (!el.isContentEditable) return;
        el.contentEditable = 'false';
        el.classList.remove('editing');
        const raw = readEditable(el);
        if (window.PF && window.PF.saveText) window.PF.saveText(id, raw);
      };
      /* every keystroke is kept here, so pressing Done saves even if the field never blurred */
      el.addEventListener('input', () => { typed[id] = readEditable(el); });
      el.addEventListener('blur', finish);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.blur(); }
        if (e.key === 'Escape') { el.contentEditable = 'false'; el.classList.remove('editing'); el.blur(); }
      });
    });
  }

  function saveText(key, value) {
    const list = pub(); const cur = list[state.active];
    const itemField = { tag: 'label', title: 'title', sub: 'subtitle' }[key];
    if (itemField) {
      if (!cur) return;
      if (isAr()) { cur.ar = cur.ar || {}; cur.ar[itemField] = value; } else cur[itemField] = value;
      writeCopy(cur); buildDots();
      if (window.PF.onItemSave) window.PF.onItemSave(cur);
      return;
    }
    const map = { brand: 'brand', introname: 'introName', introrole: 'introRole', introtag: 'introTag', introline: 'introLine', abouttitle: 'aboutTitle', contacttitle: 'contactTitle', contactline: 'contactLine' };
    const k = map[key]; if (!k) return;
    if (isAr()) { DATA.settings.ar = DATA.settings.ar || {}; DATA.settings.ar[k] = value; } else DATA.settings[k] = value;
    renderChrome();
    if (window.PF.onSettingsSave) window.PF.onSettingsSave(DATA.settings);
  }

  /* ---------- language ---------- */
  function setLang(l) {
    state.lang = l === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem('pf_lang', state.lang); } catch (e) {}
    /* the Arabic face is served from this site (assets/css/fonts.css), so switching
       language never waits on an outside request */
    renderChrome(); buildFan(); buildDots(); renderChips(); renderGrid();
    const list = pub();
    if (list.length) { state.active = Math.min(state.active, list.length - 1); setActive(state.active); }
    document.body.classList.toggle('ar', isAr());
    if (window.PFAdmin && window.PFAdmin.langChanged) window.PFAdmin.langChanged();
  }

  function renderAll() {
    renderChrome(); buildFan(); buildDots(); renderChips(); renderGrid();
    if (window._fixAssets) window._fixAssets();
    const heroSec = $('hero');
    if (heroSec) heroSec.hidden = heroList().length === 0;
    const list = pub();
    if (list.length) { state.active = Math.min(state.active, list.length - 1); setActive(state.active); }
    warmFrames();
    document.dispatchEvent(new CustomEvent('pf:ready'));
  }

  function wire() {
    $('prev').addEventListener('click', () => setActive(state.active - 1));
    $('next').addEventListener('click', () => setActive(state.active + 1));
    $('langbtn').addEventListener('click', () => setLang(isAr() ? 'en' : 'ar'));
    $('lbclose').addEventListener('click', closeLB);
    $('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLB(); });
    document.addEventListener('keydown', e => {
      if (!$('lightbox').hidden) { if (e.key === 'Escape') closeLB(); return; }
      const tag = (document.activeElement || {}).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement || {}).isContentEditable) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); setActive(state.active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setActive(state.active - 1); }
    });
    const hero = $('hero'); let sx = 0, sy = 0, lx = 0, ly = 0, tracking = false;
    hero.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || inlineOn()) return;
      tracking = true; sx = lx = e.clientX; sy = ly = e.clientY;
    }, { passive: true });
    hero.addEventListener('pointermove', e => { if (tracking) { lx = e.clientX; ly = e.clientY; } }, { passive: true });
    /* the browser can take the gesture over mid-swipe and send pointercancel instead of pointerup,
       so the swipe has to be read from the last point it reported, not only from the release */
    const endSwipe = e => {
      if (!tracking) return; tracking = false;
      const x = (e && typeof e.clientX === 'number' && e.clientX) ? e.clientX : lx;
      const y = (e && typeof e.clientY === 'number' && e.clientY) ? e.clientY : ly;
      const dx = x - sx, dy = y - sy;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.6) setActive(state.active + (dx < 0 ? 1 : -1));
    };
    hero.addEventListener('pointerup', endSwipe, { passive: true });
    hero.addEventListener('pointercancel', endSwipe, { passive: true });

    const burger = $('burger'), links = $('links');
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
    }));

    const nav = $('nav');
    const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.sec === id));
      }), { rootMargin: '-45% 0px -50% 0px' });
      ['work', 'about', 'contact'].forEach(id => { const el = $(id); if (el) io.observe(el); });
      const heroIO = new IntersectionObserver(es => es.forEach(en => {
        const vids = document.querySelectorAll('#fan .card video.cardvideo');
        if (en.isIntersecting) vids.forEach(v => v.play().catch(() => {}));
        else vids.forEach(v => { try { v.pause(); } catch (e) {} });
      }), { threshold: 0.15 });
      const heroEl = $('hero'); if (heroEl) heroIO.observe(heroEl);
    }

    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 140); });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      addEventListener('load', () => {
        /* the pages live in their own folders, so the worker is resolved from this script's own
           address, which is always the site root */
        /* SITE_ROOT was captured while this script was executing, so it is the real root */
        const sw = new URL('sw.js', SITE_ROOT).href;
        navigator.serviceWorker.register(sw).catch(() => {});
      });
    }
  }

  const CACHE_KEY = 'pf_api_cache';
  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return;
      const c = JSON.parse(raw);
      if (c && c.d) { applyContent(c.d); state.active = 0; renderAll(); heroVideo(); warmFrames(); preloadRatios(); }
    } catch (e) {}
  }
  function hydrate() {
    const api = (window.SITE_CONFIG || {}).apiUrl;
    if (!api) return;
    fetch(api, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ route: '/api/public', method: 'GET' }) })
      .then(r => r.json())
      .then(j => {
        if (!j || !j.d) return;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(j)); } catch (e) {}
        applyContent(j.d); state.active = 0; renderAll(); heroVideo(); warmFrames(); preloadRatios();
      })
      .catch(() => {});
  }

  /* ---------- the full gallery page (works.html) ----------
     Same helpers and the same player, without the home page's hero, intro and sections. */
  function bootWorks() {
    const setTxt = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    const chrome = () => {
      setTxt('brand', brandName());
      setTxt('navwork', isAr() ? 'الرئيسية' : 'Home'); setTxt('navgallery', isAr() ? 'المعرض' : 'Gallery'); setTxt('navabout', U('about')); setTxt('navcontact', U('contact'));
      setTxt('cta', U('cta')); setTxt('langbtn', U('lang'));
      setTxt('worktitle', isAr() ? 'كل الأعمال' : 'All the work');
      setTxt('gback', isAr() ? 'رجوع للموقع →' : '← Back to the site');
      setTxt('footname', brandName()); setTxt('footyear', new Date().getFullYear());
      setTxt('credit', (window.SITE_CREDIT || {})[isAr() ? 'ar' : 'en'] || '');
      document.documentElement.lang = isAr() ? 'ar' : 'en';
      document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
      document.title = (isAr() ? 'كل الأعمال' : 'All the work') + ' — ' + brandName();
    };
    chrome();
    /* the admin repaints this page through the same two calls after it saves */
    if (window.PF) window.PF.repaint = () => { chrome(); if (window.PFGallery) window.PFGallery.refresh(); };
    /* the last data the site saw is drawn at once, then the live answer replaces it:
       the works page opens on real work instead of the sample items */
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) { const c = JSON.parse(raw); if (c && c.d) applyContent(c.d); }
    } catch (e) {}
    const g = $('gallery');
    if (g) {
      if (window.PFGallery) { window.PFGallery.mount(g, galleryOpts({ cap3: false, infinite: true })); g.dataset.mounted = '1'; }
      else setTimeout(() => { if (window.PFGallery && g.dataset.mounted !== '1') { window.PFGallery.mount(g, galleryOpts({ cap3: false, infinite: true })); g.dataset.mounted = '1'; } }, 40);
    }
    document.dispatchEvent(new CustomEvent('pf:ready'));
    const lb = $('langbtn');
    if (lb) lb.addEventListener('click', () => {
      state.lang = isAr() ? 'en' : 'ar';
      try { localStorage.setItem('pf_lang', state.lang); } catch (e) {}
      document.body.classList.toggle('ar', isAr());
      chrome();
      if (window.PFGallery) window.PFGallery.refresh();
      if (window.PFAdmin && window.PFAdmin.langChanged) window.PFAdmin.langChanged();
    });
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
    const nav = $('nav');
    if (nav) { const onScroll = () => nav.classList.toggle('solid', scrollY > 30); addEventListener('scroll', onScroll, { passive: true }); onScroll(); }
    if ($('lbclose')) $('lbclose').addEventListener('click', closeLB);
    if ($('lightbox')) $('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLB(); });
    document.addEventListener('keydown', e => { const bx = $('lightbox'); if (bx && !bx.hidden && e.key === 'Escape') closeLB(); });
    const api = (window.SITE_CONFIG || {}).apiUrl;
    if (api) fetch(api, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ route: '/api/public', method: 'GET' }) })
      .then(r => r.json())
      .then(j => { if (!j || !j.d) return; applyContent(j.d); if (window.PFGallery) window.PFGallery.refresh(); })
      .catch(() => {});
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      addEventListener('load', () => {
        /* the pages live in their own folders, so the worker is resolved from this script's own
           address, which is always the site root */
        /* SITE_ROOT was captured while this script was executing, so it is the real root */
        const sw = new URL('sw.js', SITE_ROOT).href;
        navigator.serviceWorker.register(sw).catch(() => {});
      });
    }
  }

  function boot() {
    state.items = DATA.items.slice();
    document.body.classList.toggle('ar', isAr());
    window.PF = {
      DATA, state, renderAll, applyContent, videoSrc, parseVideo, posterOf, pname, esc, setActive, openItem, saveText,
      IT, cats, catName, fallbackPoster, itemPlays: it => plays(parseVideo(it && it.video)),
      decorateCards() { if (window.PFAdmin && window.PFAdmin.decorate) window.PFAdmin.decorate(); },
      officialEmbed, cardPlay, cardStop, hoverNone: () => matchMedia('(hover: none)').matches, ratioOf, isPortrait,
      durText, arDigits, asset, SITE_ROOT,
      inlineMode(on) { document.body.classList.toggle('inline-on', !!on); decorateInline(); },
      /* "Edit page": the static text becomes editable where it sits, and closes on the second press */
      editText(on) {
        if (on) { document.body.classList.add('inline-on'); decorateInline(); }
        else flushTyped();
        document.body.classList.toggle('text-edit', !!on);
      },
      editingText: textEdit,
      setLang, isAr, frameCache, warmFrames
    };
    /* every poster path that lands in the page is resolved against the site root, wherever the
       page lives: the pages sit in their own folders, so a raw img/work-01.jpg would 404 there */
    const fixAssets = () => {
      document.querySelectorAll('img[src]').forEach(img => {
        const raw = img.getAttribute('src') || '';
        if (raw && !/^(https?:|data:|blob:|\/)/i.test(raw)) {
          const abs = asset(raw);
          if (abs !== raw) img.setAttribute('src', abs);
        }
      });
    };
    fixAssets();
    window._fixAssets = fixAssets;
    if (document.body.dataset.page === 'works') { bootWorks(); return; }
    wire(); loadCache(); renderAll(); heroVideo(); preloadRatios();
    setTimeout(hydrate, 60);
    setInterval(hydrate, 3600000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
