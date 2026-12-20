// Auditoría QA específica para Samsung Galaxy S20 FE (360×800 portrait y 800×360 landscape, DPR 3)
// + verificación de todos los bugs QA-01 a QA-09 y botón de rotación.
// Uso: node tests/qa-s20fe.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, '.tmp-qa-s20fe');
const DEBUG_PORT = 9450 + Math.floor(Math.random() * 400);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const CANDIDATES = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium'
].filter(Boolean);

const STUB = `<script>
(function () {
  var user = { uid: 'qa1', displayName: 'QA S20 FE', email: 'qa@x', photoURL: '', providerData: [{ providerId: 'google.com' }] };
  var snap = function (d) { return { exists: !!d, data: function () { return d || {}; }, forEach: function () {} }; };
  var ref = function (p) {
    return {
      get: function () { return Promise.resolve(snap(null)); },
      set: function () { return Promise.resolve(); },
      collection: function (n) { return ref(p + '/' + n); },
      doc: function (n) { return ref(p + '/' + n); },
      orderBy: function () { return this; },
      limit: function () { return this; }
    };
  };
  var db = {
    collection: function (n) { return ref(n); },
    batch: function () { return { delete: function () {}, set: function () {}, commit: function () { return Promise.resolve(); } }; },
    runTransaction: function (fn) { return fn({ get: function (r) { return r.get(); }, set: function () {} }); }
  };
  var auth = { currentUser: user, onAuthStateChanged: function (cb) { setTimeout(function () { cb(user); }, 10); }, signOut: function () { return Promise.resolve(); } };
  window.firebase = {
    apps: [1], initializeApp: function () {}, app: function () { return {}; },
    auth: Object.assign(function () { return auth; }, { GoogleAuthProvider: function () {}, FacebookAuthProvider: function () {} }),
    firestore: Object.assign(function () { return db; }, { FieldValue: { serverTimestamp: function () { return 'ts'; } } })
  };
  window.__qaErrors = [];
  window.addEventListener('error', function (e) { window.__qaErrors.push(e.message + ' @' + e.lineno); });
  window.confirm = function (m) { window.__qaErrors.push('confirm nativo: ' + m); return true; };
  window.alert = function (m) { window.__qaErrors.push('alert nativo: ' + m); };
})();
</script>`;

function page() {
  return fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8')
    .replace(/<script src="https:\/\/www\.gstatic[^\n]*\n?/g, '')
    .replace('<script src="js/firebase-config.js"></script>', () => STUB + '<script src="js/firebase-config.js"></script>')
    .replace(/<link[^>]*fonts\.g[^>]*>/g, '');
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/qa') {
    res.writeHead(200, { 'Content-Type': TYPES['.html'] });
    res.end(page());
    return;
  }
  const file = path.join(ROOT, 'public', url);
  if (fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'text/plain' });
    res.end(fs.readFileSync(file));
  } else {
    res.writeHead(404);
    res.end();
  }
});

const delay = ms => new Promise(r => setTimeout(r, ms));
async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = {};
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; }
  };
  return {
    send: (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); }),
    close: () => ws.close()
  };
}

(async () => {
  const exe = CANDIDATES.find(c => fs.existsSync(c));
  if (!exe) { console.log('No encontré Edge ni Chrome.'); process.exit(2); }
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = cp.spawn(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-sandbox', '--remote-debugging-port=' + DEBUG_PORT, '--user-data-dir=' + path.join(OUT, 'perfil'), 'about:blank'], { stdio: 'ignore' });
  let target = null;
  for (let i = 0; i < 40 && !target; i++) {
    await delay(400);
    try {
      const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json`)).json();
      target = list.find(t => t.type === 'page');
    } catch (e) {}
  }
  let okCount = 0;
  let failCount = 0;
  const check = (cond, msg) => {
    if (cond) { okCount++; console.log('ok    ' + msg); }
    else { failCount++; console.log('FALLA ' + msg); }
  };
  const finish = () => {
    if (process.platform === 'win32') cp.spawnSync('taskkill', ['/F', '/T', '/PID', String(browser.pid)]);
    else browser.kill();
    server.close();
    console.log('\n' + (failCount ? failCount + ' fallas / ' + okCount + ' ok' : 'OK: ' + okCount + ' verificaciones QA Samsung S20 FE'));
    process.exit(failCount ? 1 : 0);
  };
  if (!target) { console.log('No abrió el puerto CDP.'); failCount = 1; finish(); return; }

  console.log('[qa] conectando a CDP puerto ' + DEBUG_PORT);
  const c = await connect(target.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Runtime.enable');
  console.log('[qa] CDP listo');
  const ev = async expr => {
    const r = await c.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) {
      failCount++;
      console.log('FALLA eval: ' + (r.result.exceptionDetails.exception ? r.result.exceptionDetails.exception.description : r.result.exceptionDetails.text));
      return undefined;
    }
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  const shot = async name => {
    await delay(350);
    const r = await c.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.result.data, 'base64'));
  };

  // ── 1. Samsung S20 FE Vertical (360×800 CSS px, DPR 3) ────────────────
  await c.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 3, mobile: true });
  await c.send('Page.navigate', { url: `http://127.0.0.1:${port}/qa` });
  await delay(200);
  for (let i = 0; i < 50 && !(await ev("!!(document.body && document.body.classList.contains('authed'))")); i++) await delay(150);

  await ev("goTo(1); switchTab('vid'); window.scrollTo(0, 0); true");
  await delay(250);
  const pInfo = await ev(`(() => {
    var p = document.getElementById('jv-player');
    var r = p.getBoundingClientRect();
    return { top: Math.round(r.top), w: document.documentElement.scrollWidth, hasRotBtn: !!document.getElementById('jv-rotate-btn') };
  })()`);
  check(pInfo.w <= 360, 'S20 FE vertical: sin desborde horizontal (' + pInfo.w + ' px)');
  check(pInfo.top < 520, 'S20 FE vertical: reproductor visible al entrar (top=' + pInfo.top + ' px)');
  check(pInfo.hasRotBtn, 'QA-01: botón 🔄 Rotar presente en el reproductor');

  // Reproducir en vertical y comprobar atenuación de FAB
  await ev("JavaVideos.togglePlay(); true");
  await delay(200);
  const playVert = await ev(`(() => ({
    playing: document.body.classList.contains('jv-playing'),
    fabOpacity: parseFloat(getComputedStyle(document.getElementById('java-bot-fab')).opacity),
    w: document.documentElement.scrollWidth
  }))()`);
  check(playVert.playing, 'S20 FE vertical: body.jv-playing activo al reproducir');
  check(playVert.fabOpacity <= 0.35, 'QA-02: FAB Profe Java se atenúa al reproducir en móvil (opacity=' + playVert.fabOpacity + ')');
  check(playVert.w <= 360, 'S20 FE vertical reproduciendo: sin desborde (' + playVert.w + ' px)');
  await shot('s20fe-portrait-play');

  // Pulsar botón 🔄 Rotar en portrait → activa rotated-css y oculta FAB/hamburguesa
  await ev("document.getElementById('jv-rotate-btn').click(); true");
  await delay(250);
  const rotState = await ev(`(() => {
    var p = document.getElementById('jv-player');
    var pb = document.getElementById('jv-play-btn').getBoundingClientRect();
    var rb = document.getElementById('jv-rotate-btn').getBoundingClientRect();
    var fab = getComputedStyle(document.getElementById('java-bot-fab')).display;
    var ham = getComputedStyle(document.querySelector('.mobile-hamburger')).display;
    return {
      expanded: p.classList.contains('expanded'),
      rotatedCss: p.classList.contains('rotated-css'),
      bodyFs: document.body.classList.contains('jv-fullscreen-active'),
      fabDisplay: fab,
      hamDisplay: ham,
      pbIn: pb.left >= -2 && pb.right <= 362 && pb.top >= -2 && pb.bottom <= 802,
      rbIn: rb.left >= -2 && rb.right <= 362 && rb.top >= -2 && rb.bottom <= 802,
      pb: { l: Math.round(pb.left), t: Math.round(pb.top), r: Math.round(pb.right), b: Math.round(pb.bottom) },
      rb: { l: Math.round(rb.left), t: Math.round(rb.top), r: Math.round(rb.right), b: Math.round(rb.bottom) }
    };
  })()`);
  check(rotState.expanded && rotState.rotatedCss && rotState.bodyFs, 'QA-01: botón Rotar activa expanded + rotated-css + body.jv-fullscreen-active');
  check(rotState.fabDisplay === 'none' && rotState.hamDisplay === 'none', 'QA-02: en modo rotado se ocultan FAB y hamburguesa');
  check(rotState.pbIn && rotState.rbIn, 'S20 FE rotado: controles play/rotar dentro de 360×800 ' + JSON.stringify(rotState.pb) + ' ' + JSON.stringify(rotState.rb));
  await shot('s20fe-rotated-btn');

  // QA-09: cambiar de pestaña mientras está rotado debe limpiar todo
  await ev("switchTab('simple'); true");
  await delay(150);
  const cleaned = await ev(`(() => {
    var p = document.getElementById('jv-player');
    return {
      bodyFs: document.body.classList.contains('jv-fullscreen-active'),
      bodyPlay: document.body.classList.contains('jv-playing'),
      pExp: p ? p.classList.contains('expanded') : false,
      pRot: p ? p.classList.contains('rotated-css') : false
    };
  })()`);
  check(!cleaned.bodyFs && !cleaned.bodyPlay && !cleaned.pExp && !cleaned.pRot, 'QA-09: cambiar de pestaña limpia modo rotado/expandido/reproducción');

  // QA-03, QA-04, QA-07, QA-08 en vertical
  await ev("switchTab('vid'); JavaVideos.goScene(10); true");
  const qa07 = await ev("document.querySelector('.jv-strip-meta') ? document.querySelector('.jv-strip-meta').textContent : ''");
  check(qa07.includes('1/3 vistos'), 'QA-07: quickStrip se actualiza en vivo al llegar al resumen (' + qa07 + ')');

  // QA-03a: reproducir en última escena reinicia a escena 0
  await ev("JavaVideos.togglePlay(); true");
  const qa03a = await ev("document.querySelector('.jv-scene-count').textContent");
  check(/Escena 1 \//.test(qa03a), 'QA-03: Reproducir en la última escena reinicia a Escena 1 (' + qa03a + ')');

  // QA-04: cycleRate mientras reproduce
  await ev("JavaVideos.cycleRate(); true");
  const qa04 = await ev("document.querySelector('.jv-ctrl-right').textContent");
  check(qa04.includes('1.2x') && (await ev("document.body.classList.contains('jv-playing')")), 'QA-04: cycleRate en reproducción mantiene playing y actualiza velocidad');

  // QA-03b: quiz ya respondido avanza con Reproducir; en el último quiz (índice 9) Continuar retoma reproducción hacia Resumen (Escena 11)
  await ev("JavaVideos.pause(); JavaVideos.goScene(9); JavaVideos.togglePlay(); true");
  const pausedOnQuiz = await ev("!document.body.classList.contains('jv-playing')");
  check(pausedOnQuiz, 'QA-03: en escena quiz se pausa automáticamente para responder');
  await ev("document.querySelectorAll('.jv-qopt')[0].click(); document.getElementById('jv-quiz-cont').click(); true");
  const resumedAfterQuiz = await ev(`({ playing: document.body.classList.contains('jv-playing'), sc: document.querySelector('.jv-scene-count').textContent })`);
  check(resumedAfterQuiz.playing && /Escena 11 \//.test(resumedAfterQuiz.sc), 'QA-03: Continuar tras quiz avanza y retoma reproducción (' + JSON.stringify(resumedAfterQuiz) + ')');
  await ev("JavaVideos.pause(); JavaVideos.goScene(9); JavaVideos.togglePlay(); true");
  const skippedAnswered = await ev("document.querySelector('.jv-scene-count').textContent");
  check(/Escena 11 \//.test(skippedAnswered), 'QA-03: Reproducir sobre un quiz ya respondido avanza a la siguiente escena (' + skippedAnswered + ')');
  await ev("JavaVideos.pause(); true");

  // QA-08: modo Oscuro en Video 1 (paper)
  await ev("JavaVideos.goScene(0); JavaVideos.toggleTheme(); true");
  await delay(100);
  const darkCheck = await ev(`(() => {
    var pl = getComputedStyle(document.querySelector('.jv-paper-list')).backgroundColor;
    var leg = getComputedStyle(document.querySelector('.jv-leg')).backgroundColor;
    return { pl, leg, isDark: document.getElementById('jv-player').classList.contains('dark') };
  })()`);
  check(darkCheck.isDark && darkCheck.pl !== 'rgb(255, 254, 248)' && darkCheck.leg !== 'rgb(255, 255, 255)', 'QA-08: modo oscuro aplica fondos oscuros en tarjetas paper (' + JSON.stringify(darkCheck) + ')');
  await ev("JavaVideos.toggleTheme(); true");

  // QA-05: slider mathconv (L5) NO destruye el nodo DOM
  await ev("goTo(4); switchTab('vid'); JavaVideos.goScene(1); true");
  const qa05 = await ev(`(() => {
    var before = document.getElementById('jv-math-range');
    before.value = '9.8';
    before.dispatchEvent(new Event('input'));
    var after = document.getElementById('jv-math-range');
    return { sameNode: before === after, trunc: document.getElementById('jv-math-trunc').textContent, round: document.getElementById('jv-math-round').textContent };
  })()`);
  check(qa05.sameNode && qa05.trunc === '9' && qa05.round === '10', 'QA-05: mathconv actualiza valores sin destruir el slider (' + JSON.stringify(qa05) + ')');

  // QA-06: stringlab (L4) NO destruye <input> y tiene Reset
  await ev("goTo(3); switchTab('vid'); JavaVideos.goScene(1); true");
  const qa06 = await ev(`(() => {
    var inpBefore = document.getElementById('jv-str-in');
    var initial = document.getElementById('jv-str-console').textContent;
    JavaVideos.strOp('trim');
    var afterTrim = document.getElementById('jv-str-console').textContent;
    var sameNode = inpBefore === document.getElementById('jv-str-in');
    JavaVideos.strOp('reset');
    var afterReset = document.getElementById('jv-str-console').textContent;
    return { initial, afterTrim, afterReset, sameNode };
  })()`);
  check(qa06.sameNode && qa06.initial.includes('"  Java Tutorial  "') && qa06.afterTrim.includes('"Java Tutorial"') && qa06.afterReset.includes('"  Java Tutorial  "'),
    'QA-06: stringlab conserva input, muestra comillas y restaura (' + JSON.stringify(qa06) + ')');

  // ── 2. Samsung S20 FE Horizontal físico (800×360 CSS px, DPR 3) ───────
  await c.send('Emulation.setDeviceMetricsOverride', { width: 800, height: 360, deviceScaleFactor: 3, mobile: true });
  await ev("goTo(1); switchTab('vid'); JavaVideos.goScene(0); JavaVideos.togglePlay(); document.getElementById('jv-player').scrollIntoView({ block: 'start' }); true");
  await delay(250);
  const landW = await ev("document.documentElement.scrollWidth");
  check(landW <= 800, 'S20 FE horizontal físico: sin desborde (' + landW + ' px)');
  await shot('s20fe-landscape-play');

  // Botón Rotar en horizontal físico → expanded SIN rotated-css
  await ev("document.getElementById('jv-rotate-btn').click(); true");
  await delay(250);
  const landRot = await ev(`(() => {
    var p = document.getElementById('jv-player');
    return { expanded: p.classList.contains('expanded'), rotatedCss: p.classList.contains('rotated-css') };
  })()`);
  check(landRot.expanded && !landRot.rotatedCss, 'S20 FE horizontal físico: usa pantalla completa nativa sin rotación CSS extra');
  const subVis = await ev(`(() => {
    var st = document.querySelector('#jv-player .jv-stage').getBoundingClientRect();
    var s = document.getElementById('jv-sub-pill').getBoundingClientRect();
    return { t: Math.round(s.top), b: Math.round(s.bottom), stB: Math.round(st.bottom), inView: s.top >= st.top - 1 && s.bottom <= st.bottom + 1 };
  })()`);
  check(subVis.inView, 'S20 FE horizontal expandido: subtítulos completos sin recorte ' + JSON.stringify(subVis));
  await shot('s20fe-landscape-expanded');

  const errs = await ev("window.__qaErrors");
  check(Array.isArray(errs) && errs.length === 0, 'errores JS = ' + JSON.stringify(errs));

  c.close();
  finish();
})();
