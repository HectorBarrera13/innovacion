/* Raíz Fresca · Service worker mínimo: caché app-shell para demo sin conexión */
const CACHE = "raizfresca-v4";
const ARCHIVO = [
  "./",
  "index.html",
  "css/styles.css",
  "js/icons.js",
  "js/data.js",
  "js/motor.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVO)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
