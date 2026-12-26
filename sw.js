// Podemos Ibiapaba — offline básico e seguro.
// Estratégia: rede primeiro, sempre. Nada de página em cache (o site muda e
// ninguém deve ver versão velha). O único arquivo guardado é a página
// "sem conexão", mostrada quando a navegação falha por falta de internet.
var CACHE = "podemos-offline-v1";

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.add("/offline.html"); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.mode !== "navigate" || event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match("/offline.html");
    })
  );
});
