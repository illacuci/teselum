// Service worker de la versión web: el juego funciona sin conexión después de la primera visita.
const CACHE = 'teselum-v2';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Solo los archivos de /assets/ llevan una huella en el nombre y nunca cambian: esos salen de la copia.
  // Todo lo demás (páginas, manifiesto, íconos, pantalla de carga, wiki) puede cambiar con el mismo nombre.
  const fijo = u.pathname.includes('/assets/');
  if (!fijo) {
    // Primero a la red para recibir versiones nuevas; sin conexión, a la copia.
    // Las direcciones con parámetros (por ejemplo, la vuelta de Google con su código de un solo uso) no se guardan.
    e.respondWith(fetch(e.request).then((r) => { if (!u.search) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((red) => { const copia = red.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); return red; })));
  }
});
