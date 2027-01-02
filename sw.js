/* Hors réseau : le programme est gardé sur l'appareil. Les données ne passent jamais par ici. */
const V = "ebv-7195e7882c", SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "seances-94050fd14d.json"];
/* lecteur de PDF : gros et stable, gardé d'une version de l'appli à l'autre */
const PV = "ebv-pdfjs-4.10.38", PDF = ["pdfjs/pdf-4.10.38.js", "pdfjs/worker-4.10.38.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => caches.open(PV)).then(c => c.match(PDF[1]).then(r => r || c.addAll(PDF)).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== PV).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" && !/\/(index\.html)?$/.test(u.pathname)) return;
  if (e.request.mode === "navigate") { e.respondWith(fetch(e.request.url, {cache:"no-cache", credentials:"same-origin"}).then(r => { const c = r.clone(); caches.open(V).then(x => x.put("index.html", c)); return r; }).catch(() => caches.match("index.html"))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
