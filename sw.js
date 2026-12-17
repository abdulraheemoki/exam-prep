const CACHE = "quire-v3";
const SHELL = ["./", "./index.html", "./css/quire.css", "./js/app.js", "./js/study.js", "./js/generate.js", "./js/extract.js", "./js/store.js", "./js/util.js", "./js/ai.js", "./js/export.js", "./js/config.js", "./js/generators.js", "./js/variants.js", "./js/theory.js", "./js/formats.js", "./js/marking.js", "./manifest.webmanifest", "./data/catalog.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
