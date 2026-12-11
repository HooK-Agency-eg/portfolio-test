/* Counting visits and work views for the Dashboard.
   Loaded by the public pages only; the pages under /admin/ never load it, so a look at the
   management pages is not counted as a visitor.

   A visit is one page load per browser tab per 30 minutes, so a refresh or going back does not
   inflate the number. A view is one open of one work per tab per session, so opening the same
   piece twice in one visit counts once. Each hit is one row in the script's Hits sheet, and a
   failed write never breaks the page. */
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
