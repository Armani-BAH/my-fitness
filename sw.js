// Keeps the app on the phone so it opens without internet. Change V with every new version of the files.
const V = 'my-fitness-free-5', FONTS = 'my-fitness-fonts';
const FILES = ['./', 'style.css', 'ar.js', 'data.js', 'moves.js', 'free.js', 'app.js', 'foods.csv', 'zxing.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
// The site address can hold other apps too, so only this app's old copies are deleted
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('my-fitness-free-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.open(FONTS).then(async c => await c.match(e.request) || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; })));
  else if (u.origin === location.origin) e.respondWith(caches.open(V).then(async c => await c.match(e.request.mode === 'navigate' && !/\.\w+$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true }) || fetch(e.request)));
});
