/* Team Greco: la app abre aunque no haya señal. Siempre intenta primero la red, así los cambios nuevos llegan solos. */
var CACHE = 'team-greco-v3';
var BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-maskable-512.png'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(BASE); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch', function(e){
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, {cache:'no-store'}).then(function(res){ if (res && res.ok){ var cp = res.clone(); caches.open(CACHE).then(function(c){ c.put(r, cp); }); } return res; }).catch(function(){ return caches.match(r).then(function(m){ return m || caches.match('index.html'); }); }));
});
