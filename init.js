/* config + credit + track — merged to save HTTP requests */
window.SITE_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbxlF0TRv9U971kcO3QpxTodxLXshXFO1DhYBcSR2-fY_pFO21yPM1VxS6QjP83s9Lx0Eg/exec'
};

window.SITE_CREDIT = {
  en: 'Site by the Hook team · All rights reserved to Omar Visuals',
  ar: 'الموقع من تنفيذ فريق هوك · جميع الحقوق محفوظة لـ Omar Visuals'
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
