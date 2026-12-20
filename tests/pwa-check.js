// Verifica la app instalable (PWA): manifest, íconos y que el service worker guarde todo lo
// que cargan las páginas. Uso: node tests/pwa-check.js   (solo Node)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUBLIC = path.join(__dirname, '..', 'public');
let ok = 0, fail = 0;
function check(cond, msg) {
  if (cond) ok++;
  else { fail++; console.error('FALLA ' + msg); }
}

// Ancho y alto de un PNG, leídos del bloque IHDR
function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) !== 0x89504e47 || b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

// 1. Manifest
let manifest = null;
try { manifest = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'manifest.webmanifest'), 'utf8')); } catch (e) { check(false, 'manifest.webmanifest es JSON válido: ' + e.message); }
if (manifest) {
  for (const k of ['name', 'short_name', 'start_url', 'scope', 'display', 'background_color', 'theme_color', 'icons', 'lang']) {
    check(manifest[k] !== undefined && manifest[k] !== '', 'el manifest tiene ' + k);
  }
  check(manifest.short_name.length <= 12, 'short_name entra bajo el ícono (' + manifest.short_name + ')');
  check(['standalone', 'fullscreen', 'minimal-ui'].includes(manifest.display), 'display instalable (' + manifest.display + ')');
  check(fs.existsSync(path.join(PUBLIC, manifest.start_url)), 'start_url existe (' + manifest.start_url + ')');
  const sizes = new Set();
  for (const ic of manifest.icons) {
    const f = path.join(PUBLIC, ic.src);
    check(fs.existsSync(f), 'el ícono existe: ' + ic.src);
    if (!fs.existsSync(f)) continue;
    const s = pngSize(f);
    check(s && s[0] + 'x' + s[1] === ic.sizes, ic.src + ' mide lo que declara (' + ic.sizes + ' / ' + (s && s.join('x')) + ')');
    sizes.add(ic.sizes);
  }
  check(sizes.has('192x192') && sizes.has('512x512'), 'hay íconos de 192 y 512');
  check(manifest.icons.some(ic => /maskable/.test(ic.purpose || '')), 'hay un ícono maskable');
  (manifest.shortcuts || []).forEach(sc => check(fs.existsSync(path.join(PUBLIC, sc.url)), 'el atajo lleva a un archivo que existe: ' + sc.url));
}
const apple = path.join(PUBLIC, 'icons/apple-touch-icon.png');
check(fs.existsSync(apple) && String(pngSize(apple)) === '180,180', 'apple-touch-icon de 180×180');

// 2. Service worker: se parsea y guarda todo lo que cargan las páginas
const swSrc = fs.readFileSync(path.join(PUBLIC, 'sw.js'), 'utf8');
const swCtx = { self: { addEventListener() {}, location: { origin: 'https://x' } }, caches: {}, fetch() {}, URL, Request: function () {}, Promise, setTimeout };
let PRECACHE = [], EXTERNAL = [], VERSION = '';
try {
  vm.createContext(swCtx);
  vm.runInContext(swSrc + '\n;this.__p = PRECACHE; this.__e = PRECACHE_EXTERNAL; this.__v = VERSION;', swCtx);
  PRECACHE = swCtx.__p; EXTERNAL = swCtx.__e; VERSION = swCtx.__v;
} catch (e) { check(false, 'sw.js se ejecuta: ' + e.message); }
check(/^v\d+/.test(VERSION), 'sw.js tiene VERSION (' + VERSION + ')');
check(new Set(PRECACHE).size === PRECACHE.length, 'PRECACHE no repite archivos');
for (const f of PRECACHE) check(fs.existsSync(path.join(PUBLIC, f)), 'PRECACHE: existe ' + f);
check(!PRECACHE.some(f => /\.pdf$/i.test(f)), 'los PDFs no se guardan al instalar');

for (const page of ['index.html', 'manual.html']) {
  const html = fs.readFileSync(path.join(PUBLIC, page), 'utf8');
  check(PRECACHE.includes(page), 'PRECACHE incluye ' + page);
  check(/<link rel="manifest" href="manifest\.webmanifest">/.test(html), page + ' enlaza el manifest');
  check(/<meta name="theme-color"/.test(html), page + ' tiene theme-color');
  check(/<link rel="apple-touch-icon"/.test(html), page + ' tiene apple-touch-icon');
  check(/<script src="js\/pwa\.js"><\/script>/.test(html), page + ' carga pwa.js');
  const assets = [...html.matchAll(/<script src="([^"]+)"|<link rel="stylesheet" href="([^"]+)"|<link rel="stylesheet" href="([^"]+)" media/g)].map(m => m[1] || m[2] || m[3]);
  for (const a of assets) {
    if (/^https?:/.test(a)) {
      if (/gstatic\.com\/firebasejs/.test(a)) check(EXTERNAL.includes(a), page + ': el SDK ' + a.split('/').pop() + ' se guarda al instalar');
      continue;
    }
    check(PRECACHE.includes(a), page + ': ' + a + ' está en PRECACHE de sw.js (sumalo y subí VERSION)');
  }
}

// 3. pwa.js se parsea
try { new vm.Script(fs.readFileSync(path.join(PUBLIC, 'js/pwa.js'), 'utf8')); ok++; } catch (e) { check(false, 'pwa.js se parsea: ' + e.message); }

if (fail) {
  console.error('\nFALLARON ' + fail + ' de ' + (ok + fail) + ' verificaciones');
  process.exit(1);
}
console.log('OK: ' + ok + ' verificaciones de la app instalable (manifest, íconos y service worker)');
