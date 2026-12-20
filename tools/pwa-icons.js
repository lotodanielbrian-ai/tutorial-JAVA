// Genera los íconos PNG de la app instalable (PWA) a partir de public/icons/icon.svg.
// Uso: node tools/pwa-icons.js   (requiere Node 22+ y Edge o Chrome)
//   icon-192.png, icon-512.png  → esquinas redondeadas y fondo transparente
//   icon-maskable-512.png       → fondo hasta el borde: el sistema recorta en círculo o gota
//   apple-touch-icon.png (180)  → fondo hasta el borde: iOS no admite transparencia
// Los PNG se versionan: correr este script solo cuando cambia el SVG.
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ICONS = path.join(__dirname, '..', 'public', 'icons');
const SVG = fs.readFileSync(path.join(ICONS, 'icon.svg'), 'utf8');
const PORT = 9950 + Math.floor(Math.random() * 40);
const CANDIDATES = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'
].filter(Boolean);
const OUTPUTS = [
  { file: 'icon-192.png', size: 192, bleed: false },
  { file: 'icon-512.png', size: 512, bleed: false },
  { file: 'icon-maskable-512.png', size: 512, bleed: true },
  { file: 'apple-touch-icon.png', size: 180, bleed: true }
];
const delay = ms => new Promise(r => setTimeout(r, ms));

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; } };
  return {
    send: (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); }),
    close: () => ws.close()
  };
}

(async () => {
  const exe = CANDIDATES.find(c => fs.existsSync(c));
  if (!exe) { console.log('No encontré Edge ni Chrome. Indicá la ruta con BROWSER.'); process.exit(2); }
  const profile = path.join(__dirname, '.cache', 'perfil-iconos');
  fs.rmSync(profile, { recursive: true, force: true });
  const browser = cp.spawn(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-sandbox', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
  const finish = code => {
    if (process.platform === 'win32') cp.spawnSync('taskkill', ['/F', '/T', '/PID', String(browser.pid)]);
    else browser.kill();
    process.exit(code);
  };

  let target = null;
  for (let i = 0; i < 40 && !target; i++) {
    await delay(500);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(t => t.type === 'page'); } catch (e) { /* arrancando */ }
  }
  if (!target) { console.log('El navegador no abrió el puerto de depuración.'); finish(1); return; }
  const c = await connect(target.webSocketDebuggerUrl);
  await c.send('Page.enable');
  const frame = (await c.send('Page.getFrameTree')).result.frameTree.frame.id;
  // Fondo transparente: así las esquinas redondeadas quedan sin color
  await c.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });

  for (const o of OUTPUTS) {
    // A sangre (maskable y Apple): fondo sin esquinas y dibujo achicado para que entre en el círculo seguro
    const svg = (o.bleed ? SVG.replace('rx="112"', 'rx="0"').replace('<g id="art">', '<g id="art" transform="translate(256 256) scale(0.82) translate(-256 -256)">') : SVG)
      .replace('<svg ', `<svg width="${o.size}" height="${o.size}" `);
    await c.send('Emulation.setDeviceMetricsOverride', { width: o.size, height: o.size, deviceScaleFactor: 1, mobile: false });
    await c.send('Page.setDocumentContent', { frameId: frame, html: `<!DOCTYPE html><html><head><style>html,body{margin:0;overflow:hidden;background:transparent}svg{display:block}</style></head><body>${svg}</body></html>` });
    await delay(300);
    const shot = await c.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: o.size, height: o.size, scale: 1 } });
    fs.writeFileSync(path.join(ICONS, o.file), Buffer.from(shot.result.data, 'base64'));
    console.log('PNG: public/icons/' + o.file + ' · ' + o.size + '×' + o.size);
  }
  c.close();
  finish(0);
})();
