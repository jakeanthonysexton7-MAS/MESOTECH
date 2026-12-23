/* MESOTECH service worker
   - App files: network first (updates show up right away), cache as the offline fallback.
   - Libraries and fonts from CDNs: cache first (pinned versions never change).
   - Weather data (radar, alerts, forecasts): never cached here, always live.
   - Push: shows Gizmo Watch alerts, louder and stickier for higher levels. */
const VERSION = 'mesotech-77d40b86';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/badge-96.png'];
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
const STATIC_HOSTS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    await Promise.all(LIBS.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for(const k of await caches.keys()) if(k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin === location.origin){
    e.respondWith((async () => {
      try{
        const res = await fetch(req);
        if(res.ok){ const c = await caches.open(VERSION); c.put(req, res.clone()); }
        return res;
      }catch(err){
        return (await caches.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error());
      }
    })());
    return;
  }
  if(STATIC_HOSTS.includes(url.hostname)){
    e.respondWith((async () => {
      const hit = await caches.match(req); if(hit) return hit;
      const res = await fetch(req);
      if(res.ok || res.type === 'opaque'){ const c = await caches.open(VERSION); c.put(req, res.clone()); }
      return res;
    })());
  }
});

// ---------- Gizmo Watch push alerts ----------
const VIBRATE = {4: [500, 150, 500, 150, 500, 150, 900], 3: [300, 120, 300, 120, 300], 2: [200, 100, 200], 1: [120]};
self.addEventListener('push', e => {
  let d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(x){ d = {title: 'MESOTECH · Gizmo', body: e.data ? e.data.text() : ''}; }
  const lvl = Math.max(1, Math.min(4, d.level || 1));
  e.waitUntil(self.registration.showNotification(d.title || 'MESOTECH · Gizmo', {
    body: d.body || '', tag: d.tag || 'gizmo', renotify: !!d.renotify, requireInteraction: lvl >= 3, silent: false,
    icon: './icons/icon-192.png', badge: './icons/badge-96.png', vibrate: VIBRATE[lvl], timestamp: d.t || Date.now(),
    data: {url: d.url || './', cell: d.cell || null}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, cell = d.cell;
  const target = new URL(cell ? `./#cell=${cell.lat.toFixed(3)},${cell.lon.toFixed(3)}` : './', self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    if(all.length){ const c = all[0]; if(cell) c.postMessage({type: 'focus-cell', cell}); return c.focus(); }
    return self.clients.openWindow(target);
  })());
});
// if the browser rotates the push subscription, tell the app next time it opens (it re-registers)
self.addEventListener('pushsubscriptionchange', () => {});
