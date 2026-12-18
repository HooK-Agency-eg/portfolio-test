/* config + credit + tracking — merged into one request.
   The fonts are served from this site (assets/css/fonts.css) and the motion
   libraries from vendor/, so a page never waits on another domain. */
/* merged, not replaced: config.js may also carry settings such as driveClientId */
/* config.js may already carry settings such as youtubeClientId, so it wins; the defaults below
   only fill what is missing. Fill youtubeClientId in config.js - see README-youtube-ar.md. */
window.SITE_CONFIG = Object.assign({ youtubeClientId: '' }, window.SITE_CONFIG || {}, {
  apiUrl: 'https://script.google.com/macros/s/AKfycbxlF0TRv9U971kcO3QpxTodxLXshXFO1DhYBcSR2-fY_pFO21yPM1VxS6QjP83s9Lx0Eg/exec'
});

window.SITE_CREDIT = {
  en: 'Site by the Hook team · All rights reserved to SHAHIN VISUALS',
  ar: 'الموقع من تنفيذ فريق هوك · جميع الحقوق محفوظة لـ SHAHIN VISUALS'
};

(function () {
  var WINDOW = 30 * 60 * 1000;
  function sid() {
    try {
      var v = localStorage.getItem('pf_sid');
      if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('pf_sid', v); }
      return v;
    } catch (e) { return ''; }
  }
  function hit(kind, ref) {
    var api = (window.SITE_CONFIG || {}).apiUrl;
    if (!api) return;
    try {
      fetch(api, {
        method: 'POST', keepalive: true, headers: { 'content-type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ route: '/api/hit', method: 'POST', body: { kind: kind, ref: ref || '', path: location.pathname, sid: sid() } })
      }).catch(function () {});
    } catch (e) {}
  }
  function visit() {
    try {
      var k = 'pf_visit_' + location.pathname, last = Number(sessionStorage.getItem(k) || 0);
      if (Date.now() - last < WINDOW) return;
      sessionStorage.setItem(k, String(Date.now()));
    } catch (e) {}
    hit('visit');
  }
  function view(it) {
    if (!it || !it.id) return;
    try { var k = 'pf_view_' + it.id; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    hit('view', it.id);
  }
  window.PFTrack = { visit: visit, view: view };
  if (!/^\/admin(\/|$)/.test(location.pathname)) visit();
})();
