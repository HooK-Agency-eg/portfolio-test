/* Works gallery, shared by the home page and works.html.
   Categories, search, 3 / 4 / 5 across, and on the home page a three-row cap with the black
   shading and the "see the rest" button. On works.html the same gallery runs uncapped and
   loads more as the visitor scrolls.
   It reads its helpers from window.PF (the page script), so a card opens the same player
   in both places. */
(function () {
  /* the badge only exists when the formatter accepted the value as a real length */
  const durOf = it => (window.PF && window.PF.durText) ? window.PF.durText(it && it.duration) : String((it && it.duration) || '');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PF = () => window.PF || {};
  const COLS_KEY = 'pf_cols';
  const ICON = {
    views: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    likes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13A4.6 4.6 0 0 1 11 6.5l1 1 1-1a4.6 4.6 0 1 1 6.4 6.5z"/></svg>',
    comments: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    shares: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5v4c-7 1-10 5-11 10 3-3 6-4 11-4v4l7-7z"/></svg>'
  };
  const WORD = {
    en: { views: 'Views', likes: 'Likes', comments: 'Comments', shares: 'Shares', all: 'All', search: 'Search the work', cols: 'Cards per row', more: 'See the rest of the work', none: 'Nothing matches that search yet.', of: 'of', updated: 'Reach last updated', work: 'work', load: 'Load more' },
    ar: { views: 'مشاهدات', likes: 'لايكات', comments: 'تعليقات', shares: 'مشاركات', all: 'الكل', search: 'ابحث في الأعمال', cols: 'عدد الكروت في الصف', more: 'شوف باقي الأعمال', none: 'مفيش حاجة مطابقة للبحث ده.', of: 'من', updated: 'أرقام الوصول آخر تحديث', work: 'أعمال', load: 'حمّل أكتر' }
  };

  const G = { el: null, o: null, cat: '', q: '', cols: 3, shown: 0, io: null };

  const isAr = () => (PF().isAr ? PF().isAr() : false);
  const W = () => WORD[isAr() ? 'ar' : 'en'];
  const items = () => (G.o.items ? G.o.items() : []);
  /* newest upload first, the same order the slider uses, so work he adds later leads the gallery */
  const pub = () => {
    const list = items().filter(i => i.published !== false);
    const keyed = list.map((it, i) => { const t = it.created ? Date.parse(it.created) : NaN; return { it, t: isNaN(t) ? 0 : t, i }; });
    const anyTime = keyed.some(k => k.t > 0);
    keyed.sort((a, b) => anyTime ? ((b.t - a.t) || (b.i - a.i)) : (b.i - a.i));
    return keyed.map(k => k.it);
  };
  const field = (it, k) => (PF().IT ? PF().IT(it, k) : (it && it[k]) || '');
  const cats = () => (G.o.cats ? G.o.cats() : []);

  function nfmt(n) {
    n = Number(n);
    if (!isFinite(n) || n <= 0) return '';
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return String(n);
  }
  function statsHTML(it) {
    const s = (it && it.stats) || {}, w = W(), out = [];
    ['views', 'likes', 'comments', 'shares'].forEach(k => {
      const v = nfmt(s[k]);
      if (v) out.push('<span class="stx" title="' + esc(w[k]) + '">' + ICON[k] + '<i>' + v + '</i></span>');
    });
    return out.length ? '<div class="st">' + out.join('') + '</div>' : '';
  }
  /* the card is tall by default: a work that does not say what shape it is gets a 9:16 card,
     because his work is vertical reels. A stored ratio wins, and a vertical still keeps its own
     shape; a landscape or square still is cropped into the tall card rather than making the grid
     landscape. */
  function ratioOf(it) {
    const r = String((it && it.ratio) || '');
    const m = r.match(/^(\d+(?:\.\d+)?)\s*[:x\/]\s*(\d+(?:\.\d+)?)$/);
    if (m) { const a = Number(m[1]), b = Number(m[2]); if (a > 0 && b > 0) return a / b; }
    if (/^\d+(\.\d+)?$/.test(r) && Number(r) > 0) return Number(r);
    return 0;
  }
  function fitThumbs(root) {
    /* the pages live in their own folders: every stored poster path is resolved against the site
       root here, so a card never asks for /works/img/... */
    (root || document).querySelectorAll('.wcard .thumb img[src]').forEach(img => {
      const raw = img.getAttribute('src') || '';
      if (raw && !/^(https?:|data:|blob:)/i.test(raw) && window.PF && PF.asset) {
        const abs = PF.asset(raw);
        if (abs !== raw) img.setAttribute('src', abs);
      }
    });
    (root || document).querySelectorAll('.wcard .thumb img').forEach(img => {
      const set = () => {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const t = img.closest('.thumb');
        /* a vertical still keeps its own shape, never wider than 4:5; anything landscape or square
           stays in the tall 9:16 card */
        const r = img.naturalWidth / img.naturalHeight;
        if (t) t.style.aspectRatio = (r > 0 && r <= 0.85 ? r : 9 / 16).toFixed(4);
      };
      if (img.complete && img.naturalWidth) set(); else img.addEventListener('load', set);
    });
  }
  function cardHTML(it) {
    const p = PF();
    const title = field(it, 'title'), sub = field(it, 'subtitle'), lab = field(it, 'label');
    const poster = p.posterOf ? p.posterOf(it) : it.image;
    const plays = p.itemPlays ? p.itemPlays(it) : false;
    /* a card with no still keeps a sane shape instead of a full-height portrait of nothing */
    const ar = poster ? (ratioOf(it) || (9 / 16)) : 0.8;
    /* the designed tile is painted under the still, so a slow or broken poster shows the work's
       name and platform rather than a black rectangle */
    const tile = (p.fallbackPoster && !/^data:/i.test(poster || '')) ? p.fallbackPoster(it) : '';
    return '<button class="wcard' + (poster ? '' : ' noimg') + '" type="button" data-id="' + esc(it.id) + '">' +
      '<div class="thumb" style="aspect-ratio:' + ar.toFixed(4) + (tile ? ';background-image:url(\'' + tile + '\');background-size:cover;background-position:center' : '') + '">' + (poster
        ? '<img alt="' + esc(title) + '" loading="lazy" decoding="async" width="800" height="1422" src="' + esc((window.PF && window.PF.asset) ? window.PF.asset(poster) : poster) + '" onerror="this.style.display=\'none\';this.parentNode.style.aspectRatio=\'0.8\'">'
        : '<span class="nofr" aria-hidden="true"></span>') +
      (plays ? '<span class="wplay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' : '') +
      (durOf(it) ? '<span class="dur">' + esc(durOf(it)) + '</span>' : '') + '</div>' +
      '<div class="meta">' + (lab ? '<span class="lab">' + esc(lab) + '</span>' : '') +
      '<h3>' + esc(title) + '</h3><span class="sub">' + esc(sub) + '</span>' + statsHTML(it) + '</div></button>';
  }

  /* how many cards fit across: what he picked, clamped so a phone never gets slivers */
  function fitCols() {
    const w = window.innerWidth;
    if (w < 620) return 1;
    if (w < 980) return Math.min(2, G.cols);
    return G.cols;
  }
  function match(it) {
    if (G.cat && (it.category || '') !== G.cat) return false;
    const q = G.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [field(it, 'title'), field(it, 'subtitle'), field(it, 'label'), it.title, it.subtitle, it.label, catName(it.category || '')]
      .filter(Boolean).join(' ').toLowerCase();
    return hay.indexOf(q) >= 0;
  }
  function catName(id) { const c = cats().find(x => x.id === id); return c ? (isAr() && c.nameAr ? c.nameAr : c.name) : ''; }

  function chipsHTML() {
    const list = cats().filter(c => pub().some(i => (i.category || '') === c.id));
    if (!list.length) return '';
    const b = (id, label, n) => '<button type="button" role="tab" aria-selected="' + (G.cat === id) + '" class="chip' + (G.cat === id ? ' on' : '') + '" data-cat="' + esc(id) + '">' + esc(label) + ' <i>' + n + '</i></button>';
    return b('', W().all, pub().length) + list.map(c => b(c.id, catName(c.id), pub().filter(i => (i.category || '') === c.id).length)).join('');
  }
  function densityHTML() {
    return [3, 4, 5].map(n => '<button type="button" data-cols="' + n + '" aria-pressed="' + (G.cols === n) + '" class="' + (G.cols === n ? 'on' : '') + '" title="' + n + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' + Array.from({ length: n }, (_, i) => '<rect x="' + (1 + i * (22 / n)) + '" y="5" width="' + (18 / n) + '" height="14" rx="1.5"/>').join('') + '</svg></button>').join('');
  }

  function shell() {
    const w = W();
    G.el.innerHTML =
      '<div class="gtop">' +
        (chipsHTML() ? '<div class="chips" id="chips" role="tablist" aria-label="' + (isAr() ? 'الأقسام' : 'Categories') + '">' + chipsHTML() + '</div>' : '') +
        '<div class="gtools">' +
          '<label class="gsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>' +
          '<input id="gq" type="search" autocomplete="off" placeholder="' + esc(w.search) + '" value="' + esc(G.q) + '" aria-label="' + esc(w.search) + '"></label>' +
          '<div class="gdensity" role="group" aria-label="' + esc(w.cols) + '">' + densityHTML() + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="gcount" id="gcount" hidden></p>' +
      '<div class="gwrap" id="gwrap"><div class="grid" id="grid"></div>' +
        (G.o.cap3 ? '<div class="gshade" id="gshade" hidden></div>' : '') +
      '</div>' +
      (G.o.cap3 ? '<div class="gmorewrap" id="gmorewrap" hidden><a class="gmore" href="' + esc(G.o.moreHref || 'works/') + '">' + esc(w.more) +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>' : '') +
      '<div class="gsentinel" id="gsentinel" hidden></div>' +
      '<p class="gnote" id="gnote" hidden></p>' +
      '<p class="gstamp" id="gstamp" hidden></p>';

    /* every control is optional: a page with no categories has no chips row, and a missing
       control must not take the whole grid down with it */
    const chips = G.el.querySelector('#chips');
    if (chips) chips.addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if (!b) return;
      G.cat = b.dataset.cat || ''; G.shown = 0; render();
    });
    const q = G.el.querySelector('#gq');
    let t;
    if (q) q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { G.q = q.value; G.shown = 0; render(); }, 140); });
    const dens = G.el.querySelector('.gdensity');
    if (dens) dens.addEventListener('click', e => {
      const b = e.target.closest('[data-cols]'); if (!b) return;
      G.cols = Number(b.dataset.cols) || 3;
      try { localStorage.setItem(COLS_KEY, String(G.cols)); } catch (er) {}
      G.shown = 0; render();
    });
    const grid = G.el.querySelector('#grid');
    if (!grid) return;
    /* the mouse rests on a card and its video plays in place; moving off stops it */
    grid.addEventListener('pointerover', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const b = e.target.closest('.wcard'); if (!b) return;
      const it = pub().find(x => x.id === b.dataset.id);
      const thumb = b.querySelector('.thumb');
      if (!it || !thumb || !PF().cardPlay) return;
      grid.querySelectorAll('.wcard .thumb').forEach(t => { if (t !== thumb && PF().cardStop) PF().cardStop(t); });
      PF().cardPlay(thumb, it);
    });
    grid.addEventListener('pointerout', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const b = e.target.closest('.wcard'); if (!b) return;
      if (b.contains(e.relatedTarget)) return;
      if (PF().cardStop) PF().cardStop(b.querySelector('.thumb'));
    });
    grid.addEventListener('click', e => {
      const b = e.target.closest('.wcard'); if (!b) return;

      const it = pub().find(x => x.id === b.dataset.id);
      if (!it) return;
      const thumb = b.querySelector('.thumb');
      /* no hover on a touch screen: the first tap plays the card where it is, the next opens it */
      const touch = PF().hoverNone ? PF().hoverNone() : false;
      if (touch && thumb && !thumb.querySelector('.cardvideo') && PF().cardPlay) {
        grid.querySelectorAll('.wcard .thumb').forEach(t => { if (t !== thumb && PF().cardStop) PF().cardStop(t); });
        if (PF().cardPlay(thumb, it)) return;
      }
      if (PF().openItem) PF().openItem(it);
    });
  }

  function render() {
    if (!G.el) return;
    const grid = G.el.querySelector('#grid'); if (!grid) return;
    const w = W(), cols = fitCols();
    grid.style.setProperty('--cols', String(cols));
    const list = pub().filter(match);
    const cap = G.o.cap3 ? cols * 3 : 0;
    const pageSize = G.o.infinite ? Math.max(cols * 4, 8) : list.length;
    if (G.o.infinite) { if (!G.shown) G.shown = pageSize; }
    const cut = G.o.cap3 ? Math.min(list.length, cap) : Math.min(list.length, G.shown || pageSize);
    /* one odd item from an older backend must never blank the whole grid: build them one by one
       and skip any that will not render, then fall back to a bare card if none of them did */
    const shown = list.slice(0, cut);
    const parts = [];
    shown.forEach(it => {
      try { parts.push(cardHTML(it)); }
      catch (e) {
        try { parts.push('<button class="wcard" type="button" data-id="' + esc(it.id || '') + '"><div class="thumb">' +
          (it.image ? '<img alt="" src="' + esc((window.PF && window.PF.asset) ? window.PF.asset(it.image) : it.image) + '">' : '<span class="nofr"></span>') +
          '</div><div class="meta"><h3>' + esc(it.title || '') + '</h3></div></button>'); } catch (e2) {}
      }
    });
    if (parts.length || !shown.length) grid.innerHTML = parts.join('');
    if (window._fixAssets) window._fixAssets();
    grid.dataset.cols = String(cols);
    grid.classList.toggle('empty', list.length === 0);

    /* the shading and the button only exist when there is more than three rows to see */
    const shade = G.el.querySelector('#gshade');
    const moreWrap = G.el.querySelector('#gmorewrap');
    if (shade || moreWrap) {
      const capped = !!G.o.cap3 && list.length > cap;
      if (shade) shade.hidden = !capped;
      if (moreWrap) moreWrap.hidden = !capped;
      G.el.querySelector('#gwrap').classList.toggle('capped', capped);
    }
    const cnt = G.el.querySelector('#gcount');
    if (cnt) {
      const filtering = !!(G.cat || G.q.trim());
      cnt.hidden = !filtering && !G.o.infinite;
      const num = v => (isAr() && window.PF && PF.arDigits ? PF.arDigits(v) : String(v));
      cnt.textContent = filtering ? num(list.length) + ' ' + w.of + ' ' + num(pub().length) : num(list.length) + ' ' + w.work;
    }
    const none = G.el.querySelector('#gnote');
    if (none) { none.hidden = list.length !== 0; none.textContent = w.none; }
    const sent = G.el.querySelector('#gsentinel');
    if (sent) sent.hidden = !(G.o.infinite && cut < list.length);
    /* the newest reach date on show, so the numbers are never presented as live when they are not */
    const stamp = G.el.querySelector('#gstamp');
    const upd = list.slice(0, cut).map(i => (i.stats || {}).updated).filter(Boolean).sort().pop();
    if (stamp) { const isAdmin = document.body.classList.contains('abar-on'); stamp.hidden = !upd || !isAdmin; stamp.textContent = upd ? w.updated + ': ' + upd.slice(0, 10) : ''; }

    /* chips and density reflect the current choice without a rebuild */
    G.el.querySelectorAll('[data-cat]').forEach(b => {
      const on = (b.dataset.cat || '') === G.cat;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
    });
    G.el.querySelectorAll('[data-cols]').forEach(b => {
      const on = Number(b.dataset.cols) === G.cols;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    fitThumbs(grid);
    if (PF().decorateCards) PF().decorateCards();
    if (PF().paintPosters) PF().paintPosters();
  }

  function infinite() {
    if (!G.o.infinite || !('IntersectionObserver' in window)) return;
    const sent = G.el.querySelector('#gsentinel'); if (!sent) return;
    if (G.io) G.io.disconnect();
    G.io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const list = pub().filter(match);
      if (G.shown >= list.length) return;
      G.shown += Math.max(fitCols() * 4, 8);
      render();
    }), { rootMargin: '400px 0px' });
    G.io.observe(sent);
  }

  window.PFGallery = {
    mount(el, opts) {
      G.el = typeof el === 'string' ? document.getElementById(el) : el;
      if (!G.el) return;
      G.o = opts || {};
      if (!G.cols) { let v = 0; try { v = Number(localStorage.getItem(COLS_KEY)) || 0; } catch (e) {} G.cols = [3, 4, 5].indexOf(v) >= 0 ? v : 3; }
      G.shown = 0;
      shell(); render(); infinite();
      if (!PFGallery._resized) {
        PFGallery._resized = true;
        let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(render, 160); });
      }
    },
    refresh() { if (!G.el) return; shell(); render(); infinite(); },
    render,
    get cols() { return G.cols; },
    statsHTML
  };
})();
