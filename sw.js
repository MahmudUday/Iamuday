const CACHE_VERSION = "orion-v9700";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./offline.html", "./icon-192.png", "./icon-512.png", "./fonts/AgencyFB.woff2", "./css/style.css??v=9600", "./js/app.js??v=9600", "./images/site-qr.svg", "./images/apps/orion-files-hd.svg?v=1", "./images/apps/waqt.svg?v=1", "./images/apps/motopedia.svg?v=1", "./images/apps/aio-calendar.svg?v=1"];
const OFFLINE_URL = "./offline.html";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("message", event => { if (event.data === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/photos.json")) {
    event.respondWith(fetch(request, { cache: "no-store" }).then(response => {
      if (response && response.status === 200) {
        const copy = response.clone();
        /* keep the latest page and gallery list for offline visits */
        caches.open(CACHE_VERSION).then(cache => cache.put(url.pathname.endsWith("/photos.json") ? request : "./index.html", copy)).catch(() => {});
      }
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match("./index.html")) || (await caches.match(OFFLINE_URL))));
    return;
  }
  event.respondWith(caches.open(CACHE_VERSION).then(async cache => {
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    /* only full 200 responses are cacheable (206 partial/opaque responses make cache.put throw) */
    if (response && response.status === 200) cache.put(request, response.clone()).catch(() => {});
    return response;
  }).catch(() => caches.match(request)));
});
