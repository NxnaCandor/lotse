// Offline-Start und Push. Bei jeder Änderung an der App die Version erhöhen.
const V = 'lotse-3';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'store.js', 'config.js', 'core.js', 'tips.js', 'api.js', 'memory.js', 'manifest.webmanifest', 'icons/icon-192.png',
  'fonts/barlow-latin-400-normal.woff2', 'fonts/barlow-latin-500-normal.woff2', 'fonts/barlow-latin-600-normal.woff2', 'fonts/barlow-semi-condensed-latin-600-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('lotse-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* leer */ }
  e.waitUntil(registration.showNotification(m.title || 'Neuigkeiten', { body: m.body || 'Es gibt etwas Neues für dich.', icon: 'icons/icon-192.png', lang: 'de' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.find(c => c.url.startsWith(registration.scope))?.focus() ?? clients.openWindow('./')));
});
