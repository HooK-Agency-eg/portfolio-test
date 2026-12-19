/* Admin bar, same shape as the Hook site's. Key icon -> password -> a floating bar over the page.
   Everything reads and writes through the Apps Script backend in config.js; without a URL it edits a local copy. */
(function () {
  const $ = id => document.getElementById(id);
  const cfg = () => (window.SITE_CONFIG || {});
  const API_KEY = 'pf_api';
  /* a URL pasted in Settings wins over config.js on this device, so a redeploy does not need a code change */
  const apiUrl = () => {
    let o = '';
    try { o = localStorage.getItem(API_KEY) || ''; } catch (e) {}
    return o || cfg().apiUrl || '';
  };
  const cfgUrl = () => cfg().apiUrl || '';
  const TOK = 'pf_token';
  const getTok = () => { try { return localStorage.getItem(TOK) || ''; } catch (e) { return ''; } };
  const setTok = t => { try { t ? localStorage.setItem(TOK, t) : localStorage.removeItem(TOK); } catch (e) {} };
  const KEY = 'pf_editor_v1';
  const readLocal = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const writeLocal = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- language ---------- */
  /* the language of the page, whether or not this page runs the main app script
     (about.html has its own script, so it has no PF to ask) */
  const L = () => {
    if (window.PF && window.PF.isAr) return window.PF.isAr() ? 'ar' : 'en';
    try { const saved = localStorage.getItem('pf_lang'); if (saved === 'ar' || saved === 'en') return saved; } catch (e) {}
    const lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (lang) return lang.indexOf('ar') === 0 ? 'ar' : 'en';
    return document.body.classList.contains('ar') ? 'ar' : 'en';
  };

  /* what a pasted video link will do — said at the point of pasting, information only */
  function videoLine(u) {
    const raw = String(u || '').trim();
    const pv = (window.PF && window.PF.parseVideo) ? window.PF.parseVideo(raw) : null;
    if (!raw) return { cls: '', text: T('No video yet — the card shows the poster only.', 'مفيش فيديو لسه — الكارت بيوري الغلاف بس.') };
    if (!pv || pv.kind === 'bad') return { cls: '', text: T('That is not a web address, so it cannot play. Paste the full https:// link, or the platform\'s embed code.', 'ده مش عنوان ويب، فمش هيتشغل. الصق اللينك كامل بـ https://، أو كود الـ embed بتاع المنصة.') };
    if (pv.kind === 'embed' || pv.kind === 'file') return { cls: 'ok', text: T('Plays inside the page.', 'هيتشغل جوه الصفحة.') };
    if (pv.kind === 'needs-resolve') return { cls: '', text: T('Resolving the link…', 'بيجيب اللينك الأصلي…') };
    return { cls: '', text: T('This video cannot play inside the page — the card will show as an image.', 'الفيديو مش متاح للتشغيل جوه الصفحة — الكارت هيظهر كصورة.') };
  }
  const T = (en, ar) => (L() === 'ar' ? ar : en);
  /* the site root, wherever this page sits */
  /* a poster stored as a relative path ("img/card-01.jpg") must resolve against the site root, not
     against the page it happens to be shown on: on /works/ the raw path asked for /works/img/... */
  const assetUrl = u => {
    const v = String(u || '');
    if (!v) return '';
    if (/^(https?:|data:|blob:)/i.test(v)) return v;
    return (window.PF && PF.asset) ? PF.asset(v) : v;
  };
  const SITE_BASE = () => (window.PF && window.PF.SITE_ROOT) ? window.PF.SITE_ROOT : (function () {
    const me = [...document.querySelectorAll('script[src]')].map(s => s.src).find(x => /admin\.js/.test(x));
    return me ? new URL('.', me).href : location.href.replace(/[^/]*$/, '');
  })();
  /* an item's title in the language the panel is in, falling back to the other one */
  const itTitle = it => { const ar = (it && it.ar && it.ar.title) || ''; return L() === 'ar' ? (ar || (it && it.title) || '') : ((it && it.title) || ar); };
  const cur = () => (st.settings.currency || 'EGP');
  const money = n => {
    const v = Number(n || 0);
    const s = Math.abs(v) % 1 === 0 ? String(Math.abs(v)) : Math.abs(v).toFixed(2);
    const withSep = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (v < 0 ? '-' : '') + withSep + ' ' + cur();
  };
  const today = () => new Date().toISOString().slice(0, 10);

  const st = { items: [], settings: {}, clients: [], orders: [], payments: [], videos: [], overview: null,
    in: false, owner: false, money: false, defaultPw: false, bar: null, page: null };

  /* ---------- api ---------- */
  async function api(route, method, body) {
    const url = apiUrl();
    if (!url) return { demo: true };
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ route, method, body: body || null, token: getTok() }) });
    let j = null; try { j = await r.json(); } catch (e) { throw new Error(T('Bad response from the backend', 'رد غير مفهوم من السيرفر')); }
    if (j.s === 401 && route !== '/api/login') { setTok(''); throw new Error(T('Session expired, sign in again', 'انتهت الجلسة، سجّل الدخول تاني')); }
    if ((j.s || 200) >= 400) throw new Error((j.d && j.d.error) || T('Request failed', 'الطلب فشل'));
    /* most routes answer {s, d}; a route that answers with the payload itself (the deployed backend
       still does this for /api/admin/meta) is read as the payload rather than as an empty object */
    const d = j.d || (j.s === undefined ? j : {});
    if (j.token) d.token = j.token;
    return d;
  }

  /* ---------- toasts ---------- */
  let tstack;
  function toast(o) {
    if (!tstack) { tstack = document.createElement('div'); tstack.className = 'toasts'; tstack.setAttribute('aria-live', 'polite'); document.body.appendChild(tstack); }
    const el = document.createElement('div');
    el.className = 'toast ' + (o.kind || '');
    el.innerHTML = '<div class="tt"><span></span>' + (o.closable === false ? '' : '<button class="x" type="button" aria-label="Dismiss">✕</button>') + '</div>' +
      '<div class="bar"><i></i></div>' + (o.note ? '<small></small>' : '') + (o.actions ? '<div class="act"></div>' : '');
    el.querySelector('.tt span').textContent = o.title || '';
    if (o.note) el.querySelector('small').textContent = o.note;
    const bar = el.querySelector('.bar i');
    if (o.progress != null) bar.style.width = Math.round(o.progress * 100) + '%';
    (o.actions || []).forEach(a => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = a.label;
      b.onclick = () => { if (a.fn) a.fn(); el.remove(); };
      el.querySelector('.act').appendChild(b);
    });
    const x = el.querySelector('.x'); if (x) x.onclick = () => el.remove();
    tstack.appendChild(el);
    return {
      el, bar,
      set(p) { bar.style.width = Math.round(p * 100) + '%'; },
      done(title, note) {
        el.className = 'toast ok';
        el.querySelector('.tt span').textContent = title || T('Done', 'تم');
        if (note) {
          let s = el.querySelector('small');
          if (!s) { s = document.createElement('small'); el.appendChild(s); }
          s.textContent = note;
        }
        bar.style.width = '100%';
        setTimeout(() => el.remove(), 3600);
      },
      fail(title, note, actions) {
        el.className = 'toast bad'; el.querySelector('.tt span').textContent = title || T('Failed', 'فشل');
        let s = el.querySelector('small');
        if (note) { if (!s) { s = document.createElement('small'); el.appendChild(s); } s.textContent = note; }
        if (actions && actions.length) {
          let act = el.querySelector('.act');
          if (!act) { act = document.createElement('div'); act.className = 'act'; el.appendChild(act); }
          actions.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a.label; b.onclick = () => { if (a.fn) a.fn(); el.remove(); }; act.appendChild(b); });
        } else setTimeout(() => el.remove(), 7000);
      }
    };
  }

  /* ---------- files ---------- */
  function shrink(file) {
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return Promise.resolve(file);
    return new Promise(res => {
      const img = new Image(), u = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 1400 / Math.max(img.width, img.height));
        URL.revokeObjectURL(u);
        if (k === 1 && file.size < 260000) return res(file);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => res(b || file), 'image/jpeg', .82);
      };
      img.onerror = () => { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  /* pull a poster frame out of a video he picked, so the card has an image without him making one */
  function posterFromVideo(file) {
    return new Promise((res, rej) => {
      const v = document.createElement('video'), u = URL.createObjectURL(file);
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = u;
      const fail = () => { URL.revokeObjectURL(u); rej(new Error(T('Could not read a frame from that video', 'مش قادر أطلع فريم من الفيديو ده'))); };
      v.onerror = fail;
      v.onloadeddata = () => { try { v.currentTime = Math.min(1, (v.duration || 2) / 3); } catch (e) { fail(); } };
      v.onseeked = () => {
        try {
          const c = document.createElement('canvas');
          const k = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
          c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
          c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
          c.toBlob(b => { URL.revokeObjectURL(u); b ? res(b) : fail(); }, 'image/jpeg', .8);
        } catch (e) { fail(); }
      };
      setTimeout(() => { if (!v.duration) fail(); }, 8000);
    });
  }
  /* a pasted mp4 link has no thumbnail to ask a provider for: take a frame out of the video itself,
     the same way an uploaded file gets its poster */
  function posterFromUrl(url) {
    return new Promise((res, rej) => {
      const v = document.createElement('video');
      v.crossOrigin = 'anonymous'; v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('aria-hidden', 'true');
      v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';
      document.body.appendChild(v);
      let over = false;
      const fail = () => { if (over) return; over = true; try { v.remove(); } catch (e) {} rej(new Error(T('Could not read a frame from that video', 'مش قادر أطلع فريم من الفيديو ده'))); };
      v.onerror = fail;
      v.onloadeddata = () => { try { v.currentTime = Math.min(1, (v.duration || 2) / 3); } catch (e) { fail(); } };
      v.onseeked = () => {
        if (over) return;
        try {
          const c = document.createElement('canvas');
          const k = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
          c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
          c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
          c.toBlob(b => { if (over) return; over = true; try { v.remove(); } catch (e) {} b ? res(b) : rej(new Error('blob')); }, 'image/jpeg', .8);
        } catch (e) { fail(); }
      };
      setTimeout(() => { if (!over && !v.duration) fail(); }, 12000);
      v.src = url;
    });
  }
  const b64 = file => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = () => rej(new Error(T('Could not read the file', 'مش قادر أقرا الملف')));
    fr.onload = () => res(String(fr.result).split(',')[1] || '');
    fr.readAsDataURL(file);
  });

  /* the backend takes the file inside the request, so anything past the limit is refused after the
     whole thing has been sent. Say it before the upload starts instead. */
  const MAX_UP_MB = 25;
  function upload(file, onDone, onFail, label) {
    const mb = file.size / (1024 * 1024);
    /* with the Drive client id set, the file goes from this browser straight to his Drive and the
       Apps Script size limit does not apply. Without it, the smaller path below is the fallback. */
    const yt = { ready: ytReady, signIn: ytSignIn, upload: ytUpload };
    if (yt.ready()) {
      const t0 = toast({ title: T('Uploading ', 'بيرفع ') + (label || file.name), note: T('Straight to YouTube as unlisted. You can keep editing.', 'بيرفع على يوتيوب كفيديو غير مدرج. كمّل شغلك عادي.'), progress: 0, closable: false });
      const tEl = document.querySelector('#f-title'), sEl = document.querySelector('#f-sub');
      const titleNow = (tEl && tEl.value.trim()) || file.name.replace(/\.[a-z0-9]+$/i, '');
      const subNow = (sEl && sEl.value.trim()) || '';
      yt.signIn()
        .then(() => yt.upload(file, { title: titleNow, desc: subNow }, f => t0.set(Math.min(.98, f))))
        .then(d => {
          t0.set(1);
          const still = String(d.state || '').toLowerCase() !== 'succeeded';
          t0.done(T('Uploaded to YouTube', 'اترفع على يوتيوب'),
            (d.watch || d.url) + (still ? ' — ' + T('YouTube is still processing it; it plays once that finishes.', 'يوتيوب لسه بيعالجه؛ هيشتغل أول ما يخلص.') : ''));
          onDone && onDone({ url: d.watch || d.url, fileId: d.id, state: d.state });
        })
        .catch(err => {
          const msg = String(err && err.message || '');
          const note = /no client id|popup|access_denied|idpiframe|no token/i.test(msg)
            ? T('Google sign-in did not finish, so the video was not sent. Sign in with your Google account and try again.', 'تسجيل الدخول بجوجل مكملش، فالفيديو ما اتبعتش. سجّل الدخول بحساب جوجل وجرّب تاني.')
            : T('Upload failed', 'الرفع فشل') + ': ' + msg;
          t0.fail(T('Upload failed', 'الرفع فشل'), note, [{ label: T('Retry', 'جرّب تاني'), fn: () => upload(file, onDone, onFail, label) }]);
          onFail && onFail(err);
        });
      return;
    }
    if (mb > MAX_UP_MB) {
      const msg = T('This file is ' + (Math.round(mb * 10) / 10) + ' MB and the limit is ' + MAX_UP_MB + ' MB. Paste a YouTube, Vimeo, TikTok or Instagram link instead.',
        'الملف ده ' + (Math.round(mb * 10) / 10) + ' ميجا والحد ' + MAX_UP_MB + ' ميجا. الصق لينك يوتيوب أو فيميو أو تيك توك أو إنستجرام بدل كده.');
      toast({ title: T('Too large to upload', 'الملف كبير على الرفع'), note: msg }).fail();
      onFail && onFail(new Error(msg));
      return;
    }
    const t = toast({ title: T('Uploading ', 'بيرفع ') + (label || file.name), note: T('You can keep editing while this runs.', 'كمّل شغلك عادي وهو بيرفع.'), progress: 0, closable: false });
    const run = () => {
      shrink(file).then(blob => b64(blob)).then(data => new Promise((res, rej) => {
        if (!apiUrl()) return rej(new Error(T('No backend yet — add the Apps Script URL in config.js', 'مفيش سيرفر لسه — ضيف لينك Apps Script في config.js')));
        const xhr = new XMLHttpRequest();
        xhr.upload.onprogress = e => { if (e.lengthComputable) t.set(Math.min(.96, e.loaded / e.total)); };
        xhr.onerror = () => rej(new Error(T('Network error', 'مشكلة في الشبكة')));
        xhr.onload = () => {
          let j = null; try { j = JSON.parse(xhr.responseText); } catch (e) {}
          if (!j) return rej(new Error(T('Bad response from the backend', 'رد غير مفهوم من السيرفر')));
          const d = j.d || j;
          if ((j.s || xhr.status) >= 400 || (d && d.error)) return rej(new Error((d && d.error) || T('Upload failed', 'الرفع فشل')));
          res(d);
        };
        xhr.open('POST', apiUrl(), true);
        xhr.setRequestHeader('content-type', 'text/plain;charset=utf-8');
        xhr.send(JSON.stringify({ route: '/api/admin/upload', method: 'POST', token: getTok(), body: { b64: data, name: file.name, mime: file.type } }));
      }))
        .then(d => { t.set(1); t.done(T('Uploaded', 'تم الرفع'), file.name); onDone && onDone(d); })
        .catch(err => { t.fail(T('Upload failed', 'الرفع فشل'), err.message, [{ label: T('Retry', 'جرّب تاني'), fn: run }]); onFail && onFail(err); });
    };
    run();
  }

  /* ---------- YouTube, straight from the browser ----------
     The owner signs in once with his own Google account and the video goes from this browser to
     his own channel as an unlisted upload; Apps Script never carries the bytes, so there is no
     size ceiling. The site then plays it through the ordinary YouTube path. */
  const YT_SCOPE = 'https://www.googleapis.com/auth/youtube.upload';
  let gTok = '', gExp = 0;
  const ytClientId = () => String((window.SITE_CONFIG || {}).youtubeClientId || '').trim();
  function loadGIS() {
    return new Promise((resolve, reject) => {
      if (window.google && google.accounts && google.accounts.oauth2) return resolve(true);
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
      s.onload = () => resolve(true); s.onerror = () => reject(new Error('google script'));
      document.head.appendChild(s);
    });
  }
  async function ytSignIn() {
    const id = ytClientId();
    if (!id) throw new Error('no client id');
    await loadGIS();
    return new Promise((resolve, reject) => {
      const c = google.accounts.oauth2.initTokenClient({
        client_id: id, scope: YT_SCOPE,
        callback: res => {
          if (!res || !res.access_token) return reject(new Error('no token'));
          gTok = res.access_token;
          gExp = Date.now() + (Number(res.expires_in || 3600) * 1000);
          resolve(gTok);
        }
      });
      try { c.requestAccessToken({ prompt: '' }); } catch (e) { reject(e); }
    });
  }
  const ytReady = () => !!ytClientId();
  async function ytToken() {
    if (gTok && Date.now() < gExp - 60000) return gTok;
    return ytSignIn();
  }
  /* resumable upload in 8 MB slices: a long edit never has to sit in one request */
  async function ytUpload(file, meta, onProgress) {
    const tok = await ytToken();
    const title = String((meta && meta.title) || file.name || 'Untitled').slice(0, 100);
    const desc = String((meta && meta.desc) || '').slice(0, 4900) || 'Uploaded from the portfolio panel.';
    const body = {
      snippet: { title: title, description: desc, categoryId: String((meta && meta.categoryId) || '22') },
      status: { privacyStatus: 'unlisted', selfDeclaredMadeForKids: false }
    };
    const start = await fetch('https://youtube.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
      { method: 'POST',
        headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Length': String(file.size), 'X-Upload-Content-Type': file.type || 'video/*' },
        body: JSON.stringify(body) });
    if (!start.ok) throw new Error('youtube start ' + start.status);
    const session = start.headers.get('Location');
    if (!session) throw new Error('no session');
    const CH = 8 * 1024 * 1024;
    let at = 0, out = null;
    while (at < file.size) {
      const end = Math.min(at + CH, file.size);
      const r = await fetch(session, { method: 'PUT', headers: { 'Content-Range': 'bytes ' + at + '-' + (end - 1) + '/' + file.size }, body: file.slice(at, end) });
      if (r.status === 200 || r.status === 201) { try { out = await r.json(); } catch (e) {} at = end; break; }
      if (r.status !== 308) throw new Error('youtube chunk ' + r.status);
      at = end;
      if (onProgress) onProgress(at / file.size);
    }
    if (!out) {
      const r2 = await fetch(session, { method: 'PUT', headers: { 'Content-Range': 'bytes */' + file.size, 'Content-Length': '0' } }).catch(() => null);
      try { out = r2 ? await r2.json() : null; } catch (e) {}
    }
    const id = (out && out.id) || '';
    if (!id) throw new Error('no video id');
    return { id: id, url: 'https://youtu.be/' + id, watch: 'https://www.youtube.com/watch?v=' + id,
      state: (out && out.status && out.status.uploadStatus) || 'uploaded' };
  }

  /* ---------- drafts ---------- */
  const dkey = id => 'pf_draft_' + (id || 'new');
  const saveDraft = (id, obj) => { try { localStorage.setItem(dkey(id), JSON.stringify(obj)); } catch (e) {} };
  const getDraft = id => { try { return JSON.parse(localStorage.getItem(dkey(id)) || 'null'); } catch (e) { return null; } };
  const clearDraft = id => { try { localStorage.removeItem(dkey(id)); } catch (e) {} };

  /* ---------- sign in ---------- */
  function askPassword() {
    const w = document.createElement('div');
    w.className = 'dlg';
    w.innerHTML = '<form class="loginbox" novalidate><h3>' + esc(T('Editing this site', 'تعديل الموقع')) + '</h3>' +
      '<p class="sub">' + esc(T('Enter the password to open the editing tools.', 'اكتب الباسورد عشان تفتح أدوات التعديل.')) + '</p>' +
      '<div class="field"><label for="pfpw">' + esc(T('Password', 'الباسورد')) + '</label><input id="pfpw" type="password" autocomplete="current-password" required></div>' +
      '<div class="err" id="pferr"></div>' +
      '<div class="sheetfoot"><button class="btn pri" type="submit">' + esc(T('Open', 'افتح')) + '</button><button class="btn gh" type="button" data-x>' + esc(T('Cancel', 'إلغاء')) + '</button></div></form>';
    document.body.appendChild(w);
    const f = w.querySelector('form'), inp = w.querySelector('#pfpw'), err = w.querySelector('#pferr');
    w.addEventListener('click', e => { if (e.target === w) w.remove(); });
    w.querySelector('[data-x]').onclick = () => w.remove();
    /* focus without letting the browser scroll the page under the overlay */
    setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }, 50);
    f.onsubmit = async e => {
      e.preventDefault();
      err.textContent = '';
      const pw = inp.value;
      if (!pw) { err.textContent = T('Type the password first.', 'اكتب الباسورد الأول.'); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      try {
        const d = await api('/api/login', 'POST', { password: pw });
        if (!d || !d.token) throw new Error(T('Wrong password.', 'الباسورد غلط.'));
        setTok(d.token);
        w.remove();
        busyKey(true);
        try { await open(); } finally { busyKey(false); }
      } catch (e2) {
        err.textContent = e2.message;
        inp.select();
      } finally { btn.disabled = false; }
    };
  }

  async function open() {
    if (st.opening) return;
    st.opening = true;
    let d = null;
    try { d = await api('/api/admin/data', 'GET'); }
    /* no session, or a dead one: the header goes back to the key instead of staying blank */
    catch (e) { avatar(false); toast({ title: T('Could not load the panel', 'مش قادر أحمّل اللوحة'), note: e.message }).fail(); return; }
    finally { st.opening = false; }
    st.in = true;
    st.owner = !!d.owner;
    st.money = d.money !== false;
    st.defaultPw = !!d.defaultPassword;
    st.items = (d.items || []).slice();
    /* a panel that comes back with no items must not wipe a site that is already showing some:
       that is what made the slider empty itself the moment he signed in */
    if (!st.items.length && window.PF && window.PF.state && window.PF.state.items.length) st.items = window.PF.state.items.slice();
    st.settings = d.settings || {};
    st.clients = d.clients || []; st.orders = d.orders || []; st.payments = d.payments || []; st.videos = d.videos || []; st.overview = d.overview || null;
    document.body.classList.add('abar-on');
    drawBar(); decorate(); refreshPublic(); avatar(true); syncClientsNav();
    if (document.body.dataset.page === 'works' || document.body.dataset.page === 'about') syncClientsNav();
    if (window.PF) { window.PF.inlineMode(true); window.PF.onItemSave = saveInlineItem; window.PF.onSettingsSave = saveInlineSettings; }
  }

  function logout() {
    api('/api/logout', 'POST').catch(() => {});
    setTok('');
    st.in = false; st.owner = false; st.money = false;
    if (st.bar) { st.bar.remove(); st.bar = null; }
    closePage();
    document.body.classList.remove('abar-on');
    document.querySelectorAll('.edit').forEach(b => b.remove());
    document.body.classList.remove('inline-on');
    document.querySelectorAll('.sheet,.pagewrap,.editor,.dlg').forEach(x => x.remove());
    avatar(false);
    syncClientsNav();
    /* the page itself goes back to its signed-out state, so nothing stays on screen after logout */
    const pg = document.body.dataset.page;
    if (pg === 'money') moneyLanding();
    if (pg === 'dashboard') dashboardLanding();
    if (pg === 'clients') clientsLanding();
    document.body.classList.remove('text-edit');
    if (window.PF) window.PF.inlineMode(false);
    refreshPublic();
  }

  /* the management pages carry the same bar as the site but not the site's script, so the phone
     menu is wired here: without it the links stayed invisible with no way to open them */
  function wireBurger() {
    const b = $('burger'), l = $('links');
    if (!b || !l) return;
    b.addEventListener('click', () => {
      const open = l.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    l.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      l.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
    }));
  }

  /* ---------- the key / avatar ---------- */
  /* signing in used to close the dialog and then sit silent while the panel loaded, so the button
     looked jammed. It now spins from the moment the password is accepted until the tools are up. */
  function busyKey(on) {
    const k = $('key');
    if (!k) return;
    k.classList.toggle('busy', !!on);
    if (on) { k.setAttribute('aria-busy', 'true'); k.disabled = true; }
    else { k.removeAttribute('aria-busy'); k.disabled = false; }
  }
  function avatar(on) {
    const k = $('key');
    if (!k) return;
    k.classList.remove('restoring');
    k.classList.toggle('signed', !!on);
    k.classList.toggle('has-note', !!on && !!st.defaultPw);
    if (on && st.defaultPw) k.setAttribute('title', T('You are on the starting password', 'لسه على الباسورد الافتراضي'));
    else k.removeAttribute('title');
    if (on) {
      /* a person, not a letter: the account button reads as an account at a glance */
      k.innerHTML = '<span class="av" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.3" r="3.5"/><path d="M5.1 19.6c.85-3.5 3.5-5.3 6.9-5.3s6.05 1.8 6.9 5.3"/></svg></span>';
      k.setAttribute('aria-label', T('Account menu', 'حسابك'));
      k.setAttribute('aria-haspopup', 'menu');
      k.setAttribute('aria-expanded', 'false');
      k.onclick = e => { e.preventDefault(); e.stopPropagation(); toggleMenu(k); };
    } else {
      /* a key, drawn large enough to read at 17px: bow on the left, shaft and two teeth */
      k.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21"/><path d="M17.5 12v3.2"/><path d="M20.5 12v2.4"/></svg>';
      k.setAttribute('aria-label', T('Editing tools', 'أدوات التعديل'));
      k.onclick = e => {
        e.preventDefault();
        if (!getTok()) return askPassword();
        if (st.opening) return;
        busyKey(true);
        open().finally(() => busyKey(false));
      };
    }
  }

  /* ---------- the account menu ----------
     Closed by default. Opens on the person button, closes on an outside click, on Escape, or when
     one of its entries is used. The dashboard entry only exists while signed in. */
  let menuEl = null;
  function closeMenu() {
    if (menuEl) { menuEl.remove(); menuEl = null; }
    const k = $('key'); if (k) k.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', outsideMenu, true);
    document.removeEventListener('keydown', menuKeys, true);
  }
  /* the menu is a popup, so a language change rebuilds it in place instead of closing it */
  function refreshMenu() {
    if (!menuEl) return;
    const k = $('key');
    closeMenu();
    if (k && k.classList.contains('signed')) toggleMenu(k);
  }
  function outsideMenu(e) {
    const inKey = e.target && e.target.closest && e.target.closest('#key');
    if (menuEl && !menuEl.contains(e.target) && !inKey) closeMenu();
  }
  function menuKeys(e) { if (e.key === 'Escape') { closeMenu(); const k = $('key'); if (k) k.focus(); } }
  function toggleMenu(btn) {
    if (menuEl) { closeMenu(); return; }
    const ar = L() === 'ar';
    const m = document.createElement('div');
    m.className = 'acctmenu';
    m.setAttribute('role', 'menu');
    const add = (label, target, tag, cls) => {
      const b = document.createElement(tag || 'button');
      b.innerHTML = label;
      b.setAttribute('role', 'menuitem');
      if (tag === 'a') b.href = target; else b.onclick = target;
      if (cls) b.className = cls;
      m.appendChild(b);
    };
    /* his order: account settings, then log out, with the dashboard last. The two links sit at the
       top and bottom of the panel with log out alone in the middle, so it never reads as one more
       thing to click by accident. */
    const ico = s => '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;margin-inline-end:8px">' + s + '</svg>';
    add(ico('<circle cx="12" cy="8.3" r="3.5"/><path d="M5.1 19.6c.85-3.5 3.5-5.3 6.9-5.3s6.05 1.8 6.9 5.3"/>') + (ar ? 'إعدادات حسابك' : 'Account settings'), () => { closeMenu(); accountSheet(); });
    m.appendChild(Object.assign(document.createElement('div'), { className: 'acctsep' }));
    add(ico('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>') + (ar ? 'اطلع' : 'Log out'), () => { closeMenu(); logout(); }, 'button', 'danger');
    if (st.owner) {
      m.appendChild(Object.assign(document.createElement('div'), { className: 'acctsep' }));
      add(ico('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>') + (ar ? 'الأرقام' : 'Dashboard'), new URL('admin/dashboard/', SITE_BASE()).href, 'a');
    }
    document.body.appendChild(m);
    menuEl = m;
    /* the panel hangs from the avatar, its right edge on the avatar's right edge, and it turns
       upwards instead of running off the bottom or the side of a narrow window */
    const r = btn.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
    /* the circle, not the button box around it: the panel lines up with what he sees */
    const dot = btn.querySelector('.av');
    const rightEdge = dot ? dot.getBoundingClientRect().right : r.right;
    const top = (r.bottom + 10 + h > innerHeight - 8) ? Math.max(8, r.top - h - 10) : r.bottom + 10;
    m.style.top = Math.round(top) + 'px';
    m.style.left = Math.round(Math.max(8, Math.min(rightEdge, innerWidth - 8) - w)) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    setTimeout(() => {
      document.addEventListener('click', outsideMenu, true);
      document.addEventListener('keydown', menuKeys, true);
    }, 0);
  }

  /* ---------- the bar ---------- */
  function drawBar() {
    if (st.bar) st.bar.remove();
    const bar = document.createElement('div');
    bar.className = 'abar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', T('Editing tools', 'أدوات التعديل'));
    const tg = document.createElement('button');
    tg.className = 'abartog'; tg.type = 'button'; tg.innerHTML = '✎';
    tg.setAttribute('aria-label', T('Editing tools', 'أدوات التعديل'));
    tg.onclick = () => { const m = bar.classList.toggle('min'); tg.setAttribute('aria-expanded', m ? 'false' : 'true'); };
    bar.appendChild(tg);
    const b = document.createElement('b'); b.textContent = T('Admin', 'إدارة'); bar.appendChild(b);
    const add = (label, fn) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = label; x.onclick = fn; bar.appendChild(x); return x; };
    add(T('+ Work', '+ شغل'), () => editItem(-1));
    add(T('Sections', 'الأقسام'), sectionsSheet);
    const ep = add(T('Edit page', 'تعديل الصفحة'), () => pageEdit(ep));
    add(T('Contact info', 'بيانات التواصل'), contactSheet);
    add(T('Refresh numbers', 'تحديث الأرقام'), refreshNumbers);
    add(T('Social links', 'السوشيال'), socialSheet);
    /* clients, orders and payments live on their own page, not over the portfolio */
    if (st.money) {
      const go = document.createElement('a');
      go.className = 'abarlink';
      go.href = new URL('admin/', SITE_BASE()).href;
      go.textContent = T('Management', 'الإدارة');
      bar.appendChild(go);
    }
    add(T('Settings', 'الإعدادات'), settingsSheet);
    add(T('Logout', 'خروج'), logout);
    document.body.appendChild(bar);
    st.bar = bar;
    syncClientsNav();
  }

  /* On demand, never on a timer: the panel asks the server which of his videos publish their
     numbers, writes back the ones that answered, and says plainly how many had no source. */
  async function refreshNumbers() {
    if (!apiUrl()) return;
    const t = toast({ title: T('Refreshing the numbers…', 'بيحدّث الأرقام…'), note: '' });
    let d = null;
    try { d = await api('/api/admin/refresh', 'POST', { action: 'now' }); }
    catch (e) { t.fail(T('Could not refresh', 'مقدرش يحدّث'), e.message); return; }
    const results = (d && d.results) || [];
    const good = results.filter(r => r.ok);
    const st2 = (d && d.status) || {};
    for (const r of good) {
      const it = st.items.find(x => x.id === r.id);
      if (!it) continue;
      /* shares come back from the TikTok page too: carried through so the panel shows what the Sheet
         now holds instead of a stale zero */
      it.stats = {
        views: r.views, likes: r.likes, comments: r.comments,
        shares: r.shares != null ? r.shares : ((it.stats && it.stats.shares) || 0),
        updated: new Date().toISOString()
      };
    }
    const skipped = results.length - good.length;
    const noHandle = results.filter(r => r.reason === 'needs-handle').length;
    const noPage = results.filter(r => r.reason === 'tiktok-page-refused' && r.skipped !== 'refused-before').length;
    const refusedBefore = results.filter(r => r.skipped === 'refused-before').length;
    /* what each platform can give, and what it still needs: this is the line that answers
       "why are the Instagram numbers still manual" without him having to ask */
    const provs = Array.isArray(d && d.providers) ? d.providers : [];
    const ready = provs.filter(p => p.ready).map(p => p.platform);
    /* "needs X" alone would read as "paste a token and it works": the connector itself is not built
       yet for the three Meta/TikTok routes, and the line says so */
    const need = provs.filter(p => !p.ready).map(p => p.platform + ' → ' + (p.built === false ? p.needs + ' (connector not built)' : p.needs));
    const provLine = provs.length
      ? T('ready: ' + (ready.join(', ') || 'none') + ' · needs setup: ' + (need.join(', ') || 'none'),
          'جاهز: ' + (ready.join(', ') || 'مفيش') + ' · محتاج إعداد: ' + (need.join(', ') || 'مفيش'))
      : '';
    const hh0 = (st2.hour != null ? ('0' + st2.hour).slice(-2) : '03') + ':' + ('0' + (st2.minute || 0)).slice(-2);
    const sched = st2.enabled
      ? T(' · auto refresh daily at ' + hh0, ' · التحديث التلقائي كل يوم الساعة ' + hh0)
      : T(' · auto refresh is off', ' · التحديث التلقائي مقفول');
    const keyNote = st2.configured ? '' : T(' · add the YouTube key first', ' · ضيف مفتاح يوتيوب الأول');
    if (!good.length) {
      t.fail(T('No source answered', 'مفيش مصدر رد'),
        T(skipped + ' videos publish no numbers this way', skipped + ' فيديو مش بينشر أرقامه بالطريقة دي') + keyNote + sched + (provLine ? ' · ' + provLine : ''));
      return;
    }
    t.done(T('Numbers refreshed', 'الأرقام اتحدّثت'),
      T(good.length + ' updated, ' + skipped + ' without a source', good.length + ' اتحدّثوا، ' + skipped + ' من غير مصدر')
        + (noHandle ? T(' · ' + noHandle + ' Instagram items need an account handle', ' · ' + noHandle + ' بوست إنستجرام محتاج اسم الحساب') : '')
        + (noPage ? T(' · ' + noPage + ' TikTok page returned no counters, numbers kept', ' · ' + noPage + ' صفحة تيك توك مرجّعتش أرقام، الأرقام القديمة فضلت') : '')
        + (refusedBefore ? T(' · ' + refusedBefore + ' TikTok item left alone, it refused last time', ' · ' + refusedBefore + ' بوست تيك توك اتساب، كان رفض قبل كده') : '')
        + keyNote + sched + (provLine ? ' · ' + provLine : ''));
  }

  /* pencil on every card + clicking a card opens the editor */
  function decorate() {
    /* the card itself belongs to the site: a click opens the lightbox for everyone, signed in or
       not. The pencil is the only way into the editor. A visitor gets no pencil at all - logout
       repaints the gallery, and without this the pencils came straight back. */
    if (!st.in) { document.querySelectorAll('.edit').forEach(b => b.remove()); return; }
    if (!decorate._wired) decorate._wired = true;
    document.querySelectorAll('.wcard').forEach(card => {
      if (card.querySelector('.edit')) return;
      const id = card.dataset.id;
      const btn = document.createElement('button');
      btn.className = 'edit'; btn.type = 'button'; btn.innerHTML = '✎';
      btn.setAttribute('aria-label', T('Edit this item', 'عدّل العنصر ده'));
      btn.onclick = e => { e.stopPropagation(); e.preventDefault(); editItem(id); };
      card.appendChild(btn);
    });
    document.querySelectorAll('#fan .card').forEach(card => {
      if (card.querySelector('.edit')) return;
      const btn = document.createElement('button');
      btn.className = 'edit'; btn.type = 'button'; btn.innerHTML = '✎';
      btn.setAttribute('aria-label', T('Edit this item', 'عدّل العنصر ده'));
      btn.onclick = e => {
        e.stopPropagation(); e.preventDefault();
        const list = window.PF ? window.PF.state.items : st.items;
        const cur = list.find(x => x.title === (card.querySelector('img') || {}).alt);
        if (cur) editItem(cur.id);
      };
      card.appendChild(btn);
    });
  }

  function refreshPublic() {
    if (!window.PF) return;
    window.PF.state.items = st.items.slice();
    window.PF.DATA.settings = Object.assign({}, window.PF.DATA.settings, st.settings);
    if (document.body.dataset.page === 'works' && window.PF.repaint) window.PF.repaint();
    else if (window.PF.renderAll) window.PF.renderAll();
    decorate();
  }
  function persist() { if (!apiUrl()) writeLocal({ items: st.items, settings: st.settings }); }

  async function reload() {
    try {
      const d = await api('/api/admin/data', 'GET');
      st.items = (d.items || []).slice();
      st.settings = d.settings || st.settings;
      st.clients = d.clients || []; st.orders = d.orders || []; st.payments = d.payments || []; st.videos = d.videos || []; st.overview = d.overview || null;
      st.money = d.money !== false;
      refreshPublic();
    } catch (e) { toast({ title: T('Could not refresh', 'مش قادر أحدّث'), note: e.message }); }
  }

  /* ---------- saving what he typed straight onto the page ---------- */
  async function saveInlineItem(item) {
    const i = st.items.findIndex(x => x.id === item.id);
    if (i >= 0) st.items[i] = item; else st.items.push(item);
    persist();
    const t = toast({ title: T('Saving…', 'بيحفظ…'), progress: .4 });
    try { if (apiUrl()) await api('/api/admin/item', 'POST', { item }); t.done(T('Saved', 'اتحفظ'), item.title); }
    catch (e) { t.fail(T('Not saved', 'مش اتحفظ'), e.message); }
  }
  async function saveInlineSettings(settings) {
    st.settings = settings; persist();
    const t = toast({ title: T('Saving…', 'بيحفظ…'), progress: .4 });
    try { if (apiUrl()) await api('/api/admin/settings', 'POST', { settings }); t.done(T('Saved', 'اتحفظ')); }
    catch (e) { t.fail(T('Not saved', 'مش اتحفظ'), e.message); }
  }

  /* ---------- dialogs ---------- */
  /* one sheet at a time: a sheet opened from inside another replaces it instead of stacking */
  function closeSheets(except) {
    document.querySelectorAll('.sheet,.editor,.dlg').forEach(x => { if (x !== except) x.remove(); });
  }
  function sheet(title, sub, html, mount) {
    closeSheets();
    const w = document.createElement('div');
    w.className = 'sheet';
    w.innerHTML = '<form class="sheetbox" novalidate><h3>' + esc(title) + '</h3>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + html + '</form>';
    document.body.appendChild(w);
    const f = w.querySelector('form');
    w.addEventListener('click', e => { if (e.target === w) w.remove(); });
    w.querySelectorAll('[data-x]').forEach(b => b.onclick = () => w.remove());
    const close = () => w.remove();
    if (mount) mount(w, f, close);
    return w;
  }
  const field = (id, label, val, type) => '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' +
    (type === 'area' ? '<textarea id="' + id + '">' + esc(val || '') + '</textarea>' : '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '">') + '</div>';
  const foot = (msgId, closeLabel) => '<div class="sheetfoot"><button class="btn pri" type="submit">' + esc(T('Save', 'حفظ')) + '</button>' +
    '<button class="btn gh" type="button" data-x>' + esc(closeLabel || T('Cancel', 'إلغاء')) + '</button><span class="sp"></span><small id="' + msgId + '" style="font-size:.7rem"></small></div>';

  function closePage() { if (st.page) { st.page.remove(); st.page = null; } document.body.classList.remove('page-on'); }
  function page(title, html, mount) {
    closePage();
    const w = document.createElement('div');
    w.className = 'pagewrap';
    w.innerHTML = '<div class="page"><div class="pagehead"><h2>' + esc(title) + '</h2>' +
      '<button class="btn gh" type="button" data-x>' + esc(T('Close', 'قفل')) + '</button></div><div class="pagebody">' + html + '</div></div>';
    document.body.appendChild(w);
    document.body.classList.add('page-on');
    st.page = w;
    w.querySelector('[data-x]').onclick = closePage;
    w.addEventListener('click', e => { if (e.target === w) closePage(); });
    if (mount) mount(w);
    return w;
  }

  /* ---------- one work item ---------- */
  function editItem(ref, preset) {
    /* no session, no editor: a visitor never reaches the form */
    if (!st.in) { toast({ title: T('Sign in to edit', 'سجّل الدخول عشان تعدّل'), note: T('The panel is open to the owner only.', 'اللوحة للمالك بس.') }).fail(); return; }
    const isNew = ref === -1 || ref === 'new';
    const base = preset || (isNew
      ? { id: '', label: '', title: '', subtitle: '', image: '', video: '', link: '', duration: '', published: true, pinned: false }
      : st.items.find(x => x.id === ref) || {});
    const draft = (!preset && !isNew) ? getDraft(base.id) : null;
    const it = Object.assign({}, base, draft || {});
    const idx = isNew ? -1 : st.items.findIndex(x => x.id === it.id);
    const ar = it.ar || {};

    closeSheets();
    const w = document.createElement('div');
    w.className = 'editor';
    w.innerHTML =
      '<form class="eform" novalidate>' +
      '<div class="ehead"><b>' + esc(isNew ? T('New work', 'شغل جديد') : T('Edit work', 'تعديل شغل')) + '</b>' +
      '<div class="sp"><button class="btn gh" type="button" data-x>' + esc(T('Close', 'قفل')) + '</button></div></div>' +
      '<div class="ebody">' +
      '<div class="ebuild">' +
      '<div class="thumbpick" id="pick">' + (it.image ? '<img alt="" src="' + esc(assetUrl(it.image)) + '">'
        : '<img class="fallback" alt="" src="' + esc(assetUrl('img/card-01.jpg')) + '"><span class="ph">' + esc(T('No poster yet — the card shows this placeholder. Upload one, or grab a frame from the video.', 'مفيش غلاف لسه — الكارت بيوري الصورة المبدئية دي. ارفع غلاف أو خد فريم من الفيديو.')) + '</span>') + '</div>' +
      /* a live card, so he sees what he is making before he saves it */
      '<div class="minicard" id="minicard" aria-hidden="true">' +
        '<div class="mthumb"><img id="mc-img" alt="" src="' + esc(assetUrl(it.image || 'img/card-01.jpg')) + '"></div>' +
        '<div class="mmeta"><span class="mlab" id="mc-lab">' + esc(it.label || '') + '</span>' +
        '<b id="mc-title">' + esc(it.title || T('Your title', 'العنوان بتاعك')) + '</b>' +
        '<span class="msub" id="mc-sub">' + esc(it.subtitle || '') + '</span>' +
        '<span class="mdur" id="mc-dur">' + esc((window.PF && PF.durText) ? PF.durText(it.duration) : (it.duration || '')) + '</span></div>' +
      '</div></div>' +
      '<div class="field"><label for="f-video">' + esc(T('Video — YouTube or Vimeo link, or upload an mp4', 'الفيديو — لينك يوتيوب أو فيميو، أو ارفع mp4')) + '</label>' +
      '<input id="f-video" value="' + esc(it.video || '') + '" placeholder="https://youtu.be/…"></div>' +
      '<div class="field"><label for="f-account">' + esc(T('Account handle (for Instagram numbers)', 'اسم الحساب (لأرقام إنستجرام)')) + '</label>' +
      '<input id="f-account" value="' + esc(it.account || '') + '" placeholder="@client.account" dir="ltr">' +
      '<p class="hint" style="margin:6px 0 0">' + esc(T('Only needed for Instagram: the post is matched by this handle and its own link, never by guessing.', 'محتاج لإنستجرام بس: البوست بيتطابق بالاسم واللينك، من غير تخمين.')) + '</p></div>' +
      '<p class="vstate" id="vstate"></p>' +
      '<div class="filepick"><label class="btn gh">' + esc(T('Upload video', 'ارفع فيديو')) + '<input type="file" accept="video/mp4,video/webm,video/quicktime" id="filev"></label>' +
      '<label class="btn gh">' + esc(T('Upload poster', 'ارفع صورة غلاف')) + '<input type="file" accept="image/*" id="file"></label>' +
      '<button class="btn gh" type="button" id="grab">' + esc(T('Grab frame from video', 'خد فريم من الفيديو')) + '</button>' +
      '<button class="btn gh" type="button" id="clearimg">' + esc(T('Clear poster', 'امسح الغلاف')) + '</button></div>' +
      field('f-img', T('Poster image URL (optional)', 'لينك صورة الغلاف (اختياري)'), it.image) +
      '<h5 class="langhead">' + esc(T('English', 'إنجليزي')) + '</h5>' +
      field('f-label', T('Small label', 'الليبل الصغير'), it.label) +
      field('f-title', T('Title — use “Client / Campaign” for two lines', 'العنوان — استخدم «العميل / الكامبين» عشان سطرين'), it.title) +
      field('f-sub', T('One-line subtitle', 'سطر واحد تحت العنوان'), it.subtitle) +
      '<h5 class="langhead">' + esc(T('Arabic', 'عربي')) + '</h5>' +
      field('f-label-ar', T('Small label', 'الليبل الصغير'), ar.label) +
      field('f-title-ar', T('Title', 'العنوان'), ar.title) +
      field('f-sub-ar', T('Subtitle', 'السطر اللي تحته'), ar.subtitle) +
      '<div class="grid2">' + field('f-dur', T('Duration', 'المدة'), (window.PF && PF.durText) ? PF.durText(it.duration) : (it.duration || '')) +
      '<div class="field"><label for="f-pub">' + esc(T('On the site', 'ظاهر على الموقع')) + '</label><select id="f-pub">' +
      '<option value="1"' + (it.published !== false ? ' selected' : '') + '>' + esc(T('Shown', 'ظاهر')) + '</option>' +
      '<option value="0"' + (it.published === false ? ' selected' : '') + '>' + esc(T('Hidden', 'مخفي')) + '</option></select></div></div>' +
      '<label class="checkrow" for="f-pin"><input id="f-pin" type="checkbox"' + (it.pinned ? ' checked' : '') + '><span>' + esc(T('Pin in the slider', 'ثبّته في السلايدر')) + '</span></label>' +
      '<p class="hint" style="margin:0 0 14px">' + esc(T('The slider shows vertical (9:16) work only, the five newest. A horizontal cut stays in the gallery. A pinned item keeps its place and is not pushed out by newer ones; five pinned at most.', 'السلايدر بياخد الفيديوهات الطولية (9:16) بس، آخر ٥. أي شغل عريض بيفضل في المعرض. المثبّت بيفضل مكانه ومش بينزل لما ترفع جديد، و٥ مثبتين بالكتير.')) + '</p>' +
      (function () {
        const st = it.stats || {};
        const num = (id, label, v) => '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" type="number" min="0" step="1" value="' + (v ? String(v) : '') + '" placeholder="0"></div>';
        return '<h5 class="langhead">' + esc(T('Reach', 'الوصول')) + '</h5>' +
          '<div class="grid2">' + num('f-views', T('Views', 'مشاهدات'), st.views) + num('f-likes', T('Likes', 'لايكات'), st.likes) + '</div>' +
          '<div class="grid2">' + num('f-comments', T('Comments', 'تعليقات'), st.comments) + num('f-shares', T('Shares', 'مشاركات'), st.shares) + '</div>' +
          '<p class="hint" style="margin:0 0 14px">' + esc(T('Filled every hour from the video link wherever the platform allows it. A number typed here is kept as it is, with the date below.',
            'بيتحدث كل ساعة من لينك الفيديو لو المنصة بتسمح. أي رقم تكتبه هنا بيفضل زي ما هو، والتاريخ اللي تحت بيتحدث.')) +
            (st.updated ? '<br>' + esc(T('Last updated', 'آخر تحديث')) + ': ' + esc(String(st.updated).slice(0, 10)) : '') + '</p>';
      })() +
      '<div class="field"><label for="f-cat">' + esc(T('Category', 'القسم')) + '</label><select id="f-cat">' +
      '<option value="">' + esc(T('No category', 'بدون قسم')) + '</option>' +
      cats().map(c => '<option value="' + esc(c.id) + '"' + (it.category === c.id ? ' selected' : '') + '>' + esc(catName(c)) + '</option>').join('') +
      '<option value="__new">' + esc(T('+ New category…', '+ قسم جديد…')) + '</option></select></div>' +
      '<div class="field" id="c-newwrap" hidden><label for="f-cat-new">' + esc(T('New category name', 'اسم القسم الجديد')) + '</label>' +
      '<div class="pair"><input id="f-cat-new" placeholder="English"><input id="f-cat-new-ar" placeholder="عربي"></div></div>' +
      field('f-link', T('Or an outside link (used when there is no video)', 'أو لينك خارجي (لو مفيش فيديو)'), it.link) +
      '</div>' +
      '<div class="efoot"><button class="btn pri" type="submit">' + esc(T('Save', 'حفظ')) + '</button>' +
      (isNew ? '' : '<button class="btn gh" type="button" data-up aria-label="' + esc(T('Move up', 'طلّع')) + '">↑</button><button class="btn gh" type="button" data-down aria-label="' + esc(T('Move down', 'نزّل')) + '">↓</button><button class="btn dan" type="button" data-del>' + esc(T('Delete', 'امسح')) + '</button>') +
      '<span class="sp"></span><small id="estate" style="font-size:.68rem;color:var(--dim)"></small></div>' +
      '</form>';
    document.body.appendChild(w);

    const f = w.querySelector('form');
    const val = id => w.querySelector('#' + id).value.trim();
    const grab = () => ({
      id: it.id || ('i' + Date.now().toString(36)), created: it.created || new Date().toISOString(), label: val('f-label'), title: val('f-title'), subtitle: val('f-sub'),
      image: val('f-img'), video: val('f-video'), link: val('f-link'), duration: val('f-dur'), account: val('f-account'),
      published: val('f-pub') === '1',
      category: (() => { const sel = w.querySelector('#f-cat'); return sel && sel.value !== '__new' ? sel.value : ''; })(),
      pinned: !!(w.querySelector('#f-pin') && w.querySelector('#f-pin').checked),
      ar: { label: val('f-label-ar'), title: val('f-title-ar'), subtitle: val('f-sub-ar') },
      /* only sent when a number actually changed, so saving a title never overwrites the hourly job */
      stats: (() => {
        const cur = it.stats || {};
        const n = id => { const el = w.querySelector('#' + id); return el ? (Number(String(el.value).replace(/[^\d]/g, '')) || 0) : 0; };
        const next = { views: n('f-views'), likes: n('f-likes'), comments: n('f-comments'), shares: n('f-shares') };
        const changed = ['views', 'likes', 'comments', 'shares'].some(k => next[k] !== (Number(cur[k]) || 0));
        if (!changed) return undefined;
        next.updated = new Date().toISOString();
        return next;
      })()
    });
    /* keep the little card in step with what he types */
    const mc = (id, v, fallback) => { const el = w.querySelector('#mc-' + id); if (el) el.textContent = v || fallback || ''; };
    const paintCard = () => {
      const g = grab();
      mc('lab', g.label); mc('title', g.title, T('Your title', 'العنوان بتاعك')); mc('sub', g.subtitle);
      mc('dur', (window.PF && PF.durText) ? PF.durText(g.duration) : g.duration);
      const img = w.querySelector('#mc-img'); if (img) img.src = (g.image ? ((window.PF && PF.asset) ? PF.asset(g.image) : g.image) : ((window.PF && PF.asset) ? PF.asset('img/card-01.jpg') : 'img/card-01.jpg'));
    };
    w.querySelectorAll('input,select').forEach(i => i.addEventListener('input', paintCard));
    paintCard();
    const touched = () => saveDraft(isNew ? 'new' : it.id, grab());
    const closeIt = () => { w.remove(); decorate(); };
    w.querySelectorAll('input,select').forEach(i => i.addEventListener('input', touched));
    const catSel = w.querySelector('#f-cat'), newWrap = w.querySelector('#c-newwrap');
    if (catSel) catSel.onchange = () => { newWrap.hidden = catSel.value !== '__new'; if (catSel.value === '__new') w.querySelector('#f-cat-new').focus(); };
    const vstate = w.querySelector('#vstate');
    const paintV = () => { const L = videoLine(w.querySelector('#f-video').value); vstate.className = 'vstate ' + L.cls; vstate.textContent = L.text; };
    w.querySelector('#f-video').addEventListener('input', paintV);
    paintV();

    /* ---------- the poster comes from the video by itself ----------
       Paste a link and the still is fetched without pressing anything. A direct video file is
       sampled in the browser and the frame is uploaded; anything else asks the backend, which
       follows the link to its real video, reads the page's own preview image and re-hosts it in
       Drive so the address keeps working. Nothing here can stop a save: a failure only leaves
       the placeholder in place and says so quietly. */
    const uploadBlob = async blob => {
      const data = await b64(blob);
      const d = await api('/api/admin/upload', 'POST', { b64: data, name: 'poster-' + Date.now().toString(36) + '.jpg', mime: 'image/jpeg' });
      return (d && d.url) || '';
    };
    const setPoster = url => {
      const fi = w.querySelector('#f-img'); if (!fi) return;
      fi.value = url;
      const pick = w.querySelector('#pick');
      if (pick) pick.innerHTML = '<img alt="" src="' + esc((window.PF && PF.asset) ? PF.asset(url) : url) + '">';
      paintCard(); touched();
    };
    let posterSeq = 0, posterTimer = null, metaTimer = null;
    let lastReason = '';
    const fetchPoster = async link => {
      const my = ++posterSeq;
      lastReason = '';
      const note = w.querySelector('#estate');
      const say = t => { if (note && my === posterSeq) note.textContent = t; };
      say(T('Taking a frame from the video…', 'بياخد فريم من الفيديو…'));
      let got = '';
      try {
        /* 1. the platform's own thumbnail: the video's poster is the right picture, not a random frame */
        if (apiUrl()) {
          let d = null;
          try { d = await api('/api/admin/thumb', 'POST', { url: link }); }
          catch (e1) {
            /* a backend older than this panel has no poster action at all: say so, so it can be fixed */
            lastReason = /unknown route|not found|404/i.test(e1.message) ? 'old-backend' : 'request-failed';
            d = null;
          }
          got = (d && (d.thumb || d.thumbRemote)) || '';
          if (d && d.reason) lastReason = d.reason;
          /* 2. no thumbnail, but the page names a playable file: take a frame out of that file */
          if (!got && d && d.video) { try { got = await uploadBlob(await posterFromUrl(d.video)); } catch (e) { got = ''; } }
        }
        /* 3. a direct video file with nothing to ask for a poster: a frame from the file itself */
        if (!got) {
          const pv = (window.PF && PF.parseVideo) ? PF.parseVideo(link) : null;
          if (pv && pv.kind === 'file') { try { got = await uploadBlob(await posterFromUrl(link)); } catch (e) { got = ''; } }
        }
      } catch (e) { got = ''; }
      if (my !== posterSeq) return '';
      if (got) { setPoster(got); say(''); }
      else {
        const why = lastReason === 'old-backend'
          ? T('The site\'s backend did not answer the poster request — the Code.gs on the site is older than this panel. Paste the new Code.gs and deploy a new version.', 'سيرفر الموقع مردش على طلب الصورة — نسخة Code.gs اللي على الموقع أقدم من اللوحة دي. الصق النسخة الجديدة واعمل نشر جديد.')
          : lastReason === 'no-image'
            ? T('That link gave no preview image. Paste an image address in the poster field, or upload one.', 'اللينك ده مفيهوش صورة معاينة. الصق لينك صورة في خانة الغلاف، أو ارفع واحدة.')
            : T('No still came back from that link — the card keeps the placeholder, and saving is not blocked.', 'مفيش فريم رجع من اللينك ده — الكارت بيفضل على الصورة المبدئية، والحفظ مش متوقف.');
        /* the link's own metadata note wins: the poster line is the smaller news and must not
           overwrite a note that already says which fields the platform could not give */
        if (!(note && note.textContent.trim())) say(why);
      }
      return got;
    };
    /* ---------- the form fills itself from the video's own page ----------
       The title, the subtitle and the duration are read off the page he pasted, and the other
       language side gets a translation of them. Every field stays editable: a field he typed in
       himself is never overwritten, and a link that answers with nothing leaves the form as it
       was. */
    const autoVal = {};
    /* returns true only when it actually wrote something, so the note can say "kept your words"
       instead of claiming a fill that never happened */
    const fillOne = (id, v) => {
      const val = String(v || '').trim();
      if (!val) return false;
      const el = w.querySelector('#' + id);
      if (!el) return false;
      const cur = String(el.value || '').trim();
      if (cur && cur !== autoVal[id]) return false;   /* his own words stay his own */
      el.value = val;
      autoVal[id] = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    };
    let metaSeq = 0;
    const fetchMeta = async link => {
      if (!apiUrl()) return;
      const my = ++metaSeq;
      const note = w.querySelector('#estate');
      if (note) note.textContent = T('Fetching video info…', 'بيجيب بيانات الفيديو…');
      let d = null;
      try { d = await api('/api/admin/meta', 'POST', { url: link }); } catch (e) {
        if (note) note.textContent = T('Could not reach the server — try again.', 'مقدرش يوصل للسيرفر — جرب تاني.');
        return;
      }
      if (my !== metaSeq) return;
      const empty = !d || (!d.title && !d.titleAr && !d.subtitle && !d.subtitleAr && !d.duration);
      if (!d || !d.ok || empty) {
        /* a platform that will not publish the text is not the same as a link that has none, and the
           panel says which one it is instead of one vague line for both */
        const why = d && d.reason === 'needs-api-key'
          ? T('YouTube gives the title only until a Data API key is added in the script properties.', 'يوتيوب بيدي العنوان بس لحد ما يتضاف مفتاح Data API في خصائص السكربت.')
          : d && d.reason === 'needs-meta-token'
            ? T('Instagram and Facebook need an app token before they hand over any text.', 'إنستجرام وفيسبوك محتاجين توكن تطبيق قبل ما يدّوا أي نص.')
            : d && d.reason === 'not-published'
              ? T('TikTok does not publish the caption to other sites.', 'تيك توك مش بينشر الكابشن لموقع تاني.')
              : T('That link gave no title, description or duration to fill.', 'اللينك ده مفيهوش عنوان أو وصف أو مدة تتسحب.');
        if (note) {
          const bare = /instagram\.com/i.test(link) && !String((w.querySelector('#f-account') || {}).value || '').trim();
          note.textContent = bare
            ? T('Instagram does not publish the caption or the numbers for a bare link. Add the account handle above so the numbers can be read for that post.',
                'إنستجرام مش بينشر الكابشن ولا الأرقام للينك لوحده. ضيف اسم الحساب فوق عشان الأرقام تتقرا للبوست ده.')
            : why;
        }
        return;
      }
      /* a source that gives only part of the answer says so, so an empty field is never read as a
         field he forgot */
      const miss = Array.isArray(d.missing) ? d.missing : [];
      const nameOf = f => ({ description: T('description', 'الوصف'), duration: T('duration', 'المدة'), views: T('views', 'المشاهدات'), likes: T('likes', 'الإعجابات'), comments: T('comments', 'التعليقات') }[f] || f);
      let wrote = 0;
      if (fillOne('f-title', d.title)) wrote++;
      if (fillOne('f-title-ar', d.titleAr)) wrote++;
      if (fillOne('f-sub', d.subtitle)) wrote++;
      if (fillOne('f-sub-ar', d.subtitleAr)) wrote++;
      if (fillOne('f-dur', d.duration)) wrote++;
      if (d.views && fillOne('f-views', String(d.views))) wrote++;
      if (d.likes && fillOne('f-likes', String(d.likes))) wrote++;
      if (d.comments && fillOne('f-comments', String(d.comments))) wrote++;
      if (d.shares && fillOne('f-shares', String(d.shares))) wrote++;
      if (note) {
        if (!wrote) note.textContent = T('Your own words are kept — nothing was overwritten.', 'كلامك هو اللي فاضل — مفيش حاجة اتكتبت فوقه.');
        else if (miss.length) note.textContent = T('Info filled. Not published by this platform: ', 'البيانات اتملت. المنصة دي مش بتنشر: ') + miss.map(nameOf).join('، ');
        else note.textContent = T('Info filled from the video link.', 'البيانات اتملت من لينك الفيديو.');
      }
      paintCard();
    };
    /* instagram.com/<handle>/reel/<code>/ carries the account in the path: it is read straight from
       the link he pasted. A bare /reel/<code>/ link has no handle anywhere, so the field stays empty
       and the note says what that costs him. */
    const handleFromUrl = u => {
      const m = String(u || '').match(/instagram\.com\/([A-Za-z0-9._]{2,30})\/(?:p|reel|tv|reels)\//i);
      if (!m) return '';
      const h = m[1];
      return /^(p|reel|reels|tv|explore|accounts|stories|about|developer)$/i.test(h) ? '' : h;
    };
    const fillHandle = link => {
      const el = w.querySelector('#f-account');
      if (!el) return false;
      if (String(el.value || '').trim()) return false;   /* his own value stays */
      const h = handleFromUrl(link);
      if (!h) return false;
      el.value = h;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    };
    const vField = w.querySelector('#f-video');
    const triggerFetch = () => {
      clearTimeout(posterTimer);
      clearTimeout(metaTimer);
      const u = vField.value.trim();
      if (!/^https?:\/\//i.test(u)) return;
      fillHandle(u);
      metaTimer = setTimeout(() => fetchMeta(u), 900);
      if (w.querySelector('#f-img').value) return;
      posterTimer = setTimeout(() => fetchPoster(u), 900);
    };
    vField.addEventListener('input', triggerFetch);
    vField.addEventListener('paste', () => setTimeout(triggerFetch, 50));
    w.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { if (grab().title) touched(); closeIt(); });
    w.addEventListener('click', e => { if (e.target === w) { if (grab().title) touched(); closeIt(); } });
    w.querySelector('#clearimg').onclick = () => { w.querySelector('#f-img').value = ''; w.querySelector('#pick').innerHTML = '<span class="ph">' + esc(T('Poster frame', 'صورة الغلاف')) + '</span>'; touched(); };

    w.querySelector('#filev').onchange = e => {
      const file = e.target.files && e.target.files[0]; if (!file) return;
      upload(file, d => {
        w.querySelector('#f-video').value = d.url || '';
        touched();
        if (!w.querySelector('#f-img').value) grabPoster(file);
      }, () => { touched(); }, file.name);
    };
    function grabPoster(file) {
      const s = w.querySelector('#estate'); if (s) s.textContent = T('Making a poster from the video…', 'بيجهّز غلاف من الفيديو…');
      posterFromVideo(file).then(blob => new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(String(fr.result).split(',')[1]);
        fr.onerror = () => rej(new Error('read'));
        fr.readAsDataURL(blob);
      })).then(data => new Promise((res, rej) => {
        if (!apiUrl()) return rej(new Error(T('No backend yet', 'مفيش سيرفر لسه')));
        const xhr = new XMLHttpRequest();
        xhr.onload = () => { try { const j = JSON.parse(xhr.responseText); const d = j.d || j; if ((j.s || 200) >= 400 || !d.url) return rej(new Error('upload')); res(d); } catch (e) { rej(new Error('upload')); } };
        xhr.onerror = () => rej(new Error('net'));
        xhr.open('POST', apiUrl(), true);
        xhr.setRequestHeader('content-type', 'text/plain;charset=utf-8');
        xhr.send(JSON.stringify({ route: '/api/admin/upload', method: 'POST', token: getTok(), body: { b64: data, name: 'poster-' + Date.now().toString(36) + '.jpg', mime: 'image/jpeg' } }));
      })).then(d => {
        w.querySelector('#f-img').value = d.url;
        w.querySelector('#pick').innerHTML = '<img alt="" src="' + esc(d.url) + '">';
        if (s) s.textContent = T('Poster taken from the video', 'الغلاف اتاخد من الفيديو');
        touched();
      }).catch(() => {
        if (s) s.textContent = T('Could not take a poster — the card keeps the placeholder until you add one', 'مقدرتش أطلع غلاف — الكارت بيفضل على الصورة المبدئية لحد ما ترفع واحدة');
        const pick = w.querySelector('#pick');
        if (pick && !w.querySelector('#f-img').value) pick.innerHTML = '<img class="fallback" alt="" src="' + esc(assetUrl('img/card-01.jpg')) + '"><span class="ph">' + esc(T('Placeholder — upload a poster', 'صورة مبدئية — ارفع غلاف')) + '</span>';
      });
    }
    w.querySelector('#grab').onclick = () => {
      const file = w.querySelector('#filev').files && w.querySelector('#filev').files[0];
      if (!file) {
        /* a pasted link is a perfectly good source now */
        const link = w.querySelector('#f-video').value.trim();
        if (/^https?:\/\//i.test(link)) { fetchPoster(link); return; }
        const s = w.querySelector('#estate'); if (s) s.textContent = T('Pick a video file, or paste a video link above.', 'اختار ملف فيديو، أو الصق لينك فيديو فوق.');
        return;
      }
      grabPoster(file);
    };
    w.querySelector('#file').onchange = e => {
      const file = e.target.files && e.target.files[0]; if (!file) return;
      w.querySelector('#pick').innerHTML = '<img alt="" src="' + URL.createObjectURL(file) + '">';
      touched();
      upload(file, d => {
        w.querySelector('#f-img').value = d.url || '';
        w.querySelector('#pick').innerHTML = '<img alt="" src="' + esc(d.url || '') + '">';
        touched();
      }, () => { touched(); const s = w.querySelector('#estate'); if (s) s.textContent = T('Upload failed — your text is kept', 'الرفع فشل — كلامك محفوظ'); });
    };

    const up = w.querySelector('[data-up]'), down = w.querySelector('[data-down]'), delb = w.querySelector('[data-del]');
    if (up) up.onclick = () => { move(idx, -1); closeIt(); };
    if (down) down.onclick = () => { move(idx, 1); closeIt(); };
    if (delb) delb.onclick = () => askDelete(delb, T('Delete this work for good?', 'تمسح الشغلانة دي خالص؟'), () => { remove(idx); closeIt(); });

    /* "+ New category…" has to become a real category before the item is checked against one.
       It used to be created further down, after the "pick a category" guard, so choosing the new
       name and pressing save sent him back to the dropdown and nothing was ever created. */
    const makeNewCat = async () => {
      const sel = w.querySelector('#f-cat');
      if (!sel || sel.value !== '__new') return sel ? sel.value : '';
      const en = w.querySelector('#f-cat-new').value.trim(), ar2 = w.querySelector('#f-cat-new-ar').value.trim();
      const name = en || ar2;
      if (!name) return '';
      /* the same name typed twice is the same category, not a second identical one */
      const same = cats().find(c => String(c.name || '').trim().toLowerCase() === name.toLowerCase()
        || (ar2 && String(c.nameAr || '').trim() === ar2)
        || (en && String(c.name || '').trim() === en));
      if (same) return same.id;
      const c = { id: catKey(name), name: name, nameAr: ar2 || '' };
      if (cats().some(x => x.id === c.id)) c.id = c.id + '-' + Date.now().toString(36).slice(-4);
      cats().push(c);
      await saveCats();
      return c.id;
    };

    f.onsubmit = async e => {
      e.preventDefault();
      /* no poster yet but there is a link: take the still first, then save whatever came back.
         The wait is capped, so a slow host delays a save by seconds at most and never blocks it. */
      if (!w.querySelector('#f-img').value && /^https?:\/\//i.test(val('f-video'))) {
        await Promise.race([fetchPoster(val('f-video')), new Promise(r => setTimeout(r, 20000))]);
      }
      const obj = grab();
      if (!obj.title) { w.querySelector('#f-title').focus(); return; }
      /* a new category is created here, before the check below, so the item lands in it */
      const catSel0 = w.querySelector('#f-cat');
      if (catSel0 && catSel0.value === '__new') obj.category = await makeNewCat();
      /* a work has to belong to a category, or the filter row on the site has nothing to show */
      if (!obj.category) {
        const cs = w.querySelector('#f-cat');
        if (cs) { cs.focus(); cs.scrollIntoView({ block: 'center' }); cs.classList.add('need'); setTimeout(() => cs.classList.remove('need'), 1800); }
        /* the flash alone said nothing: the reason is written where the form already speaks */
        const es = w.querySelector('#estate');
        if (es) es.textContent = T('Pick a category before saving.', 'اختار قسم قبل الحفظ.');
        return;
      }
      let pvNow = (window.PF && window.PF.parseVideo) ? window.PF.parseVideo(obj.video) : null;
      if (pvNow && pvNow.kind === 'bad') { paintV(); w.querySelector('#f-video').focus(); return; }
      /* a share link has to be followed to its real video before it can play in the page */
      if (pvNow && pvNow.kind === 'needs-resolve' && apiUrl()) {
        const btn0 = f.querySelector('button[type=submit]'); btn0.disabled = true;
        const st0 = w.querySelector('#vstate'); if (st0) { st0.className = 'vstate'; st0.textContent = T('Resolving the link…', 'بيجيب اللينك الأصلي…'); }
        try {
          const r = await api('/api/admin/resolve', 'POST', { url: obj.video });
          if (r && r.url && r.url !== obj.video) {
            obj.video = r.url;
            w.querySelector('#f-video').value = r.url;
            pvNow = window.PF.parseVideo(r.url);
          }
        } catch (e) {}
        paintV();
        btn0.disabled = false;
      }
      /* a poster from the provider when he has not picked one, so the card is never a generic frame */
      if (!obj.image && pvNow && pvNow.provider !== 'file' && pvNow.provider !== 'bad' && apiUrl()) {
        try {
          const th = await api('/api/admin/thumb', 'POST', { url: obj.video });
          if (th && th.thumb) { obj.image = th.thumb; const fi = w.querySelector('#f-img'); if (fi) fi.value = th.thumb;
            const pick = w.querySelector('#pick'); if (pick) pick.innerHTML = '<img alt="" src="' + esc(th.thumb) + '">'; }
          /* a platform we do not know by name: if its page names a plain video file, play that file here */
          if (th && th.video && pvNow && pvNow.kind === 'other') {
            obj.video = th.video;
            const fv = w.querySelector('#f-video'); if (fv) fv.value = th.video;
            pvNow = window.PF.parseVideo(th.video);
            paintV();
          }
        } catch (e) {}
      }
      /* a direct mp4 has no provider thumbnail: take a frame out of the video and keep it as the poster */
      if (!obj.image && pvNow && pvNow.provider === 'file' && apiUrl()) {
        const st = w.querySelector('#estate');
        if (st) st.textContent = T('Taking a poster from the video…', 'بيجهّز غلاف من الفيديو…');
        try {
          const blob = await posterFromUrl(pvNow.src);
          const data = await new Promise((res, rej) => {
            const fr = new FileReader();
            fr.onload = () => res(String(fr.result).split(',')[1] || '');
            fr.onerror = () => rej(new Error('read'));
            fr.readAsDataURL(blob);
          });
          const up = await api('/api/admin/upload', 'POST', { b64: data, name: 'poster-' + Date.now().toString(36) + '.jpg', mime: 'image/jpeg' });
          if (up && up.url) {
            obj.image = up.url;
            const fi = w.querySelector('#f-img'); if (fi) fi.value = up.url;
            const pick = w.querySelector('#pick'); if (pick) pick.innerHTML = '<img alt="" src="' + esc(up.url) + '">';
          }
          if (st) st.textContent = T('Poster taken from the video', 'الغلاف اتاخد من الفيديو');
        } catch (e) {
          if (st) st.textContent = T('No poster taken', 'مفيش غلاف اتاخد');
          /* the panel closes on save, so the message has to outlive it */
          toast({
            title: T('Saved, but no poster came back from that link', 'اتحفظ، بس مفيش غلاف رجع من اللينك'),
            note: T('That host will not let a page read its video. The card shows a clean tile until you upload a poster, and the video still plays.', 'الموقع ده مش بيسمح للصفحة تقرا الفيديو. الكارت بيطلع بشكل نضيف لحد ما ترفع غلاف، والفيديو بيشتغل عادي.')
          });
        }
      }
      if (obj.pinned && st.items.filter((x, i) => i !== idx && x.pinned).length >= 5) {
        toast({ title: T('Five are pinned already', 'فيه ٥ مثبتين خلاص'), note: T('The slider holds five. Unpin one first, then pin this one.', 'السلايدر بياخد ٥. شيل التثبيت من واحد الأول وبعدين ثبّت ده.') });
        return;
      }
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      const t = toast({ title: T('Saving…', 'بيحفظ…'), progress: .3 });
      if (isNew) st.items.push(obj); else st.items[idx] = obj;
      persist(); refreshPublic();
      try {
        if (apiUrl()) { const d = await api('/api/admin/item', 'POST', { item: obj }); if (d.item && d.item.id) obj.id = d.item.id; }
        clearDraft(isNew ? 'new' : it.id);
        t.done(T('Saved', 'اتحفظ'), obj.title);
        closeIt();
      } catch (err) {
        touched(); btn.disabled = false;
        t.fail(T('Not saved', 'مش اتحفظ'), err.message + ' — ' + T('your text is kept', 'كلامك محفوظ'), [{ label: T('Retry', 'جرّب تاني'), fn: () => f.requestSubmit() }]);
      }
    };
  }

  async function move(i, dir) {
    const j = i + dir;
    if (i < 0 || j < 0 || j >= st.items.length) return;
    const a = st.items[i]; st.items[i] = st.items[j]; st.items[j] = a;
    refreshPublic();
    try { if (apiUrl()) await api('/api/admin/order', 'POST', { order: st.items.map(x => x.id) }); }
    catch (e) { toast({ title: T('Order not saved', 'الترتيب مش اتحفظ'), note: e.message }); }
  }
  async function remove(i) {
    const it = st.items[i]; if (!it) return;
    st.items.splice(i, 1); refreshPublic();
    try { if (apiUrl()) await api('/api/admin/item', 'DELETE', { id: it.id }); toast({ title: T('Deleted', 'اتمسح'), note: itTitle(it) }).done(); }
    catch (e) { toast({ title: T('Not deleted', 'مش اتمسح'), note: e.message }); }
  }
  async function toggleHidden(i) {
    const it = st.items[i]; if (!it) return;
    it.published = it.published === false;
    refreshPublic();
    try { if (apiUrl()) await api('/api/admin/item', 'POST', { item: it }); } catch (e) {}
  }

  /* ---------- categories ---------- */
  const cats = () => (st.settings.categories = st.settings.categories || []);
  const catName = c => (L() === 'ar' && c.nameAr) ? c.nameAr : (c.name || '');
  const catKey = name => String(name || '').toLowerCase().replace(/[^\w\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '') || ('c' + Date.now().toString(36));

  async function saveCats() {
    try { if (apiUrl()) await api('/api/admin/settings', 'POST', { settings: st.settings }); refreshPublic(); }
    catch (e) { toast({ title: T('Categories not saved', 'الأقسام مش اتحفظت'), note: e.message }); }
  }

  function categoriesSheet() {
    const list = cats();
    const row = (c, i) => '<div class="hrow catrow"><input class="cin" data-id="' + esc(c.id) + '" data-k="name" value="' + esc(c.name || '') + '" placeholder="English" aria-label="English name">' +
      '<input class="cin" data-id="' + esc(c.id) + '" data-k="nameAr" value="' + esc(c.nameAr || '') + '" placeholder="عربي" aria-label="الاسم بالعربي">' +
      '<button class="btn gh sm" type="button" data-up="' + esc(c.id) + '" aria-label="' + esc(T('Move up', 'طلّع')) + '">↑</button>' +
      '<button class="btn gh sm" type="button" data-down="' + esc(c.id) + '" aria-label="' + esc(T('Move down', 'نزّل')) + '">↓</button>' +
      '<button class="btn dan sm" type="button" data-del="' + esc(c.id) + '">' + esc(T('Delete', 'امسح')) + '</button></div>';
    sheet(T('Categories', 'الأقسام'),
      T('These are the filters above the work grid. Rename them here, or add a new one while you upload an item.', 'دي الفلاتر اللي فوق شبكة الشغل. غيّر الأسماء من هنا، أو ضيف قسم جديد وقت ما ترفع شغل.'),
      '<div class="hlist">' + (list.length ? list.map(row).join('') : '<p class="hint">' + esc(T('No categories yet.', 'مفيش أقسام لسه.')) + '</p>') + '</div>' +
      '<h5 class="langhead">' + esc(T('New category', 'قسم جديد')) + '</h5>' +
      '<div class="hrow catrow"><input class="cin" id="c-new-en" placeholder="English" aria-label="English name">' +
      '<input class="cin" id="c-new-ar" placeholder="عربي" aria-label="الاسم بالعربي">' +
      '<button class="btn gh sm" type="button" id="c-add">' + esc(T('Add', 'ضيف')) + '</button></div>' +
      '<div class="sheetfoot"><button class="btn pri" type="button" data-x>' + esc(T('Done', 'خلصت')) + '</button></div>',
      (w, f, close) => {
        w.querySelectorAll('.cin[data-id]').forEach(inp => inp.onchange = async () => {
          const c = cats().find(x => x.id === inp.dataset.id); if (!c) return;
          c[inp.dataset.k] = inp.value.trim();
          await saveCats();
        });
        w.querySelectorAll('[data-up]').forEach(b => b.onclick = async () => {
          const a = cats(); const i = a.findIndex(x => x.id === b.dataset.up);
          if (i > 0) { const t = a[i]; a[i] = a[i - 1]; a[i - 1] = t; await saveCats(); close(); categoriesSheet(); }
        });
        w.querySelectorAll('[data-down]').forEach(b => b.onclick = async () => {
          const a = cats(); const i = a.findIndex(x => x.id === b.dataset.down);
          if (i > -1 && i < a.length - 1) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; await saveCats(); close(); categoriesSheet(); }
        });
        w.querySelectorAll('[data-del]').forEach(b => b.onclick = () => askDelete(b, T('Delete this category?', 'تمسح القسم ده؟'), async () => {
          st.settings.categories = cats().filter(x => x.id !== b.dataset.del);
          st.items.forEach(it => { if (it.category === b.dataset.del) it.category = ''; });
          await saveCats();
          try { if (apiUrl()) for (const it of st.items.filter(x => !x.category)) await api('/api/admin/item', 'POST', { item: it }); } catch (e) {}
          close(); categoriesSheet();
        }));
        w.querySelector('#c-add').onclick = async () => {
          const en = w.querySelector('#c-new-en').value.trim(), ar = w.querySelector('#c-new-ar').value.trim();
          if (!en && !ar) return;
          cats().push({ id: catKey(en || ar), name: en || ar, nameAr: ar || '' });
          await saveCats(); close(); categoriesSheet();
        };
      });
  }

  function sectionsSheet() {
    const live = st.items.filter(i => i.published !== false).map((it, i) => {
      const t = it.created ? Date.parse(it.created) : NaN;
      return { it, t: isNaN(t) ? 0 : t, i };
    }).sort((a, b) => (b.t - a.t) || (b.i - a.i));
    const pin = live.filter(k => k.it.pinned).slice(0, 5);
    const rest = live.filter(k => !k.it.pinned).slice(0, Math.max(0, 5 - pin.length));
    const newest = pin.concat(rest).sort((a, b) => (b.t - a.t) || (b.i - a.i));
    sheet(T('Sections', 'الأقسام'), '',
      '<p class="hint">' + esc(T('The slider shows vertical (9:16) work only, the five newest. A horizontal cut stays in the gallery. A pinned item keeps its place and is not pushed out by newer ones; five pinned at most.', 'السلايدر بياخد الفيديوهات الطولية (9:16) بس، آخر ٥. أي شغل عريض بيفضل في المعرض. المثبّت بيفضل مكانه ومش بينزل لما ترفع جديد، و٥ مثبتين بالكتير.')) + '</p>' +
      '<div class="hlist">' + (newest.length ? newest.map((k, i) => '<div class="hrow"><span class="num">' + (i + 1) + '</span><span class="ttl">' + esc(itTitle(k.it)) + (k.it.pinned ? ' <b style="color:var(--o)">' + esc(T('pinned', 'مثبّت')) + '</b>' : '') + '</span></div>').join('') : '<p class="hint">' + esc(T('No work yet.', 'مفيش شغل لسه.')) + '</p>') + '</div>' +
      (st.items.some(i => i.published === false)
        ? '<p class="hint" style="margin-top:14px">' + esc(T('Hidden from the site (still here, not deleted):', 'مخفي من الموقع (لسه موجود، مش متمسوح):')) + '</p>' +
          '<div class="hlist">' + st.items.filter(i => i.published === false).map((it, i) => '<div class="hrow"><span class="num">' + (i + 1) + '</span><span class="ttl">' + esc(itTitle(it)) + '</span>' +
            '<button class="btn gh sm" type="button" data-hid="' + esc(it.id) + '">' + esc(T('Edit', 'عدّل')) + '</button></div>').join('') + '</div>'
        : '') +
      '<div class="sheetfoot"><button class="btn pri" type="button" id="introopen">' + esc(T('Intro', 'المقدمة')) + '</button>' +
      '<button class="btn gh" type="button" id="catopen">' + esc(T('Categories', 'الأقسام')) + '</button>' +
      '<button class="btn gh" type="button" id="aboutopen">' + esc(T('About page', 'صفحة عني')) + '</button>' +
      '<button class="btn gh" type="button" data-x>' + esc(T('Close', 'قفل')) + '</button></div>',
      (w, f, close) => {
        w.querySelector('#introopen').onclick = () => { close(); introSheet(); };
        w.querySelector('#catopen').onclick = () => { close(); categoriesSheet(); };
        w.querySelector('#aboutopen').onclick = () => { close(); aboutSheet(); };
        /* a hidden work has no pencil on the grid any more, so this is the way back into it */
        w.querySelectorAll('[data-hid]').forEach(b => b.onclick = () => { close(); editItem(b.dataset.hid); });
      });
  }

  /* ---------- the intro block above the slider ---------- */
  function introSheet() {
    const s0 = st.settings, ar = s0.ar || {};
    /* the three tool icons: his own lines, more than one per icon, one shown at random on hover */
    const icons = (Array.isArray(s0.introIcons) && s0.introIcons.length) ? s0.introIcons
      : ((window.PF && window.PF.DATA && window.PF.DATA.settings.introIcons) || []);
    const iconFields = icons.map((ic, i) =>
      '<div class="field"><label for="in-ic' + i + '">' + esc((ic.label || ic.mark || '') + ' — ' + T('lines, one per row', 'السطور، سطر في كل خانة')) + '</label>' +
      '<textarea id="in-ic' + i + '" rows="3">' + esc((ic.lines || []).join('\n')) + '</textarea></div>' +
      '<div class="field"><label for="in-ic' + i + '-ar">' + esc((ic.label || ic.mark || '') + ' — ' + T('Arabic lines', 'السطور بالعربي')) + '</label>' +
      '<textarea id="in-ic' + i + '-ar" rows="3">' + esc(((ic.ar || {}).lines || []).join('\n')) + '</textarea></div>').join('');
    sheet(T('Intro', 'المقدمة'),
      T('The block above the slider: his photo, name and one line. On a phone the photo sits above the text.', 'البلوك اللي فوق السلايدر: صورته واسمه وسطر واحد. على الموبايل الصورة فوق الكلام.'),
      '<div class="thumbpick" id="in-pick">' + (s0.introPhoto ? '<img alt="" src="' + esc(assetUrl(s0.introPhoto)) + '">' : '<span class="ph">' + esc(T('No photo yet — the block shows the words only', 'مفيش صورة لسه — البلوك بيوري الكلام بس')) + '</span>') + '</div>' +
      '<div class="filepick"><label class="btn gh">' + esc(T('Upload photo', 'ارفع صورة')) + '<input type="file" accept="image/*" id="in-file"></label>' +
      '<button class="btn gh" type="button" id="in-clear">' + esc(T('Clear photo', 'امسح الصورة')) + '</button></div>' +
      field('in-photo', T('Photo URL', 'لينك الصورة'), s0.introPhoto) +
      '<h5 class="langhead">' + esc(T('English', 'إنجليزي')) + '</h5>' +
      field('in-name', T('Name', 'الاسم'), s0.introName || s0.brand) +
      field('in-role', T('Label under the name', 'اللافتة تحت الاسم'), s0.introRole) +
      field('in-tag', T('Tagline under the label', 'السطر تحت اللافتة'), s0.introTag) +
      '<div class="field"><label for="in-line">' + esc(T('One line under it', 'سطر واحد تحته')) + '</label><textarea id="in-line" rows="3">' + esc(s0.introLine || '') + '</textarea></div>' +
      '<h5 class="langhead">' + esc(T('Arabic', 'عربي')) + '</h5>' +
      field('in-role-ar', T('Label under the name', 'اللافتة تحت الاسم'), ar.introRole) +
      field('in-tag-ar', T('Tagline under the label', 'السطر تحت اللافتة'), ar.introTag) +
      '<div class="field"><label for="in-line-ar">' + esc(T('One line under it', 'سطر واحد تحته')) + '</label><textarea id="in-line-ar" rows="3">' + esc(ar.introLine || '') + '</textarea></div>' +
      '<h5 class="langhead">' + esc(T('What each icon says when the mouse comes near it', 'كل أيقونة بتقول إيه لما الماوس يقرب منها')) + '</h5>' +
      '<p class="hint">' + esc(T('Write as many lines as you like for each tool. One line per row, and a different one shows each time the mouse comes near.', 'اكتب قد ما تحب سطور لكل برنامج. سطر في كل خانة، وكل مرة الماوس يقرب بيظهر سطر مختلف.')) + '</p>' +
      iconFields +
      foot('in-msg', T('Save', 'حفظ')),
      (w, f, close) => {
        w.querySelector('#in-file').onchange = e => {
          const file = e.target.files && e.target.files[0]; if (!file) return;
          upload(file, d => {
            w.querySelector('#in-photo').value = d.url || '';
            w.querySelector('#in-pick').innerHTML = '<img alt="" src="' + esc(d.url || '') + '">';
          }, () => {});
        };
        w.querySelector('#in-clear').onclick = () => { w.querySelector('#in-photo').value = ''; w.querySelector('#in-pick').innerHTML = '<span class="ph">' + esc(T('No photo yet', 'مفيش صورة لسه')) + '</span>'; };
        f.onsubmit = async e => {
          e.preventDefault();
          const arOut = Object.assign({}, ar, { introRole: w.querySelector('#in-role-ar').value.trim(), introTag: w.querySelector('#in-tag-ar').value.trim(), introLine: w.querySelector('#in-line-ar').value.trim() });
          const nextIcons = icons.map((ic, i) => {
            const el = w.querySelector('#in-ic' + i), elAr = w.querySelector('#in-ic' + i + '-ar');
            const rows = v => String(v || '').split('\n').map(x => x.trim()).filter(Boolean);
            return Object.assign({}, ic, {
              lines: el ? rows(el.value) : (ic.lines || []),
              ar: Object.assign({}, ic.ar || {}, { lines: elAr ? rows(elAr.value) : (((ic.ar || {}).lines) || []) })
            });
          });
          const out = Object.assign({}, s0, {
            introPhoto: w.querySelector('#in-photo').value.trim(),
            introName: w.querySelector('#in-name').value.trim(),
            introRole: w.querySelector('#in-role').value.trim(),
            introTag: w.querySelector('#in-tag').value.trim(),
            introLine: w.querySelector('#in-line').value.trim(),
            introIcons: nextIcons,
            ar: arOut
          });
          try {
            if (apiUrl()) await api('/api/admin/settings', 'POST', { settings: out });
            st.settings = out; refreshPublic();
            toast({ title: T('Saved', 'اتحفظ') }).done();
            setTimeout(close, 350);
          } catch (err) { const m = w.querySelector('#in-msg'); m.style.color = '#ff8f7a'; m.textContent = err.message; }
        };
      });
  }

  /* ---------- the About page ---------- */
  function aboutSheet() {
    const s0 = st.settings, ar0 = s0.ar || {};
    /* the fields open on exactly what the page shows: the shipped defaults, then anything he saved */
    const EN_DEF = {
      hello: 'Video editor, start to finish.',
      intro: 'Reels, ads, campaigns and documentary work for brands, creators and agencies, short form and long.',
      bio: 'Every project starts with the story: what it needs to say, who it is for, and where it will be watched. Then the rhythm. Then the grade, so picture and sound land together rather than compete.\n\nThe cut, the grade and the sound stay with me. You get the delivery file in whatever shape each platform needs.',
      education: 'Year — year | What you studied | Where you studied',
      experience: 'Year — now | Your role | Who you worked with',
      skills: 'Premiere Pro, DaVinci Resolve, After Effects, Photoshop, Audition',
      cards: 'Reels & short form\nAd campaigns\nBrand films\nMotion & effects'
    };
    const AR_DEF = {
      hello: 'مونتير فيديو، من الأول للآخر.',
      intro: 'ريلز وإعلانات وكامبينات وأفلام وثائقية للبراندات وصنّاع المحتوى والوكالات، قصير وطويل.',
      bio: 'كل شغل بيبدأ من الحكاية: بتقول إيه، ولمين، وهتتشاف فين. وبعدين الإيقاع، وبعدين التلوين، عشان الصورة والصوت يوصلوا مع بعض مش يتنافسوا.\n\nوبعمل المونتاج والتلوين والصوت بنفسي، وبتاخد ملف التسليم بالشكل اللي كل منصة محتاجاه.',
      education: 'سنة — سنة | اللي درسته | مكان الدراسة',
      experience: 'سنة — دلوقتي | دورك | اللي اشتغلت معاه',
      skills: 'بريمير برو، دافنشي ريزولف، أفتر إفكتس، فوتوشوب، أوديشن',
      cards: 'ريلز وشورت فورم\nكامبينات إعلانية\nبراند فيلمز\nموشن وإفكتس'
    };
    const A = Object.assign({}, EN_DEF, s0.about || {}), AA = Object.assign({}, AR_DEF, ar0.about || {});
    const IM = Object.assign({}, A.images || {}), IMA = Object.assign({}, AA.images || {});
    const ta = (id, label, val, rows) => '<div class="field"><label for="' + id + '">' + esc(label) + '</label><textarea id="' + id + '" rows="' + (rows || 3) + '">' + esc(val || '') + '</textarea></div>';
    const fi = (id, label, val) => '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" type="text" value="' + esc(val || '') + '">' +
      '<div class="filepick"><label class="btn gh">' + esc(T('Upload a new image', 'ارفع صورة جديدة')) + '<input type="file" accept="image/*" id="' + id + '-file"></label></div></div>';
    sheet(T('About page', 'صفحة عني'),
      T('Every word and every image on the About page. Lists take one entry per line, written as: year | what | where.', 'كل كلمة وكل صورة في صفحة عني. القوايم سطر لكل مدخل، مكتوب كده: السنة | إيه | فين.'),
      '<h5 class="langhead">' + esc(T('Images', 'الصور')) + '</h5>' +
      '<p class="hint">' + esc(T('The cut-out portrait sits on the orange shape at the top of the page. A transparent PNG works best.', 'الصورة المقصوصة بتقعد على الشكل البرتقالي في أول الصفحة. الأفضل PNG بخلفية شفافة.')) + '</p>' +
      fi('ab-img-hero', T('Cut-out portrait', 'الصورة المقصوصة'), IM.hero || '../img/about-hero.webp') +
      '<h5 class="langhead">' + esc(T('English', 'إنجليزي')) + '</h5>' +
      field('ab-hello', T('The big word', 'الكلمة الكبيرة'), A.hello || 'HELLO.') +
      field('ab-intro', T('One line under it', 'سطر واحد تحتها'), A.intro) +
      ta('ab-bio', T('The bio — leave a blank line between paragraphs', 'النص — سيب سطر فاضي بين الفقرات'), A.bio, 6) +
      ta('ab-edu', T('Education — year | what | where', 'التعليم — السنة | إيه | فين'), A.education, 3) +
      ta('ab-exp', T('Working experience — year | role | where', 'الخبرة — السنة | الدور | فين'), A.experience, 3) +
      '<p class="hint" id="ab-eduhint">' + esc(T('Education and experience stay off the page while both are empty. One line in either box and the section appears.', 'التعليم والخبرة مش ظاهرين في الصفحة طول ما الاتنين فاضيين. سطر واحد في أي خانة والقسم بيظهر.')) + '</p>' +
      field('ab-skills', T('Software — separate with commas', 'البرامج — افصل بفاصلة'), A.skills) +
      ta('ab-cards', T('The four cards — one name per line. They are labels, not links.', 'الكروت الأربعة — اسم في كل سطر. دي عناوين مش لينكات.'), A.cards, 4) +
      '<h5 class="langhead">' + esc(T('Arabic', 'عربي')) + '</h5>' +
      field('ab-hello-ar', T('The big word', 'الكلمة الكبيرة'), AA.hello) +
      field('ab-intro-ar', T('One line under it', 'سطر واحد تحتها'), AA.intro) +
      ta('ab-bio-ar', T('The bio', 'النص'), AA.bio, 6) +
      ta('ab-edu-ar', T('Education — leave empty to keep the section hidden', 'التعليم — سيبها فاضية عشان القسم يفضل مخفي'), AA.education, 3) +
      ta('ab-exp-ar', T('Working experience — leave empty to keep it hidden', 'الخبرة — سيبها فاضية عشان تفضل مخفية'), AA.experience, 3) +
      field('ab-skills-ar', T('Software', 'البرامج'), AA.skills) +
      ta('ab-cards-ar', T('The four cards — one name per line, labels not links', 'الكروت الأربعة — اسم في كل سطر، عناوين مش لينكات'), AA.cards, 4) +
      '<h5 class="langhead">' + esc(T('Contact on this page', 'التواصل في الصفحة دي')) + '</h5>' +
      field('ab-mail', T('Email', 'الإيميل'), s0.email) +
      field('ab-phone', T('Phone', 'التليفون'), s0.phone) +
      '<p class="hint">' + esc(T('The social links are the same ones the home page uses: edit them from Social links in the bar.', 'لينكات السوشيال هي نفسها اللي في الصفحة الرئيسية: عدّلها من السوشيال في الشريط.')) + '</p>' +
      foot('ab-msg', T('Save', 'حفظ')),
      (w, f, close) => {
        const wire = (id, key) => {
          const inp = w.querySelector('#' + id), file = w.querySelector('#' + id + '-file');
          if (file) file.onchange = e => {
            const f0 = e.target.files && e.target.files[0]; if (!f0) return;
            upload(f0, d => { if (d && d.url) { inp.value = d.url; } });
          };
          return () => (inp ? inp.value.trim() : '');
        };
        const g = {
          hero: wire('ab-img-hero'),
          hello: wire('ab-hello'), intro: wire('ab-intro'), bio: wire('ab-bio'), edu: wire('ab-edu'), exp: wire('ab-exp'), skills: wire('ab-skills'), cards: wire('ab-cards'),
          helloAr: wire('ab-hello-ar'), introAr: wire('ab-intro-ar'), bioAr: wire('ab-bio-ar'), eduAr: wire('ab-edu-ar'), expAr: wire('ab-exp-ar'), skillsAr: wire('ab-skills-ar'), cardsAr: wire('ab-cards-ar'),
          mail: wire('ab-mail'), phone: wire('ab-phone')
        };
        f.onsubmit = async e => {
          e.preventDefault();
          const about = Object.assign({}, A, {
            hello: g.hello(), intro: g.intro(), bio: g.bio(), education: g.edu(), experience: g.exp(), skills: g.skills(), cards: g.cards(),
            images: { hero: g.hero() }
          });
          const aboutAr = Object.assign({}, AA, {
            hello: g.helloAr(), intro: g.introAr(), bio: g.bioAr(), education: g.eduAr(), experience: g.expAr(), skills: g.skillsAr(), cards: g.cardsAr(),
            images: { hero: g.hero() }
          });
          const out = Object.assign({}, s0, { email: g.mail(), phone: g.phone(), about: about, ar: Object.assign({}, ar0, { about: aboutAr }) });
          try {
            if (apiUrl()) await api('/api/admin/settings', 'POST', { settings: out });
            st.settings = out; refreshPublic();
            toast({ title: T('Saved', 'اتحفظ') }).done();
            setTimeout(close, 350);
          } catch (err) { const m = w.querySelector('#ab-msg'); m.style.color = '#ff8f7a'; m.textContent = err.message; }
        };
      });
  }

  /* a delete asks and waits for an answer; it never reverts on a timer */
  function askDelete(btn, question, onYes) {
    if (!btn || btn.dataset.asking === '1') return;
    btn.dataset.asking = '1';
    const row = document.createElement('div');
    row.className = 'delrow';
    row.innerHTML = '<span>' + esc(question) + '</span>' +
      '<button type="button" class="btn del-yes">' + esc(T('Delete', 'امسح')) + '</button>' +
      '<button type="button" class="btn gh del-no">' + esc(T('Keep it', 'سيبه')) + '</button>';
    btn.replaceWith(row);
    row.querySelector('.del-yes').onclick = () => { row.remove(); onYes(); };
    row.querySelector('.del-no').onclick = () => { row.replaceWith(btn); btn.dataset.asking = ''; };
  }

  /* ---------- edit the page's own words ---------- */
  /* No panel, no field pairs: the button turns the static text on the page itself into editable
     text where it sits, and the second press saves what he typed and closes. */
  function pageEdit(btn) {
    const on = !(window.PF && window.PF.editingText && window.PF.editingText());
    if (window.PF && window.PF.editText) window.PF.editText(on);
    else document.body.classList.toggle('text-edit', on);
    if (btn) {
      btn.classList.toggle('on', on);
      btn.textContent = on ? T('Done', 'خلصت') : T('Edit page', 'تعديل الصفحة');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (on) {
      toast({
        title: T('Edit on the page', 'تعديل الصفحة'),
        note: T('Click any heading or line with an orange box and type. Press the button again to save and close.', 'دوس على أي عنوان أو سطر عليه إطار برتقالي واكتب. دوس الزرار تاني عشان تحفظ وتقفل.')
      });
    } else {
      const a = document.activeElement;
      if (a && a.isContentEditable) a.blur();
      toast({ title: T('Saved', 'اتحفظ'), note: T('The page is back to normal.', 'الصفحة رجعت زي ما هي.') });
    }
  }


  function contactSheet() {
    const s = st.settings, a = s.ar || {};
    sheet(T('Contact info', 'بيانات التواصل'), T('English and Arabic.', 'إنجليزي وعربي.'),
      field('c-mail', T('Email', 'الإيميل'), s.email, 'email') +
      '<div class="pair">' + field('c-ct', T('Heading · EN', 'العنوان · EN'), s.contactTitle) + field('c-ct-ar', T('Heading · AR', 'العنوان · AR'), a.contactTitle) + '</div>' +
      '<div class="pair">' + field('c-cl', T('Line · EN', 'السطر · EN'), s.contactLine) + field('c-cl-ar', T('Line · AR', 'السطر · AR'), a.contactLine) + '</div>' +
      '<div class="pair">' + field('c-ph', T('Phone', 'التليفون'), s.phone) + field('c-cur', T('Currency (for the money pages)', 'العملة (لصفحات الفلوس)'), s.currency || 'EGP') + '</div>' +
      foot('c-msg'),
      (w, f, close) => {
        f.onsubmit = async e => {
          e.preventDefault();
          const ar = Object.assign({}, st.settings.ar, { contactTitle: w.querySelector('#c-ct-ar').value.trim(), contactLine: w.querySelector('#c-cl-ar').value.trim() });
          const out = Object.assign({}, st.settings, { email: w.querySelector('#c-mail').value.trim(), contactTitle: w.querySelector('#c-ct').value.trim(), contactLine: w.querySelector('#c-cl').value.trim(), phone: w.querySelector('#c-ph').value.trim(), currency: w.querySelector('#c-cur').value.trim() || 'EGP', ar: ar });
          await saveSettings(out, w.querySelector('#c-msg'), close);
        };
      });
  }

  function socialSheet() {
    const soc = (st.settings.social || []).slice();
    while (soc.length < 3) soc.push({ label: '', href: '' });
    sheet(T('Social links', 'السوشيال'), '',
      soc.slice(0, 3).map((x, i) =>
        '<div class="socialrow"><div class="field" style="margin:0"><label>' + esc(T('Label', 'الاسم')) + '</label><input data-soc="' + i + '" data-k="label" value="' + esc(x.label || '') + '"></div>' +
        '<div class="field" style="margin:0"><label>' + esc(T('Link', 'اللينك')) + '</label><input data-soc="' + i + '" data-k="href" value="' + esc(x.href || '') + '"></div></div>').join('') +
      foot('s-msg'),
      (w, f, close) => {
        f.onsubmit = async e => {
          e.preventDefault();
          const out = [];
          w.querySelectorAll('[data-soc]').forEach(inp => {
            const i = +inp.dataset.soc;
            out[i] = out[i] || { label: '', href: '' };
            out[i][inp.dataset.k] = inp.value.trim();
          });
          await saveSettings(Object.assign({}, st.settings, { social: out.filter(x => x && (x.label || x.href)) }), w.querySelector('#s-msg'), close);
        };
      });
  }

  async function saveSettings(out, msgEl, close) {
    st.settings = out; persist(); refreshPublic();
    if (msgEl) { msgEl.style.color = '#5ad18a'; msgEl.textContent = T('Saved.', 'اتحفظ.'); }
    const t = toast({ title: T('Saving…', 'بيحفظ…'), progress: .4 });
    try {
      if (apiUrl()) await api('/api/admin/settings', 'POST', { settings: out });
      t.done(T('Saved', 'اتحفظ'));
      if (close) setTimeout(close, 350);
      drawBar();
    } catch (e) {
      if (msgEl) { msgEl.style.color = '#ff8f7a'; msgEl.textContent = e.message; }
      t.fail(T('Not saved', 'مش اتحفظ'), e.message);
    }
  }

  function settingsSheet() {
    const s = st.settings;
    sheet(T('Settings', 'الإعدادات'), '',
      field('g-brand', T('Wordmark', 'اللوجو النصي'), s.brand) +
      '<div class="grid2">' + field('g-accent', T('Accent colour', 'لون البراند'), s.accent || '#fe502d', 'color') +
      '<div class="field"><label for="g-show">' + esc(T('Hero background video (optional)', 'فيديو خلفية الهيرو (اختياري)')) + '</label><input id="g-show" value="' + esc(s.heroVideoSrc || s.showreel || '') + '" placeholder=".mp4 or .webm"></div></div>' +
      '<p class="vstate" id="srstate"></p>' +
      '<div class="grid2">' + field('g-cur', T('Currency', 'العملة'), s.currency || 'EGP') + field('g-ph', T('Phone', 'التليفون'), s.phone) + '</div>' +
      field('g-api', T('API endpoint (the Apps Script /exec URL)', 'لينك السيرفر (Apps Script /exec)'), apiUrl()) +
      '<p class="hint">' + esc(localStorage.getItem(API_KEY)
        ? T('This device uses the URL pasted here. Clear it to go back to the one in config.js.', 'الجهاز ده بيستخدم اللينك المكتوب هنا. امسحه عشان ترجع للينك اللي في config.js.')
        : T('Leave it as it is unless the backend was redeployed with a new URL.', 'سيبه زي ما هو إلا لو السيرفر اتعمله نشر جديد بلينك مختلف.')) + '</p>' +
      (st.owner ? '<label class="checkrow"><input type="checkbox" id="g-money"' + (s.hideMoneyFromEditor === false ? '' : ' checked') + '> ' + esc(T('Hide Clients, Orders and Overview from the editor account', 'إخفاء العملاء والأوردرات والنظرة العامة عن حساب المحرر')) + '</label>' : '') +
      foot('g-msg', T('Close', 'قفل')),
      (w, f, close) => {
        const sr = w.querySelector('#g-show'), srs = w.querySelector('#srstate');
        if (sr && srs) {
          const paintSR = () => { const L = videoLine(sr.value); srs.className = 'vstate ' + L.cls; srs.textContent = L.text; };
          sr.addEventListener('input', paintSR); paintSR();
        }
        f.onsubmit = async e => {
          e.preventDefault();
          const apiVal = w.querySelector('#g-api').value.trim();
          if (apiVal && apiVal !== apiUrl()) {
            if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/(exec|dev)$/.test(apiVal)) {
              const m = w.querySelector('#g-msg'); m.style.color = '#ff8f7a';
              m.textContent = T('That does not look like an Apps Script web app URL (it ends with /exec).', 'ده مش شكل لينك Apps Script (لازم ينتهي بـ /exec).');
              return;
            }
            try { localStorage.setItem(API_KEY, apiVal); } catch (e) {}
            toast({ title: T('Endpoint saved', 'اللينك اتحفظ'), note: T('Reloading with the new backend.', 'بيعيد التحميل بالسيرفر الجديد.') }).done();
            setTimeout(() => location.reload(), 900);
            return;
          }
          if (!apiVal) { try { localStorage.removeItem(API_KEY); } catch (e) {} }
          const out = Object.assign({}, st.settings, {
            brand: w.querySelector('#g-brand').value.trim(), accent: w.querySelector('#g-accent').value.trim(),
            heroVideoSrc: w.querySelector('#g-show').value.trim(), currency: w.querySelector('#g-cur').value.trim() || 'EGP',
            phone: w.querySelector('#g-ph').value.trim()
          });
          if (st.owner && w.querySelector('#g-money')) out.hideMoneyFromEditor = w.querySelector('#g-money').checked;
          await saveSettings(out, w.querySelector('#g-msg'), null);
        };
      });
  }

  /* ---------- account ---------- */
  function accountSheet() {
    sheet(T('Your account', 'حسابك'), T('You are signed in on this device.', 'أنت مسجل الدخول على الجهاز ده.'),
      (st.defaultPw ? '<p class="notice" id="pw-notice">' + esc(T('You are on the starting password.', 'أنت لسه على الباسورد الافتراضي.')) +
        ' <a href="#" id="pw-jump">' + esc(T('Change it', 'غيّره')) + '</a></p>' : '') +
      '<div class="field"><label for="pw-cur">' + esc(T('Current password', 'الباسورد الحالي')) + '</label><input id="pw-cur" type="password" autocomplete="current-password"></div>' +
      '<div class="grid2">' + field('pw-new', T('New password (8+ characters)', 'باسورد جديد (٨ حروف على الأقل)'), '', 'password') + field('pw-new2', T('Repeat it', 'كرره'), '', 'password') + '</div>' +
      '<div class="err" id="pw-msg" style="margin-top:0"></div>' +
      '<div style="margin-top:8px"><button class="btn gh" type="button" id="savepw">' + esc(T('Change password', 'غيّر الباسورد')) + '</button></div>' +
      (st.owner ? '<hr style="border:0;border-top:1px solid var(--line);margin:20px 0 16px">' +
        '<h4 style="font-family:var(--display);font-size:.92rem;margin:0 0 4px">' + esc(T('Recovery', 'استعادة')) + '</h4>' +
        '<p class="hint">' + esc(T('Set a new password for the editor account. Every signed-in editor is signed out at once.', 'حدد باسورد جديد لحساب المحرر. أي محرر داخل هيخرج فورًا.')) + '</p>' +
        field('rec-new', T('New password (8+ characters)', 'باسورد جديد (٨ حروف على الأقل)'), '', 'password') +
        '<div class="err" id="rec-msg" style="margin-top:0"></div>' +
        '<div style="margin-top:8px"><button class="btn gh" type="button" id="recbtn">' + esc(T('Set it', 'حدده')) + '</button></div>' : '') +
      '<div class="sheetfoot"><button class="btn gh" type="button" id="signout">' + esc(T('Sign out', 'خروج')) + '</button><button class="btn gh" type="button" data-x>' + esc(T('Close', 'قفل')) + '</button></div>',
      (w, f, close) => {
        const jump = w.querySelector('#pw-jump');
        if (jump) jump.onclick = e => { e.preventDefault(); const n = w.querySelector('#pw-new'); if (n) { n.focus(); n.scrollIntoView({ block: 'center' }); } };
        w.querySelector('#signout').onclick = () => { close(); logout(); };
        w.querySelector('#savepw').onclick = async () => {
          const m = w.querySelector('#pw-msg'), c = w.querySelector('#pw-cur').value, n1 = w.querySelector('#pw-new').value, n2 = w.querySelector('#pw-new2').value;
          m.style.color = '#ff8f7a'; m.textContent = '';
          if (!c) { m.textContent = T('Type your current password.', 'اكتب الباسورد الحالي.'); return; }
          if (n1.length < 8) { m.textContent = T('Use at least 8 characters.', 'استخدم ٨ حروف على الأقل.'); return; }
          if (n1 !== n2) { m.textContent = T('The two new passwords do not match.', 'الباسوردين الجداد مش زي بعض.'); return; }
          try {
            await api('/api/admin/password', 'POST', { current: c, next: n1 });
            st.defaultPw = false; avatar(true);
            m.style.color = '#5ad18a'; m.textContent = T('Password changed. Sign in again with the new one.', 'الباسورد اتغير. سجّل الدخول تاني بالجديد.');
            setTimeout(() => { close(); logout(); }, 1400);
          } catch (e) { m.textContent = e.message; }
        };
        const rec = w.querySelector('#recbtn');
        if (rec) rec.onclick = async () => {
          const m = w.querySelector('#rec-msg'), n = w.querySelector('#rec-new').value;
          m.style.color = '#ff8f7a'; m.textContent = '';
          if (n.length < 8) { m.textContent = T('Use at least 8 characters.', 'استخدم ٨ حروف على الأقل.'); return; }
          try { await api('/api/admin/recover', 'POST', { next: n }); m.style.color = '#5ad18a'; m.textContent = T('Done. That account has to sign in again with the new password.', 'تم. الحساب ده لازم يسجل دخول تاني بالباسورد الجديد.'); }
          catch (e) { m.textContent = e.message; }
        };
      });
  }

  /* ---------- money: totals ---------- */
  function totals() {
    const month = new Date().toISOString().slice(0, 7);
    const byClient = {};
    let outstanding = 0, monthCount = 0, monthTotal = 0, collected = 0, unpaid = 0;
    st.orders.forEach(o => {
      outstanding += Number(o.balance || 0);
      byClient[o.clientId] = (byClient[o.clientId] || 0) + Number(o.balance || 0);
      if (Number(o.balance || 0) > 0) unpaid++;
      if (String(o.date).slice(0, 7) === month) { monthCount++; monthTotal += Number(o.total || 0); }
    });
    st.payments.forEach(p => { if (String(p.date).slice(0, 7) === month) collected += Number(p.amount || 0); });
    const debtors = st.clients.map(c => ({ id: c.id, name: c.name, phone: c.phone, balance: byClient[c.id] || 0 }))
      .filter(d => d.balance > 0).sort((a, b) => b.balance - a.balance);
    return { outstanding, monthCount, monthTotal, collected, unpaid, debtors, byClient };
  }
  const clientById = id => st.clients.find(c => c.id === id) || { name: T('Unknown client', 'عميل غير معروف'), id: id };
  const ordersFor = id => st.orders.filter(o => o.clientId === id);

  function overviewPage() {
    const t = totals();
    const cards = [
      [T('Outstanding', 'المتأخرات'), money(t.outstanding), T('across all clients', 'على كل العملاء')],
      [T('This month', 'الشهر ده'), String(t.monthCount), T('orders worth ', 'أوردرات بقيمة ') + money(t.monthTotal)],
      [T('Collected this month', 'المحصّل الشهر ده'), money(t.collected), ''],
      [T('Unpaid orders', 'أوردرات مش مدفوعة'), String(t.unpaid), T('of ', 'من ') + st.orders.length]
    ];
    page(T('Overview', 'نظرة عامة'),
      '<div class="statgrid">' + cards.map(c => '<div class="stat"><span class="k">' + esc(c[0]) + '</span><b>' + esc(c[1]) + '</b><span class="n">' + esc(c[2]) + '</span></div>').join('') + '</div>' +
      '<h4 class="ph">' + esc(T('Who owes what', 'مين عليه كام')) + '</h4>' +
      (t.debtors.length ? '<div class="hlist">' + t.debtors.map(d =>
        '<div class="hrow"><span class="ttl">' + esc(d.name) + '<small>' + esc(d.phone || '') + '</small></span><b class="amt">' + esc(money(d.balance)) + '</b>' +
        '<button class="btn gh sm" type="button" data-client="' + d.id + '">' + esc(T('Open', 'افتح')) + '</button></div>').join('') + '</div>'
        : '<p class="hint">' + esc(T('Nothing outstanding. Every order is paid.', 'مفيش متأخرات. كل الأوردرات مدفوعة.')) + '</p>') +
      '<h4 class="ph">' + esc(T('Latest orders', 'آخر الأوردرات')) + '</h4>' +
      (st.orders.length ? '<div class="hlist">' + st.orders.slice(0, 8).map(o =>
        '<div class="hrow"><span class="ttl">' + esc(o.title) + '<small>' + esc(clientById(o.clientId).name) + ' · ' + esc(o.date) + '</small></span>' +
        '<span class="st">' + esc(money(o.total)) + '</span><span class="st' + (o.balance > 0 ? ' due' : '') + '">' + esc(o.balance > 0 ? money(o.balance) + ' ' + T('left', 'باقي') : T('paid', 'مدفوع')) + '</span></div>').join('') + '</div>'
        : '<p class="hint">' + esc(T('No orders yet.', 'مفيش أوردرات لسه.')) + '</p>'),
      w => {
        w.querySelectorAll('[data-client]').forEach(b => b.onclick = () => clientSheet(b.dataset.client));
      });
  }

  function clientsPage() {
    page(T('Clients', 'العملاء'),
      '<div class="pagetools"><input id="cq" type="search" placeholder="' + esc(T('Search clients', 'دوّر على عميل')) + '">' +
      '<button class="btn pri" type="button" id="newclient">' + esc(T('+ Client', '+ عميل')) + '</button></div>' +
      '<div id="clist"></div>',
      w => {
        const listEl = w.querySelector('#clist');
        const draw = () => {
          const q = w.querySelector('#cq').value.trim().toLowerCase();
          const list = st.clients.filter(c => !q || (c.name + ' ' + (c.phone || '') + ' ' + (c.email || '')).toLowerCase().indexOf(q) > -1);
          listEl.innerHTML = list.length ? '<div class="hlist">' + list.map(c => {
            const bal = ordersFor(c.id).reduce((a, o) => a + Number(o.balance || 0), 0);
            return '<div class="hrow"><span class="ttl">' + esc(c.name) + '<small>' + esc(c.phone || c.email || '') + '</small></span>' +
              '<span class="st' + (bal > 0 ? ' due' : '') + '">' + esc(bal > 0 ? money(bal) + ' ' + T('due', 'عليه') : T('clear', 'مفيش عليه')) + '</span>' +
              '<button class="btn gh sm" type="button" data-open="' + c.id + '">' + esc(T('Open', 'افتح')) + '</button></div>';
          }).join('') + '</div>' : '<p class="hint">' + esc(T('No clients yet. Add the first one.', 'مفيش عملاء لسه. ضيف أول واحد.')) + '</p>';
          listEl.querySelectorAll('[data-open]').forEach(b => b.onclick = () => clientSheet(b.dataset.open));
        };
        w.querySelector('#cq').oninput = draw;
        w.querySelector('#newclient').onclick = () => clientSheet(null);
        draw();
      });
  }

  function clientSheet(id, back) {
    const c = id ? st.clients.find(x => x.id === id) : { id: '', name: '', phone: '', email: '', notes: '' };
    const os = id ? ordersFor(id) : [];
    const total = os.reduce((a, o) => a + Number(o.total || 0), 0);
    const paid = os.reduce((a, o) => a + Number(o.paid || 0), 0);
    sheet(id ? T('Client', 'عميل') : T('New client', 'عميل جديد'), '',
      '<div class="grid2">' + field('k-name', T('Name', 'الاسم'), c.name) + field('k-phone', T('Phone', 'التليفون'), c.phone, 'tel') + '</div>' +
      field('k-email', T('Email', 'الإيميل'), c.email, 'email') +
      field('k-notes', T('Notes', 'ملاحظات'), c.notes, 'area') +
      (id ? '<div class="statrow"><div class="stat sm"><span class="k">' + esc(T('Orders', 'أوردرات')) + '</span><b>' + os.length + '</b></div>' +
        '<div class="stat sm"><span class="k">' + esc(T('Total', 'الإجمالي')) + '</span><b>' + esc(money(total)) + '</b></div>' +
        '<div class="stat sm"><span class="k">' + esc(T('Paid', 'مدفوع')) + '</span><b>' + esc(money(paid)) + '</b></div>' +
        '<div class="stat sm"><span class="k">' + esc(T('Balance', 'الباقي')) + '</span><b>' + esc(money(total - paid)) + '</b></div></div>' +
        '<h4 class="ph">' + esc(T('Their orders', 'أوردراته')) + '</h4>' +
        (os.length ? '<div class="hlist">' + os.map(o => '<div class="hrow"><span class="ttl">' + esc(o.title) + '<small>' + esc(o.date) + '</small></span>' +
          '<span class="st">' + esc(money(o.total)) + '</span><span class="st' + (o.balance > 0 ? ' due' : '') + '">' + esc(o.balance > 0 ? money(o.balance) + ' ' + T('left', 'باقي') : T('paid', 'مدفوع')) + '</span>' +
          '<button class="btn gh sm" type="button" data-order="' + o.id + '">' + esc(T('Open', 'افتح')) + '</button></div>').join('') + '</div>'
          : '<p class="hint">' + esc(T('No orders for this client yet.', 'مفيش أوردرات للعميل ده لسه.')) + '</p>') : '') +
      '<div class="sheetfoot"><button class="btn pri" type="submit">' + esc(T('Save', 'حفظ')) + '</button>' +
      '<button class="btn gh" type="button" data-x>' + esc(T('Cancel', 'إلغاء')) + '</button>' +
      (id ? '<button class="btn dan" type="button" id="delclient">' + esc(T('Delete', 'امسح')) + '</button>' : '') +
      '<span class="sp"></span><small id="k-msg" style="font-size:.7rem"></small></div>',
      (w, f, close) => {
        w.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { close(); orderSheet(b.dataset.order); });
        const del = w.querySelector('#delclient');
        if (del) del.onclick = () => askDelete(del, T('Delete this client?', 'تمسح العميل ده؟'), async () => {
          try {
            if (apiUrl()) await api('/api/admin/clients', 'DELETE', { id });
            st.clients = st.clients.filter(x => x.id !== id);
            st.orders = st.orders.filter(o => o.clientId !== id);
            st.videos = st.videos.filter(v => v.clientId !== id);
            toast({ title: T('Client deleted', 'العميل اتمسح') }).done();
            close(); (back || clientsPage)();
          } catch (e) { w.querySelector('#k-msg').textContent = e.message; }
        });
        f.onsubmit = async e => {
          e.preventDefault();
          const obj = { id: id || '', name: w.querySelector('#k-name').value.trim(), phone: w.querySelector('#k-phone').value.trim(), email: w.querySelector('#k-email').value.trim(), notes: w.querySelector('#k-notes').value.trim() };
          if (!obj.name) { w.querySelector('#k-name').focus(); return; }
          const m = w.querySelector('#k-msg'); m.style.color = '#ff8f7a'; m.textContent = '';
          try {
            if (apiUrl()) { const d = await api('/api/admin/clients', 'POST', { client: obj }); if (d.client && d.client.id) obj.id = d.client.id; }
            else obj.id = obj.id || 'c' + Date.now().toString(36);
            if (id) st.clients = st.clients.map(x => x.id === id ? obj : x); else st.clients.push(obj);
            toast({ title: T('Saved', 'اتحفظ') }).done();
            close(); (back || clientsPage)();
          } catch (e2) { m.textContent = e2.message; }
        };
      });
  }

  function ordersPage() {
    page(T('Orders', 'الأوردرات'),
      '<div class="pagetools"><input id="oq" type="search" placeholder="' + esc(T('Search orders or clients', 'دوّر في الأوردرات أو العملاء')) + '">' +
      '<select id="ofilter"><option value="all">' + esc(T('All', 'الكل')) + '</option><option value="due">' + esc(T('Unpaid', 'مش مدفوع')) + '</option><option value="paid">' + esc(T('Paid', 'مدفوع')) + '</option></select>' +
      '<button class="btn pri" type="button" id="neworder">' + esc(T('+ Order', '+ أوردر')) + '</button></div>' +
      '<div id="olist"></div>',
      w => {
        const listEl = w.querySelector('#olist');
        const draw = () => {
          const q = w.querySelector('#oq').value.trim().toLowerCase();
          const fl = w.querySelector('#ofilter').value;
          const list = st.orders.filter(o => {
            const name = clientById(o.clientId).name.toLowerCase();
            if (q && (o.title + ' ' + name).toLowerCase().indexOf(q) < 0) return false;
            if (fl === 'due' && !(o.balance > 0)) return false;
            if (fl === 'paid' && o.balance > 0) return false;
            return true;
          });
          listEl.innerHTML = list.length ? '<div class="hlist">' + list.map(o =>
            '<div class="hrow"><span class="ttl">' + esc(o.title) + '<small>' + esc(clientById(o.clientId).name) + ' · ' + esc(o.date) + '</small></span>' +
            '<span class="st">' + esc(money(o.total)) + '</span>' +
            '<span class="st' + (o.balance > 0 ? ' due' : '') + '">' + esc(o.balance > 0 ? money(o.balance) + ' ' + T('left', 'باقي') : T('paid', 'مدفوع')) + '</span>' +
            '<button class="btn gh sm" type="button" data-order="' + o.id + '">' + esc(T('Open', 'افتح')) + '</button></div>').join('') + '</div>'
            : '<p class="hint">' + esc(T('No orders match.', 'مفيش أوردرات مطابقة.')) + '</p>';
          listEl.querySelectorAll('[data-order]').forEach(b => b.onclick = () => orderSheet(b.dataset.order));
        };
        w.querySelector('#oq').oninput = draw;
        w.querySelector('#ofilter').onchange = draw;
        w.querySelector('#neworder').onclick = () => orderSheet(null);
        draw();
      });
  }

  function orderSheet(id, back, presetClient) {
    const o = id ? st.orders.find(x => x.id === id) : { id: '', clientId: presetClient || '', title: '', date: today(), total: '', notes: '' };
    const pays = id ? st.payments.filter(p => p.orderId === id) : [];
    const paid = pays.reduce((a, p) => a + Number(p.amount || 0), 0);
    sheet(id ? T('Order', 'أوردر') : T('New order', 'أوردر جديد'), '',
      '<div class="field"><label for="o-client">' + esc(T('Client — type to search', 'العميل — اكتب عشان تدوّر')) + '</label>' +
      '<input id="o-client" autocomplete="off" value="' + esc(o.clientId ? clientById(o.clientId).name : '') + '" placeholder="' + esc(T('Client name', 'اسم العميل')) + '">' +
      '<input type="hidden" id="o-clientid" value="' + esc(o.clientId || '') + '"><div id="o-sug" class="sug"></div></div>' +
      field('o-title', T('Title', 'العنوان'), o.title) +
      '<div class="grid2">' + field('o-date', T('Date', 'التاريخ'), o.date, 'date') + field('o-total', T('Total amount', 'الإجمالي'), o.total, 'number') + '</div>' +
      field('o-notes', T('Notes', 'ملاحظات'), o.notes, 'area') +
      (id ? '<div class="statrow"><div class="stat sm"><span class="k">' + esc(T('Total', 'الإجمالي')) + '</span><b>' + esc(money(o.total)) + '</b></div>' +
        '<div class="stat sm"><span class="k">' + esc(T('Paid', 'مدفوع')) + '</span><b>' + esc(money(paid)) + '</b></div>' +
        '<div class="stat sm"><span class="k">' + esc(T('Balance', 'الباقي')) + '</span><b>' + esc(money(Number(o.total || 0) - paid)) + '</b></div></div>' +
        '<h4 class="ph">' + esc(T('Payments', 'المدفوعات')) + '</h4>' +
        (pays.length ? '<div class="hlist">' + pays.map(p => '<div class="hrow"><span class="ttl">' + esc(p.date) + '<small>' + esc(p.note || '') + '</small></span><span class="st">' + esc(money(p.amount)) + '</span>' +
          '<button class="btn dan sm" type="button" data-delpay="' + p.id + '">' + esc(T('Undo', 'امسح')) + '</button></div>').join('') + '</div>'
          : '<p class="hint">' + esc(T('No payments recorded yet.', 'مفيش مدفوعات مسجلة.')) + '</p>') +
        '<div class="pagetools"><input id="pay-amt" type="number" placeholder="' + esc(T('Amount', 'المبلغ')) + '"><input id="pay-note" placeholder="' + esc(T('Note (optional)', 'ملاحظة (اختياري)')) + '">' +
        '<button class="btn gh" type="button" id="addpay">' + esc(T('Record payment', 'سجّل دفعة')) + '</button></div>' : '') +
      '<div class="sheetfoot"><button class="btn pri" type="submit">' + esc(T('Save', 'حفظ')) + '</button><button class="btn gh" type="button" data-x>' + esc(T('Cancel', 'إلغاء')) + '</button>' +
      (id ? '<button class="btn dan" type="button" id="delorder">' + esc(T('Delete', 'امسح')) + '</button>' : '') +
      '<span class="sp"></span><small id="o-msg" style="font-size:.7rem"></small></div>',
      (w, f, close) => {
        const ci = w.querySelector('#o-client'), cid = w.querySelector('#o-clientid'), sug = w.querySelector('#o-sug');
        const suggest = () => {
          const q = ci.value.trim().toLowerCase();
          const list = st.clients.filter(c => !q || c.name.toLowerCase().indexOf(q) > -1).slice(0, 6);
          sug.innerHTML = list.map(c => '<button type="button" class="sugrow" data-pick="' + c.id + '">' + esc(c.name) + '<small>' + esc(c.phone || '') + '</small></button>').join('') +
            (q && !list.some(c => c.name.toLowerCase() === q) ? '<button type="button" class="sugrow new" data-new="1">' + esc(T('Create “', 'اعمل عميل اسمه «') + ci.value.trim() + '»') + '</button>' : '');
          sug.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { cid.value = b.dataset.pick; ci.value = clientById(b.dataset.pick).name; sug.innerHTML = ''; });
          const nb = sug.querySelector('[data-new]');
          if (nb) nb.onclick = () => {
            const name = ci.value.trim(); if (!name) return;
            const c = { id: 'c' + Date.now().toString(36), name: name, phone: '', email: '', notes: '' };
            st.clients.push(c); cid.value = c.id; ci.value = name; sug.innerHTML = '';
            api('/api/admin/clients', 'POST', { client: c }).catch(() => {});
          };
        };
        ci.oninput = () => { cid.value = ''; suggest(); };
        ci.onfocus = suggest;
        w.querySelectorAll('[data-delpay]').forEach(b => b.onclick = async () => {
          try {
            if (apiUrl()) await api('/api/admin/payments', 'DELETE', { id: b.dataset.delpay });
            st.payments = st.payments.filter(p => p.id !== b.dataset.delpay);
            const ord = st.orders.find(x => x.id === id);
            if (ord) { ord.paid = st.payments.filter(p => p.orderId === id).reduce((a, p) => a + Number(p.amount || 0), 0); ord.balance = Number(ord.total || 0) - ord.paid; }
            close(); orderSheet(id);
          } catch (e) { w.querySelector('#o-msg').textContent = e.message; }
        });
        const addp = w.querySelector('#addpay');
        if (addp) addp.onclick = async () => {
          const amt = Number(w.querySelector('#pay-amt').value);
          if (!(amt > 0)) { w.querySelector('#o-msg').textContent = T('Enter an amount first.', 'اكتب المبلغ الأول.'); return; }
          const pay = { orderId: id, clientId: o.clientId, date: today(), amount: amt, note: w.querySelector('#pay-note').value.trim() };
          try {
            if (apiUrl()) { const d = await api('/api/admin/payments', 'POST', { payment: pay }); if (d.payment && d.payment.id) pay.id = d.payment.id; }
            else pay.id = 'p' + Date.now().toString(36);
            st.payments.push(pay);
            const ord = st.orders.find(x => x.id === id);
            if (ord) { ord.paid = st.payments.filter(p => p.orderId === id).reduce((a, p) => a + Number(p.amount || 0), 0); ord.balance = Number(ord.total || 0) - ord.paid; }
            close(); orderSheet(id);
          } catch (e) { w.querySelector('#o-msg').textContent = e.message; }
        };
        const delo = w.querySelector('#delorder');
        if (delo) delo.onclick = () => askDelete(delo, T('Delete this order?', 'تمسح الأوردر ده؟'), async () => {
          try {
            if (apiUrl()) await api('/api/admin/orders', 'DELETE', { id });
            st.orders = st.orders.filter(x => x.id !== id);
            st.payments = st.payments.filter(p => p.orderId !== id);
            close(); (back || ordersPage)();
          } catch (e) { w.querySelector('#o-msg').textContent = e.message; }
        });
        f.onsubmit = async e => {
          e.preventDefault();
          const obj = { id: id || '', clientId: cid.value, title: w.querySelector('#o-title').value.trim(), date: w.querySelector('#o-date').value, total: Number(w.querySelector('#o-total').value || 0), notes: w.querySelector('#o-notes').value.trim() };
          const m = w.querySelector('#o-msg'); m.style.color = '#ff8f7a'; m.textContent = '';
          if (!obj.clientId) { m.textContent = T('Pick a client first.', 'اختار عميل الأول.'); return; }
          if (!obj.title) { m.textContent = T('Give the order a title.', 'اكتب عنوان للأوردر.'); return; }
          try {
            if (apiUrl()) { const d = await api('/api/admin/orders', 'POST', { order: obj }); if (d.order && d.order.id) obj.id = d.order.id; }
            else obj.id = obj.id || 'o' + Date.now().toString(36);
            const paid = st.payments.filter(p => p.orderId === obj.id).reduce((a, p) => a + Number(p.amount || 0), 0);
            obj.paid = paid; obj.balance = obj.total - paid;
            if (id) st.orders = st.orders.map(x => x.id === id ? Object.assign({}, x, obj) : x); else st.orders.unshift(obj);
            toast({ title: T('Saved', 'اتحفظ') }).done();
            close(); (back || ordersPage)();
          } catch (e2) { m.textContent = e2.message; }
        };
      });
  }

  /* ---------- boot ---------- */
  /* ---------- the management page ---------- */
  function moneyLanding() {
    const box = document.getElementById('moneygrid');
    if (!box) return;
    box.querySelectorAll('.panelwait').forEach(n => n.remove());
    const ar = L() === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    const t = document.getElementById('moneytitle'), h = document.getElementById('moneyhint');
    if (t) t.textContent = ar ? 'الإدارة' : 'Management';
    if (h) h.textContent = ar ? 'العملاء والأوردرات والمدفوعات هنا، بعيد عن صفحات الموقع.' : 'Clients, orders and payments live here, away from the site pages.';
    const nav = { navhome: ar ? 'الرئيسية' : 'Home', navwork: ar ? 'المعرض' : 'Gallery', navabout: ar ? 'عني' : 'About', navcontact: ar ? 'تواصل' : 'Contact' };
    const cta = document.getElementById('cta'); if (cta) cta.textContent = ar ? 'تواصل معايا' : 'Get in touch';
    Object.keys(nav).forEach(id => { const el = document.getElementById(id); if (el) el.textContent = nav[id]; });
    const lb = document.getElementById('langbtn'); if (lb) lb.textContent = ar ? 'English' : 'العربية';
    const cr = document.getElementById('credit'); if (cr) cr.textContent = (window.SITE_CREDIT || {})[ar ? 'ar' : 'en'] || '';
    if (!st.in) { box.innerHTML = '<p class="hint">' + esc(ar ? 'سجّل الدخول من الموقع الأول.' : 'Sign in from the site first.') + '</p>'; return; }
    if (!st.money) { box.innerHTML = '<p class="hint">' + esc(ar ? 'الصفحة دي للمالك بس.' : 'This page is for the owner account.') + '</p>'; return; }
    const card = (title, note, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'moneycard';
      b.innerHTML = '<b>' + esc(title) + '</b><span>' + esc(note) + '</span>';
      b.onclick = fn; box.appendChild(b);
    };
    const tot = totals();
    card(ar ? 'نظرة عامة' : 'Overview', ar ? money(tot.outstanding) + ' متأخرات' : money(tot.outstanding) + ' outstanding', overviewPage);
    card(ar ? 'العملاء' : 'Clients', String(st.clients.length) + (ar ? ' عميل' : ' clients'), clientsPage);
    card(ar ? 'الأوردرات' : 'Orders', String(st.orders.length) + (ar ? ' أوردر' : ' orders'), ordersPage);
  }

  /* ---------- the clients page ----------
     Clients and orders are the same Clients and Orders sheets the Management page reads and writes,
     through the same endpoints, so there is still one source of truth for both. The only new data is
     the link between a client and a video: a Videos sheet whose rows carry a client_id. */
  const videosFor = id => st.videos.filter(v => v.clientId === id);
  const sortVideos = () => st.videos.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0) || '').join('').toUpperCase() || '?';
  const shortDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString(L() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short' }); };
  const vidLabel = n => T(n === 1 ? 'video' : 'videos', n === 1 ? 'فيديو' : 'فيديوهات');
  const ordLabel = n => T(n === 1 ? 'order' : 'orders', n === 1 ? 'أوردر' : 'أوردرات');
  /* which client's page is open, so a language change or a save reopens the same one */
  let clOpen = null;

  async function addVideo(v) {
    if (apiUrl()) {
      const d = await api('/api/admin/videos', 'POST', { video: v });
      if (d && d.video && d.video.id) v.id = d.video.id;
    }
    if (!v.id) v.id = 'v' + Date.now().toString(36);
    st.videos.push(v);
    sortVideos();
    return v;
  }
  async function dropVideo(id) {
    if (apiUrl()) await api('/api/admin/videos', 'DELETE', { id });
    st.videos = st.videos.filter(v => v.id !== id);
  }

  function clientsLanding(openId) {
    const listEl = document.getElementById('cllist'), viewEl = document.getElementById('clview');
    if (!listEl || !viewEl) return;
    listEl.querySelectorAll('.panelwait').forEach(n => n.remove());
    const ar = L() === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    document.title = (ar ? 'العملاء' : 'Clients') + ' — SHAHIN VISUALS';
    const T2 = (en, ax) => (ar ? ax : en);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const nav = { navhome: ar ? 'الرئيسية' : 'Home', navwork: ar ? 'المعرض' : 'Gallery', navabout: ar ? 'عني' : 'About', navcontact: ar ? 'تواصل' : 'Contact' };
    Object.keys(nav).forEach(id => set(id, nav[id]));
    set('cltitle', T2('Clients', 'العملاء'));
    set('clhint', T2('Every client, the orders they gave you, and the videos you delivered to them.', 'كل عميل، والأوردرات اللي طلبها، والفيديوهات اللي سلّمتها له.'));
    set('clneworder', T2('+ New order', '+ أوردر جديد'));
    set('clnewclient', T2('+ Client', '+ عميل'));
    const lb = document.getElementById('langbtn'); if (lb) lb.textContent = ar ? 'English' : 'العربية';
    const cr = document.getElementById('credit'); if (cr) cr.textContent = (window.SITE_CREDIT || {})[ar ? 'ar' : 'en'] || '';
    const cta = document.getElementById('cta'); if (cta) cta.textContent = ar ? 'تواصل معايا' : 'Get in touch';
    const q = document.getElementById('clq');
    if (q) {
      q.placeholder = T2('Search by name, phone or email', 'دوّر بالاسم أو التليفون أو الإيميل');
      q.setAttribute('aria-label', q.placeholder);
    }
    const acts = document.getElementById('clacts'), tools = document.getElementById('cltools');

    if (openId !== undefined) clOpen = openId;
    const show = on => { listEl.hidden = on; viewEl.hidden = !on; if (tools) tools.hidden = on; if (acts) acts.hidden = on; };

    if (!st.in) {
      show(false);
      if (acts) acts.hidden = true; if (tools) tools.hidden = true;
      /* signed out, there is nothing to search: the whole tools row goes, box and counter */
      const qq = document.getElementById('clq'); if (qq) { qq.value = ''; qq.disabled = true; }
      const tw = document.getElementById('cltools'); if (tw) tw.hidden = true;
      listEl.innerHTML = '<p class="hint">' + esc(T2('Sign in from the site first.', 'سجّل الدخول من الموقع الأول.')) + '</p>';
      return;
    }
    if (!st.owner) {
      show(false);
      if (acts) acts.hidden = true; if (tools) tools.hidden = true;
      listEl.innerHTML = '<p class="hint">' + esc(T2('This page is for the owner account.', 'الصفحة دي لحساب المالك بس.')) + '</p>';
      return;
    }

    /* --- the list --- */
    const renderList = () => {
      clOpen = null;
      show(false);
      if (!st.clients.length) {
        listEl.innerHTML = '<div class="clempty"><b>' + esc(T2('No clients yet.', 'مفيش عملاء لسه.')) + '</b>' +
          '<span>' + esc(T2('Add the first one with “+ Client” at the top, then give them an order and their videos.', 'ضيف أول عميل من «+ عميل» فوق، وبعدها اعمل له أوردر وفيديوهاته.')) + '</span></div>';
        const cnt = document.getElementById('clcount'); if (cnt) cnt.textContent = '';
        return;
      }
      const term = (q && q.value || '').trim().toLowerCase();
      const list = st.clients.filter(c => !term || (c.name + ' ' + (c.phone || '') + ' ' + (c.email || '')).toLowerCase().indexOf(term) > -1);
      const cnt = document.getElementById('clcount');
      if (cnt) cnt.textContent = T2(list.length + ' of ' + st.clients.length + (st.clients.length === 1 ? ' client' : ' clients'), list.length + ' من ' + st.clients.length + ' عميل');
      if (!list.length) {
        listEl.innerHTML = '<p class="hint">' + esc(T2('No client matches that search.', 'مفيش عميل مطابق للبحث ده.')) + '</p>';
        return;
      }
      listEl.innerHTML = list.map(c => {
        const vids = videosFor(c.id).length, ords = ordersFor(c.id).length;
        return '<article class="clrow">' +
          '<button class="clname" type="button" data-open="' + esc(c.id) + '">' +
            '<span class="clav" aria-hidden="true">' + esc(initials(c.name)) + '</span>' +
            '<span class="clnm"><b>' + esc(c.name) + '</b><small' + ((c.phone || c.email) ? ' dir="ltr"' : '') + '>' + esc(c.phone || c.email || T2('No contact saved', 'مفيش بيانات تواصل')) + '</small></span>' +
          '</button>' +
          '<div class="clpills">' +
            '<span class="clpill' + (vids ? '' : ' zero') + '"><b>' + vids + '</b> ' + esc(vidLabel(vids)) + '</span>' +
            '<span class="clpill' + (ords ? '' : ' zero') + '"><b>' + ords + '</b> ' + esc(ordLabel(ords)) + '</span>' +
          '</div>' +
          '<button class="btn gh sm" type="button" data-open="' + esc(c.id) + '">' + esc(T2('Open', 'افتح')) + '</button>' +
        '</article>';
      }).join('');
      listEl.querySelectorAll('[data-open]').forEach(b => b.onclick = () => showClient(b.dataset.open));
    };

    /* --- one client: their videos, then their orders --- */
    const showClient = id => {
      const c = st.clients.find(x => x.id === id);
      if (!c) { renderList(); return; }
      clOpen = id;
      show(true);
      const vids = videosFor(id), ords = ordersFor(id);
      const last = vids.length ? shortDate(vids[0].date) : '—';
      viewEl.innerHTML =
        '<button class="clback" type="button" id="clback">' + esc(T2('← All clients', '→ كل العملاء')) + '</button>' +
        '<div class="clvhead">' +
          '<span class="clav lg" aria-hidden="true">' + esc(initials(c.name)) + '</span>' +
          '<div class="clvtitle"><h2>' + esc(c.name) + '</h2><small' + ((c.phone || c.email) ? ' dir="ltr"' : '') + '>' + esc([c.phone, c.email].filter(Boolean).join(' · ') || T2('No contact saved', 'مفيش بيانات تواصل')) + '</small></div>' +
          '<div class="clvactions">' +
            '<button class="btn gh sm" type="button" id="cledit">' + esc(T2('Edit client', 'تعديل العميل')) + '</button>' +
            '<button class="btn gh sm" type="button" id="clorder">' + esc(T2('+ Order', '+ أوردر')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="clstats">' +
          '<div class="clstat"><span>' + esc(T2('Videos', 'الفيديوهات')) + '</span><b>' + vids.length + '</b></div>' +
          '<div class="clstat"><span>' + esc(T2('Orders', 'الأوردرات')) + '</span><b>' + ords.length + '</b></div>' +
          '<div class="clstat"><span>' + esc(T2('Latest video', 'آخر فيديو')) + '</span><b>' + esc(last) + '</b></div>' +
        '</div>' +
        '<h4 class="ph">' + esc(T2('Videos', 'الفيديوهات')) + ' <span class="phn">' + vids.length + '</span></h4>' +
        (vids.length ? '<div class="clvids">' + vids.map(v =>
          '<div class="clvid">' +
            '<a class="clvlink" href="' + esc(v.url) + '" target="_blank" rel="noopener">' +
              '<span class="clvplay" aria-hidden="true">▶</span>' +
              '<span class="clvtext"><b>' + esc(v.title || v.url) + '</b><small>' + esc(v.url) + '</small></span>' +
              '<span class="clvgo">' + esc(T2('Open link ↗', 'افتح اللينك ↗')) + '</span>' +
            '</a>' +
            '<span class="clvdate">' + esc(shortDate(v.date)) + '</span>' +
            '<button class="btn dan sm" type="button" data-delvid="' + esc(v.id) + '">' + esc(T2('Remove', 'امسح')) + '</button>' +
          '</div>').join('') + '</div>'
          : '<p class="hint">' + esc(T2('No videos for this client yet. Paste the first link below.', 'مفيش فيديوهات للعميل ده لسه. الصق أول لينك تحت.')) + '</p>') +
        '<div class="cladd">' +
          '<input id="v-title" autocomplete="off" placeholder="' + esc(T2('Video title (optional)', 'اسم الفيديو (اختياري)')) + '">' +
          '<input id="v-url" autocomplete="off" inputmode="url" placeholder="' + esc(T2('Paste the video link (https://…)', 'الصق لينك الفيديو (https://…)')) + '">' +
          '<input id="v-date" type="date" value="' + today() + '" aria-label="' + esc(T2('Date', 'التاريخ')) + '">' +
          '<button class="btn pri" type="button" id="v-add">' + esc(T2('Add video', 'ضيف فيديو')) + '</button>' +
        '</div>' +
        '<p class="clmsg" id="v-msg" role="status"></p>' +
        '<h4 class="ph">' + esc(T2('Orders', 'الأوردرات')) + ' <span class="phn">' + ords.length + '</span></h4>' +
        (ords.length ? '<div class="hlist">' + ords.map(o =>
          '<div class="hrow"><span class="ttl">' + esc(o.title) + '<small>' + esc(o.date) + '</small></span>' +
          '<span class="st">' + esc(money(o.total)) + '</span>' +
          '<span class="st' + (o.balance > 0 ? ' due' : '') + '">' + esc(o.balance > 0 ? money(o.balance) + ' ' + T('left', 'باقي') : T('paid', 'مدفوع')) + '</span>' +
          '<button class="btn gh sm" type="button" data-order="' + esc(o.id) + '">' + esc(T2('Open', 'افتح')) + '</button></div>').join('') + '</div>'
          : '<p class="hint">' + esc(T2('No orders for this client yet.', 'مفيش أوردرات للعميل ده لسه.')) + '</p>');

      viewEl.querySelector('#clback').onclick = renderList;
      viewEl.querySelector('#cledit').onclick = () => clientSheet(id, () => clientsLanding(id));
      viewEl.querySelector('#clorder').onclick = () => orderSheet(null, () => clientsLanding(id), id);
      viewEl.querySelectorAll('[data-order]').forEach(b => b.onclick = () => orderSheet(b.dataset.order, () => clientsLanding(id)));
      viewEl.querySelectorAll('[data-delvid]').forEach(b => b.onclick = () => askDelete(b, T2('Remove this video link?', 'تمسح لينك الفيديو ده؟'), async () => {
        try { await dropVideo(b.dataset.delvid); toast({ title: T2('Video removed', 'الفيديو اتمسح') }).done(); showClient(id); }
        catch (e) { toast({ title: T2('Not removed', 'مش اتمسح'), note: e.message }).fail(); }
      }));
      const msg = viewEl.querySelector('#v-msg');
      const add = async () => {
        const ti = viewEl.querySelector('#v-title'), ur = viewEl.querySelector('#v-url'), dt = viewEl.querySelector('#v-date');
        const link = ur.value.trim();
        msg.className = 'clmsg';
        if (!/^https?:\/\/\S+$/i.test(link)) {
          msg.className = 'clmsg bad';
          msg.textContent = T2('Paste the full link, starting with https://', 'الصق اللينك كامل، يبدأ بـ https://');
          ur.focus(); return;
        }
        const btn = viewEl.querySelector('#v-add'); btn.disabled = true;
        try {
          await addVideo({ clientId: id, title: ti.value.trim() || link, url: link, date: dt.value || today() });
          toast({ title: T2('Video added', 'الفيديو اتضاف') }).done();
          showClient(id);
        } catch (e) {
          msg.className = 'clmsg bad'; msg.textContent = e.message;
        } finally { btn.disabled = false; }
      };
      viewEl.querySelector('#v-add').onclick = add;
      viewEl.querySelector('#v-url').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
      viewEl.querySelector('#v-title').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); viewEl.querySelector('#v-url').focus(); } });
    };

    /* --- wiring for the page itself --- */
    if (q) { q.value = ''; q.oninput = () => { if (clOpen) { clOpen = null; } renderList(); }; }
    const nb = document.getElementById('clnewclient'), no = document.getElementById('clneworder');
    if (nb) nb.onclick = () => clientSheet(null, () => clientsLanding());
    if (no) no.onclick = () => orderSheet(null, () => clientsLanding());

    if (clOpen) showClient(clOpen); else renderList();
  }

  /* the Clients entry in the top nav: only while an owner session is open, so a visitor never
     sees the page exists. It is rebuilt in place on a language change and removed on logout. */
  function syncClientsNav() {
    const links = document.getElementById('links');
    if (!links) return;
    let a = document.getElementById('navclients');
    if (!(st.in && st.owner)) { if (a) a.remove(); return; }
    /* an anchor with no words is worse than no anchor: it always carries its label */
    if (a && !a.textContent.trim()) a.textContent = L() === 'ar' ? 'العملاء' : 'Clients';
    if (!a) {
      a = document.createElement('a');
      a.id = 'navclients';
      links.appendChild(a);
    }
    a.href = new URL('clients/', SITE_BASE()).href;
    a.textContent = L() === 'ar' ? 'العملاء' : 'Clients';
    a.setAttribute('aria-label', a.textContent);
    if (document.body.dataset.page === 'clients') a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }

  /* ---------- the dashboard ---------- */
  function dashboardLanding() {
    const box = document.getElementById('dashbody');
    if (!box) return;
    box.querySelectorAll('.panelwait').forEach(n => n.remove());
    const ar = L() === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    const T2 = (en, ax) => (ar ? ax : en);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    /* figures read the same in both languages: Arabic month and weekday names, Latin digits, so the
       two versions of the page can never look like they disagree */
    const NU = 'ar-EG-u-nu-latn';
    const num = x => Number(x || 0).toLocaleString('en-US');
    const dfmt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString(ar ? NU : 'en-GB', { day: 'numeric', month: 'short' }); };
    const tfmt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString(ar ? NU : 'en-GB', { hour: '2-digit', minute: '2-digit' }); };
    const wd = day => { const d = new Date(day + 'T12:00:00'); return d.toLocaleDateString(ar ? NU : 'en-GB', { weekday: 'short' }); };
    const firstWord = () => {
      const raw = String((st.settings && st.settings.introname) || '').trim();
      const w = raw.split(/\s+/)[0] || '';
      if (!w) return T2('Omar', 'عمر');
      return /[A-Za-z]/.test(w) ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w;
    };
    const nav = { navhome: ar ? 'الرئيسية' : 'Home', navwork: ar ? 'المعرض' : 'Gallery', navabout: ar ? 'عني' : 'About', navcontact: ar ? 'تواصل' : 'Contact' };
    Object.keys(nav).forEach(id => set(id, nav[id]));
    const lb = document.getElementById('langbtn'); if (lb) lb.textContent = ar ? 'English' : 'العربية';
    const cr = document.getElementById('credit'); if (cr) cr.textContent = (window.SITE_CREDIT || {})[ar ? 'ar' : 'en'] || '';
    set('dashtitle', T2('Welcome back, ', 'أهلاً بيك تاني، ') + firstWord());
    set('dashhint', T2('What the site recorded over the last 30 days, counted by the site itself.', 'اللي الموقع سجّله على آخر ٣٠ يوم، محسوب من الموقع نفسه.'));
    set('dashrangetext', T2('Last 30 days', 'آخر ٣٠ يوم'));
    set('dashrefreshtext', T2('Refresh numbers', 'حدّث الأرقام'));
    const rail = document.getElementById('drail');
    if (rail) {
      const names = [T2('Dashboard', 'الأرقام'), T2('Gallery', 'المعرض'), T2('About', 'عني'), T2('Contact', 'تواصل')];
      rail.querySelectorAll('a').forEach((a, i) => { if (names[i]) { a.setAttribute('aria-label', names[i]); a.title = names[i]; } });
      const bs = rail.querySelectorAll('button');
      if (bs[0]) { bs[0].setAttribute('aria-label', T2('Account settings', 'إعدادات حسابك')); bs[0].title = T2('Account settings', 'إعدادات حسابك'); bs[0].onclick = () => accountSheet(); }
      if (bs[1]) { bs[1].setAttribute('aria-label', T2('Log out', 'اطلع')); bs[1].title = T2('Log out', 'اطلع'); bs[1].onclick = () => logout(); }
    }
    if (!st.in) {
      set('dashtitle', T2('Dashboard', 'الأرقام'));
      set('dashhint', T2('Sign in from the site first.', 'سجّل الدخول من الموقع الأول.'));
      box.innerHTML = '<p class="hint">' + esc(T2('Sign in from the site first.', 'سجّل الدخول من الموقع الأول.')) + '</p>';
      return;
    }
    if (!st.owner) {
      box.innerHTML = '<div class="dashempty"><b>' + esc(T2('This page is on the owner account.', 'الصفحة دي على حساب المالك.')) + '</b><span>' + esc(T2('Sign in with the owner password to see the numbers.', 'سجّل الدخول بباسورد المالك عشان تشوف الأرقام.')) + '</span></div>';
      return;
    }
    const itemTitle = it => { const a = (it && it.ar) || {}; return (ar && a.title) ? a.title : ((it && it.title) || ''); };
    const nameOf = id => { const it = (st.items || []).find(x => x.id === id); return it ? (itemTitle(it) || id) : id; };
    const itemOf = id => (st.items || []).find(x => x.id === id);
    const pageName = p => {
      const k = String(p || '').replace(/\/index\.html$/, '/');
      if (k === '/' || k === '/index.html') return T2('Home', 'الرئيسية');
      if (k === '/works/') return T2('Gallery', 'المعرض');
      if (k === '/about/') return T2('About', 'عني');
      return k || '/';
    };
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
    const head = (label, icon) => '<div class="dlab">' + (icon || '') + esc(label) + '</div>';

    function paint(t) {
      if (!t || t.empty) {
        box.innerHTML = '<div class="dashempty"><b>' + esc(T2('No traffic recorded yet.', 'مفيش زيارات متسجلة لسه.')) + '</b>' +
          '<span>' + esc(T2('The counts start from the first visit after the updated script is deployed. Nothing here is estimated.', 'الأرقام بتبدأ من أول زيارة بعد ما ترفع السكريبت المحدّث. مفيش أي أرقام تقديرية.')) + '</span></div>';
        return;
      }
      const works = (t.works || []).slice();
      const pages = (t.pages || []).slice();
      const visits = t.visits || 0, views = t.views || 0, visitors = t.visitors || 0;
      const share = n => (views ? Math.round(n / views * 100) : 0);
      const topW = works[0];
      const days7 = (t.byDay || []).slice(-7);
      const max7 = Math.max.apply(null, days7.map(x => x.n).concat([1]));
      const bestN = Math.max.apply(null, days7.map(x => x.n).concat([0]));
      const bars = days7.map(x => {
        const isBest = bestN > 0 && x.n === bestN;
        return '<span class="dbar' + (isBest ? ' best' : '') + '" style="height:' + Math.max(4, Math.round(x.n / max7 * 100)) + '%">' +
          (isBest ? '<span class="badge">' + esc(num(x.n)) + '</span>' : '') +
          '<span class="dday">' + esc(wd(x.day)) + '</span></span>';
      }).join('');
      const ser = (t.byDay || []).map(x => x.n);
      const W = 320, H = 96, mx = Math.max.apply(null, ser.concat([1]));
      const pts = ser.map((v, i) => [(i / (ser.length - 1 || 1)) * W, H - (v / mx) * (H - 16) - 6]);
      let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], cx = ((a[0] + b[0]) / 2).toFixed(1);
        d += ' C' + cx + ' ' + a[1].toFixed(1) + ' ' + cx + ' ' + b[1].toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
      }
      const area = d + ' L' + W + ' ' + H + ' L0 ' + H + ' Z';
      const areaSvg = '<svg class="darea" viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="dasharea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fe502d" stop-opacity=".42"/><stop offset="1" stop-color="#fe502d" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="' + area + '" fill="url(#dasharea)"/><path d="' + d + '" fill="none" stroke="#fe502d" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
      const rowOf = w => {
        const it = itemOf(w.key);
        const img = it && it.image ? '<img class="dthumb" src="' + esc(assetUrl(it.image)) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '<span class="dthumb"></span>';
        const draft = it && it.published === false;
        return '<tr><td><span class="dname">' + img + '<span>' + esc(nameOf(w.key)) + '</span></span></td>' +
          '<td class="ddate">' + esc(dfmt(w.last)) + '</td>' +
          '<td class="dtime">' + esc(tfmt(w.last)) + '</td>' +
          '<td><span class="dstat' + (draft ? ' draft' : '') + '"><i></i>' + esc(draft ? T2('Draft', 'مسودة') : T2('Published', 'منشور')) + '</span></td>' +
          '<td><span class="dshare"><span class="track"><i style="width:' + Math.max(3, share(w.n)) + '%"></i></span>' + esc(num(share(w.n))) + '%</span></td></tr>';
      };
      const tableRows = works.slice(0, 5).map(rowOf).join('') ||
        '<tr><td colspan="5"><span class="dstat">' + esc(T2('No work opened yet.', 'لسه مفيش شغل اتفتح.')) + '</span></td></tr>';
      const restRows = works.slice(5, 12).map((w, i) => '<li><span class="drank">' + esc(num(i + 6)) + '</span><span class="dlt">' + esc(nameOf(w.key)) + '</span><b>' + esc(num(w.n)) + '</b></li>').join('') ||
        '<li class="none">' + esc(T2('Nothing else yet.', 'لسه مفيش غيره.')) + '</li>';
      const pageRows = pages.slice(0, 5).map((p, i) => '<li><span class="drank">' + esc(num(i + 1)) + '</span><span class="dlt">' + esc(pageName(p.key)) + '</span><b>' + esc(num(p.n)) + '</b></li>').join('') ||
        '<li class="none">' + esc(T2('Nothing yet.', 'لسه مفيش.')) + '</li>';

      box.innerHTML =
        '<div class="dgrid">' +
          '<div class="dcol">' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Total visits', 'إجمالي الزيارات')) + '</div><div class="dbig">' + esc(num(visits)) + '</div>' +
              '<div class="dnote">' + esc(T2('page loads · ', 'فتح صفحة · ') + num(visitors) + T2(' visitors', ' زائر')) + '</div></div>' +
            '<div class="dcard dtop"><div class="dlab">' + esc(T2('Top project or video', 'أكتر شغل اتشاف')) + '</div>' +
              '<div class="dbig">' + esc(topW ? nameOf(topW.key) : T2('No work opened yet', 'لسه مفيش شغل اتفتح')) + '</div>' +
              '<div class="dnote">' + esc(topW ? num(topW.n) + T2(' views · ', ' مشاهدة · ') + num(share(topW.n)) + '%' : T2('The first work opened on the site shows here.', 'أول شغل يتفتح على الموقع هيظهر هنا.')) + '</div></div>' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Work views', 'مشاهدات الشغل')) + '</div><div class="dbig">' + esc(num(views)) + '</div>' +
              '<div class="dnote">' + esc(T2('opens of a project or video', 'فتح لشغل أو فيديو')) + '</div></div>' +
          '</div>' +
          '<div class="dcol">' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Visits over time', 'الزيارات على مدار الوقت')) + '<span style="margin-inline-start:auto;color:var(--dim);letter-spacing:0;text-transform:none;font-size:.72rem">' + esc(T2('visits per day · last 7 days', 'زيارات في اليوم · آخر 7 أيام')) + '</span></div>' +
              '<div class="dchart">' + bars + '</div><div style="height:26px"></div></div>' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Most viewed projects and videos', 'أكتر مشاريع وفيديوهات اتشافت')) + '<span style="margin-inline-start:auto;color:var(--dim);letter-spacing:0;text-transform:none;font-size:.72rem">' + esc(T2('ranked by opens', 'بالترتيب حسب الفتح')) + '</span></div>' +
              '<table class="dtable"><thead><tr><th>' + esc(T2('Name', 'الاسم')) + '</th><th class="ddate">' + esc(T2('Date', 'التاريخ')) + '</th><th class="dtime">' + esc(T2('Time', 'الوقت')) + '</th><th>' + esc(T2('Status', 'الحالة')) + '</th><th>' + esc(T2('Share', 'النسبة')) + '</th></tr></thead><tbody>' + tableRows + '</tbody></table></div>' +
          '</div>' +
          '<div class="dcol">' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Visits, last 30 days', 'الزيارات، آخر ٣٠ يوم')) + '</div><div class="dbig">' + esc(num(visits)) + '</div>' + areaSvg + '</div>' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Most visited pages', 'أكتر الصفحات زيارة')) + '</div><ul class="dlist">' + pageRows + '</ul></div>' +
            '<div class="dcard"><div class="dlab">' + esc(T2('Rest of the ranking', 'باقي الترتيب')) + '</div><ul class="dlist">' + restRows + '</ul></div>' +
          '</div>' +
        '</div>';
    }
    const load = () => api('/api/admin/traffic', 'GET').then(paint).catch(e => {
      box.innerHTML = '<div class="dashempty"><b>' + esc(T2('Could not load the numbers', 'مش قادر أجيب الأرقام')) + '</b><span>' + esc(e && e.message ? e.message : '') + '</span></div>';
    });
    const rb = document.getElementById('dashrefresh');
    if (rb) rb.onclick = () => load();
    box.innerHTML = '<p class="hint">' + esc(T2('Loading…', 'بيحمّل…')) + '</p>';
    load();
  }

  /* the pages that do not load app.js (Management, Dashboard) had a language button that only
     took effect after a reload. This relabels the page in place, the same way app.js does. */
  function relabelPage() {
    const ar = L() === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    const nav = { navhome: ['Home', 'الرئيسية'], navwork: ['Gallery', 'المعرض'], navabout: ['About', 'عني'], navcontact: ['Contact', 'تواصل'], navgallery: ['Gallery', 'المعرض'] };
    Object.keys(nav).forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ar ? nav[id][1] : nav[id][0]; });
    const lb = document.getElementById('langbtn'); if (lb) lb.textContent = ar ? 'English' : 'العربية';
    const cr = document.getElementById('credit'); if (cr) cr.textContent = (window.SITE_CREDIT || {})[ar ? 'ar' : 'en'] || '';
    const cta = document.getElementById('cta'); if (cta) cta.textContent = ar ? 'تواصل معايا' : 'Get in touch';
    drawBar(); avatar(!!st.in); decorate(); refreshMenu();
    const page = document.body.dataset.page;
    const safe = (fn, box) => {
      try { fn(); } catch (e) {
        const el = document.getElementById(box);
        if (el && !el.textContent.trim()) el.innerHTML = '<p class="hint">' + esc(T('This page could not be drawn. Reload, and if it stays empty sign in again from the site.',
          'الصفحة دي مش قادرة تترسم. اعمل تحديث، ولو فضلت فاضية سجّل الدخول تاني من الموقع.')) + '</p>';
      }
    };
    if (page === 'money') safe(moneyLanding, 'dashbody');
    if (page === 'dashboard') safe(dashboardLanding, 'dashbody');
    if (page === 'clients') safe(clientsLanding, 'cllist');
  }

  function boot() {
    /* signed in: the key stays hidden until the panel has confirmed the session */
    if (getTok()) { const k = $('key'); if (k) k.classList.add('restoring'); } else avatar(false);
    wireBurger();
    /* the bar is part of the first paint: with a stored session it is drawn now, and the panel
       data fills it in when it arrives */
    if (getTok()) { try { drawBar(); } catch (e) {} }
    const langBtn = document.getElementById('langbtn');
    if (langBtn && !window.PF) langBtn.addEventListener('click', () => {
      try { localStorage.setItem('pf_lang', L() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      relabelPage();
    });
    const moneyPage = document.body.dataset.page === 'money';
    const dashPage = document.body.dataset.page === 'dashboard';
    const clientsOn = document.body.dataset.page === 'clients';
    /* the panel's data comes over the network and the script can take a few seconds to answer, so
       the page says it is loading instead of showing an empty screen until then */
    const pending = () => {
      const ar = L() === 'ar';
      const line = '<p class="hint panelwait">' + esc(ar ? 'بيحمّل…' : 'Loading…') + '</p>';
      const ids = [];
      if (moneyPage) ids.push('moneygrid');
      if (dashPage) ids.push('dashbody');
      if (clientsOn) ids.push('cllist');
      ids.forEach(id => { const el = document.getElementById(id); if (el && !el.textContent.trim()) el.innerHTML = line; });
    };
    pending();
    const after = () => { try { if (moneyPage) moneyLanding(); if (dashPage) dashboardLanding(); if (clientsOn) clientsLanding(); } catch (e) {} };
    if (getTok()) open().then(after).catch(after); else after();
    window.PFAdmin = {
      decorate() { if (st.in) decorate(); },
      langChanged() {
        document.querySelectorAll('.toasts .toast').forEach(t => t.remove());
        /* signed out, the key still has to relabel in the new language */
        if (!st.in) { avatar(false); return; }
        document.querySelectorAll('.sheet,.pagewrap,.editor,.dlg').forEach(x => x.remove());
        drawBar(); decorate(); avatar(true); refreshMenu();
      }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
