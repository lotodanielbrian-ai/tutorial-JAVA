// Java INPRO — Service worker de la app instalable (PWA).
// Estrategia:
//   - Páginas, JS, CSS e íconos propios: primero la red (4 s). Si no hay red, la copia guardada.
//     El hosting manda no-cache, así que después de un deploy nadie queda con archivos mezclados.
//   - SDK de Firebase y Google Fonts: la copia guardada, y se actualiza por detrás.
//   - No intercepta: PDFs (36 MB, se bajan al abrirlos), /__/ (Auth de Firebase Hosting),
//     Firestore, Auth, Ollama ni nada que no sea GET.
// Regla: un JS o CSS nuevo en index.html o manual.html va también en PRECACHE, y se sube VERSION.
// tests/pwa-check.js lo exige.
var VERSION = 'v1-2026-12-19';
var SHELL = 'java-inpro-shell-' + VERSION;
var RUNTIME = 'java-inpro-runtime-' + VERSION;

var PRECACHE = [
  'index.html',
  'manual.html',
  'manifest.webmanifest',
  'css/main.css',
  'css/manual.css',
  'css/manual-print.css',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'js/firebase-config.js',
  'js/ui.js',
  'js/pwa.js',
  'js/lessons.js',
  'js/javarun.js',
  'js/validate.js',
  'js/practica-1-super.js',
  'js/practica-2-basico.js',
  'js/practica-3-inter.js',
  'js/practica-4-avanzado.js',
  'js/practica-5-extra.js',
  'js/fase2-1-limpio.js',
  'js/fase2-2-spring.js',
  'js/fase2-3-api.js',
  'js/fase2-4-calidad.js',
  'js/fase2-5-entrega.js',
  'js/practica-6-ayudas.js',
  'js/guia-cero.js',
  'js/apilab.js',
  'js/practica.js',
  'js/progress.js',
  'js/ranking.js',
  'js/auth.js',
  'js/manual-figuras.js',
  'js/manual-contenido.js',
  'js/manual.js',
  'js/trucos-java.js',
  'js/videos-super.js',
  'js/videos.js',
  'js/repaso-espiral.js',
  'js/app.js',
  'js/bot.js'
];

// De otros dominios: si fallan al instalar, no impiden la instalación
var PRECACHE_EXTERNAL = [
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'
];

var NETWORK_TIMEOUT_MS = 4000;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL).then(function (cache) {
      // cache: 'reload' evita copiar una versión vieja de la caché HTTP del navegador
      var own = cache.addAll(PRECACHE.map(function (u) { return new Request(u, { cache: 'reload' }); }));
      var external = caches.open(RUNTIME).then(function (rt) {
        return Promise.all(PRECACHE_EXTERNAL.map(function (u) {
          return fetch(new Request(u, { mode: 'no-cors' })).then(function (res) { return rt.put(u, res); }).catch(function () {});
        }));
      });
      return Promise.all([own, external]);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf('java-inpro-') === 0 && k !== SHELL && k !== RUNTIME;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isExternalAsset(url) {
  return (url.hostname === 'www.gstatic.com' && url.pathname.indexOf('/firebasejs/') === 0) ||
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
}

// Clave de la caché: sin parámetros, y "/" es index.html
function shellKey(url) {
  var scope = new URL(self.registration.scope);
  var p = url.pathname.slice(scope.pathname.length);
  return new URL(p === '' ? 'index.html' : p, scope).href;
}

function networkFirst(request, key, isNavigation) {
  return caches.open(SHELL).then(function (cache) {
    var network = fetch(request).then(function (res) {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    });
    var timeout = new Promise(function (resolve) {
      setTimeout(function () { resolve(null); }, NETWORK_TIMEOUT_MS);
    });
    var fallback = function () {
      return cache.match(key).then(function (hit) {
        if (hit) return hit;
        if (isNavigation) return cache.match(new URL('index.html', self.registration.scope).href);
        return undefined;
      });
    };
    return Promise.race([network.catch(function () { return null; }), timeout]).then(function (res) {
      if (res) return res;
      return fallback().then(function (hit) {
        // Sin copia guardada: esperar a la red aunque tarde
        return hit || network;
      });
    });
  });
}

function staleWhileRevalidate(request) {
  return caches.open(RUNTIME).then(function (cache) {
    return cache.match(request.url).then(function (hit) {
      var network = fetch(request).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) cache.put(request.url, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);

  if (url.origin === self.location.origin) {
    if (url.pathname.indexOf('/__/') === 0) return;          // Auth y config de Firebase Hosting
    if (/\.pdf$/i.test(url.pathname)) return;                // PDFs: solo red
    var scopePath = new URL(self.registration.scope).pathname;
    if (url.pathname.indexOf(scopePath) !== 0) return;
    event.respondWith(networkFirst(request, shellKey(url), request.mode === 'navigate'));
    return;
  }
  if (isExternalAsset(url)) {
    event.respondWith(staleWhileRevalidate(request));
  }
  // El resto (Firestore, Auth, Ollama, imágenes de perfil) va directo a la red
});
