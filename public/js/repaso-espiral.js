// Java INPRO — Repaso en espiral acumulativo antes de iniciar cada tema.
// Dentro de cada tramo repasa los temas previos en forma progresiva (ej. L2→L1, L3→L1+L2,
// L4→L1+L2+L3…) y al cambiar de tramo muestra un puente rápido desde el tramo anterior.
// Reutiliza PRACTICA, GuiaCero y TrucosJava sin alterar IDs ni reglas de Firestore.
var RepasoEspiral = (function () {
  var GROUPS = [
    { id: 'super', label: '🌱 Súper Básico', bridgeFrom: null, ids: [1, 2, 3, 4, 5, 6] },
    { id: 'basico', label: '📘 Básico', bridgeFrom: 'super', ids: [7, 8, 9, 10, 11, 12, 13, 14, 15] },
    { id: 'inter', label: '🚀 Intermedio', bridgeFrom: 'basico', ids: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] },
    { id: 'avanzado', label: '🔧 Avanzado y Cierre F1', bridgeFrom: 'inter', ids: [30, 31, 32, 33, 34, 35] },
    { id: 'limpio', label: '🧹 Código limpio', bridgeFrom: null, ids: [101, 102, 103, 104] },
    { id: 'parcial1', label: '🌱 Spring Boot y API', bridgeFrom: 'limpio', ids: [105, 106, 107, 108, 109, 110, 111, 112, 113] },
    { id: 'parcial2', label: '🧪 Calidad y Entrega', bridgeFrom: 'parcial1', ids: [114, 115, 116, 117, 118, 119] },
    { id: 'cierreF2', label: '🎓 Avanzado F2 y Coloquio', bridgeFrom: 'parcial2', ids: [120, 121, 122, 123, 124, 125] }
  ];

  var state = {
    lessonId: null,
    lessonObj: null,
    plan: null,
    round: 0,
    qIdx: 0,
    answers: {},
    activeChip: null,
    open: true,
    finished: false
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function decodeEntities(s) {
    return String(s == null ? '' : s)
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&');
  }

  function stripHtml(html) {
    return decodeEntities(String(html == null ? '' : html)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shortText(s, max) {
    var clean = stripHtml(s);
    if (clean.length <= max) return clean;
    var cut = clean.slice(0, max);
    var sp = cut.lastIndexOf(' ');
    return (sp > max * 0.6 ? cut.slice(0, sp) : cut).trim() + '…';
  }

  // Mezcla determinista (mismo algoritmo que manual.js): el orden queda fijo entre repintados
  function seeded(seedText) {
    var h = 2166136261;
    for (var i = 0; i < seedText.length; i++) { h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }

  // Reordena las opciones y reubica la respuesta. Verdadero/Falso queda en su orden natural.
  function permuteQuestion(q, seed) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
    if (q.options.length === 2 && q.options[0] === 'Verdadero' && q.options[1] === 'Falso') return q;
    var rnd = seeded(String(seed));
    var order = q.options.map(function (o, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
    var out = {};
    for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) out[k] = q[k];
    out.options = order.map(function (oi) { return q.options[oi]; });
    out.answer = order.indexOf(q.answer);
    return out;
  }

  // Distractores creíbles para la pregunta de respaldo: la idea de otras lecciones cercanas
  function fallbackDistractors(lessonId, count) {
    var found = findGroupOfLesson(lessonId);
    var near = [];
    if (found) {
      var ids = found.group.ids;
      var pos = found.index;
      for (var d = 1; d < ids.length && near.length < ids.length; d++) {
        if (pos - d >= 0) near.push(ids[pos - d]);
        if (pos + d < ids.length) near.push(ids[pos + d]);
      }
    }
    // Si el tramo no alcanza, se completa con las lecciones vecinas por número
    for (var off = 1; off < 40 && near.length < count + 6; off++) {
      [lessonId - off, lessonId + off].forEach(function (x) { if (near.indexOf(x) === -1 && findLesson(x)) near.push(x); });
    }
    var out = [];
    for (var i = 0; i < near.length && out.length < count; i++) {
      var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(near[i]) : null;
      var text = g && g.que ? shortText(g.que, 95) : '';
      if (text && out.indexOf(text) === -1) out.push(text);
    }
    return out;
  }

  function currentUid() {
    try {
      if (typeof AuthUI !== 'undefined' && AuthUI.user && AuthUI.user()) {
        return AuthUI.user().uid || 'anon';
      }
    } catch (e) {}
    return 'anon';
  }

  function storageKey() {
    return 'java_repaso_espiral:' + currentUid();
  }

  function loadStore() {
    try {
      if (typeof localStorage === 'undefined') return {};
      var raw = localStorage.getItem(storageKey());
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveDone(lessonId, ok, total) {
    try {
      if (typeof localStorage === 'undefined') return;
      var map = loadStore();
      map[String(lessonId)] = { ok: ok, total: total, at: Date.now() };
      localStorage.setItem(storageKey(), JSON.stringify(map));
    } catch (e) {}
  }

  function getDone(lessonId) {
    var map = loadStore();
    return map[String(lessonId)] || null;
  }

  function resetLocal() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(storageKey());
    } catch (e) {}
  }

  function resetSession() {
    state.lessonId = null;
    state.lessonObj = null;
    state.plan = null;
    state.round = 0;
    state.qIdx = 0;
    state.answers = {};
    state.activeChip = null;
    state.open = true;
    state.finished = false;
  }

  function findGroupById(gid) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].id === gid) return GROUPS[i];
    }
    return null;
  }

  function findGroupOfLesson(lessonId) {
    var id = Number(lessonId);
    for (var i = 0; i < GROUPS.length; i++) {
      var idx = GROUPS[i].ids.indexOf(id);
      if (idx !== -1) return { group: GROUPS[i], index: idx };
    }
    return null;
  }

  function findLesson(id) {
    var num = Number(id);
    var list = num >= 100
      ? (typeof LESSONS_F2 !== 'undefined' ? LESSONS_F2 : [])
      : (typeof LESSONS !== 'undefined' ? LESSONS : []);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === num) return list[i];
    }
    return null;
  }

  function shortLabel(lessonId) {
    var l = findLesson(lessonId);
    var num = lessonId >= 100 ? 'F2-' + (lessonId - 100) : 'L' + lessonId;
    return num + (l ? ' · ' + shortText(l.title, 26) : '');
  }

  function pickQuestion(prevId, round) {
    var l = findLesson(prevId);
    var title = l ? l.title : ('Lección ' + prevId);
    var p = (typeof PRACTICA !== 'undefined' && PRACTICA[prevId]) ? PRACTICA[prevId] : null;
    var pool = [];

    if (p && Array.isArray(p.items)) {
      p.items.forEach(function (it) {
        if (it.t === 'mc' && Array.isArray(it.o) && it.o.length >= 2 && typeof it.a === 'number' && it.a >= 0 && it.a < it.o.length) {
          pool.push({
            sourceId: prevId,
            sourceTitle: title,
            prompt: stripHtml(it.q),
            code: it.code ? String(it.code) : '',
            options: it.o.map(stripHtml),
            answer: it.a,
            explain: stripHtml(it.why || '¡Bien! Esa es la idea clave del tema anterior.')
          });
        } else if (it.t === 'tf' && typeof it.a === 'boolean') {
          pool.push({
            sourceId: prevId,
            sourceTitle: title,
            prompt: stripHtml(it.q),
            code: it.code ? String(it.code) : '',
            options: ['Verdadero', 'Falso'],
            answer: it.a ? 0 : 1,
            explain: stripHtml(it.why || '¡Correcto!')
          });
        }
      });
    }

    if (!pool.length && l && l.quiz && Array.isArray(l.quiz.questions)) {
      l.quiz.questions.forEach(function (q) {
        if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correct === 'number' && q.correct >= 0 && q.correct < q.options.length) {
          pool.push({
            sourceId: prevId,
            sourceTitle: title,
            prompt: stripHtml(q.question),
            code: '',
            options: q.options.map(stripHtml),
            answer: q.correct,
            explain: stripHtml(q.why || '¡Excelente!')
          });
        }
      });
    }

    if (!pool.length) {
      var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(prevId) : null;
      var right = g ? shortText(g.que, 95) : 'Aplicar el concepto principal de ' + title + ' en un programa Java.';
      var others = fallbackDistractors(Number(prevId), 3).filter(function (t) { return t !== right; });
      if (others.length >= 2) {
        pool.push({
          sourceId: prevId,
          sourceTitle: title,
          prompt: 'Repaso de ' + title + ': ¿cuál de estas ideas describe ese tema?',
          code: '',
          options: [right].concat(others.slice(0, 3)),
          answer: 0,
          explain: g ? stripHtml(g.paraque || g.que) : 'Recordá el objetivo central de ' + title + ' antes de seguir.'
        });
      }
    }
    if (!pool.length) return null;

    var idx = Math.abs(Number(round) || 0) % pool.length;
    return permuteQuestion(pool[idx], prevId + ':' + round + ':' + idx);
  }

  function planFor(lesson, round) {
    if (!lesson) return null;
    var id = Number(lesson.id);
    if (id === 1 || id === 101) return null;
    var found = findGroupOfLesson(id);
    if (!found) return null;
    var group = found.group;
    var pos = found.index;
    var r = Math.abs(Number(round) || 0);

    // Inicio de un nuevo tramo con tramo previo: modo puente
    if (pos === 0 && group.bridgeFrom) {
      var prevGroup = findGroupById(group.bridgeFrom);
      if (!prevGroup || !prevGroup.ids.length) return null;
      var tail = prevGroup.ids.slice(-3);
      var qIds = [];
      if (tail.length === 1) {
        qIds = [tail[0], tail[0]];
      } else {
        var first = tail[(tail.length - 1 - (r % tail.length) + tail.length) % tail.length];
        var second = tail[(tail.length - 2 - (r % tail.length) + tail.length) % tail.length];
        if (first === second) second = tail[0];
        qIds = [second, first];
      }
      return {
        mode: 'bridge',
        groupLabel: group.label,
        prevGroupLabel: prevGroup.label,
        prevIds: tail,
        questions: qIds.map(function (pid, k) { return pickQuestion(pid, r + (k === 1 && qIds[0] === qIds[1] ? 1 : 0)); }).filter(Boolean)
      };
    }

    // Dentro del tramo: espiral acumulativa de todos los temas previos del tramo
    var prevIds = group.ids.slice(0, pos);
    if (!prevIds.length) return null;

    var chosen = [];
    if (prevIds.length <= 5) {
      chosen = prevIds.slice();
    } else {
      // Garantizar siempre los 2 más recientes + 3 distintos del resto rotando por ronda
      var earlier = prevIds.slice(0, prevIds.length - 2);
      var picks = [];
      var offset = r % earlier.length;
      for (var i = 0; i < 3 && i < earlier.length; i++) {
        var idx = (offset + Math.floor((i * earlier.length) / 3)) % earlier.length;
        if (picks.indexOf(earlier[idx]) === -1) picks.push(earlier[idx]);
      }
      for (var j = 0; j < earlier.length && picks.length < 3; j++) {
        if (picks.indexOf(earlier[j]) === -1) picks.push(earlier[j]);
      }
      picks.sort(function (a, b) { return a - b; });
      chosen = picks.concat(prevIds.slice(-2));
    }

    return {
      mode: 'spiral',
      groupLabel: group.label,
      prevGroupLabel: group.label,
      prevIds: prevIds,
      questions: chosen.map(function (pid) { return pickQuestion(pid, r); }).filter(Boolean)
    };
  }

  function planForSafe(lesson, round) {
    var p = planFor(lesson, round);
    return p && p.questions.length ? p : null;
  }

  function scoreNow() {
    var ok = 0;
    var qs = (state.plan && state.plan.questions) || [];
    for (var i = 0; i < qs.length; i++) {
      if (state.answers[i] === qs[i].answer) ok++;
    }
    return ok;
  }

  function chipSummaryHtml(prevId) {
    var l = findLesson(prevId);
    var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(prevId) : null;
    var t = (typeof TrucosJava !== 'undefined' && TrucosJava.get) ? TrucosJava.get(prevId) : null;
    var shortcut = (t && Array.isArray(t.atajos) && t.atajos[0]) ? (t.atajos[0].key + ' — ' + t.atajos[0].desc) : '';
    var label = prevId >= 100 ? 'Lección ' + (prevId - 100) + ' (F2)' : 'Lección ' + prevId;
    return '<div class="rs-chip-detail">' +
      '<strong>' + esc(label + (l ? ': ' + l.title : '')) + '</strong>' +
      '<p>' + esc(g ? stripHtml(g.que) : (l ? stripHtml(l.desc) : '')) + '</p>' +
      (g && g.tip ? '<p class="rs-chip-tip"><b>💡 Clave:</b> ' + esc(stripHtml(g.tip)) + '</p>' : '') +
      (shortcut ? '<p class="rs-chip-tip"><b>⌨ Atajo:</b> ' + esc(shortcut) + '</p>' : '') +
    '</div>';
  }

  function renderInnerHtml() {
    var plan = state.plan;
    if (!plan) return '';
    var saved = getDone(state.lessonId);
    var qs = plan.questions;
    var total = qs.length;
    var answeredCount = Object.keys(state.answers).length;
    var isBridge = plan.mode === 'bridge';
    var title = isBridge
      ? 'Puente desde ' + plan.prevGroupLabel
      : 'Repaso en espiral · Antes de empezar';
    var desc = isBridge
      ? 'Reforzá lo esencial del tramo anterior antes de arrancar ' + plan.groupLabel + '.'
      : 'Reforzá ' + (plan.prevIds.length === 1 ? 'el tema anterior' : 'los ' + plan.prevIds.length + ' temas previos') + ' de ' + plan.groupLabel + ' antes de sumar el nuevo.';
    var pill = saved && !state.open
      ? '✓ Repaso ' + saved.ok + '/' + saved.total
      : (state.finished ? '✓ Completado ' + scoreNow() + '/' + total : answeredCount + '/' + total);

    var chipsHtml = plan.prevIds.map(function (pid) {
      var active = state.activeChip === pid;
      return '<button type="button" class="rs-chip' + (active ? ' active' : '') + '" data-chip-id="' + pid + '" onclick="RepasoEspiral.toggleChip(' + pid + ')">' + esc(shortLabel(pid)) + '</button>';
    }).join('');

    var bodyHtml = '';
    if (state.open) {
      var chipDetail = state.activeChip !== null ? chipSummaryHtml(state.activeChip) : '';
      var quizHtml = '';
      if (state.finished) {
        var ok = scoreNow();
        quizHtml = '<div class="rs-done-box">' +
          '<strong>✅ ¡Repaso completado! ' + ok + ' de ' + total + ' correctas</strong>' +
          '<p>' + (ok === total ? 'Excelente base: ya podés encarar el nuevo tema con confianza.' : 'Buen calentamiento: si alguna idea quedó floja, tocá su chip arriba para repasarla en 10 segundos.') + '</p>' +
          '<div class="rs-actions">' +
            '<button type="button" class="rs-btn" onclick="RepasoEspiral.nextRound()">🔄 Otra tanda</button>' +
            '<button type="button" class="rs-btn ok" onclick="RepasoEspiral.startLesson()">↓ Empezar el tema</button>' +
          '</div>' +
        '</div>';
      } else {
        var q = qs[Math.max(0, Math.min(state.qIdx, total - 1))];
        var chosen = state.answers[state.qIdx];
        var answered = chosen !== undefined;
        var okAns = answered && chosen === q.answer;
        var srcLabel = q.sourceId >= 100 ? 'Lección ' + (q.sourceId - 100) + ' (F2)' : 'Lección ' + q.sourceId;
        quizHtml = '<div class="rs-quiz">' +
          '<div class="rs-qmeta">Pregunta ' + (state.qIdx + 1) + ' de ' + total + ' · Repaso de ' + esc(srcLabel + ' (' + q.sourceTitle + ')') + '</div>' +
          '<div class="rs-qprompt">' + esc(q.prompt) + '</div>' +
          (q.code ? '<pre class="rs-code cblock-body">' + esc(q.code) + '</pre>' : '') +
          '<div class="rs-opts">' +
            q.options.map(function (opt, oi) {
              var cls = 'rs-opt';
              if (answered) {
                if (oi === q.answer) cls += ' right';
                else if (oi === chosen) cls += ' wrong';
              }
              return '<button type="button" class="' + cls + '" onclick="RepasoEspiral.answer(' + oi + ')">' + esc(opt) + '</button>';
            }).join('') +
          '</div>' +
          (answered
            ? '<div class="rs-fb ' + (okAns ? 'ok' : 'bad') + '"><strong>' + (okAns ? '✓ ¡Correcto!' : '✕ Mirá la clave:') + '</strong> ' + esc(q.explain) + '</div>' +
              '<div class="rs-actions"><button type="button" class="rs-btn ok" id="rs-next-btn" onclick="RepasoEspiral.next()">' + (state.qIdx < total - 1 ? 'Siguiente pregunta →' : 'Ver resultado ✓') + '</button></div>'
            : '<div class="rs-hint">Tocá una opción para comprobar tu respuesta.</div>') +
        '</div>';
      }

      bodyHtml = '<div class="rs-body">' +
        '<div class="rs-chips-lbl">Tocá un tema para un repaso relámpago:</div>' +
        '<div class="rs-chips">' + chipsHtml + '</div>' +
        chipDetail +
        quizHtml +
      '</div>';
    }

    return '<div class="rs-head">' +
      '<div class="rs-head-info">' +
        '<div class="rs-title">' + (isBridge ? '🌉 ' : '🔁 ') + esc(title) + ' <span class="rs-pill' + ((saved || state.finished) ? ' done' : '') + '">' + esc(pill) + '</span></div>' +
        '<p class="rs-desc">' + esc(desc) + '</p>' +
      '</div>' +
      '<button type="button" class="rs-toggle" onclick="RepasoEspiral.toggle()">' + (state.open ? 'Ocultar' : (saved ? '↻ Repasar de nuevo' : 'Abrir repaso')) + '</button>' +
    '</div>' + bodyHtml;
  }

  function card(lesson) {
    if (!lesson) return '';
    var plan = planForSafe(lesson, 0);
    if (!plan) return '';
    var saved = getDone(lesson.id);
    if (state.lessonId !== lesson.id) {
      state.lessonId = lesson.id;
      state.lessonObj = lesson;
      state.round = 0;
      state.plan = plan;
      state.qIdx = 0;
      state.answers = {};
      state.activeChip = null;
      state.finished = false;
      state.open = !saved;
    } else {
      state.lessonObj = lesson;
      state.plan = planForSafe(lesson, state.round) || plan;
    }
    return '<section class="rs-card' + (saved && !state.open ? ' is-done' : '') + '" id="rs-card" aria-label="Repaso en espiral">' + renderInnerHtml() + '</section>';
  }

  function paint() {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('rs-card');
    if (!el || !state.plan) return;
    var saved = getDone(state.lessonId);
    el.classList.toggle('is-done', !!(saved && !state.open));
    el.innerHTML = renderInnerHtml();
  }

  function toggle() {
    state.open = !state.open;
    if (state.open && state.finished) {
      state.finished = false;
      state.qIdx = 0;
      state.answers = {};
    }
    paint();
  }

  function toggleChip(prevId) {
    state.activeChip = (state.activeChip === prevId) ? null : prevId;
    paint();
  }

  function answer(optIdx) {
    if (!state.plan || state.finished) return;
    // Una vez vista la corrección, la respuesta queda fija: "Otra tanda" permite reintentar
    if (state.answers[state.qIdx] !== undefined) return;
    state.answers[state.qIdx] = optIdx;
    paint();
  }

  function next() {
    if (!state.plan) return;
    var total = state.plan.questions.length;
    if (state.qIdx < total - 1) {
      state.qIdx++;
    } else {
      state.finished = true;
      saveDone(state.lessonId, scoreNow(), total);
    }
    paint();
  }

  function nextRound() {
    if (!state.lessonObj) return;
    state.round++;
    state.plan = planForSafe(state.lessonObj, state.round) || state.plan;
    state.qIdx = 0;
    state.answers = {};
    state.finished = false;
    state.open = true;
    paint();
  }

  function startLesson() {
    state.open = false;
    paint();
    if (typeof document !== 'undefined') {
      var nextEl = document.querySelector('#pane-simple .gc-card') || document.querySelector('#pane-simple .pr-ladder');
      if (nextEl && nextEl.scrollIntoView) nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return {
    GROUPS: GROUPS,
    planFor: planForSafe,
    card: card,
    toggle: toggle,
    toggleChip: toggleChip,
    answer: answer,
    next: next,
    nextRound: nextRound,
    startLesson: startLesson,
    resetLocal: resetLocal,
    resetSession: resetSession
  };
})();
