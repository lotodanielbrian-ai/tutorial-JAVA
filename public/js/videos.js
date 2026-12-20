// Java INPRO — Motor de Videos Interactivos en Código (60/60 lecciones × 3 = 180 videos).
// L1–L6 usan VIDEOS_CURATED (18 artesanales); L7–L125 se arman enriquecidos desde
// GuiaCero, PRACTICA, FIGURAS, bloques de código de la lección y TrucosJava.
// Sin reproducción automática, voz opcional Web Speech API (0 MB), y progreso por uid.
var JavaVideos = (function () {
  var state = {
    lessonId: null,
    lessonObj: null,
    videos: [],
    activeKey: 'dia',
    sceneIdx: 0,
    traceIdx: 0,
    playing: false,
    voice: false,
    subs: true,
    rate: 1,
    darkOverride: null,
    expanded: false,
    rotated: false,
    resumeAfterQuiz: false,
    timer: null,
    answered: {},
    widgets: {
      sube: { saldo: 2000, log: 'Saldo inicial: $2000.00' },
      kiosco: { qty: 7, price: 350 },
      stringlab: { raw: '  Java Tutorial  ', out: '"  Java Tutorial  "', label: 'Original (sin cambios)' },
      mathconv: { val: 3.7 }
    }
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

  // Progreso por Firebase uid (nunca clave global)
  function currentUid() {
    try {
      if (typeof AuthUI !== 'undefined' && AuthUI.user && AuthUI.user()) {
        return AuthUI.user().uid || 'anon';
      }
    } catch (e) {}
    return 'anon';
  }

  function seenKey() {
    return 'java_videos_seen:' + currentUid();
  }

  function loadSeen() {
    try {
      if (typeof localStorage === 'undefined') return {};
      var raw = localStorage.getItem(seenKey());
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function syncStripUi(lessonId, key) {
    if (typeof document === 'undefined') return;
    var meta = document.querySelector('.jv-strip-meta');
    if (meta && state.lessonId === lessonId) {
      meta.textContent = seenCount(lessonId) + '/3 vistos';
    }
    var btn = document.querySelector('.jv-strip-btn[data-vid-key="' + key + '"]');
    if (btn && !btn.querySelector('.jv-seen-dot')) {
      var dot = document.createElement('em');
      dot.className = 'jv-seen-dot';
      dot.textContent = '✓';
      btn.appendChild(dot);
    }
  }

  function markSeen(lessonId, key) {
    try {
      if (typeof localStorage === 'undefined') return;
      var map = loadSeen();
      map[lessonId + ':' + key] = true;
      localStorage.setItem(seenKey(), JSON.stringify(map));
    } catch (e) {}
    syncStripUi(lessonId, key);
  }

  function isSeen(lessonId, key) {
    var map = loadSeen();
    return !!map[lessonId + ':' + key];
  }

  function seenCount(lessonId) {
    var n = 0;
    ['dia', 'tecnico', 'general'].forEach(function (k) {
      if (isSeen(lessonId, k)) n++;
    });
    return n;
  }

  // Extrae bloques de código reales de lesson.tutorial() sin depender del DOM
  function extractCodeBlocks(lesson) {
    var html = '';
    try {
      html = typeof lesson.tutorial === 'function' ? String(lesson.tutorial() || '') : '';
    } catch (e) {
      return [];
    }
    var blocks = [];
    var re = /<div class="cblock-body[^"]*">([\s\S]*?)<\/div>/gi;
    var m;
    while ((m = re.exec(html)) !== null) {
      var code = decodeEntities(m[1].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim();
      if (code.length >= 12 && code.split('\n').length <= 28) {
        blocks.push(code);
      }
    }
    if (!blocks.length) {
      var preRe = /<pre[^>]*>([\s\S]*?)<\/pre>/gi;
      while ((m = preRe.exec(html)) !== null) {
        var preCode = decodeEntities(m[1].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim();
        if (preCode.length >= 12 && preCode.split('\n').length <= 28) {
          blocks.push(preCode);
        }
      }
    }
    return blocks;
  }

  function isLikelyRunnable(code) {
    if (!code || !/main\s*\(/.test(code)) return false;
    if (/Scanner\s*\(|System\.in|BufferedReader|FileReader|FileWriter|Files\.|@SpringBoot|@RestController|@Entity|@Test|Mockito|MockMvc|JpaRepository|FROM\s+|SELECT\s+|docker|git\s+/i.test(code)) {
      return false;
    }
    if (typeof JavaRun !== 'undefined' && JavaRun.run) {
      try {
        var res = JavaRun.run(code, {});
        return !!(res && !res.compile && !res.unsupported && !res.noMain && !res.limit && !res.exception);
      } catch (e) {
        return false;
      }
    }
    return true;
  }

  function findQuizFromPractice(lesson, fallbackTitle) {
    var p = (typeof PRACTICA !== 'undefined' && PRACTICA[lesson.id]) ? PRACTICA[lesson.id] : null;
    var found = [];
    if (p && Array.isArray(p.items)) {
      p.items.forEach(function (it) {
        if (it.t === 'mc' && Array.isArray(it.o) && it.o.length >= 2 && typeof it.a === 'number' && !it.code) {
          found.push({
            prompt: stripHtml(it.q),
            options: it.o.map(function (o) { return stripHtml(o); }),
            answer: it.a,
            explain: stripHtml(it.why || '¡Muy bien! Revisá el concepto en la lección para fijarlo.')
          });
        } else if (it.t === 'tf' && typeof it.a === 'boolean' && !it.code) {
          found.push({
            prompt: stripHtml(it.q),
            options: ['Verdadero', 'Falso'],
            answer: it.a ? 0 : 1,
            explain: stripHtml(it.why || '¡Correcto!')
          });
        }
      });
    }
    if (!found.length && lesson.quiz && Array.isArray(lesson.quiz.questions)) {
      lesson.quiz.questions.slice(0, 2).forEach(function (q) {
        found.push({
          prompt: stripHtml(q.question),
          options: q.options.map(function (o) { return stripHtml(o); }),
          answer: q.correct,
          explain: stripHtml(q.why || '¡Excelente!')
        });
      });
    }
    if (!found.length) {
      var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(lesson.id) : null;
      var right = g ? shortText(g.paraque, 95) : 'Para estructurar y resolver problemas reales en Java.';
      var others = neighborIdeas(lesson.id, 3).filter(function (t) { return t !== right; });
      if (others.length >= 2) {
        found.push({
          prompt: 'Según ' + fallbackTitle + ', ¿para qué se usa principalmente este tema?',
          options: [right].concat(others.slice(0, 3)),
          answer: 0,
          explain: g ? stripHtml(g.paraque) : 'Es una pieza clave del recorrido de Java INPRO.'
        });
      } else {
        found.push({
          prompt: '¿Verdadero o falso? ' + fallbackTitle + ' sirve para esto: ' + right,
          options: ['Verdadero', 'Falso'],
          answer: 0,
          explain: g ? stripHtml(g.paraque) : 'Es una pieza clave del recorrido de Java INPRO.'
        });
      }
    }
    return found;
  }

  // Distractores creíbles: el "para qué" de las lecciones vecinas de la misma fase
  function neighborIdeas(lessonId, count) {
    var all = (typeof LESSONS !== 'undefined' ? LESSONS : []).concat(typeof LESSONS_F2 !== 'undefined' ? LESSONS_F2 : []);
    var sameFase = all.filter(function (l) { return (l.id >= 100) === (lessonId >= 100) && l.id !== lessonId; })
      .sort(function (a, b) { return Math.abs(a.id - lessonId) - Math.abs(b.id - lessonId) || a.id - b.id; });
    var out = [];
    for (var i = 0; i < sameFase.length && out.length < count; i++) {
      var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(sameFase[i].id) : null;
      var text = g && g.paraque ? shortText(g.paraque, 95) : '';
      if (text && out.indexOf(text) === -1) out.push(text);
    }
    return out;
  }

  function makeTraceSteps(code, finalOut) {
    var lines = code.split('\n');
    var steps = [];
    var picked = [];
    var boiler = /^(public\s+|final\s+|abstract\s+)*(class|record|interface)\s|\bstatic\s+void\s+main\s*\(/;
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].trim();
      if (!t || t === '{' || t === '}' || t.indexOf('//') === 0 || t.indexOf('/*') === 0 || t.indexOf('*') === 0) continue;
      picked.push({ idx: i + 1, text: t });
    }
    // Los pasos van a lo que enseña el tema, no a la declaración de class y main
    var topical = picked.filter(function (p) { return !boiler.test(p.text); });
    if (topical.length >= 2) picked = topical;
    var stepSrc = picked.slice(0, 5);
    if (!stepSrc.length) {
      stepSrc = [{ idx: 1, text: lines[0] || '' }];
    }
    var lineNum = 1;
    stepSrc.forEach(function (s, k) {
      var note = 'Paso ' + (k + 1) + ': ';
      if (/^class |^public class |^record |^public record |^interface /.test(s.text)) note += 'Declara la estructura principal del bloque.';
      else if (/main\s*\(/.test(s.text)) note += 'Punto de entrada donde arranca la ejecución.';
      else if (/println|print\(/.test(s.text)) note += 'Muestra un resultado en pantalla / consola.';
      else if (/if\s*\(|switch\s*\(/.test(s.text)) note += 'Evalúa una condición para elegir el camino.';
      else if (/for\s*\(|while\s*\(/.test(s.text)) note += 'Repite las instrucciones internas según la regla.';
      else if (/return\b/.test(s.text)) note += 'Devuelve el valor calculado al llamador.';
      else if (/^@/.test(s.text)) note += 'Anotación que le da metadatos o comportamiento al framework.';
      else if (/=/.test(s.text)) note += 'Guarda o actualiza un valor en memoria.';
      else note += 'Ejecuta esta instrucción dentro del flujo del tema.';
      lineNum = s.idx;
      steps.push({ line: lineNum, note: note, mem: {}, out: '' });
    });
    // La consola real (si el código corre en JavaRun) se muestra en el último paso
    if (finalOut && steps.length) steps[steps.length - 1].out = finalOut;
    return steps;
  }

  function hasFigure(lessonId) {
    return typeof FIGURAS !== 'undefined' && typeof FIGURAS[lessonId] === 'function';
  }

  function buildGeneratedVideos(lesson) {
    var id = lesson.id;
    var g = (typeof GuiaCero !== 'undefined' && GuiaCero.get) ? GuiaCero.get(id) : null;
    var p = (typeof PRACTICA !== 'undefined' && PRACTICA[id]) ? PRACTICA[id] : null;
    var t = (typeof TrucosJava !== 'undefined' && TrucosJava.get) ? TrucosJava.get(id) : null;
    var escData = (p && p.escalera) ? p.escalera : null;
    var qPool = findQuizFromPractice(lesson, lesson.title);
    var blocks = extractCodeBlocks(lesson);
    var bestCode = null;
    var runnableCode = null;
    for (var i = 0; i < blocks.length; i++) {
      if (!bestCode) bestCode = blocks[i];
      if (!runnableCode && isLikelyRunnable(blocks[i])) {
        runnableCode = blocks[i];
        bestCode = blocks[i];
        break;
      }
    }
    var fallbackCode = 'public class Main {\n  public static void main(String[] args) {\n    // Tema: ' + lesson.title + '\n    System.out.println("Repasando: ' + lesson.title.replace(/"/g, "'") + '");\n  }\n}';
    var displayCode = runnableCode || bestCode || (escData && escData.java ? stripHtml(escData.java) : '') || (t && t.versiones && t.versiones[0] ? t.versiones[0].code : fallbackCode);
    var canRun = !!runnableCode || isLikelyRunnable(displayCode);
    var traceOut = '';
    if (canRun && typeof JavaRun !== 'undefined' && JavaRun.run) {
      try {
        var tr = JavaRun.run(displayCode, {});
        if (tr && !tr.compile && !tr.exception && !tr.unsupported && !tr.limit) traceOut = String(tr.output || '').replace(/\s+$/, '');
      } catch (e) { traceOut = ''; }
    }

    // ── Video 1: Día a día ────────────────────────────────────────────────
    var diaScenes = [
      {
        type: 'visual',
        kicker: 'En palabras simples',
        title: lesson.title,
        duration: 16,
        sub: g ? stripHtml(g.que) : stripHtml(lesson.desc),
        html: '<div class="jv-cards-3">' +
          '<div class="jv-pcard hi-orange"><div class="jv-ico">🎯</div><strong>¿Qué hacés?</strong><p>' + esc(shortText(g ? g.que : lesson.desc, 130)) + '</p></div>' +
          '<div class="jv-pcard hi-blue"><div class="jv-ico">❓</div><strong>¿Por qué existe?</strong><p>' + esc(shortText(g ? g.porque : 'Hace el código más claro, seguro y reutilizable.', 130)) + '</p></div>' +
          '<div class="jv-pcard hi-green"><div class="jv-ico">🚀</div><strong>¿Para qué sirve?</strong><p>' + esc(shortText(g ? g.paraque : 'Se usa todos los días en sistemas reales en Java.', 130)) + '</p></div>' +
        '</div>'
      },
      {
        type: 'visual',
        kicker: 'Ejemplo cotidiano',
        title: 'Pensalo en la vida diaria',
        duration: 18,
        sub: g ? stripHtml(g.dia) : (escData && escData.vida ? stripHtml(escData.vida) : stripHtml(lesson.desc)),
        html: '<div class="jv-story-box">' +
          '<div class="jv-story-day"><strong>☕ En la vida real</strong><p>' + esc(stripHtml(g ? g.dia : (escData && escData.vida ? escData.vida : lesson.desc))) + '</p></div>' +
          (escData && escData.modelo ? '<div class="jv-story-step"><strong>💡 La idea clave</strong><p>' + esc(stripHtml(escData.modelo)) + '</p></div>' : '') +
          (escData && escData.real ? '<div class="jv-story-step ok"><strong>🏢 En un sistema real</strong><p>' + esc(stripHtml(escData.real)) + '</p></div>' : '') +
        '</div>'
      }
    ];
    if (hasFigure(id)) {
      diaScenes.push({
        type: 'figure',
        kicker: 'Esquema visual',
        title: 'Mirá cómo se conecta todo',
        duration: 16,
        sub: 'Recorré este diagrama de izquierda a derecha: resume ' + lesson.title + ' de un solo vistazo.',
        figId: id,
        points: (p && Array.isArray(p.objetivos) ? p.objetivos.slice(0, 3).map(stripHtml) : [])
      });
    }
    var q1 = qPool[0];
    diaScenes.push({
      type: 'quiz',
      kicker: 'Probá vos · Día a día',
      title: 'Comprobá si quedó clara la idea',
      duration: 18,
      sub: 'Leé la pregunta con calma y tocá la opción que te parezca mejor.',
      prompt: q1.prompt,
      options: q1.options,
      answer: q1.answer,
      explain: q1.explain
    });
    diaScenes.push({
      type: 'summary',
      kicker: 'Resumen del Video 1',
      title: 'Listo para bajar al código',
      duration: 12,
      sub: g && g.tip ? stripHtml(g.tip) : 'Ahora pasá al Video 2 para ver el código paso a paso.',
      cards: [
        { top: 'CONCEPTO', main: shortText(lesson.title, 20), foot: 'base clara' },
        { top: 'CLAVE', main: t && t.atajos && t.atajos[0] ? shortText(t.atajos[0].key, 16) : 'Práctica', foot: 'atajo / idea' },
        { top: 'SIGUIENTE', main: 'Video 2', foot: 'código en vivo' }
      ]
    });

    // ── Video 2: Técnico en código ────────────────────────────────────────
    var tecScenes = [
      {
        type: 'trace',
        kicker: 'Lectura guiada',
        title: 'Cómo funciona por dentro',
        duration: 22,
        sub: 'Avanzá paso a paso para entender qué hace cada línea de ' + lesson.title + '.',
        code: displayCode,
        steps: makeTraceSteps(displayCode, traceOut),
        noMem: true
      },
      {
        type: 'sandbox',
        kicker: canRun ? 'Probalo con JavaRun' : 'Inspector técnico',
        title: canRun ? 'Editá y ejecutá en vivo' : 'Revisá el patrón real en código',
        duration: 24,
        sub: canRun
          ? 'Tocá Ejecutar para ver la salida real en el navegador, o modificá un valor y volvé a probar.'
          : 'Este tema usa herramientas externas (Spring, SQL, Git o Docker): estudiá la estructura y usá los atajos del Video 3.',
        starter: canRun ? displayCode : (t && t.versiones && t.versiones[t.versiones.length - 1] ? t.versiones[t.versiones.length - 1].code : displayCode),
        runnable: canRun,
        hint: g && g.tip ? stripHtml(g.tip) : 'Revisá el detalle completo en la pestaña Tutorial Técnico.'
      }
    ];
    if (g && g.tip) {
      tecScenes.push({
        type: 'visual',
        kicker: 'Para destrabar dudas',
        title: 'Buena práctica y error típico',
        duration: 16,
        sub: stripHtml(g.tip),
        html: '<div class="jv-story-box">' +
          '<div class="jv-story-step ok"><strong>✅ Regla de oro</strong><p>' + esc(stripHtml(g.tip)) + '</p></div>' +
          (g.practica ? '<div class="jv-story-step"><strong>🎯 Qué vas a practicar</strong><p>' + esc(stripHtml(g.practica)) + '</p></div>' : '') +
        '</div>'
      });
    }
    var q2 = qPool[1] || qPool[0];
    tecScenes.push({
      type: 'quiz',
      kicker: 'Probá vos · Técnico',
      title: 'Chequeo técnico rápido',
      duration: 18,
      sub: 'Respondé para confirmar que entendiste el detalle técnico.',
      prompt: q2.prompt,
      options: q2.options,
      answer: q2.answer,
      explain: q2.explain
    });
    tecScenes.push({
      type: 'summary',
      kicker: 'Resumen técnico',
      title: 'Siguiente: trucos y Java hoy',
      duration: 12,
      sub: 'En el tercer video ves cómo ahorrar pasos, qué cambió entre versiones de Java y qué se usa hoy en empresas.',
      cards: [
        { top: 'TEMA', main: shortText(lesson.title, 18), foot: 'lección ' + (id % 100) },
        { top: 'PRÁCTICA', main: canRun ? 'JavaRun' : 'Inspector', foot: 'modo técnico' },
        { top: 'SIGUIENTE', main: 'Video 3', foot: 'versiones y hoy' }
      ]
    });

    // ── Video 3: Panorama, trucos y Java hoy ──────────────────────────────
    var vers = (t && Array.isArray(t.versiones) && t.versiones.length) ? t.versiones : [];
    var genScenes = [
      {
        type: 'tips',
        kicker: 'Ahorrá pasos',
        title: 'Atajos, abreviaturas y trucos',
        duration: 18,
        sub: t && t.trucos && t.trucos[0] ? t.trucos[0] : 'Usá estos atajos y consejos para trabajar más rápido y cometer menos errores.',
        items: (t && t.atajos ? t.atajos.map(function (a) { return { tag: a.key, text: a.desc }; }) : [])
          .concat(t && t.trucos ? t.trucos.slice(0, 2).map(function (tr) { return { tag: 'Truco', text: tr }; }) : []),
        hoy: t ? t.hoy : 'Java 17 y 21 LTS son el estándar laboral actual.'
      }
    ];
    if (vers.length >= 2) {
      var vOld = vers[0];
      var vNew = vers[vers.length - 1];
      genScenes.push({
        type: 'compare',
        kicker: 'Diferencias entre versiones',
        title: vOld.ver + ' vs ' + vNew.ver,
        duration: 20,
        sub: 'Así evolucionó este tema: ' + vNew.note,
        left: { title: vOld.ver, badge: 'Antes / Clásico', code: vOld.code, text: vOld.note },
        right: { title: vNew.ver, badge: 'Hoy / Moderno', good: true, code: vNew.code, text: vNew.note }
      });
    }
    genScenes.push({
      type: 'visual',
      kicker: 'Método de aprendizaje',
      title: 'Cómo fijar este tema para no olvidarlo',
      duration: 16,
      sub: t ? t.metodo : 'Explicá el tema en voz alta con un ejemplo propio y practicá una vez al día.',
      html: '<div class="jv-story-box">' +
        '<div class="jv-story-day"><strong>🧠 Método recomendado</strong><p>' + esc(t ? t.metodo : 'Explicá el concepto con tus palabras usando un ejemplo cotidiano.') + '</p></div>' +
        '<div class="jv-story-step ok"><strong>🏭 Qué se usa hoy</strong><p>' + esc(t ? t.hoy : 'Se prioriza Java 17/21 LTS y código limpio y testeable.') + '</p></div>' +
      '</div>'
    });
    var q3 = qPool[2] || qPool[0];
    genScenes.push({
      type: 'quiz',
      kicker: 'Probá vos · Panorama',
      title: 'Mini repaso final del tema',
      duration: 16,
      sub: 'Último chequeo antes de pasar al ejercicio o la práctica.',
      prompt: q3.prompt,
      options: q3.options,
      answer: q3.answer,
      explain: q3.explain
    });
    genScenes.push({
      type: 'summary',
      kicker: '¡Tema completo!',
      title: 'Ahora ponelo en práctica',
      duration: 12,
      sub: 'Combiná estos 3 videos con la pestaña Ejercicio/Cuestionario y Práctica para dominar ' + lesson.title + '.',
      cards: [
        { top: 'HOY', main: 'Java 17/21', foot: 'LTS en empresas' },
        { top: 'TÉCNICA', main: 'Feynman', foot: 'explicarlo simple' },
        { top: 'PRÓXIMO', main: lesson.quiz ? 'Cuestionario' : 'Ejercicio', foot: 'manos a la obra' }
      ],
      nextLabel: lesson.quiz ? 'Ir al cuestionario →' : 'Ir al ejercicio →'
    });

    function sumDur(sc) {
      return sc.reduce(function (acc, x) { return acc + (x.duration || 15); }, 0);
    }

    return [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'Ejemplo cotidiano: ' + lesson.title,
        subtitle: shortText(g ? g.dia : lesson.desc, 110),
        durationSec: sumDur(diaScenes),
        scenes: diaScenes
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Paso a paso en código',
        subtitle: canRun ? 'Traza guiada y consola ejecutable en vivo con JavaRun.' : 'Lectura línea por línea e inspector de código moderno.',
        durationSec: sumDur(tecScenes),
        scenes: tecScenes
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'Trucos, versiones y qué se usa hoy',
        subtitle: 'Atajos de IDE, comparativa Java 8 → 17/21+ y método para recordarlo.',
        durationSec: sumDur(genScenes),
        scenes: genScenes
      }
    ];
  }

  // Mezcla determinista (mismo algoritmo que manual.js): cada quiz queda con un orden fijo
  function seeded(seedText) {
    var h = 2166136261;
    for (var i = 0; i < seedText.length; i++) { h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }

  function permuteQuiz(scene, seed) {
    var opts = scene.options || [];
    if (opts.length < 2 || typeof scene.answer !== 'number') return scene;
    if (opts.length === 2 && opts[0] === 'Verdadero' && opts[1] === 'Falso') return scene;
    var rnd = seeded(String(seed));
    var order = opts.map(function (o, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
    var out = {};
    for (var k in scene) if (Object.prototype.hasOwnProperty.call(scene, k)) out[k] = scene[k];
    out.options = order.map(function (oi) { return opts[oi]; });
    out.answer = order.indexOf(scene.answer);
    return out;
  }

  // Copia los videos con las opciones de cada quiz mezcladas: no toca VIDEOS_CURATED
  function withShuffledQuizzes(lessonId, vids) {
    return (vids || []).map(function (v) {
      var copy = {};
      for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) copy[k] = v[k];
      copy.scenes = (v.scenes || []).map(function (s, i) {
        return s.type === 'quiz' ? permuteQuiz(s, lessonId + ':' + v.key + ':' + i) : s;
      });
      return copy;
    });
  }

  function forLesson(lesson) {
    if (!lesson) return [];
    if (typeof VIDEOS_CURATED !== 'undefined' && VIDEOS_CURATED[lesson.id]) {
      return withShuffledQuizzes(lesson.id, VIDEOS_CURATED[lesson.id]);
    }
    return withShuffledQuizzes(lesson.id, buildGeneratedVideos(lesson));
  }

  // ── Barra rápida en la pestaña Simple ─────────────────────────────────
  function quickStrip(lesson) {
    var vids = forLesson(lesson);
    if (!vids.length) return '';
    var done = seenCount(lesson.id);
    return '<div class="jv-strip" aria-label="Videos interactivos del tema">' +
      '<div class="jv-strip-head"><strong>🎬 3 videos en código para este tema</strong><span class="jv-strip-meta">' + done + '/3 vistos</span></div>' +
      '<div class="jv-strip-btns">' +
        vids.map(function (v) {
          return '<button type="button" class="jv-strip-btn" data-vid-key="' + v.key + '" onclick="JavaVideos.openFromOutside(\'' + v.key + '\')">' +
            '<span>' + v.icon + ' ' + esc(v.badge) + '</span>' +
            (isSeen(lesson.id, v.key) ? '<em class="jv-seen-dot">✓</em>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function openFromOutside(key) {
    stop();
    state.activeKey = key;
    state.sceneIdx = 0;
    state.traceIdx = 0;
    state.playing = false;
    state.resumeAfterQuiz = false;
    if (typeof switchTab === 'function') switchTab('vid');
    paintPlayer();
    if (typeof document !== 'undefined') {
      var p = document.getElementById('jv-player');
      if (p && p.scrollIntoView) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // ── Render de la 5.ª pestaña ──────────────────────────────────────────
  function buildTab(lesson) {
    if (state.lessonId !== lesson.id) {
      stop();
      state.lessonId = lesson.id;
      state.lessonObj = lesson;
      state.videos = forLesson(lesson);
      state.activeKey = 'dia';
      state.sceneIdx = 0;
      state.traceIdx = 0;
      state.playing = false;
      state.darkOverride = null;
      state.expanded = false;
      state.rotated = false;
      state.resumeAfterQuiz = false;
      state.answered = {};
    } else {
      state.lessonObj = lesson;
      state.videos = forLesson(lesson);
    }

    return '<div class="jv-root" id="jv-root">' +
      '<div class="jv-cards-bar" id="jv-cards-bar">' + renderVideoCards() + '</div>' +
      '<div id="jv-player-slot">' + renderPlayerHtml() + '</div>' +
      (typeof TrucosJava !== 'undefined' ? TrucosJava.renderCard(lesson) : '') +
    '</div>';
  }

  function activeVideo() {
    for (var i = 0; i < state.videos.length; i++) {
      if (state.videos[i].key === state.activeKey) return state.videos[i];
    }
    return state.videos[0] || null;
  }

  function renderVideoCards() {
    return state.videos.map(function (v) {
      var active = v.key === state.activeKey;
      var seen = isSeen(state.lessonId, v.key);
      var mins = Math.max(1, Math.round((v.durationSec || 90) / 60));
      return '<button type="button" class="jv-vcard' + (active ? ' active' : '') + '" data-vid-key="' + v.key + '" onclick="JavaVideos.select(\'' + v.key + '\')">' +
        '<div class="jv-vcard-top"><span>' + v.icon + ' ' + esc(v.badge) + '</span>' + (seen ? '<em class="jv-vcard-seen">✓ Visto</em>' : '<em class="jv-vcard-time">~' + mins + ' min · ' + v.scenes.length + ' escenas</em>') + '</div>' +
        '<strong>' + esc(v.title) + '</strong>' +
        '<small>' + esc(v.subtitle) + '</small>' +
      '</button>';
    }).join('');
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function elapsedAt(video, idx) {
    var total = 0;
    for (var i = 0; i < idx && i < video.scenes.length; i++) total += (video.scenes[i].duration || 15);
    return total;
  }

  function totalDuration(video) {
    return video.scenes.reduce(function (a, s) { return a + (s.duration || 15); }, 0);
  }

  function renderWidgetHtml(widgetId) {
    if (widgetId === 'sube') {
      var w = state.widgets.sube;
      return '<div class="jv-widget">' +
        '<div class="jv-sube-wrap">' +
          '<div class="jv-sube-card"><small>Tarjeta SUBE</small><div class="jv-sube-chip"></div><span>transporte público</span></div>' +
          '<div class="jv-sube-var">' +
            '<div class="jv-pill">double</div>' +
            '<div class="jv-sube-val" id="jv-sube-val">$' + w.saldo.toFixed(2) + '</div>' +
            '<div class="jv-pill b">saldo</div>' +
          '</div>' +
        '</div>' +
        '<div class="jv-w-btns">' +
          '<button type="button" class="jv-w-btn" id="jv-sube-pay" onclick="JavaVideos.subeAction(-750)">🚌 Pagar pasaje (-$750)</button>' +
          '<button type="button" class="jv-w-btn ok" onclick="JavaVideos.subeAction(1000)">➕ Cargar $1000</button>' +
          '<button type="button" class="jv-w-btn ghost" onclick="JavaVideos.subeReset()">↺ Reiniciar</button>' +
        '</div>' +
        '<div class="jv-w-console" id="jv-sube-log">' + esc(w.log) + '</div>' +
      '</div>';
    }
    if (widgetId === 'kiosco') {
      var k = state.widgets.kiosco;
      var total = k.qty * k.price;
      var rep = Math.floor(k.qty / 2);
      var sobra = k.qty % 2;
      return '<div class="jv-widget">' +
        '<div class="jv-kiosco-grid">' +
          '<div class="jv-k-box"><span>int cantidad</span><strong>' + k.qty + '</strong><div><button type="button" class="jv-mini" onclick="JavaVideos.kioscoChange(\'qty\',-1)">−</button> <button type="button" class="jv-mini" onclick="JavaVideos.kioscoChange(\'qty\',1)">+</button></div></div>' +
          '<div class="jv-k-box"><span>double precio</span><strong>$' + k.price + '</strong><div><button type="button" class="jv-mini" onclick="JavaVideos.kioscoChange(\'price\',-50)">−</button> <button type="button" class="jv-mini" onclick="JavaVideos.kioscoChange(\'price\',50)">+</button></div></div>' +
        '</div>' +
        '<div class="jv-k-res">' +
          '<div><code>cantidad * precio</code><b>$' + total + '</b></div>' +
          '<div><code>cantidad / 2</code><b>' + rep + '</b><small>enteros c/u</small></div>' +
          '<div><code>cantidad % 2</code><b>' + sobra + '</b><small>' + (sobra === 0 ? '¡es PAR!' : 'es IMPAR') + '</small></div>' +
        '</div>' +
      '</div>';
    }
    if (widgetId === 'stringlab') {
      var s = state.widgets.stringlab;
      return '<div class="jv-widget">' +
        '<label class="jv-w-lbl" for="jv-str-in">String original (inmutable):</label>' +
        '<input id="jv-str-in" class="jv-w-input" type="text" value="' + esc(s.raw) + '" oninput="JavaVideos.strSet(this.value)">' +
        '<div class="jv-w-btns">' +
          '<button type="button" class="jv-w-btn" onclick="JavaVideos.strOp(\'trim\')">.trim()</button>' +
          '<button type="button" class="jv-w-btn" onclick="JavaVideos.strOp(\'upper\')">.toUpperCase()</button>' +
          '<button type="button" class="jv-w-btn" onclick="JavaVideos.strOp(\'lower\')">.toLowerCase()</button>' +
          '<button type="button" class="jv-w-btn" onclick="JavaVideos.strOp(\'len\')">.length()</button>' +
          '<button type="button" class="jv-w-btn ok" onclick="JavaVideos.strOp(\'chain\')">.trim().toUpperCase()</button>' +
          '<button type="button" class="jv-w-btn ghost" onclick="JavaVideos.strOp(\'reset\')">↺ Original</button>' +
        '</div>' +
        '<div class="jv-w-console" id="jv-str-console"><strong>' + esc(s.label) + ':</strong> ' + esc(String(s.out)) + '</div>' +
      '</div>';
    }
    if (widgetId === 'mathconv') {
      var m = state.widgets.mathconv;
      var v = m.val;
      return '<div class="jv-widget">' +
        '<label class="jv-w-lbl" for="jv-math-range">double x = <strong id="jv-math-val">' + v.toFixed(1) + '</strong></label>' +
        '<input id="jv-math-range" class="jv-range" type="range" min="0" max="25" step="0.1" value="' + v + '" oninput="JavaVideos.mathSet(this.value)">' +
        '<div class="jv-k-res">' +
          '<div><code>(int) x</code><b id="jv-math-trunc">' + Math.trunc(v) + '</b><small>corta decimal</small></div>' +
          '<div><code>Math.round(x)</code><b id="jv-math-round">' + Math.round(v) + '</b><small>redondea (devuelve long)</small></div>' +
          '<div><code>Math.sqrt(x)</code><b id="jv-math-sqrt">' + Math.sqrt(Math.max(0, v)).toFixed(2) + '</b><small>raíz</small></div>' +
        '</div>' +
      '</div>';
    }
    return '';
  }

  function renderTraceHtml(scene) {
    var steps = scene.steps || [];
    var idx = Math.max(0, Math.min(state.traceIdx, steps.length - 1));
    var st = steps[idx] || { line: 1, note: '', mem: {}, out: '' };
    var lines = String(scene.code || '').split('\n');
    var codeHtml = lines.map(function (ln, i) {
      var active = (i + 1) === st.line;
      return '<div class="jv-tline' + (active ? ' active' : '') + '"><span class="jv-tln">' + (i + 1) + '</span><code>' + esc(ln || ' ') + '</code></div>';
    }).join('');
    var memHtml = Object.keys(st.mem || {}).map(function (k) {
      return '<span class="jv-mem-pill"><b>' + esc(k) + '</b> = ' + esc(String(st.mem[k])) + '</span>';
    }).join('') || '<span class="jv-mem-empty">Sin variables todavía</span>';

    return '<div class="jv-trace-wrap">' +
      '<div class="jv-trace-code cblock-body">' + codeHtml + '</div>' +
      '<div class="jv-trace-side">' +
        '<div class="jv-trace-note"><strong>Paso ' + (idx + 1) + ' de ' + steps.length + '</strong><p>' + esc(st.note) + '</p></div>' +
        (scene.noMem ? '' : '<div class="jv-trace-box"><small>Memoria en vivo</small><div class="jv-mem-grid">' + memHtml + '</div></div>') +
        (st.out ? '<div class="jv-trace-box out"><small>Consola</small><pre>' + esc(st.out) + '</pre></div>' : '') +
        '<div class="jv-w-btns">' +
          '<button type="button" class="jv-w-btn ghost" onclick="JavaVideos.traceStep(-1)"' + (idx === 0 ? ' disabled' : '') + '>⏮ Paso ant.</button>' +
          '<button type="button" class="jv-w-btn ok" onclick="JavaVideos.traceStep(1)"' + (idx >= steps.length - 1 ? ' disabled' : '') + '>Paso sig. ▶</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderSceneBody(video, scene) {
    if (scene.type === 'visual') {
      return scene.html || '';
    }
    if (scene.type === 'figure') {
      var fig = hasFigure(scene.figId) ? FIGURAS[scene.figId]() : null;
      return '<div class="jv-fig-wrap">' +
        (fig && fig.svg ? '<div class="jv-fig-box">' + fig.svg + '</div>' : '') +
        (Array.isArray(scene.points) && scene.points.length
          ? '<ul class="jv-fig-pts">' + scene.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>'
          : '') +
      '</div>';
    }
    if (scene.type === 'widget') {
      return (scene.intro ? '<p class="jv-scene-intro">' + esc(scene.intro) + '</p>' : '') + renderWidgetHtml(scene.widgetId);
    }
    if (scene.type === 'trace') {
      return renderTraceHtml(scene);
    }
    if (scene.type === 'sandbox') {
      var runnable = scene.runnable !== false;
      return '<div class="jv-sandbox">' +
        '<textarea id="jv-sb-editor" class="jv-sb-ed" spellcheck="false" autocomplete="off"' + (runnable ? '' : ' readonly') + '>' + esc(scene.starter || '') + '</textarea>' +
        '<div class="jv-w-btns">' +
          (runnable ? '<button type="button" class="jv-w-btn ok" id="jv-sb-run" onclick="JavaVideos.runSandbox()">▶ Ejecutar aquí</button>' : '<span class="jv-chip">Solo lectura / inspección</span>') +
          '<button type="button" class="jv-w-btn ghost" onclick="JavaVideos.resetSandbox()">↺ Restaurar</button>' +
        '</div>' +
        (scene.hint ? '<p class="jv-sb-hint">💡 ' + esc(scene.hint) + '</p>' : '') +
        '<div id="jv-sb-out" class="jv-sb-out" hidden></div>' +
      '</div>';
    }
    if (scene.type === 'compare') {
      var l = scene.left || {}, r = scene.right || {};
      return '<div class="jv-compare">' +
        '<div class="jv-cmp-col' + (l.bad ? ' bad' : '') + '">' +
          '<div class="jv-cmp-head"><strong>' + esc(l.title || '') + '</strong><span>' + esc(l.badge || '') + '</span></div>' +
          (l.code ? '<pre class="jv-cmp-code cblock-body">' + esc(l.code) + '</pre>' : '') +
          (l.text ? '<p>' + esc(l.text) + '</p>' : '') +
        '</div>' +
        '<div class="jv-cmp-col' + (r.good ? ' good' : '') + '">' +
          '<div class="jv-cmp-head"><strong>' + esc(r.title || '') + '</strong><span>' + esc(r.badge || '') + '</span></div>' +
          (r.code ? '<pre class="jv-cmp-code cblock-body">' + esc(r.code) + '</pre>' : '') +
          (r.text ? '<p>' + esc(r.text) + '</p>' : '') +
        '</div>' +
      '</div>';
    }
    if (scene.type === 'tips') {
      return '<div class="jv-tips-grid">' +
        (scene.items || []).map(function (it) {
          return '<div class="jv-tip-item"><kbd>' + esc(it.tag) + '</kbd><span>' + esc(it.text) + '</span></div>';
        }).join('') +
      '</div>' +
      (scene.hoy ? '<div class="jv-hoy-bar"><strong>🏭 Qué se usa hoy:</strong> ' + esc(scene.hoy) + '</div>' : '');
    }
    if (scene.type === 'quiz') {
      var qKey = state.lessonId + ':' + video.key + ':' + state.sceneIdx;
      var chosen = state.answered[qKey];
      var answered = chosen !== undefined;
      var ok = answered && chosen === scene.answer;
      return '<div class="jv-quiz">' +
        (scene.prompt ? '<div class="jv-quiz-prompt">' + esc(scene.prompt) + '</div>' : '') +
        '<div class="jv-quiz-opts">' +
          (scene.options || []).map(function (opt, oi) {
            var cls = 'jv-qopt';
            if (answered) {
              if (oi === scene.answer) cls += ' right';
              else if (oi === chosen) cls += ' wrong';
            }
            return '<button type="button" class="' + cls + '" onclick="JavaVideos.answerQuiz(' + oi + ')">' + esc(opt) + '</button>';
          }).join('') +
        '</div>' +
        (answered
          ? '<div class="jv-quiz-fb ' + (ok ? 'ok' : 'bad') + '"><strong>' + (ok ? '✓ ¡Exacto!' : '✕ Casi… mirá la idea:') + '</strong> ' + esc(scene.explain || '') + '</div>'
          : '<div class="jv-quiz-hint">Tocá una opción para comprobar tu respuesta.</div>') +
        '<div class="jv-w-btns">' +
          (answered ? '<button type="button" class="jv-w-btn ok" id="jv-quiz-cont" onclick="JavaVideos.continueFromQuiz()">Continuar ▶</button>' : '<button type="button" class="jv-w-btn ghost" onclick="JavaVideos.nextScene()">Saltar →</button>') +
        '</div>' +
      '</div>';
    }
    if (scene.type === 'summary') {
      var nextBtn = '';
      if (state.activeKey === 'dia') {
        nextBtn = '<button type="button" class="jv-w-btn ok" onclick="JavaVideos.select(\'tecnico\')">Seguir con Video 2 (Técnico) →</button>';
      } else if (state.activeKey === 'tecnico') {
        nextBtn = '<button type="button" class="jv-w-btn ok" onclick="JavaVideos.select(\'general\')">Seguir con Video 3 (Java hoy) →</button>';
      } else {
        nextBtn = '<button type="button" class="jv-w-btn ok" onclick="if(typeof switchTab===\'function\')switchTab(\'ex\')">' + esc(scene.nextLabel || 'Ir al ejercicio →') + '</button>';
      }
      return '<div class="jv-summary">' +
        (scene.formula ? '<div class="jv-formula">' + esc(scene.formula) + '</div>' : '') +
        '<div class="jv-sum-cards">' +
          (scene.cards || []).map(function (c) {
            return '<div class="jv-sum-card"><small>' + esc(c.top) + '</small><strong>' + esc(c.main) + '</strong><span>' + esc(c.foot) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="jv-w-btns" style="justify-content:center">' + nextBtn + '</div>' +
      '</div>';
    }
    return '';
  }

  function renderPlayerHtml() {
    var video = activeVideo();
    if (!video || !video.scenes.length) return '';
    var scene = video.scenes[Math.max(0, Math.min(state.sceneIdx, video.scenes.length - 1))];
    var useDark = state.darkOverride !== null ? state.darkOverride : (video.theme === 'studio');
    var total = totalDuration(video);
    var elapsed = elapsedAt(video, state.sceneIdx);
    var pct = total ? Math.round((elapsed / total) * 100) : 0;
    var capLabel = state.lessonId >= 100 ? 'FASE 2 · LECCIÓN ' + (state.lessonId - 100) : 'CAPÍTULO ' + state.lessonId;

    var dotsHtml = video.scenes.map(function (sc, i) {
      var cls = 'jv-dot' + (i === state.sceneIdx ? ' active' : (i < state.sceneIdx ? ' done' : ''));
      return '<button type="button" class="' + cls + '" title="Escena ' + (i + 1) + ': ' + esc(sc.title) + '" aria-label="Ir a escena ' + (i + 1) + '" onclick="JavaVideos.goScene(' + i + ')">' + (i + 1) + '</button>';
    }).join('');

    var cssRot = needsCssRotate();
    return '<div class="jv-player' + (useDark ? ' dark' : ' paper') + (state.expanded ? ' expanded' : '') + (cssRot ? ' rotated-css' : '') + '" id="jv-player">' +
      '<div class="jv-bar-top" aria-hidden="true"></div>' +
      '<div class="jv-stage">' +
        '<div class="jv-stage-head">' +
          '<div class="jv-eyebrow">' + esc(capLabel + ' · ' + (state.lessonObj ? state.lessonObj.title : '') + ' · ' + video.badge) + '</div>' +
          '<div class="jv-scene-count">Escena ' + (state.sceneIdx + 1) + ' / ' + video.scenes.length + '</div>' +
        '</div>' +
        '<h3 class="jv-title">' + esc(scene.title) + '</h3>' +
        '<div class="jv-underline"></div>' +
        '<div class="jv-body" id="jv-body">' + renderSceneBody(video, scene) + '</div>' +
        (state.subs && scene.sub ? '<div class="jv-sub-pill" id="jv-sub-pill">' + esc(scene.sub) + '</div>' : '') +
      '</div>' +
      '<div class="jv-controls">' +
        '<div class="jv-timeline" aria-label="Progreso del video">' +
          '<div class="jv-tl-bar"><div class="jv-tl-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="jv-dots">' + dotsHtml + '</div>' +
        '</div>' +
        '<div class="jv-ctrl-row">' +
          '<div class="jv-ctrl-left">' +
            '<button type="button" class="jv-cbtn" title="Escena anterior" onclick="JavaVideos.prevScene()"' + (state.sceneIdx === 0 ? ' disabled' : '') + '>⏮</button>' +
            '<button type="button" class="jv-cbtn play" id="jv-play-btn" onclick="JavaVideos.togglePlay()">' + (state.playing ? '⏸ Pausar' : '▶ Reproducir') + '</button>' +
            '<button type="button" class="jv-cbtn" title="Siguiente escena" onclick="JavaVideos.nextScene()"' + (state.sceneIdx >= video.scenes.length - 1 ? ' disabled' : '') + '>⏭</button>' +
            '<span class="jv-clock">' + fmtTime(elapsed) + ' / ' + fmtTime(total) + '</span>' +
          '</div>' +
          '<div class="jv-ctrl-right">' +
            '<button type="button" class="jv-cbtn' + (state.voice ? ' on' : '') + '" onclick="JavaVideos.toggleVoice()" title="Activar narración por voz">' + (state.voice ? '🔊 Voz ON' : '🔇 Voz') + '</button>' +
            '<button type="button" class="jv-cbtn" onclick="JavaVideos.cycleRate()" title="Velocidad">' + state.rate + 'x</button>' +
            '<button type="button" class="jv-cbtn' + (state.subs ? ' on' : '') + '" onclick="JavaVideos.toggleSubs()" title="Subtítulos">💬 Subt.</button>' +
            '<button type="button" class="jv-cbtn" onclick="JavaVideos.toggleTheme()" title="Cambiar fondo papel / oscuro">' + (useDark ? '☀ Papel' : '🌙 Oscuro') + '</button>' +
            '<button type="button" class="jv-cbtn' + (state.rotated ? ' on' : '') + '" id="jv-rotate-btn" onclick="JavaVideos.toggleRotate()" title="Rotar a horizontal">' + (state.rotated ? '↻ Vertical' : '🔄 Rotar') + '</button>' +
            '<button type="button" class="jv-cbtn" id="jv-expand-btn" onclick="JavaVideos.toggleExpand()" title="Ampliar o reducir">' + (state.expanded ? '🗗' : '⛶') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function paintPlayer() {
    var slot = document.getElementById('jv-player-slot');
    if (slot) slot.innerHTML = renderPlayerHtml();
    var cards = document.getElementById('jv-cards-bar');
    if (cards) cards.innerHTML = renderVideoCards();
  }

  // ── Control de reproducción y voz (Web Speech API) ────────────────────
  function clearTimer() {
    if (state.timer) {
      clearTimeout(state.timer);
      state.timer = null;
    }
  }

  function stopSpeech() {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  }

  function syncBodyClasses() {
    if (typeof document === 'undefined' || !document.body) return;
    document.body.classList.toggle('jv-fullscreen-active', !!(state.expanded || state.rotated));
    document.body.classList.toggle('jv-playing', !!state.playing);
  }

  function needsCssRotate() {
    if (!state.rotated || typeof window === 'undefined') return false;
    return window.innerHeight > window.innerWidth;
  }

  function tryLockLandscape() {
    try {
      var el = typeof document !== 'undefined' ? document.getElementById('jv-player') : null;
      if (el && el.requestFullscreen && typeof document.fullscreenElement !== 'undefined' && !document.fullscreenElement) {
        var fp = el.requestFullscreen();
        if (fp && fp.catch) fp.catch(function () {});
      }
      if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.lock) {
        var lp = screen.orientation.lock('landscape');
        if (lp && lp.catch) lp.catch(function () {});
      }
    } catch (e) {}
  }

  function unlockOrientationAndFullscreen() {
    try {
      if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch (e) {}
    try {
      if (typeof document !== 'undefined' && document.fullscreenElement && document.exitFullscreen) {
        var ep = document.exitFullscreen();
        if (ep && ep.catch) ep.catch(function () {});
      }
    } catch (e) {}
  }

  function exitImmersive() {
    if (!state.expanded && !state.rotated) {
      syncBodyClasses();
      return;
    }
    state.expanded = false;
    state.rotated = false;
    unlockOrientationAndFullscreen();
    syncBodyClasses();
  }

  function pause() {
    state.playing = false;
    clearTimer();
    stopSpeech();
    syncBodyClasses();
    var btn = document.getElementById('jv-play-btn');
    if (btn) btn.textContent = '▶ Reproducir';
  }

  function stop(opts) {
    state.playing = false;
    state.resumeAfterQuiz = false;
    clearTimer();
    stopSpeech();
    if (!(opts && opts.keepImmersive)) {
      exitImmersive();
    } else {
      syncBodyClasses();
    }
    var btn = document.getElementById('jv-play-btn');
    if (btn) btn.textContent = '▶ Reproducir';
    if (!(opts && opts.keepImmersive) && typeof document !== 'undefined') {
      var p = document.getElementById('jv-player');
      if (p) {
        p.classList.remove('expanded');
        p.classList.remove('rotated-css');
      }
    }
  }

  function pickSpanishVoice() {
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis) return null;
      var voices = window.speechSynthesis.getVoices() || [];
      var prefs = ['es-ar', 'es-uy', 'es-mx', 'es-us', 'es-es'];
      for (var p = 0; p < prefs.length; p++) {
        for (var i = 0; i < voices.length; i++) {
          if (String(voices[i].lang || '').toLowerCase() === prefs[p]) return voices[i];
        }
      }
      for (var j = 0; j < voices.length; j++) {
        if (/^es\b/i.test(String(voices[j].lang || ''))) return voices[j];
      }
    } catch (e) {}
    return null;
  }

  function scheduleAdvance(video, scene) {
    clearTimer();
    stopSpeech();
    if (!state.playing) return;
    // En escenas de pregunta pausamos automáticamente para que el alumno responda
    if (scene.type === 'quiz') {
      state.resumeAfterQuiz = true;
      state.playing = false;
      syncBodyClasses();
      var btn = document.getElementById('jv-play-btn');
      if (btn) btn.textContent = '▶ Reproducir';
      return;
    }
    var spokenText = (scene.type === 'trace' && Array.isArray(scene.steps) && scene.steps[state.traceIdx] && scene.steps[state.traceIdx].note)
      ? scene.steps[state.traceIdx].note
      : (scene.sub || '');
    var ms = Math.max(4000, Math.round(((scene.duration || 15) * 1000) / state.rate));
    var baseFallback = scene.type === 'trace' ? Math.max(3000, Math.round(4500 / state.rate)) : ms;
    var fallbackMs = state.voice
      ? Math.max(baseFallback, Math.round((spokenText.length * 95) / state.rate) + 3500)
      : baseFallback;
    var advanced = false;
    function advance() {
      if (advanced || !state.playing) return;
      advanced = true;
      clearTimer();
      if (scene.type === 'trace' && Array.isArray(scene.steps) && state.traceIdx < scene.steps.length - 1) {
        state.traceIdx++;
        paintPlayer();
        scheduleAdvance(video, scene);
        return;
      }
      if (state.sceneIdx < video.scenes.length - 1) {
        state.sceneIdx++;
        state.traceIdx = 0;
        if (state.sceneIdx === video.scenes.length - 1) markSeen(state.lessonId, video.key);
        paintPlayer();
        scheduleAdvance(video, video.scenes[state.sceneIdx]);
      } else {
        markSeen(state.lessonId, video.key);
        pause();
        paintPlayer();
      }
    }

    if (state.voice && spokenText && typeof window !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined' && window.speechSynthesis) {
      try {
        var u = new SpeechSynthesisUtterance(spokenText);
        u.lang = 'es-AR';
        u.rate = state.rate;
        var v = pickSpanishVoice();
        if (v) u.voice = v;
        u.onend = function () { setTimeout(advance, 450); };
        u.onerror = function () {};
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
    // Respaldo obligatorio: si speechSynthesis no dispara onend (headless/sin voces), avanza solo
    state.timer = setTimeout(advance, fallbackMs);
  }

  function select(key) {
    pause();
    state.resumeAfterQuiz = false;
    state.activeKey = key;
    state.sceneIdx = 0;
    state.traceIdx = 0;
    state.darkOverride = null;
    paintPlayer();
  }

  function goScene(idx) {
    var video = activeVideo();
    if (!video) return;
    clearTimer();
    stopSpeech();
    state.sceneIdx = Math.max(0, Math.min(idx, video.scenes.length - 1));
    state.traceIdx = 0;
    if (state.sceneIdx === video.scenes.length - 1) markSeen(state.lessonId, video.key);
    paintPlayer();
    if (state.playing) scheduleAdvance(video, video.scenes[state.sceneIdx]);
  }

  function prevScene() { goScene(state.sceneIdx - 1); }
  function nextScene() { goScene(state.sceneIdx + 1); }

  function continueFromQuiz() {
    var video = activeVideo();
    if (!video) return;
    var resume = !!state.resumeAfterQuiz;
    state.resumeAfterQuiz = false;
    if (state.sceneIdx < video.scenes.length - 1) {
      state.sceneIdx++;
      state.traceIdx = 0;
      if (state.sceneIdx === video.scenes.length - 1) markSeen(state.lessonId, video.key);
    }
    if (resume) state.playing = true;
    syncBodyClasses();
    paintPlayer();
    if (state.playing) scheduleAdvance(video, video.scenes[state.sceneIdx]);
  }

  function togglePlay() {
    var video = activeVideo();
    if (!video) return;
    if (state.playing) {
      pause();
      return;
    }
    if (state.sceneIdx >= video.scenes.length - 1) {
      state.sceneIdx = 0;
      state.traceIdx = 0;
    } else {
      var curScene = video.scenes[state.sceneIdx];
      var qKey = state.lessonId + ':' + video.key + ':' + state.sceneIdx;
      if (curScene && curScene.type === 'quiz' && state.answered[qKey] !== undefined) {
        state.sceneIdx++;
        state.traceIdx = 0;
        if (state.sceneIdx === video.scenes.length - 1) markSeen(state.lessonId, video.key);
      }
    }
    state.resumeAfterQuiz = false;
    state.playing = true;
    syncBodyClasses();
    paintPlayer();
    scheduleAdvance(video, video.scenes[state.sceneIdx]);
  }

  function toggleVoice() {
    state.voice = !state.voice;
    if (!state.voice) stopSpeech();
    paintPlayer();
    if (state.playing) {
      var v = activeVideo();
      if (v) scheduleAdvance(v, v.scenes[state.sceneIdx]);
    }
  }

  function toggleSubs() {
    state.subs = !state.subs;
    paintPlayer();
  }

  function toggleTheme() {
    var video = activeVideo();
    var currentDark = state.darkOverride !== null ? state.darkOverride : (video && video.theme === 'studio');
    state.darkOverride = !currentDark;
    paintPlayer();
  }

  function toggleExpand() {
    if (state.expanded) {
      exitImmersive();
    } else {
      state.expanded = true;
      syncBodyClasses();
    }
    paintPlayer();
  }

  function toggleRotate() {
    if (state.rotated) {
      exitImmersive();
    } else {
      state.rotated = true;
      state.expanded = true;
      syncBodyClasses();
      tryLockLandscape();
    }
    paintPlayer();
  }

  function cycleRate() {
    var rates = [0.85, 1, 1.2, 1.4];
    var i = rates.indexOf(state.rate);
    state.rate = rates[(i + 1) % rates.length];
    paintPlayer();
    if (state.playing) {
      var v = activeVideo();
      if (v) scheduleAdvance(v, v.scenes[state.sceneIdx]);
    }
  }

  // ── Acciones interactivas dentro del video ────────────────────────────
  function traceStep(delta) {
    var video = activeVideo();
    if (!video) return;
    var scene = video.scenes[state.sceneIdx];
    if (!scene || !scene.steps) return;
    state.traceIdx = Math.max(0, Math.min(state.traceIdx + delta, scene.steps.length - 1));
    paintPlayer();
  }

  function answerQuiz(optIdx) {
    var video = activeVideo();
    if (!video) return;
    var qKey = state.lessonId + ':' + video.key + ':' + state.sceneIdx;
    // Después de ver la corrección, la respuesta queda fija
    if (state.answered[qKey] !== undefined) return;
    state.answered[qKey] = optIdx;
    paintPlayer();
  }

  function subeAction(delta) {
    var w = state.widgets.sube;
    if (delta < 0 && w.saldo + delta < 0) {
      w.log = 'Saldo insuficiente ($' + w.saldo.toFixed(2) + '). Cargá antes de viajar.';
    } else {
      w.saldo = Math.round((w.saldo + delta) * 100) / 100;
      w.log = (delta < 0 ? 'saldo = saldo - 750;  → ' : 'saldo = saldo + 1000; → ') + '$' + w.saldo.toFixed(2);
    }
    var val = document.getElementById('jv-sube-val');
    var log = document.getElementById('jv-sube-log');
    if (val) val.textContent = '$' + w.saldo.toFixed(2);
    if (log) log.textContent = w.log;
  }

  function subeReset() {
    state.widgets.sube = { saldo: 2000, log: 'Saldo reiniciado: $2000.00' };
    var val = document.getElementById('jv-sube-val');
    var log = document.getElementById('jv-sube-log');
    if (val) val.textContent = '$2000.00';
    if (log) log.textContent = state.widgets.sube.log;
  }

  function kioscoChange(field, delta) {
    var k = state.widgets.kiosco;
    if (field === 'qty') k.qty = Math.max(1, Math.min(99, k.qty + delta));
    if (field === 'price') k.price = Math.max(50, Math.min(5000, k.price + delta));
    paintPlayer();
  }

  function strSet(val) {
    state.widgets.stringlab.raw = val;
  }

  function strOp(op) {
    var s = state.widgets.stringlab;
    if (op === 'reset') {
      s.raw = '  Java Tutorial  ';
      s.label = 'Original (sin cambios)';
      s.out = '"' + s.raw + '"';
      var inp = typeof document !== 'undefined' ? document.getElementById('jv-str-in') : null;
      if (inp) inp.value = s.raw;
    } else if (op === 'trim') { s.label = 's.trim()'; s.out = '"' + s.raw.trim() + '"'; }
    else if (op === 'upper') { s.label = 's.toUpperCase()'; s.out = '"' + s.raw.toUpperCase() + '"'; }
    else if (op === 'lower') { s.label = 's.toLowerCase()'; s.out = '"' + s.raw.toLowerCase() + '"'; }
    else if (op === 'len') { s.label = 's.length()'; s.out = String(s.raw.length) + ' caracteres'; }
    else if (op === 'chain') { s.label = 's.trim().toUpperCase()'; s.out = '"' + s.raw.trim().toUpperCase() + '"'; }
    var con = typeof document !== 'undefined' ? document.getElementById('jv-str-console') : null;
    if (con) {
      con.innerHTML = '<strong>' + esc(s.label) + ':</strong> ' + esc(String(s.out));
    } else {
      paintPlayer();
    }
  }

  function mathSet(val) {
    var v = parseFloat(val);
    if (isNaN(v)) v = 0;
    state.widgets.mathconv.val = v;
    if (typeof document !== 'undefined') {
      var elV = document.getElementById('jv-math-val');
      var elT = document.getElementById('jv-math-trunc');
      var elR = document.getElementById('jv-math-round');
      var elS = document.getElementById('jv-math-sqrt');
      if (elV && elT && elR && elS) {
        elV.textContent = v.toFixed(1);
        elT.textContent = String(Math.trunc(v));
        elR.textContent = String(Math.round(v));
        elS.textContent = Math.sqrt(Math.max(0, v)).toFixed(2);
        return;
      }
    }
    paintPlayer();
  }

  function runSandbox() {
    var ed = document.getElementById('jv-sb-editor');
    var out = document.getElementById('jv-sb-out');
    if (!ed || !out) return;
    out.hidden = false;
    if (typeof JavaRun === 'undefined' || !JavaRun.run) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'JavaRun no está disponible en esta vista.';
      return;
    }
    var res = JavaRun.run(ed.value, {});
    if (!res) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'No se pudo ejecutar este fragmento.';
    } else if (res.compile) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'Error de compilación' + (res.line ? ' (línea ' + res.line + ')' : '') + ': ' + res.compile;
    } else if (res.unsupported) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'No soportado en el navegador: ' + res.unsupported;
    } else if (res.noMain) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'Falta el método main: public static void main(String[] args).';
    } else if (res.limit) {
      out.className = 'jv-sb-out bad';
      out.textContent = String(res.limit);
    } else if (res.exception) {
      out.className = 'jv-sb-out bad';
      out.textContent = 'Exception in thread "main" ' + res.exception;
    } else {
      out.className = 'jv-sb-out ok';
      out.textContent = (res.output != null && String(res.output).trim() !== '') ? String(res.output) : '(sin salida en consola)';
    }
  }

  function resetSandbox() {
    var video = activeVideo();
    if (!video) return;
    var scene = video.scenes[state.sceneIdx];
    var ed = document.getElementById('jv-sb-editor');
    var out = document.getElementById('jv-sb-out');
    if (ed && scene) ed.value = scene.starter || '';
    if (out) { out.hidden = true; out.textContent = ''; }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && (state.expanded || state.rotated)) {
        exitImmersive();
        paintPlayer();
      }
    });
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    var onOrientResize = function () {
      if (!state.rotated) return;
      var p = document.getElementById('jv-player');
      if (p) p.classList.toggle('rotated-css', needsCssRotate());
    };
    window.addEventListener('resize', onOrientResize);
    window.addEventListener('orientationchange', onOrientResize);
  }

  return {
    forLesson: forLesson,
    buildTab: buildTab,
    quickStrip: quickStrip,
    openFromOutside: openFromOutside,
    select: select,
    goScene: goScene,
    prevScene: prevScene,
    nextScene: nextScene,
    continueFromQuiz: continueFromQuiz,
    togglePlay: togglePlay,
    toggleVoice: toggleVoice,
    toggleSubs: toggleSubs,
    toggleTheme: toggleTheme,
    toggleExpand: toggleExpand,
    toggleRotate: toggleRotate,
    cycleRate: cycleRate,
    pause: pause,
    stop: stop,
    traceStep: traceStep,
    answerQuiz: answerQuiz,
    subeAction: subeAction,
    subeReset: subeReset,
    kioscoChange: kioscoChange,
    strSet: strSet,
    strOp: strOp,
    mathSet: mathSet,
    runSandbox: runSandbox,
    resetSandbox: resetSandbox,
    seenCount: seenCount
  };
})();
