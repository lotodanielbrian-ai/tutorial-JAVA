// Java INPRO — App instalable (PWA): registra el service worker y maneja el botón "Instalar app".
// Chrome, Edge y Android: usa el aviso nativo (beforeinstallprompt).
// iPhone y iPad (Safari): no hay aviso nativo, así que el botón explica cómo agregarla al inicio.
var PWA = (function () {
  var deferred = null;

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  function isIOS() {
    var ua = navigator.userAgent || '';
    // iPadOS se presenta como Mac, pero tiene pantalla táctil
    return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }

  function buttons() {
    return Array.prototype.slice.call(document.querySelectorAll('.pwa-install-btn'));
  }

  function refresh() {
    var show = !isStandalone() && (!!deferred || isIOS());
    buttons().forEach(function (b) { b.hidden = !show; });
  }

  function install() {
    if (deferred) {
      var ev = deferred;
      deferred = null;
      ev.prompt();
      return ev.userChoice.then(function () { refresh(); }).catch(function () { refresh(); });
    }
    if (isIOS() && typeof UI !== 'undefined' && UI.alert) {
      return UI.alert({
        title: 'Instalar Java INPRO',
        message: 'En Safari: tocá el botón Compartir (el cuadrado con la flecha hacia arriba) y elegí "Agregar a inicio". La app queda con su ícono y abre en pantalla completa.',
        icon: '📲'
      });
    }
    return Promise.resolve();
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    refresh();
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    refresh();
  });

  function register() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    // El PDF del manual se arma con ?print=1: ahí no hace falta el service worker
    if (/[?&]print=1\b/.test(location.search)) return;
    navigator.serviceWorker.register('sw.js').catch(function (err) {
      console.warn('[PWA] No se pudo registrar el service worker', err);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { refresh(); register(); });
  } else {
    refresh();
    register();
  }

  return { install: install, isStandalone: isStandalone, refresh: refresh };
})();
