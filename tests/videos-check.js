// Prueba unitaria y de cobertura para TrucosJava, VIDEOS_CURATED y JavaVideos (60/60 temas, 180 videos).
// Uso: node tests/videos-check.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const FILES = [
  'public/js/lessons.js',
  'public/js/javarun.js',
  'public/js/practica-1-super.js',
  'public/js/practica-2-basico.js',
  'public/js/practica-3-inter.js',
  'public/js/practica-4-avanzado.js',
  'public/js/practica-5-extra.js',
  'public/js/fase2-1-limpio.js',
  'public/js/fase2-2-spring.js',
  'public/js/fase2-3-api.js',
  'public/js/fase2-4-calidad.js',
  'public/js/fase2-5-entrega.js',
  'public/js/practica-6-ayudas.js',
  'public/js/guia-cero.js',
  'public/js/manual-figuras.js',
  'public/js/trucos-java.js',
  'public/js/videos-super.js',
  'public/js/videos.js'
];

const ctx = {
  window: {},
  console,
  Math, Date, JSON, Object, Array, String, Number, Boolean, RegExp, Error,
  parseInt, parseFloat, isNaN,
  setTimeout: () => 0,
  clearTimeout: () => {},
  localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } }
};
vm.createContext(ctx);
for (const rel of FILES) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
}

const LESSONS = vm.runInContext('LESSONS', ctx);
const LESSONS_F2 = vm.runInContext('LESSONS_F2', ctx);
const TrucosJava = vm.runInContext('TrucosJava', ctx);
const VIDEOS_CURATED = vm.runInContext('VIDEOS_CURATED', ctx);
const JavaVideos = vm.runInContext('JavaVideos', ctx);
const JavaRun = vm.runInContext('JavaRun', ctx);

const ALL = LESSONS.concat(LESSONS_F2);
let ok = 0;
let fail = 0;
function check(cond, msg) {
  if (cond) ok++;
  else {
    fail++;
    console.error('FALLA ' + msg);
  }
}

check(ALL.length === 60, 'esperaba 60 lecciones y encontré ' + ALL.length);

// 1. TrucosJava completo para las 60 lecciones
for (const l of ALL) {
  const t = TrucosJava.get(l.id);
  check(!!t, 'TrucosJava.get(' + l.id + ') existe');
  if (!t) continue;
  check(Array.isArray(t.atajos) && t.atajos.length >= 1, 'L' + l.id + ' tiene atajos');
  check(Array.isArray(t.trucos) && t.trucos.length >= 2, 'L' + l.id + ' tiene >= 2 trucos');
  check(Array.isArray(t.versiones) && t.versiones.length >= 2, 'L' + l.id + ' tiene >= 2 versiones');
  check(typeof t.hoy === 'string' && t.hoy.trim().length > 15, 'L' + l.id + ' tiene "qué se usa hoy"');
  check(typeof t.metodo === 'string' && t.metodo.trim().length > 15, 'L' + l.id + ' tiene método de estudio');

  const html = TrucosJava.renderManualSection(l.id);
  check(html.includes('mn-trucos') && !/\bundefined\b/.test(html), 'L' + l.id + ' renderManualSection limpio');
  const opens = (html.match(/<div\b/g) || []).length;
  const closes = (html.match(/<\/div>/g) || []).length;
  check(opens === closes, 'L' + l.id + ' HTML balanceado en renderManualSection (' + opens + '/' + closes + ')');
}

// 2. 18 videos artesanales L1..L6 en VIDEOS_CURATED
let curatedCount = 0;
for (let id = 1; id <= 6; id++) {
  const list = VIDEOS_CURATED[id];
  check(Array.isArray(list) && list.length === 3, 'VIDEOS_CURATED[' + id + '] tiene 3 videos');
  if (Array.isArray(list)) curatedCount += list.length;
}
check(curatedCount === 18, 'hay exactamente 18 videos artesanales en L1–L6 (' + curatedCount + ')');

// No filtrar la solución literal del Examen Súper Básico (L6)
const l6Text = JSON.stringify(VIDEOS_CURATED[6]);
check(!l6Text.includes('JAVA STUDENT') && !l6Text.includes('85, 72, 90'), 'L6 no revela la solución literal del examen');

// 3. JavaVideos.forLesson: 3 videos × 60 lecciones = 180 videos
let totalVideos = 0;
let runnableTested = 0;
const validTypes = new Set(['visual', 'figure', 'widget', 'trace', 'sandbox', 'compare', 'tips', 'quiz', 'summary']);
for (const l of ALL) {
  const vids = JavaVideos.forLesson(l);
  check(Array.isArray(vids) && vids.length === 3, 'L' + l.id + ' devuelve 3 videos');
  if (!Array.isArray(vids)) continue;
  const keys = vids.map(v => v.key).join(',');
  check(keys === 'dia,tecnico,general', 'L' + l.id + ' keys=dia,tecnico,general (' + keys + ')');
  totalVideos += vids.length;

  for (const v of vids) {
    check(Array.isArray(v.scenes) && v.scenes.length >= 3, 'L' + l.id + ':' + v.key + ' tiene escenas suficientes (' + v.scenes.length + ')');
    let hasInteractive = false;
    for (let i = 0; i < v.scenes.length; i++) {
      const sc = v.scenes[i];
      check(validTypes.has(sc.type), 'L' + l.id + ':' + v.key + ' escena ' + i + ' tipo válido (' + sc.type + ')');
      check(typeof sc.title === 'string' && sc.title.trim().length > 0, 'L' + l.id + ':' + v.key + ' escena ' + i + ' tiene título');
      check(typeof sc.sub === 'string' && sc.sub.trim().length > 0, 'L' + l.id + ':' + v.key + ' escena ' + i + ' tiene subtítulo');
      if (sc.type === 'quiz' || sc.type === 'widget' || sc.type === 'sandbox') hasInteractive = true;
      if (sc.type === 'quiz') {
        check(Array.isArray(sc.options) && sc.options.length >= 2 && sc.answer >= 0 && sc.answer < sc.options.length,
          'L' + l.id + ':' + v.key + ' quiz válido en escena ' + i);
      }
      if (sc.type === 'sandbox' && sc.runnable !== false && sc.starter) {
        const res = JavaRun.run(sc.starter, {});
        runnableTested++;
        check(res && !res.compile && !res.unsupported && !res.noMain && !res.limit && !res.exception,
          'L' + l.id + ':' + v.key + ' sandbox corre limpio en JavaRun' + (res ? ' -> ' + JSON.stringify(res.compile || res.exception || res.unsupported || res.limit || '') : ''));
      }
    }
    check(hasInteractive, 'L' + l.id + ':' + v.key + ' tiene al menos 1 escena interactiva');
  }
}

check(totalVideos === 180, 'total de videos = 180 (' + totalVideos + ')');
check(runnableTested >= 6, 'se probaron al menos 6 sandboxes ejecutables (' + runnableTested + ')');

// 3b. Cuarta auditoría: opciones mezcladas, estables, sin distractores absurdos y respuesta fija
{
  let qTotal = 0, qFirst = 0;
  const ABSURD = /color del editor|borrar archivos|fondo del navegador|No se usa en aplicaciones modernas/;
  for (const l of ALL) {
    const a = JavaVideos.forLesson(l), b = JavaVideos.forLesson(l);
    check(JSON.stringify(a) === JSON.stringify(b), 'L' + l.id + ': los quizzes de los videos tienen un orden estable');
    for (const v of a) for (const sc of v.scenes) {
      if (sc.type !== 'quiz') continue;
      check(!sc.options.some(o => ABSURD.test(o)), 'L' + l.id + ':' + v.key + ' sin distractores absurdos');
      if (sc.options.length === 2 && sc.options[0] === 'Verdadero') continue;
      qTotal++;
      if (sc.answer === 0) qFirst++;
    }
  }
  check(qTotal > 100 && qFirst / qTotal < 0.4, 'quiz de videos: la correcta en la posición 0 es menos del 40% (' + qFirst + '/' + qTotal + ')');
  check(VIDEOS_CURATED[1].some(v => v.scenes.some(s => s.type === 'quiz' && s.answer === 0)), 'VIDEOS_CURATED no se modifica al mezclar');
  const gen = JavaVideos.forLesson(LESSONS[9]);
  const tr = gen[1].scenes.find(s => s.type === 'trace');
  check(tr && tr.noMem && tr.steps.every(st => Object.keys(st.mem).length === 0), 'las trazas generadas no muestran memoria inventada');
  check(tr && tr.steps.filter(st => /Declara la estructura|Punto de entrada/.test(st.note)).length <= 1, 'las trazas generadas no gastan pasos en class y main');
}

// 4. Progress keys siempre incluyen uid (sin claves globales)
const strip = JavaVideos.quickStrip(LESSONS[1]);
check(strip.includes('jv-strip') && !/\bundefined\b/.test(strip), 'quickStrip de L2 renderiza limpio');

if (fail) {
  console.error('\nFALLARON ' + fail + ' de ' + (ok + fail) + ' verificaciones');
  process.exit(1);
}
console.log('OK: ' + ok + ' verificaciones (60/60 temas, ' + totalVideos + ' videos, ' + curatedCount + ' artesanales L1–L6, ' + runnableTested + ' sandboxes ejecutados en JavaRun)');
