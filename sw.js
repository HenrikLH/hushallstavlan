// Sparar appens filer så att den startar snabbt och fungerar utan nät.
// Hushållets data hämtas alltid från kalkylarket.
const VERSION = 'ht-v484';
const SHELL = ['./', './index.html', './matvaror.js?v=14', './matpoang.js?v=1', './restpoang.js?v=1', './kottveg.js?v=2', './app.js?v=484', './config.js?v=37', './manifest.webmanifest', './icons/icon-192.png?v=6', './icons/icon-192-dark.png?v=6', './icons/apple-touch-icon.png?v=6', './icons/apple-touch-icon-dark.png?v=6', './bilder/vader/mascots-v4.webp?v=1', './bilder/vader/sleep-v1.webp?v=1', './bilder/vader/clouds-v2.webp?v=1', './bilder/vader/trees-v2.webp?v=1'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Nätet först, så att uppdateringar syns direkt. Sparad kopia om nätet saknas.
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

// Notiser från väggdatorn (Web Push). Data: {titel, text, tag}
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { text: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titel || 'Hushållstavlan', {
    body: d.text || '', tag: d.tag || undefined, data: { url: d.url || '' }, renotify: !!d.tag, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', lang: 'sv'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => {
    const u = new URL((e.notification.data && e.notification.data.url) || '', self.registration.scope).href;
    const c = L.find(x => x.url.startsWith(self.registration.scope));
    if (!c) return self.clients.openWindow(u);
    return (u !== self.registration.scope && c.navigate ? c.navigate(u).catch(() => c) : Promise.resolve(c)).then(x => (x || c).focus());
  }));
});
