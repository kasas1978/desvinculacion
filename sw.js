/* Guía de desvinculación: funciona sin conexión. Sube el número de VERSION cada vez que cambies archivos. */
var VERSION = "desvinculacion-v101";
var ARCHIVOS = ["./", "index.html", "manifest.json", "privacidad.html", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "pdf-lib.min.js", "lib/minisearch.min.js", "lib/notyf/notyf.min.js", "lib/notyf/notyf.min.css", "fonts/inter-latin-wght-normal.woff2", "anexos.json", "leyes.json", "normas.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () { return self.clients.matchAll({ type: "window" }); }).then(function (cs) { cs.forEach(function (c) { try { c.navigate(c.url); } catch (er) { /* sin permiso */ } }); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") { return; }
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) { return; }
  e.respondWith(
    fetch(new Request(e.request, { cache: "no-store" })).then(function (r) {
      var copia = r.clone();
      caches.open(VERSION).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (r) { return r || caches.match("index.html"); });
    })
  );
});
