/* Portfolio site service worker.
   Site files: shown from the device at once, then refreshed in the background (the next visit gets the new version).
   Uploaded media and every /api call are never cached.
   Cache busting: bump the version in SITE below when you want every visitor to pick up new files on their next load. */
const SITE = 'portfolio-site-v100', MEDIA = 'portfolio-media-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SITE && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
async function trim(name, max) { const c = await caches.open(name), ks = await c.keys(); for (let i = 0; i < ks.length - max; i++) await c.delete(ks[i]); }
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.indexOf('/api/') >= 0 || u.pathname.endsWith('config.js')) return;
  if (u.pathname.indexOf('/api/hit') >= 0) return;
  if (u.pathname.indexOf('/img/') >= 0 || u.pathname.indexOf('/fonts/') >= 0) {
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok) { c.put(r, res.clone()); trim(MEDIA, 120); } return res;
    }));
    return;
  }
  if (!/\.(html|css|js|png|jpe?g|webp|svg|ico|woff2?)$/.test(u.pathname) && !u.pathname.endsWith('/')) return;
  e.respondWith(caches.open(SITE).then(async c => {
    const hit = await c.match(r, { ignoreSearch: /\.html$|\/$/.test(u.pathname) });
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
