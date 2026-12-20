// Prueba unitaria y de cobertura para RepasoEspiral acumulativo (60 lecciones).
// Uso: node tests/repaso-check.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const FILES = [
  'public/js/lessons.js',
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
  'public/js/trucos-java.js',
  'public/js/repaso-espiral.js'
];

const ctx = {
  window: {},
  console,
  Math, Date, JSON, Object, Array, String, Number, Boolean, RegExp, Error,
  localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } }
};
vm.createContext(ctx);
for (const rel of FILES) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
}

const LESSONS = vm.runInContext('LESSONS', ctx);
const LESSONS_F2 = vm.runInContext('LESSONS_F2', ctx);
const RepasoEspiral = vm.runInContext('RepasoEspiral', ctx);
const ALL = LESSONS.concat(LESSONS_F2);
const byId = new Map(ALL.map(l => [l.id, l]));

let ok = 0;
let fail = 0;
function check(cond, msg) {
  if (cond) ok++;
  else { fail++; console.error('FALLA ' + msg); }
}

// 1. L1 y L101 no tienen repaso previo
check(RepasoEspiral.planFor(byId.get(1), 0) === null, 'L1 devuelve null');
check(RepasoEspiral.planFor(byId.get(101), 0) === null, 'L101 devuelve null');

// 2. Verificar modo bridge en inicios de tramo y spiral en el resto
const bridges = new Set([7, 16, 30, 105, 114, 120]);
for (const l of ALL) {
  if (l.id === 1 || l.id === 101) continue;
  for (const round of [0, 1]) {
    const p = RepasoEspiral.planFor(l, round);
    check(!!p, 'L' + l.id + ' round ' + round + ' devuelve plan');
    if (!p) continue;
    check(p.mode === (bridges.has(l.id) ? 'bridge' : 'spiral'), 'L' + l.id + ' mode correcto (' + p.mode + ')');
    check(Array.isArray(p.prevIds) && p.prevIds.length >= 1, 'L' + l.id + ' tiene prevIds');
    check(Array.isArray(p.questions) && p.questions.length >= 1 && p.questions.length <= 5, 'L' + l.id + ' entre 1 y 5 preguntas (' + p.questions.length + ')');
    for (const q of p.questions) {
      check(typeof q.prompt === 'string' && q.prompt.trim().length > 0, 'L' + l.id + ' prompt no vacío');
      check(Array.isArray(q.options) && q.options.length >= 2, 'L' + l.id + ' >= 2 opciones');
      check(typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length, 'L' + l.id + ' answer en rango');
      check(typeof q.explain === 'string' && q.explain.trim().length > 0, 'L' + l.id + ' explain no vacío');
      check(typeof q.sourceId === 'number' && byId.has(q.sourceId), 'L' + l.id + ' sourceId válido (' + q.sourceId + ')');
    }
  }
  const html = RepasoEspiral.card(l);
  check(html.includes('rs-card') && !/\bundefined\b/.test(html), 'L' + l.id + ' HTML limpio sin undefined');
  const opens = (html.match(/<div\b/g) || []).length;
  const closes = (html.match(/<\/div>/g) || []).length;
  check(opens === closes, 'L' + l.id + ' divs balanceados (' + opens + '/' + closes + ')');
}

// 3. Espiral acumulativa exacta por tramo
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
check(eq(RepasoEspiral.planFor(byId.get(2), 0).prevIds, [1]), 'L2 repasa [1]');
check(eq(RepasoEspiral.planFor(byId.get(3), 0).prevIds, [1, 2]), 'L3 repasa [1,2]');
check(eq(RepasoEspiral.planFor(byId.get(4), 0).prevIds, [1, 2, 3]), 'L4 repasa [1,2,3]');
check(eq(RepasoEspiral.planFor(byId.get(5), 0).prevIds, [1, 2, 3, 4]), 'L5 repasa [1,2,3,4]');
check(eq(RepasoEspiral.planFor(byId.get(6), 0).prevIds, [1, 2, 3, 4, 5]), 'L6 repasa [1,2,3,4,5]');
check(RepasoEspiral.planFor(byId.get(6), 0).questions.length === 5, 'L6 tiene 5 preguntas');
check(eq(RepasoEspiral.planFor(byId.get(8), 0).prevIds, [7]), 'L8 repasa [7]');
check(eq(RepasoEspiral.planFor(byId.get(9), 0).prevIds, [7, 8]), 'L9 repasa [7,8]');
check(eq(RepasoEspiral.planFor(byId.get(15), 0).prevIds, [7, 8, 9, 10, 11, 12, 13, 14]), 'L15 repasa [7..14]');
check(RepasoEspiral.planFor(byId.get(15), 0).questions.length === 5, 'L15 acota a 5 preguntas');
check(RepasoEspiral.planFor(byId.get(15), 0).questions.some(q => q.sourceId === 14) && RepasoEspiral.planFor(byId.get(15), 0).questions.some(q => q.sourceId === 13), 'L15 siempre incluye L13 y L14');
check(eq(RepasoEspiral.planFor(byId.get(17), 0).prevIds, [16]), 'L17 repasa [16]');
check(eq(RepasoEspiral.planFor(byId.get(29), 0).prevIds, [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]), 'L29 repasa [16..28]');
check(RepasoEspiral.planFor(byId.get(29), 0).questions.length === 5, 'L29 acota a 5 preguntas');
check(eq(RepasoEspiral.planFor(byId.get(102), 0).prevIds, [101]), 'L102 repasa [101]');
check(eq(RepasoEspiral.planFor(byId.get(104), 0).prevIds, [101, 102, 103]), 'L104 repasa [101,102,103]');

// 4. Cuarta auditoría: las opciones se mezclan, sin distractores absurdos y sin cambiar la respuesta
let mcTotal = 0, mcFirst = 0;
const ABSURD = /fondo del navegador|color del editor|borrar archivos|Reemplaza completamente al compilador/;
for (const l of ALL) {
  for (let round = 0; round < 4; round++) {
    const p = RepasoEspiral.planFor(l, round);
    if (!p) continue;
    const again = RepasoEspiral.planFor(l, round);
    check(JSON.stringify(p.questions) === JSON.stringify(again.questions), 'L' + l.id + ' round ' + round + ': el orden de opciones es estable entre repintados');
    for (const q of p.questions) {
      check(!q.options.some(o => ABSURD.test(o)), 'L' + l.id + ': sin distractores absurdos en "' + q.prompt.slice(0, 50) + '"');
      if (q.options.length === 2 && q.options[0] === 'Verdadero') continue;
      mcTotal++;
      if (q.answer === 0) mcFirst++;
    }
  }
}
check(mcTotal > 100 && mcFirst / mcTotal < 0.4, 'la correcta en la posición 0 es menos del 40% (' + mcFirst + '/' + mcTotal + ')');

{
  const l = byId.get(3);
  RepasoEspiral.resetSession();
  const p = RepasoEspiral.planFor(l, 0);
  const q = p.questions[0];
  const wrong = q.answer === 0 ? 1 : 0;
  RepasoEspiral.card(l);
  RepasoEspiral.answer(wrong);
  RepasoEspiral.answer(q.answer);
  const html = RepasoEspiral.card(l);
  check(/rs-opt wrong/.test(html) && /rs-fb bad/.test(html), 'después de ver la corrección, otra opción no cambia la respuesta');
  RepasoEspiral.resetSession();
}

if (fail) {
  console.error('\nFALLARON ' + fail + ' de ' + (ok + fail) + ' verificaciones');
  process.exit(1);
}
console.log('OK: ' + ok + ' verificaciones de RepasoEspiral (60 lecciones, puentes + espiral acumulativa)');
