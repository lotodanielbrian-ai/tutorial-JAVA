// Java INPRO — 18 videos en código artesanales para Súper Básico (L1–L6: 3 por tema).
// Estética inspirada en el video de ejemplo del curso: papel cálido (#FFF9F0),
// frascos/tarjetas SVG, consola javac, subtítulos rioplatenses y "Probá vos" clicables.
var VIDEOS_CURATED = (function () {
  function svgJars() {
    return '<div class="jv-jars-wrap">' +
      '<div class="jv-jars-left">' +
        '<svg class="jv-svg" viewBox="0 0 380 185" role="img" aria-label="Tres frascos rotulados: Sal, Azúcar y Harina">' +
          '<g transform="translate(15,20)">' +
            '<rect x="18" y="0" width="64" height="16" rx="4" fill="#7c4f2b"/>' +
            '<rect x="8" y="16" width="84" height="118" rx="16" fill="#eef6fb" stroke="#7a8fa6" stroke-width="3"/>' +
            '<rect x="12" y="76" width="76" height="54" rx="10" fill="#ffffff"/>' +
            '<rect x="20" y="54" width="60" height="32" rx="6" fill="#ffffff" stroke="#d5dde5" stroke-width="2"/>' +
            '<text x="50" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#1f2937">Sal</text>' +
          '</g>' +
          '<g transform="translate(140,20)">' +
            '<rect x="18" y="0" width="64" height="16" rx="4" fill="#7c4f2b"/>' +
            '<rect x="8" y="16" width="84" height="118" rx="16" fill="#eef6fb" stroke="#7a8fa6" stroke-width="3"/>' +
            '<rect x="12" y="68" width="76" height="62" rx="10" fill="#fef3c7"/>' +
            '<rect x="16" y="54" width="68" height="32" rx="6" fill="#ffffff" stroke="#d5dde5" stroke-width="2"/>' +
            '<text x="50" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#1f2937">Azúcar</text>' +
          '</g>' +
          '<g transform="translate(265,20)">' +
            '<rect x="18" y="0" width="64" height="16" rx="4" fill="#7c4f2b"/>' +
            '<rect x="8" y="16" width="84" height="118" rx="16" fill="#eef6fb" stroke="#7a8fa6" stroke-width="3"/>' +
            '<rect x="12" y="60" width="76" height="70" rx="10" fill="#f5e6cf"/>' +
            '<rect x="16" y="54" width="68" height="32" rx="6" fill="#ffffff" stroke="#d5dde5" stroke-width="2"/>' +
            '<text x="50" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#1f2937">Harina</text>' +
          '</g>' +
          '<text x="190" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">El contenido cambia. La etiqueta (el tipo), no.</text>' +
        '</svg>' +
      '</div>' +
      '<div class="jv-nope-box">' +
        '<div class="jv-nope-title">Lo que no va</div>' +
        '<div class="jv-nope-grid">' +
          '<div class="jv-nope-item">' +
            '<svg viewBox="0 0 110 105" class="jv-svg-sm" role="img" aria-label="Bolsa de papel con agua no va">' +
              '<polygon points="24,18 86,18 96,82 14,82" fill="#d2b48c"/>' +
              '<text x="55" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#5c4028">papel</text>' +
              '<circle cx="88" cy="24" r="12" fill="#dc2626"/>' +
              '<text x="88" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">X</text>' +
              '<text x="55" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">agua</text>' +
            '</svg>' +
          '</div>' +
          '<div class="jv-nope-item">' +
            '<svg viewBox="0 0 110 105" class="jv-svg-sm" role="img" aria-label="Botella de aceite con azúcar no va">' +
              '<rect x="42" y="12" width="26" height="12" rx="3" fill="#b45309"/>' +
              '<rect x="26" y="24" width="58" height="58" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>' +
              '<text x="55" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">aceite</text>' +
              '<circle cx="88" cy="24" r="12" fill="#dc2626"/>' +
              '<text x="88" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">X</text>' +
              '<text x="55" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">+ azúcar</text>' +
            '</svg>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  return {
    // ── LECCIÓN 1: Tu primer programa Java ───────────────────────────────
    1: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'El cartel de la panadería',
        subtitle: 'Qué son JVM, JDK, JRE e IDE, y por qué Java necesita class, main y punto y coma.',
        durationSec: 155,
        scenes: [
          {
            type: 'visual',
            kicker: 'Para arrancar sin miedo',
            title: 'Dar órdenes claras',
            duration: 15,
            sub: 'Pensá en el cartel de una panadería al abrir: si escribís un mensaje claro y lo colgás en la vidriera a la hora correcta, todos lo leen. Programar es darle órdenes exactas a la compu.',
            html: '<div class="jv-cards-3">' +
              '<div class="jv-pcard"><div class="jv-ico">1️⃣</div><strong>La vidriera</strong><span class="jv-chip">class Main</span><p>Es la caja donde vive tu programa.</p></div>' +
              '<div class="jv-pcard hi-orange"><div class="jv-ico">2️⃣</div><strong>La apertura</strong><span class="jv-chip">main(...)</span><p>Java siempre entra por esta puerta.</p></div>' +
              '<div class="jv-pcard hi-green"><div class="jv-ico">3️⃣</div><strong>El cartel</strong><span class="jv-chip">println</span><p>Muestra tu mensaje en pantalla.</p></div>' +
            '</div>'
          },
          {
            type: 'tips',
            kicker: 'Diccionario desde el día 1',
            title: 'Siglas que vas a ver desde hoy (sin miedo)',
            duration: 22,
            sub: 'Si ves siglas como JVM, JRE, JDK o IDE, no son magia: son cajas una adentro de la otra y herramientas para escribir y correr Java.',
            items: [
              { tag: 'JVM', text: 'Java Virtual Machine (Máquina Virtual): el motor que ejecuta tu programa (.class) en Windows, Mac o Linux.' },
              { tag: 'JRE', text: 'Java Runtime Environment: lo mínimo para EJECUTAR Java (trae la JVM + librerías estándar).' },
              { tag: 'JDK', text: 'Java Development Kit: la caja completa para PROGRAMAR (trae el JRE + el compilador javac).' },
              { tag: 'IDE', text: 'Entorno de Desarrollo Integrado (IntelliJ, Eclipse, VS Code): donde escribís, probás y depurás código.' },
              { tag: 'POO', text: 'Programación Orientada a Objetos: organizar programas usando clases (moldes) y objetos.' },
              { tag: 'LTS', text: 'Long-Term Support: versiones estables con años de soporte, como Java 17 y Java 21.' }
            ],
            hoy: 'Para aprender e instalar en tu PC siempre bajás un JDK LTS (17 o 21). El JRE y la JVM ya vienen adentro.'
          },
          {
            type: 'visual',
            kicker: 'Anatomía en 10 segundos',
            title: 'Las 5 piezas de tu primer programa',
            duration: 18,
            sub: 'No tenés que memorizar palabritas raras hoy: solo recordá que la clase envuelve todo, main marca dónde empieza, y cada orden termina con punto y coma.',
            html: '<div class="jv-anatomy">' +
              '<div class="jv-term"><code>public class Main {</code><span>Nombre de la caja (igual que el archivo Main.java)</span></div>' +
              '<div class="jv-term"><code>public static void main(String[] args) {</code><span>Punto de arranque obligatorio</span></div>' +
              '<div class="jv-term hi"><code>System.out.println("¡Hola!");</code><span>Orden que imprime texto y baja de línea</span></div>' +
              '<div class="jv-term"><code>;</code><span>Punto final de cada instrucción</span></div>' +
              '<div class="jv-term"><code>}  }</code><span>Cierran main y cierran la clase</span></div>' +
            '</div>'
          },
          {
            type: 'compare',
            kicker: 'El error más común el día 1',
            title: 'Mayúsculas y punto y coma importan',
            duration: 16,
            sub: 'Para Java, system con minúscula no existe y olvidar el punto y coma lo deja sin saber dónde termina la frase. Tranquilo: el compilador te marca la línea.',
            left: {
              title: 'No compila',
              badge: 'ERROR javac',
              bad: true,
              code: 'system.out.println("Hola")\n// 1) s minúscula\n// 2) falta ;',
              text: 'error: package system does not exist · error: ";" expected'
            },
            right: {
              title: 'Compila perfecto',
              badge: 'OK',
              good: true,
              code: 'System.out.println("Hola");\n// S mayúscula y ; al final',
              text: 'Imprime: Hola'
            }
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 1 de 3',
            title: '¿Por dónde empieza a correr un programa Java?',
            duration: 20,
            sub: 'Pensalo un segundo: aunque tengas varias líneas escritas, Java busca siempre una puerta exacta para arrancar.',
            prompt: 'Elegí la opción correcta:',
            options: ['Por el método main', 'Por la última línea del archivo', 'Por cualquier comentario //', 'Por el primer System.out'],
            answer: 0,
            explain: 'Exacto: la JVM (Java Virtual Machine) busca siempre public static void main(String[] args) para ejecutar tu primera orden.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 2 de 3',
            title: '¿Qué le falta a esta orden?',
            duration: 20,
            sub: 'Mirala bien: System.out.println("Buen día") — ¿qué se escapó al final?',
            prompt: 'System.out.println("Buen día")',
            options: ['Un punto y coma ; al final', 'Un signo = al principio', 'Comillas simples alrededor', 'La palabra int delante'],
            answer: 0,
            explain: '¡Bien! Toda instrucción simple en Java termina con punto y coma (;).'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 3 de 3',
            title: '¿Cuál es la diferencia entre JDK y JVM?',
            duration: 18,
            sub: 'Acordate de las cajas: una trae las herramientas para programar y la otra es el motor que ejecuta.',
            prompt: 'Elegí la opción correcta:',
            options: ['JDK es el kit para programar y JVM es el motor que ejecuta', 'Son exactamente lo mismo', 'JVM sirve para escribir texto y JDK es un idioma', 'JDK solo funciona en celulares'],
            answer: 0,
            explain: '¡Excelente! JDK (Java Development Kit) incluye el compilador javac y también al JRE con la JVM (Java Virtual Machine) adentro.'
          },
          {
            type: 'summary',
            kicker: 'Resumen',
            title: 'Ya sabés leer tu primer programa',
            duration: 14,
            sub: 'Class envuelve, main arranca, println muestra y punto y coma cierra cada orden. Ahora pasá al video técnico para ejecutarlo en vivo.',
            formula: 'class Main → main(...) → System.out.println("texto");',
            cards: [
              { top: 'CAJA', main: 'class', foot: 'envuelve el código' },
              { top: 'INICIO', main: 'main', foot: 'primera puerta' },
              { top: 'SALIDA', main: 'println', foot: 'escribe y baja' },
              { top: 'CIERRE', main: ';', foot: 'fin de la orden' }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'println vs print paso a paso',
        subtitle: 'Traza línea por línea en consola, diagrama JDK/JRE/JVM y sandbox en JavaRun.',
        durationSec: 128,
        scenes: [
          {
            type: 'trace',
            kicker: 'Ejecución en vivo',
            title: 'Cómo recorre Java cada línea',
            duration: 22,
            sub: 'Seguí el resaltado: print deja el cursor en la misma línea, mientras println imprime y presiona Enter al final.',
            code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.print("Hola, ");\n    System.out.println("Java!");\n    System.out.println("Línea 2");\n  }\n}',
            steps: [
              { line: 2, note: 'La JVM (Java Virtual Machine, el motor de Java) entra por main y prepara la consola vacía.', mem: { cursor: 'fila 1, col 1' }, out: '' },
              { line: 3, note: 'print escribe "Hola, " pero NO baja de línea.', mem: { cursor: 'fila 1, col 7' }, out: 'Hola, ' },
              { line: 4, note: 'println agrega "Java!" al lado y recién ahí baja.', mem: { cursor: 'fila 2, col 1' }, out: 'Hola, Java!\n' },
              { line: 5, note: 'println escribe "Línea 2" en la nueva fila.', mem: { cursor: 'fila 3, col 1' }, out: 'Hola, Java!\nLínea 2\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Probalo acá mismo',
            title: 'Editá y ejecutá con JavaRun',
            duration: 25,
            sub: 'Cambiá el mensaje o agregá una tercera línea con System.out.println y apretá Ejecutar para ver la consola real.',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("¡Hola, Java!");\n    System.out.println("Mi primera consola en vivo");\n  }\n}',
            hint: 'Probá cambiar println por print en la primera línea y mirá qué pasa con el salto.'
          },
          {
            type: 'figure',
            kicker: 'Qué pasa por detrás',
            title: 'De tu código a la pantalla',
            duration: 16,
            sub: 'Vos escribís Main.java; javac lo traduce a Main.class (bytecode) y la JVM (Java Virtual Machine) lo corre en Windows, Linux o Mac sin reescribir nada.',
            figId: 'programa',
            points: ['Main.java: texto que entendés vos.', 'Main.class: bytecode portátil.', 'JVM (Máquina Virtual): motor que ejecuta en cada sistema operativo.']
          },
          {
            type: 'figure',
            kicker: 'Las 3 siglas base',
            title: 'JDK, JRE y JVM: una caja dentro de otra',
            duration: 18,
            sub: 'El JDK (Java Development Kit) es la caja grande para programar y trae el compilador javac. Adentro viene el JRE (entorno para ejecutar), y adentro del JRE vive la JVM (el motor que corre el bytecode).',
            figId: 'jdk',
            points: ['JDK: programar (incluye javac + JRE).', 'JRE: ejecutar (incluye bibliotecas + JVM).', 'JVM: motor que ejecuta tu .class.']
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Técnico',
            title: '¿Cuántas líneas salen en pantalla?',
            duration: 18,
            sub: 'Ojo: hay un print seguido de un println.',
            prompt: 'System.out.print("A"); System.out.println("B"); System.out.println("C");',
            options: ['2 líneas: AB y C', '3 líneas: A, B y C', '1 línea: ABC', 'Error de compilación'],
            answer: 0,
            explain: 'Correcto: print("A") no baja de línea, así que "B" se pega al lado (AB) y recién después baja para imprimir C.'
          },
          {
            type: 'summary',
            kicker: 'Cierre técnico',
            title: 'Dominás la salida por consola',
            duration: 12,
            sub: 'Ya diferenciás print de println y entendés cómo compila Java. En el tercer video vemos atajos y versiones modernas.',
            formula: 'print("sigue") · println("baja") · \\n (salto manual)',
            cards: [
              { top: 'MISMA LÍNEA', main: 'print', foot: 'sin Enter' },
              { top: 'NUEVA LÍNEA', main: 'println', foot: 'con Enter' },
              { top: 'COMPILADOR', main: 'javac', foot: '.java → .class' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'Dónde vive Java, siglas, atajos y versiones',
        subtitle: 'De Java 8 a Java 21/25, siglas clave en empresas y atajos psvm/sout.',
        durationSec: 120,
        scenes: [
          {
            type: 'figure',
            kicker: 'Panorama real',
            title: 'Dónde trabaja Java todos los días',
            duration: 16,
            sub: 'No estás aprendiendo un lenguaje de juguete: Java mueve bancos, comercio electrónico, apps Android, Minecraft y sistemas de datos gigantes.',
            figId: 'usos',
            points: ['Bancos y fintechs confían en su estabilidad.', 'Backend Spring Boot es uno de los perfiles más buscados.', 'Un solo aprendizaje te abre web, móvil (Kotlin/Android) y datos.']
          },
          {
            type: 'tips',
            kicker: 'Vocabulario laboral',
            title: 'Diccionario exprés de siglas en empresas',
            duration: 20,
            sub: 'Estas siglas aparecen en entrevistas, ofertas laborales y documentación todos los días. Guardalas como referencia rápida.',
            items: [
              { tag: 'LTS', text: 'Long-Term Support: versiones estables con años de parches (Java 17 y Java 21).' },
              { tag: 'IDE', text: 'Integrated Development Environment: editor completo como IntelliJ IDEA, Eclipse o VS Code.' },
              { tag: 'POO', text: 'Programación Orientada a Objetos (en inglés OOP): modelar código con clases y objetos.' },
              { tag: 'CLI', text: 'Command-Line Interface: la consola de texto donde ejecutás comandos y ves resultados.' },
              { tag: 'API', text: 'Application Programming Interface: puente con reglas para que dos programas intercambien datos.' },
              { tag: 'HTTP / JSON / SQL', text: 'HTTP lleva pedidos web, JSON transporta datos en texto y SQL consulta bases de datos.' }
            ],
            hoy: 'Las empresas combinan Java 17/21 LTS + un IDE moderno + APIs HTTP/JSON conectadas a bases SQL.'
          },
          {
            type: 'compare',
            kicker: 'Evolución de versiones',
            title: 'Tu primer Hola Mundo antes vs hoy',
            duration: 18,
            sub: 'En proyectos profesionales sigue dominando public static void main (Java 17 y 21 LTS), pero Java moderno permite pruebas más cortas.',
            left: {
              title: 'Java 8 – 17 LTS (clásico)',
              badge: 'Producción / Entrevistas',
              code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hola");\n  }\n}',
              text: 'Obligatorio conocerlo: es lo que vas a ver en el 95% de los equipos.'
            },
            right: {
              title: 'Java 21+ / 25 (compacto)',
              badge: 'Moderno',
              good: true,
              code: 'void main() {\n  IO.println("Hola");\n}',
              text: 'Ideal para aprender rápido y scripts (y java Main.java sin javac previo desde Java 11).'
            }
          },
          {
            type: 'tips',
            kicker: 'Ahorrá pasos desde el día 1',
            title: 'Atajos que usan los seniors',
            duration: 16,
            sub: 'Nadie tipea public static void main letra por letra: usá plantillas del IDE y acostumbrate a formatear tu código.',
            items: [
              { tag: 'psvm + Tab', text: 'Genera el método main completo al instante en IntelliJ.' },
              { tag: 'sout + Tab', text: 'Genera System.out.println() sin errores de tipeo.' },
              { tag: 'java Main.java', text: 'Desde Java 11 ejecuta un archivo único directo sin compilar aparte.' },
              { tag: 'Ctrl + Alt + L', text: 'Acomoda llaves y sangría automáticamente.' }
            ],
            hoy: 'Hoy se trabaja con Java 17 o 21 LTS, IntelliJ IDEA o VS Code, y ejecución automática con Maven/Gradle.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Criterio',
            title: '¿Para qué sirve escribir psvm + Tab en IntelliJ?',
            duration: 16,
            sub: 'Pensá en el atajo que te ahorra tipear toda la firma del arranque.',
            prompt: 'Elegí la respuesta correcta:',
            options: ['Genera public static void main(String[] args)', 'Borra los errores de consola', 'Crea un archivo PDF', 'Sube el código a GitHub'],
            answer: 0,
            explain: '¡Exacto! psvm viene de Public Static Void Main y ahorra tiempo y errores de mayúsculas.'
          },
          {
            type: 'summary',
            kicker: 'Listo para el siguiente tema',
            title: 'Ahora a guardar datos en Variables',
            duration: 12,
            sub: 'Ya sabés qué es Java, cómo compila y qué atajos usar. Seguí con el Ejercicio de la lección 1 o pasá a Variables.',
            cards: [
              { top: 'VERSIONES HOY', main: '17 / 21 LTS', foot: 'estándar laboral' },
              { top: 'ATAJO #1', main: 'psvm', foot: 'crea main()' },
              { top: 'ATAJO #2', main: 'sout', foot: 'crea println()' }
            ],
            nextLabel: 'Ir al ejercicio →'
          }
        ]
      }
    ],

    // ── LECCIÓN 2: Variables y tipos de datos (mejorado desde video ejemplo) ──
    2: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'Frascos con etiqueta y la SUBE',
        subtitle: 'Lista del súper, los 5 tipos esenciales, tarjeta SUBE interactiva y camelCase.',
        durationSec: 170,
        scenes: [
          {
            type: 'visual',
            kicker: 'Una lista de compras',
            title: '¿Qué anotás con números y qué con palabras?',
            duration: 16,
            sub: 'Arranquemos con una pregunta. Si tenés una lista de compras, los productos son texto (String), la cantidad son números enteros (int) y el precio lleva decimales (double).',
            html: '<div class="jv-grocery">' +
              '<div class="jv-paper-list">' +
                '<div class="jv-pl-title">Lista del súper</div>' +
                '<div class="jv-pl-row head"><span>Producto</span><span>Cant.</span><span>Precio</span></div>' +
                '<div class="jv-pl-row"><span class="hl-g">Leche</span><span class="hl-o">2</span><span class="hl-b">$ 1500,50</span></div>' +
                '<div class="jv-pl-row"><span class="hl-g">Pan</span><span class="hl-o">1</span><span class="hl-b">$ 2300,00</span></div>' +
                '<div class="jv-pl-row"><span class="hl-g">Yerba</span><span class="hl-o">3</span><span class="hl-b">$ 4250,75</span></div>' +
              '</div>' +
              '<div class="jv-type-legend">' +
                '<div class="jv-leg o"><div><small>CANTIDAD</small><strong>Número entero</strong><span>2, 3, 4... nunca 2 y media</span></div><span class="jv-pill">int</span></div>' +
                '<div class="jv-leg b"><div><small>PRECIO</small><strong>Número con decimales</strong><span>en código: 1500.50 (con punto)</span></div><span class="jv-pill">double</span></div>' +
                '<div class="jv-leg g"><div><small>PRODUCTO</small><strong>Texto</strong><span>leche, pan, yerba</span></div><span class="jv-pill">String</span></div>' +
              '</div>' +
            '</div>'
          },
          {
            type: 'visual',
            kicker: 'Analogía clave',
            title: 'Frascos con etiqueta',
            duration: 18,
            sub: 'El contenido cambia, la etiqueta no. Y hay cosas que no van: no ponés agua en una bolsa de papel, ni azúcar en la botella del aceite.',
            html: svgJars()
          },
          {
            type: 'visual',
            kicker: 'Tu caja de herramientas',
            title: 'Los cinco tipos que más vas a usar',
            duration: 22,
            sub: 'int para enteros, double para decimales con punto, boolean para sí o no, String con comillas dobles para texto y char con comillas simples para un solo carácter.',
            html: '<div class="jv-five-grid">' +
              '<div class="jv-five o"><span class="jv-pill">int</span><strong>Enteros</strong><ul><li>tu edad</li><li>cantidad de hijos</li><li>goles</li></ul><div class="jv-val-box">25</div><small>sin decimales</small></div>' +
              '<div class="jv-five b"><span class="jv-pill">double</span><strong>Decimales</strong><ul><li>precio café</li><li>tu altura</li><li>saldo SUBE</li></ul><div class="jv-val-box">19.99</div><small>con punto, no coma</small></div>' +
              '<div class="jv-five g"><span class="jv-pill">boolean</span><strong>Sí o no</strong><ul><li>¿tiene licencia?</li><li>¿luz prendida?</li><li>¿cuenta activa?</li></ul><div class="jv-val-box">true</div><small>true / false</small></div>' +
              '<div class="jv-five p"><span class="jv-pill">String</span><strong>Texto</strong><ul><li>tu nombre</li><li>una calle</li><li>un mensaje</li></ul><div class="jv-val-box">"Ana"</div><small>comillas dobles</small></div>' +
              '<div class="jv-five pk"><span class="jv-pill">char</span><strong>Un carácter</strong><ul><li>letra DNI</li><li>tu inicial</li><li>nota A, B, C</li></ul><div class="jv-val-box">\'A\'</div><small>comillas simples</small></div>' +
            '</div>'
          },
          {
            type: 'widget',
            kicker: 'Probalo en vivo · El valor puede cambiar',
            title: 'variable = varía (Tarjeta SUBE)',
            duration: 24,
            sub: 'Pensá en la SUBE. Tenés dos mil pesos, pagás el colectivo y el saldo baja. La caja es la misma; el valor cambia. Tocá los botones para probarlo.',
            widgetId: 'sube',
            intro: 'La caja double saldo sigue siendo la misma; solo cambia lo que guarda adentro:'
          },
          {
            type: 'visual',
            kicker: 'Candado de seguridad',
            title: 'Constantes: datos que no cambian',
            duration: 16,
            sub: 'Para datos fijos como tu fecha de nacimiento o un tope de intentos, agregás final y esa caja queda cerrada con candado. Si intentás cambiarla, Java no te deja.',
            html: '<div class="jv-const-grid">' +
              '<div class="jv-dni"><small>DOCUMENTO</small><strong>Ana López</strong><div class="jv-dni-row">Fecha de nacimiento<br><span>14/03/2001</span></div><em>Nunca cambia</em></div>' +
              '<div class="jv-const-box"><div class="jv-pill">final int</div><div class="jv-big-val">3 🔒</div><div class="jv-pill b">MAX_INTENTOS</div><small>Convención: MAYÚSCULAS_CON_GUIÓN</small></div>' +
            '</div>'
          },
          {
            type: 'visual',
            kicker: 'Código legible',
            title: 'Ponele un buen nombre (camelCase)',
            duration: 16,
            sub: 'Si el nombre tiene varias palabras, usá camelCase: la primera en minúscula y cada palabra nueva arranca con mayúscula, como nombreCompleto.',
            html: '<div class="jv-names-grid">' +
              '<div class="jv-name-checks">' +
                '<div class="jv-nc ok"><code>precioFinal</code> ✓</div>' +
                '<div class="jv-nc bad"><code>p</code> ✕</div>' +
                '<div class="jv-nc bad"><code>x</code> ✕</div>' +
                '<div class="jv-camel"><span>camelCase</span><code>nombre<b>C</b>ompleto</code></div>' +
              '</div>' +
              '<div class="jv-name-rules">' +
                '<div><strong>Reglas para el nombre</strong></div>' +
                '<div><code class="bad">Edad</code> → <code class="ok">edad</code> <small>empieza minúscula</small></div>' +
                '<div><code class="bad">precio final</code> → <code class="ok">precioFinal</code> <small>sin espacios</small></div>' +
                '<div><code class="bad">precio-final</code> → <code class="ok">precioFinal</code> <small>sin guiones</small></div>' +
                '<div><code class="bad">año</code> → <code class="ok">anio</code> <small>sin tildes ni ñ</small></div>' +
              '</div>' +
            '</div>'
          },
          {
            type: 'compare',
            kicker: 'Seguridad de tipos',
            title: 'Java es estricto con los tipos',
            duration: 15,
            sub: 'Si la caja es para números enteros, no podés meter texto: ni siquiera el número escrito en palabras como "veinticinco".',
            left: {
              title: 'No entra en int',
              badge: 'javac Main.java',
              bad: true,
              code: 'int edad = "veinticinco";',
              text: 'error: incompatible types: String cannot be converted to int'
            },
            right: {
              title: 'Tipo y valor coinciden',
              badge: 'OK',
              good: true,
              code: 'int edad = 25;\nString edadTexto = "veinticinco";',
              text: 'Cada dato va en su frasco correcto.'
            }
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 1 de 3',
            title: '¿Qué tipo elegirías para tu edad?',
            duration: 18,
            sub: 'Es un número entero, sin decimales.',
            prompt: 'int · double · boolean · char',
            options: ['int', 'double', 'boolean', 'char'],
            answer: 0,
            explain: 'int guarda números enteros sin decimales, como 25.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 2 de 3',
            title: '¿Y para la letra de tu documento?',
            duration: 18,
            sub: 'Pensá que es un solo carácter entre comillas simples.',
            prompt: 'Elegí el tipo adecuado:',
            options: ['char', 'int', 'double', 'boolean'],
            answer: 0,
            explain: 'char guarda un solo carácter, como \'A\' o \'F\'.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 3 de 3',
            title: '¿Cuál nombre sigue bien camelCase?',
            duration: 18,
            sub: 'Recordá: sin espacios, sin guiones, minúscula al inicio y mayúscula en cada palabra nueva.',
            prompt: 'Elegí la variable mejor nombrada:',
            options: ['saldoDisponible', 'Saldo disponible', 'saldo-disponible', 's'],
            answer: 0,
            explain: 'Perfecto: saldoDisponible se lee solo y cumple camelCase.'
          },
          {
            type: 'summary',
            kicker: 'Resumen',
            title: 'La fórmula de toda variable en Java',
            duration: 14,
            sub: 'int para enteros, double para decimales, boolean para sí o no, String para texto y char para un carácter.',
            formula: 'tipo nombre = valor;',
            cards: [
              { top: 'ENTEROS', main: 'int', foot: '25' },
              { top: 'DECIMALES', main: 'double', foot: '19.99' },
              { top: 'SÍ O NO', main: 'boolean', foot: 'true' },
              { top: 'TEXTO', main: 'String', foot: '"Ana"' },
              { top: '1 LETRA', main: 'char', foot: "'A'" }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Memoria en vivo: declarar y reasignar',
        subtitle: 'Seguí cómo cambian las cajas en memoria y probá JavaRun sin salir del video.',
        durationSec: 120,
        scenes: [
          {
            type: 'trace',
            kicker: 'Inspector de memoria',
            title: 'Declarar, leer y cambiar una variable',
            duration: 24,
            sub: 'Fijate cómo la primera vez ponés el tipo (int edad = 25), y al cambiarla ya no repetís el tipo (edad = 26).',
            code: 'public class Main {\n  public static void main(String[] args) {\n    String nombre = "Ana";\n    int edad = 25;\n    double saldo = 2000.0;\n    saldo = saldo - 750.0;\n    edad = 26;\n    System.out.println(nombre + " (" + edad + "): $" + saldo);\n  }\n}',
            steps: [
              { line: 3, note: 'Crea la caja String nombre con "Ana".', mem: { nombre: '"Ana"' }, out: '' },
              { line: 4, note: 'Crea la caja int edad con 25.', mem: { nombre: '"Ana"', edad: 25 }, out: '' },
              { line: 5, note: 'Crea double saldo con 2000.0 (con punto decimal).', mem: { nombre: '"Ana"', edad: 25, saldo: 2000.0 }, out: '' },
              { line: 6, note: 'Lee saldo (2000.0), resta 750.0 y pisa la misma caja.', mem: { nombre: '"Ana"', edad: 25, saldo: 1250.0 }, out: '' },
              { line: 7, note: 'Reasigna edad sin repetir "int".', mem: { nombre: '"Ana"', edad: 26, saldo: 1250.0 }, out: '' },
              { line: 8, note: 'Concatena los valores actuales e imprime.', mem: { nombre: '"Ana"', edad: 26, saldo: 1250.0 }, out: 'Ana (26): $1250.0\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Probalo en vivo',
            title: 'Jugá con los tipos y valores',
            duration: 25,
            sub: 'Cambiá el nombre, probá agregar boolean activo = true; o sacá el .0 a ver qué imprime JavaRun.',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    String nombre = "Mateo";\n    int edad = 22;\n    double altura = 1.78;\n    boolean estudia = true;\n    System.out.println(nombre + " · " + edad + " años · " + altura + "m · estudia=" + estudia);\n  }\n}',
            hint: 'Probá poner 1,78 con coma y ejecutá para leer el error real del compilador.'
          },
          {
            type: 'compare',
            kicker: 'Dos trampas clásicas',
            title: 'Comillas dobles vs simples · Punto vs coma',
            duration: 18,
            sub: 'En Java las comillas simples son solo para una letra (char) y los decimales en código van siempre con punto.',
            left: {
              title: 'Falla al compilar',
              badge: 'BUG',
              bad: true,
              code: 'double altura = 1,75;\nchar inicial = "A";\nString letra = \'A\';',
              text: 'La coma separa cosas y "A" es String, no char.'
            },
            right: {
              title: 'Correcto',
              badge: 'OK',
              good: true,
              code: 'double altura = 1.75;\nchar inicial = \'A\';\nString letra = "A";',
              text: 'Punto para decimal · simple para char · doble para String.'
            }
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Técnico',
            title: '¿Qué pasa si reasignás final int TOPE = 5; TOPE = 10;?',
            duration: 18,
            sub: 'Acordate del candado que pone la palabra final.',
            prompt: 'Elegí la respuesta correcta:',
            options: ['Error de compilación: no se puede reasignar una variable final', 'TOPE pasa a valer 10', 'Imprime 5 sin error', 'Imprime 15'],
            answer: 0,
            explain: 'Exacto: final bloquea la reasignación y Java te avisa antes de ejecutar.'
          },
          {
            type: 'summary',
            kicker: 'Cierre técnico',
            title: 'Memoria dominada',
            duration: 12,
            sub: 'Declarar crea la caja con tipo; reasignar cambia su valor sin repetir el tipo; final la cierra con candado.',
            formula: 'int x = 5;   // crear\nx = 8;       // cambiar\nfinal int K = 3; // candado',
            cards: [
              { top: 'CREAR', main: 'tipo x = v', foot: '1 sola vez' },
              { top: 'CAMBIAR', main: 'x = v2', foot: 'sin repetir tipo' },
              { top: 'FIJAR', main: 'final', foot: 'no cambia' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'var, BigDecimal y qué se usa hoy',
        subtitle: 'Atajos de tipos, Java 8 vs 11 vs 17/21 y cuándo NO usar double.',
        durationSec: 105,
        scenes: [
          {
            type: 'compare',
            kicker: 'Evolución del lenguaje',
            title: 'Tipos explícitos (Java 8) vs var (Java 10/11+)',
            duration: 18,
            sub: 'Desde Java 10 podés escribir var cuando el tipo es obvio a la derecha. ¡Ojo! Java sigue siendo estricto: no se vuelve JavaScript.',
            left: {
              title: 'Java 8 (explícito)',
              badge: 'Clásico',
              code: 'String nombre = "Ana";\nArrayList<String> lista = new ArrayList<String>();',
              text: 'Muy claro, aunque a veces repite información obvia.'
            },
            right: {
              title: 'Java 11 / 17 / 21 LTS',
              badge: 'Moderno',
              good: true,
              code: 'var nombre = "Ana"; // sigue siendo String\nvar lista = new ArrayList<String>();',
              text: 'Usá var solo cuando el lado derecho deja claro el tipo.'
            }
          },
          {
            type: 'tips',
            kicker: 'Trucos profesionales',
            title: 'Cómo eligen tipos los devs hoy',
            duration: 18,
            sub: 'En proyectos de empresa no alcanza con int y double: la plata lleva BigDecimal y los IDs grandes llevan long o UUID.',
            items: [
              { tag: 'soutv + Tab', text: 'IntelliJ escribe println("edad = " + edad) solo.' },
              { tag: '1_000_000', text: 'Guiones bajos para leer números grandes sin errar ceros.' },
              { tag: 'BigDecimal', text: 'En bancos, facturas y pagos NO se usa double por redondeo binario.' },
              { tag: 'Shift + F6', text: 'Renombra la variable en todo el archivo de forma segura.' }
            ],
            hoy: 'Para variables locales obvias se acepta var; para parámetros, retornos y atributos de clase se sigue escribiendo el tipo explícito.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Criterio profesional',
            title: 'En una app bancaria, ¿con qué conviene guardar dinero?',
            duration: 18,
            sub: 'Acordate de que double puede dar 0.30000000000000004 al sumar 0.1 + 0.2.',
            prompt: 'Elegí la mejor práctica actual:',
            options: ['BigDecimal', 'double siempre', 'char', 'boolean'],
            answer: 0,
            explain: '¡Excelente! BigDecimal evita errores de centavos en cálculos financieros.'
          },
          {
            type: 'summary',
            kicker: 'Listo para avanzar',
            title: 'Variables al 100%',
            duration: 12,
            sub: 'Ahora ya sabés elegir el tipo justo, nombrar en camelCase y usar trucos modernos. Seguí con Operadores aritméticos.',
            cards: [
              { top: 'LOCALES OBVIAS', main: 'var', foot: 'Java 10+' },
              { top: 'DINERO REAL', main: 'BigDecimal', foot: 'cero centavos rotos' },
              { top: 'MILLONES', main: '1_000_000', foot: 'más legible' }
            ],
            nextLabel: 'Ir al ejercicio →'
          }
        ]
      }
    ],

    // ── LECCIÓN 3: Operadores aritméticos ────────────────────────────────
    3: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'Los 7 alfajores y el kiosco',
        subtitle: 'División entera vs decimal, el resto % y calculadora interactiva.',
        durationSec: 120,
        scenes: [
          {
            type: 'visual',
            kicker: 'El misterio más famoso de Java',
            title: '7 alfajores entre 2 amigos',
            duration: 18,
            sub: 'Si dividís dos enteros en Java, no corta el alfajor al medio: le da 3 enteros a cada uno (7 / 2 = 3) y sobra 1 en la bandeja (7 % 2 = 1).',
            html: '<div class="jv-cards-3">' +
              '<div class="jv-pcard hi-orange"><div class="jv-ico">🍪🍪🍪</div><strong>7 / 2</strong><span class="jv-chip">= 3</span><p>Enteros para cada uno (descarta el .5).</p></div>' +
              '<div class="jv-pcard hi-blue"><div class="jv-ico">🍪</div><strong>7 % 2</strong><span class="jv-chip">= 1</span><p>El resto que sobra en la caja.</p></div>' +
              '<div class="jv-pcard hi-green"><div class="jv-ico">✂️</div><strong>7.0 / 2</strong><span class="jv-chip">= 3.5</span><p>Con un .0 Java conserva decimales.</p></div>' +
            '</div>'
          },
          {
            type: 'widget',
            kicker: 'Probalo en vivo · Kiosco interactivo',
            title: 'Calculá total, reparto y si es par',
            duration: 24,
            sub: 'Cambiá la cantidad y el precio con los botones. Mirá cómo Java calcula el total, la división entera entre 2 y el resto para saber si es par.',
            widgetId: 'kiosco',
            intro: 'Usá los botones + y - para experimentar con *, / y % en vivo:'
          },
          {
            type: 'visual',
            kicker: 'Prioridad matemática',
            title: '¿Qué resuelve Java primero?',
            duration: 16,
            sub: 'Igual que en la escuela: primero paréntesis, después multiplicación, división y resto, y al final sumas y restas.',
            html: '<div class="jv-anatomy">' +
              '<div class="jv-term hi"><code>1°  ( )</code><span>Paréntesis mandan siempre</span></div>' +
              '<div class="jv-term"><code>2°  *   /   %</code><span>Multiplicación, división y resto</span></div>' +
              '<div class="jv-term"><code>3°  +   -</code><span>Sumas y restas al final</span></div>' +
              '<div class="jv-term"><code>2 + 3 * 4 = 14</code><span>(no 20! Si querés 20, escribí (2 + 3) * 4)</span></div>' +
            '</div>'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 1 de 2',
            title: '¿Cuánto da 15 % 4 en Java?',
            duration: 18,
            sub: 'Pensá cuántos grupos de 4 entran en 15 y cuánto sobra.',
            prompt: '15 = 3 × 4 + ___',
            options: ['3', '3.75', '4', '1'],
            answer: 0,
            explain: '¡Bien! 4 entra 3 veces en 15 (12) y sobran 3.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 2 de 2',
            title: '¿Qué expresión te dice si un número n es PAR?',
            duration: 18,
            sub: 'Un número par se divide por 2 sin dejar resto.',
            prompt: 'Elegí la condición correcta:',
            options: ['n % 2 == 0', 'n / 2 == 0', 'n % 2 == 1', 'n * 2 == 0'],
            answer: 0,
            explain: 'Exacto: si el resto de dividir por 2 es 0, el número es par.'
          },
          {
            type: 'summary',
            kicker: 'Resumen',
            title: 'Los 5 operadores base',
            duration: 12,
            sub: 'Suma, resta, producto, división y resto. Acordate siempre: entero entre entero pierde decimales.',
            formula: '+   -   *   /   %   (y usá .0 para decimales)',
            cards: [
              { top: 'ENTERA', main: '7 / 2 = 3', foot: 'sin decimales' },
              { top: 'DECIMAL', main: '7.0 / 2 = 3.5', foot: 'exacta' },
              { top: 'RESTO', main: '7 % 2 = 1', foot: '¿es par?' }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Traza con a = 15 y b = 4',
        subtitle: 'Observá cada operación en memoria y ejecutá el sandbox en JavaRun.',
        durationSec: 110,
        scenes: [
          {
            type: 'trace',
            kicker: 'Paso a paso en memoria',
            title: 'Mismos datos, distinto resultado según el tipo',
            duration: 24,
            sub: 'Mirá cómo a / b da 3 mientras (double) a / b da 3.75 sin tocar el valor original de a.',
            code: 'public class Main {\n  public static void main(String[] args) {\n    int a = 15, b = 4;\n    int div = a / b;\n    int resto = a % b;\n    double exacta = (double) a / b;\n    System.out.println(div + " resto " + resto + " · exacta: " + exacta);\n  }\n}',
            steps: [
              { line: 3, note: 'Declara dos enteros en memoria: a=15 y b=4.', mem: { a: 15, b: 4 }, out: '' },
              { line: 4, note: 'División entera: descarta el .75 y guarda 3.', mem: { a: 15, b: 4, div: 3 }, out: '' },
              { line: 5, note: 'Operador % guarda lo que sobra: 3.', mem: { a: 15, b: 4, div: 3, resto: 3 }, out: '' },
              { line: 6, note: 'Cast (double) vuelve decimal a "a" antes de dividir → 3.75.', mem: { a: 15, b: 4, div: 3, resto: 3, exacta: 3.75 }, out: '' },
              { line: 7, note: 'Imprime las tres variantes juntas.', mem: { a: 15, b: 4, div: 3, resto: 3, exacta: 3.75 }, out: '3 resto 3 · exacta: 3.75\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Probalo en vivo',
            title: 'Cambiá a y b y ejecutá',
            duration: 25,
            sub: 'Probá con a = 10, b = 2 o b = 0 (¡vas a ver qué excepción real lanza Java al dividir por cero!).',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    int a = 15;\n    int b = 4;\n    System.out.println("Suma: " + (a + b));\n    System.out.println("División entera: " + (a / b));\n    System.out.println("División decimal: " + ((double) a / b));\n    System.out.println("Resto: " + (a % b));\n  }\n}',
            hint: 'Fijate por qué van paréntesis en "Suma: " + (a + b): sin ellos Java concatena texto ("154").'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Bug clásico',
            title: '¿Qué imprime "Total: " + 5 + 3?',
            duration: 18,
            sub: 'Evaluá de izquierda a derecha: apenas aparece un String, el + pega texto.',
            prompt: 'System.out.println("Total: " + 5 + 3);',
            options: ['Total: 53', 'Total: 8', 'Error de compilación', '8'],
            answer: 0,
            explain: '¡Bien visto! Para sumar primero poné paréntesis: "Total: " + (5 + 3).'
          },
          {
            type: 'summary',
            kicker: 'Cierre técnico',
            title: 'Evitás los 2 errores clásicos',
            duration: 12,
            sub: 'Paréntesis al imprimir sumas y .0 o (double) cuando querés decimales.',
            formula: '"Suma: " + (a + b)   ·   (double) a / b',
            cards: [
              { top: 'TRAMPA #1', main: 'a / b', foot: 'pierde decimales' },
              { top: 'TRAMPA #2', main: '"x=" + 5 + 3', foot: 'da "x=53"' },
              { top: 'CERO', main: '5 / 0', foot: 'ArithmeticException' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'Atajos +=, ++ y Math.clamp en Java 21',
        subtitle: 'Escribí menos código en cuentas y conocé por qué double falla en centavos.',
        durationSec: 95,
        scenes: [
          {
            type: 'tips',
            kicker: 'Abreviaturas del día a día',
            title: 'Escribí cuentas más cortas',
            duration: 18,
            sub: 'Java tiene operadores compuestos para no repetir la variable de los dos lados del igual.',
            items: [
              { tag: 'saldo += 500', text: 'Igual a saldo = saldo + 500 (también -=, *=, /=).' },
              { tag: 'contador++', text: 'Suma 1. Base de casi todos los bucles for.' },
              { tag: '1_000_000', text: 'Separador visual de miles para no confundir ceros.' },
              { tag: '0.1 + 0.2', text: 'En double da 0.30000000000000004: usá BigDecimal en plata.' }
            ],
            hoy: 'Para lógica general int y +=; para facturación y finanzas BigDecimal con RoundingMode.HALF_UP.'
          },
          {
            type: 'compare',
            kicker: 'Evolución Java',
            title: 'Acotar un valor: antes vs Java 21',
            duration: 16,
            sub: 'Desde Java 21 LTS existe Math.clamp para mantener un número entre mínimo y máximo en una sola llamada legible.',
            left: {
              title: 'Java 8 – 17',
              badge: 'Anidado',
              code: 'int nota = Math.max(0, Math.min(100, pts));',
              text: 'Funciona, pero cuesta leerlo rápido.'
            },
            right: {
              title: 'Java 21 LTS',
              badge: 'Nuevo',
              good: true,
              code: 'int nota = Math.clamp(pts, 0, 100);',
              text: 'Dice exactamente qué hace en una sola frase.'
            }
          },
          {
            type: 'quiz',
            kicker: 'Probá vos',
            title: 'Si int x = 10; x += 5; x++; ¿cuánto vale x?',
            duration: 16,
            sub: 'Seguí las dos abreviaturas en orden.',
            prompt: '10 → += 5 → ++',
            options: ['16', '15', '11', '6'],
            answer: 0,
            explain: '10 + 5 = 15, y ++ suma 1 más → 16.'
          },
          {
            type: 'summary',
            kicker: 'Siguiente paso',
            title: 'Listo para manipular Strings',
            duration: 10,
            sub: 'Ya manejás números y cuentas como un dev. En la lección 4 pasamos al mundo del texto.',
            cards: [
              { top: 'ACUMULAR', main: '+=', foot: 'más corto' },
              { top: 'CONTAR +1', main: '++', foot: 'paso a paso' },
              { top: 'JAVA 21', main: 'Math.clamp', foot: 'acota rangos' }
            ],
            nextLabel: 'Ir al ejercicio →'
          }
        ]
      }
    ],

    // ── LECCIÓN 4: Strings y sus métodos ─────────────────────────────────
    4: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'El buscador de la tienda y == vs .equals()',
        subtitle: 'Limpiá espacios, probá métodos de String en vivo y evitá la trampa del ==.',
        durationSec: 130,
        scenes: [
          {
            type: 'visual',
            kicker: 'Texto real de usuarios',
            title: 'Un String es una fila de letras numeradas desde 0',
            duration: 18,
            sub: 'Cuando alguien escribe "  YERBA  ", los espacios también cuentan como caracteres. Cada letra tiene una posición empezando en 0.',
            html: '<div class="jv-str-cells">' +
              '<div class="jv-cell"><span>J</span><small>0</small></div>' +
              '<div class="jv-cell"><span>a</span><small>1</small></div>' +
              '<div class="jv-cell"><span>v</span><small>2</small></div>' +
              '<div class="jv-cell"><span>a</span><small>3</small></div>' +
            '</div><p class="jv-center-note">charAt(0) → \'J\' · length() → 4 · índice máximo → length() - 1 (3)</p>'
          },
          {
            type: 'widget',
            kicker: 'Probalo en vivo · Laboratorio de String',
            title: 'Transformá "  Java Tutorial  " con un clic',
            duration: 24,
            sub: 'Tocá cada método y mirá cómo cambia el resultado — y recordá que el texto original no se modifica (es inmutable).',
            widgetId: 'stringlab',
            intro: 'Aplicá métodos encadenados al texto en vivo:'
          },
          {
            type: 'compare',
            kicker: 'La pregunta de oro en entrevistas',
            title: 'Por qué NO comparar Strings con ==',
            duration: 18,
            sub: '== pregunta "¿están en la misma cajita de memoria?". .equals() pregunta "¿dicen las mismas letras?".',
            left: {
              title: 'Peligroso: ==',
              badge: 'Puede dar false!',
              bad: true,
              code: 'if (input == "admin") { ... }',
              text: 'Si input vino de Scanner o JSON, son dos objetos distintos en memoria y == da false.'
            },
            right: {
              title: 'Siempre seguro: .equals()',
              badge: 'Correcto',
              good: true,
              code: 'if ("admin".equals(input)) { ... }',
              text: 'Compara el contenido letra por letra y además nunca tira NullPointerException si input es null.'
            }
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 1 de 2',
            title: '¿Cuál es el resultado de "Hola".charAt(0)?',
            duration: 16,
            sub: 'Acordate: Java siempre empieza a contar desde cero.',
            prompt: 'H(0) o(1) l(2) a(3)',
            options: ["'H'", "'o'", "0", "Error"],
            answer: 0,
            explain: 'La posición 0 es siempre el primer carácter: \'H\'.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 2 de 2',
            title: '¿Qué imprime String s = "ana"; s.toUpperCase(); System.out.println(s);?',
            duration: 18,
            sub: 'Ojo con la inmutabilidad: no guardamos el resultado en s.',
            prompt: 'Elegí la salida real:',
            options: ['ana (en minúscula)', 'ANA', 'Error de compilación', 'null'],
            answer: 0,
            explain: '¡Excelente trampa! String es inmutable: tenés que escribir s = s.toUpperCase(); para guardar el cambio.'
          },
          {
            type: 'summary',
            kicker: 'Resumen',
            title: 'Las 4 reglas del String',
            duration: 12,
            sub: 'Índice desde 0, métodos que devuelven un texto nuevo, limpiar bordes con trim/strip y comparar siempre con .equals().',
            formula: 's = s.trim().toUpperCase();   ·   "a".equals(s)',
            cards: [
              { top: 'LARGO', main: '.length()', foot: 'con paréntesis' },
              { top: 'LIMPIAR', main: '.trim()', foot: 'saca espacios' },
              { top: 'COMPARAR', main: '.equals()', foot: 'no uses ==' }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Métodos de String en memoria',
        subtitle: 'Traza con "java tutorial" y sandbox ejecutable en JavaRun.',
        durationSec: 110,
        scenes: [
          {
            type: 'trace',
            kicker: 'Paso a paso',
            title: 'Encadenar y medir sin mutar el original',
            duration: 24,
            sub: 'Cada método devuelve un valor nuevo; la variable s sigue intacta en "java tutorial".',
            code: 'public class Main {\n  public static void main(String[] args) {\n    String s = "java tutorial";\n    String may = s.toUpperCase();\n    int len = s.length();\n    char ini = s.charAt(0);\n    boolean tiene = s.contains("tutorial");\n    System.out.println(may + " (" + len + ") ini=" + ini + " ok=" + tiene);\n  }\n}',
            steps: [
              { line: 3, note: 'Crea s = "java tutorial" (13 caracteres, contando el espacio).', mem: { s: '"java tutorial"' }, out: '' },
              { line: 4, note: 'toUpperCase() devuelve un String nuevo en mayúsculas.', mem: { s: '"java tutorial"', may: '"JAVA TUTORIAL"' }, out: '' },
              { line: 5, note: 'length() cuenta 13 caracteres (incluye el espacio).', mem: { len: 13, may: '"JAVA TUTORIAL"' }, out: '' },
              { line: 6, note: 'charAt(0) toma la primera letra: j.', mem: { len: 13, ini: "'j'" }, out: '' },
              { line: 7, note: 'contains("tutorial") devuelve true.', mem: { len: 13, ini: "'j'", tiene: true }, out: '' },
              { line: 8, note: 'Imprime todo combinado en consola.', mem: { len: 13, ini: "'j'", tiene: true }, out: 'JAVA TUTORIAL (13) ini=j ok=true\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Probalo en vivo',
            title: 'Experimentá con tus propios textos',
            duration: 25,
            sub: 'Probá replace, substring(0, 4) o equalsIgnoreCase y ejecutá en JavaRun.',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    String email = "  Ana@Ejemplo.COM  ";\n    String limpio = email.trim().toLowerCase();\n    System.out.println("Limpio: " + limpio);\n    System.out.println("Es .com: " + limpio.endsWith(".com"));\n    System.out.println("Coincide: " + "ana@ejemplo.com".equals(limpio));\n  }\n}',
            hint: 'Recordá que equalsIgnoreCase("ANA@EJEMPLO.COM") ignora mayúsculas y minúsculas.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Técnico',
            title: '¿Por qué es más seguro "admin".equals(rol) que rol.equals("admin")?',
            duration: 18,
            sub: 'Pensá qué ocurre si rol llega como null.',
            prompt: 'Elegí la razón correcta:',
            options: ['Evita NullPointerException si rol es null', 'Es el doble de rápido', 'Ignora tildes', 'Convierte rol a int'],
            answer: 0,
            explain: '¡Exacto! El literal "admin" nunca es null, así que devolverá false limpio en vez de explotar.'
          },
          {
            type: 'summary',
            kicker: 'Cierre técnico',
            title: 'String sin sorpresas',
            duration: 12,
            sub: 'Limpiá, guardá el nuevo valor y compará siempre desde el literal cuando pueda haber null.',
            formula: '"constante".equals(variable)   ·   s.contains("...")',
            cards: [
              { top: 'INMUTABLE', main: 's = s.trim()', foot: 'reasigná siempre' },
              { top: 'SAFE NULL', main: '"a".equals(b)', foot: 'anti NPE' },
              { top: 'ÍNDICE 0', main: '.charAt(0)', foot: 'primera letra' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'Text Blocks, .isBlank() y .formatted()',
        subtitle: 'De concatenar con + en Java 8 a plantillas limpias en Java 17 y 21.',
        durationSec: 95,
        scenes: [
          {
            type: 'compare',
            kicker: 'Evolución Java 8 → 17/21',
            title: 'Armar JSON o mensajes largos',
            duration: 18,
            sub: 'Text Blocks (triple comilla """) eliminaron el infierno de \\n y comillas escapadas en JSON y SQL.',
            left: {
              title: 'Java 8 (viejo)',
              badge: 'Mucho ruido',
              code: 'String json = "{\\n" +\n  "  \\"nombre\\": \\"" + nombre + "\\"\\n" +\n  "}";',
              text: 'Difícil de leer y fácil comerse una comilla.'
            },
            right: {
              title: 'Java 17 / 21 LTS',
              badge: 'Text Block',
              good: true,
              code: 'String json = """\n  {"nombre": "%s"}\n  """.formatted(nombre);',
              text: 'Se lee igual que el JSON real.'
            }
          },
          {
            type: 'tips',
            kicker: 'Java 11+ en tu día a día',
            title: 'Métodos modernos que ahorran líneas',
            duration: 16,
            sub: 'Reemplazá combinaciones viejas por métodos que dicen exactamente lo que hacés.',
            items: [
              { tag: '.isBlank()', text: 'Java 11+: true si está vacío "" o solo tiene espacios "   ".' },
              { tag: '.strip()', text: 'Java 11+: mejor que trim() porque limpia espacios Unicode.' },
              { tag: 'StringBuilder', text: 'Si concatenás dentro de un for de 10.000 vueltas, evitá usar +=.' },
              { tag: '.repeat(n)', text: 'Java 11+: "-".repeat(20) arma separadores al instante.' }
            ],
            hoy: 'Text Blocks + .formatted() + .isBlank() son estándar en cualquier backend Java 17/21.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos',
            title: '¿Qué devuelve "   ".isBlank() en Java 11+?',
            duration: 16,
            sub: 'Pensá que solo tiene espacios en blanco.',
            prompt: '"   ".isBlank()',
            options: ['true', 'false', '3', 'Error'],
            answer: 0,
            explain: 'isBlank() devuelve true tanto para "" como para cadenas que solo tienen espacios o tabs.'
          },
          {
            type: 'summary',
            kicker: 'Siguiente paso',
            title: 'Seguimos con Conversiones y Math',
            duration: 10,
            sub: 'Ya dominás texto en Java clásico y moderno. En la lección 5 unimos texto y números.',
            cards: [
              { top: 'JAVA 11', main: '.isBlank()', foot: 'mejor validación' },
              { top: 'JAVA 15+', main: '""" ... """', foot: 'Text Blocks' },
              { top: 'BUCLES', main: 'StringBuilder', foot: 'rendimiento' }
            ],
            nextLabel: 'Ir al ejercicio →'
          }
        ]
      }
    ],

    // ── LECCIÓN 5: Conversiones y la clase Math ──────────────────────────
    5: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'El billete de texto y el embudo de tipos',
        subtitle: 'De "1500" a número real, truncar vs redondear y conversor interactivo.',
        durationSec: 120,
        scenes: [
          {
            type: 'visual',
            kicker: 'Dos mundos distintos',
            title: 'Un billete dice "1500" impreso, pero para dar vuelto necesitás el número',
            duration: 18,
            sub: 'Todo lo que entra por formulario o teclado llega como String. Si sumás "100" + "50" Java pega "10050"; primero hay que convertirlo.',
            html: '<div class="jv-cards-3">' +
              '<div class="jv-pcard"><div class="jv-ico">➡️</div><strong>Automático</strong><span class="jv-chip">int → double</span><p>7 pasa solo a 7.0: no se pierde nada.</p></div>' +
              '<div class="jv-pcard hi-orange"><div class="jv-ico">✂️</div><strong>Cast manual</strong><span class="jv-chip">(int) 3.9 → 3</span><p>Corta el decimal, NO redondea.</p></div>' +
              '<div class="jv-pcard hi-green"><div class="jv-ico">🔄</div><strong>Texto → Número</strong><span class="jv-chip">parseInt</span><p>"42" se vuelve 42 listo para sumar.</p></div>' +
            '</div>'
          },
          {
            type: 'widget',
            kicker: 'Probalo en vivo · Conversor y Math',
            title: 'Compará (int), Math.round y Math.sqrt',
            duration: 24,
            sub: 'Mové el número decimal y fijate la diferencia real entre cortar con (int), redondear con Math.round y sacar la raíz cuadrada.',
            widgetId: 'mathconv',
            intro: 'Ajustá el valor para comparar truncar vs redondear en vivo:'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 1 de 2',
            title: '¿Cuánto vale (int) 3.99 en Java?',
            duration: 16,
            sub: 'Acordate: el cast (int) usa tijera, no redondea.',
            prompt: 'int n = (int) 3.99;',
            options: ['3', '4', '3.99', 'Error'],
            answer: 0,
            explain: '¡Exacto! El cast (int) descarta todo lo que está después del punto: devuelve 3.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Pregunta 2 de 2',
            title: '¿Qué método convierte "120" en un int?',
            duration: 16,
            sub: 'El cast (int) "120" no funciona con texto.',
            prompt: 'Elegí la conversión correcta:',
            options: ['Integer.parseInt("120")', '(int) "120"', 'Math.round("120")', 'String.valueOf("120")'],
            answer: 0,
            explain: 'Correcto: para pasar de String a int se usa Integer.parseInt(...).'
          },
          {
            type: 'summary',
            kicker: 'Resumen',
            title: 'Convertir sin romper datos',
            duration: 12,
            sub: 'Si vas de chico a grande es automático; de grande a chico confirmás con (int); de texto a número usás parseInt/parseDouble.',
            formula: 'Integer.parseInt("7") · (int) 3.9 = 3 · Math.round(3.6) = 4L',
            cards: [
              { top: 'Tijera', main: '(int) 3.9', foot: 'da 3' },
              { top: 'Redondeo', main: 'Math.round', foot: 'devuelve long' },
              { top: 'Raíz', main: 'Math.sqrt', foot: 'devuelve double' }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Casting, parseInt y Math en JavaRun',
        subtitle: 'Traza línea por línea y por qué Math.round(double) devuelve long.',
        durationSec: 110,
        scenes: [
          {
            type: 'trace',
            kicker: 'Traza técnica',
            title: 'Del String al cálculo matemático',
            duration: 24,
            sub: 'Observá los tipos reales que devuelve cada función: parseInt devuelve int, round devuelve long y sqrt devuelve double.',
            code: 'public class Main {\n  public static void main(String[] args) {\n    int n = Integer.parseInt("7");\n    double d = n;\n    int cortado = (int) 3.9;\n    long redondeado = Math.round(3.6);\n    double raiz = Math.sqrt(25);\n    System.out.println(n + " / " + d + " / " + cortado + " / " + redondeado + " / " + raiz);\n  }\n}',
            steps: [
              { line: 3, note: 'Convierte texto "7" en entero 7.', mem: { n: 7 }, out: '' },
              { line: 4, note: 'Conversión automática (widening): int 7 → double 7.0.', mem: { n: 7, d: 7.0 }, out: '' },
              { line: 5, note: 'Cast explícito (narrowing): corta .9 y deja 3.', mem: { n: 7, d: 7.0, cortado: 3 }, out: '' },
              { line: 6, note: 'Math.round(double) devuelve long (4).', mem: { n: 7, d: 7.0, cortado: 3, redondeado: '4 (long)' }, out: '' },
              { line: 7, note: 'Math.sqrt siempre devuelve double (5.0).', mem: { n: 7, d: 7.0, cortado: 3, redondeado: '4L', raiz: 5.0 }, out: '' },
              { line: 8, note: 'Muestra todos los resultados convertidos.', mem: { n: 7, d: 7.0, cortado: 3, redondeado: '4L', raiz: 5.0 }, out: '7 / 7.0 / 3 / 4 / 5.0\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Probalo en vivo',
            title: 'Jugá con Math y conversiones',
            duration: 24,
            sub: 'Probá Math.pow(2, 3), Math.abs(-9) o cambiá "7" por "hola" para ver NumberFormatException.',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    double precio = 19.75;\n    System.out.println("Truncado: " + (int) precio);\n    System.out.println("Redondeado: " + Math.round(precio));\n    System.out.println("Potencia 2^3: " + Math.pow(2, 3));\n    System.out.println("Raíz de 81: " + Math.sqrt(81));\n  }\n}',
            hint: 'Si querés guardar Math.round(precio) en un int, necesitás (int) Math.round(precio).'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Técnico',
            title: '¿Por qué int x = Math.round(3.6); NO compila?',
            duration: 18,
            sub: 'Fijate qué tipo devuelve Math.round cuando le pasás un double.',
            prompt: 'Elegí la causa exacta:',
            options: ['Porque Math.round(double) devuelve long y no cabe sin cast en int', 'Porque 3.6 no es entero', 'Porque falta import java.lang.Math', 'Porque Math.round devuelve String'],
            answer: 0,
            explain: 'Exacto: declaralo long x = Math.round(3.6); o usá (int) Math.round(3.6).'
          },
          {
            type: 'summary',
            kicker: 'Cierre técnico',
            title: 'Sin sorpresas de tipos',
            duration: 10,
            sub: 'Chequeá siempre qué tipo devuelve el método antes de guardarlo en una variable.',
            cards: [
              { top: 'parseInt', main: 'int', foot: 'ojo con letras' },
              { top: 'Math.round', main: 'long', foot: 'para double' },
              { top: 'Math.sqrt', main: 'double', foot: 'siempre decimal' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'RoundingMode, RandomGenerator y buenas prácticas',
        subtitle: 'Qué se usa hoy en lugar de double y java.util.Random.',
        durationSec: 95,
        scenes: [
          {
            type: 'tips',
            kicker: 'Cómo se redondea en serio',
            title: 'Trucos modernos de conversión y Math',
            duration: 18,
            sub: 'En apps comerciales y backends no se redondea a ojo con (int): se indica la regla exacta.',
            items: [
              { tag: 'String.valueOf(x)', text: 'Más seguro que x.toString() si algo puede llegar null.' },
              { tag: 'RoundingMode.HALF_UP', text: 'Redondeo comercial estándar con BigDecimal.setScale(2, ...).' },
              { tag: 'Math.clamp', text: 'Java 21: acota valores sin anidar max y min.' },
              { tag: 'RandomGenerator', text: 'Java 17+: reemplazo moderno de java.util.Random.' }
            ],
            hoy: 'Los JSONs se convierten automáticamente con Jackson/Gson en Spring; parseInt y Math quedan para lógica puntual y utilidades.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos',
            title: '¿Qué pasa al ejecutar Integer.parseInt("1500.50")?',
            duration: 16,
            sub: 'Un entero no tiene punto decimal.',
            prompt: 'Elegí la respuesta correcta:',
            options: ['Lanza NumberFormatException', 'Devuelve 1500', 'Devuelve 1501', 'Devuelve 1500.5'],
            answer: 0,
            explain: 'Para decimales en texto usá Double.parseDouble("1500.50") o new BigDecimal("1500.50").'
          },
          {
            type: 'summary',
            kicker: 'Siguiente paso',
            title: '¡Llegaste al Examen Súper Básico!',
            duration: 12,
            sub: 'En la lección 6 vas a combinar todo: variables, operadores, String, conversiones y Math.',
            cards: [
              { top: 'TEXTO→NUM', main: 'parseDouble', foot: 'si hay decimales' },
              { top: 'REDONDEO', main: 'HALF_UP', foot: 'en negocios' },
              { top: 'JAVA 21', main: 'Math.clamp', foot: 'rangos seguros' }
            ],
            nextLabel: 'Ir al ejercicio →'
          }
        ]
      }
    ],

    // ── LECCIÓN 6: Examen Super Básico (sin revelar solución literal!) ───
    6: [
      {
        key: 'dia',
        badge: 'Video 1 · Día a día',
        icon: '☕',
        theme: 'paper',
        title: 'Tu primer integrador: todo junto',
        subtitle: 'Cómo unir limpieza de texto, cuentas y conversiones sin marearte.',
        durationSec: 110,
        scenes: [
          {
            type: 'visual',
            kicker: 'En la vida real',
            title: 'Un boletín usa todo Súper Básico a la vez',
            duration: 18,
            sub: 'En un programa real los temas nunca vienen separados. Primero limpiás el nombre, después promediás notas y por último imprimís prolijo.',
            html: '<div class="jv-cards-3">' +
              '<div class="jv-pcard"><div class="jv-ico">🧹</div><strong>1. Limpiar</strong><span class="jv-chip">.trim().toUpperCase()</span><p>Saca espacios de más y unifica letras.</p></div>' +
              '<div class="jv-pcard hi-orange"><div class="jv-ico">🧮</div><strong>2. Calcular</strong><span class="jv-chip">(a + b + c) / 3</span><p>Paréntesis obligatorios antes de dividir.</p></div>' +
              '<div class="jv-pcard hi-green"><div class="jv-ico">🖨️</div><strong>3. Imprimir</strong><span class="jv-chip">println(...)</span><p>Respetando mayúsculas, dos puntos y espacio.</p></div>' +
            '</div>'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Integrador 1 de 2',
            title: '¿Qué falta en int prom = 80 + 90 + 70 / 3;?',
            duration: 18,
            sub: 'Ojo con la prioridad de operaciones: la división gana a la suma.',
            prompt: '¿Qué divide primero esa línea?',
            options: ['Paréntesis: (80 + 90 + 70) / 3', 'Nada, da 80 igual', 'Un cast a String', 'Cambiar int por char'],
            answer: 0,
            explain: '¡Muy bien! Sin paréntesis solo divide 70 / 3 (23) y lo suma a 170 (193).'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Integrador 2 de 2',
            title: '¿En qué orden encadenás para limpiar "  lucia  "?',
            duration: 16,
            sub: 'Pensá en sacar los espacios y pasar todo a mayúsculas.',
            prompt: 'Resultado buscado: "LUCIA"',
            options: ['nombre.trim().toUpperCase()', 'nombre.length().trim()', 'nombre.charAt(0)', 'Integer.parseInt(nombre)'],
            answer: 0,
            explain: 'Exacto: trim() limpia los bordes y toUpperCase() convierte a mayúsculas.'
          },
          {
            type: 'summary',
            kicker: 'Checklist antes del examen',
            title: '3 revisiones antes de apretar Ejecutar',
            duration: 12,
            sub: 'Si revisás estos 3 puntos, aprobás Súper Básico de primera.',
            cards: [
              { top: 'REVISIÓN 1', main: 'E-P-S', foot: 'Entrada → Proceso → Salida' },
              { top: 'REVISIÓN 2', main: '(a+b+c)/3', foot: 'paréntesis siempre' },
              { top: 'REVISIÓN 3', main: 'Salida', foot: 'mismas letras y espacios' }
            ]
          }
        ]
      },
      {
        key: 'tecnico',
        badge: 'Video 2 · Técnico en código',
        icon: '💻',
        theme: 'studio',
        title: 'Caso análogo: boletín de Lucas',
        subtitle: 'Ejemplo similar con otros datos (no es la solución literal del examen).',
        durationSec: 115,
        scenes: [
          {
            type: 'trace',
            kicker: 'Caso análogo paso a paso',
            title: 'Limpiar nombre + promedio entero (otros datos)',
            duration: 24,
            sub: 'Fijate cómo resolvemos un caso parecido con "  lucas gomez  " y notas 70, 88 y 92. En tu examen aplicá la misma técnica a los datos que te pide la consigna.',
            code: 'public class Main {\n  public static void main(String[] args) {\n    String alumno = "  lucas gomez  ";\n    int n1 = 70, n2 = 88, n3 = 92;\n    String limpio = alumno.trim().toUpperCase();\n    int prom = (n1 + n2 + n3) / 3;\n    System.out.println("ALUMNO: " + limpio);\n    System.out.println("PROM: " + prom);\n  }\n}',
            steps: [
              { line: 3, note: 'Entrada desprolija con espacios a los costados.', mem: { alumno: '"  lucas gomez  "' }, out: '' },
              { line: 4, note: 'Tres notas enteras (suma = 250).', mem: { n1: 70, n2: 88, n3: 92 }, out: '' },
              { line: 5, note: 'trim() saca espacios y toUpperCase() pasa a mayúsculas.', mem: { limpio: '"LUCAS GOMEZ"' }, out: '' },
              { line: 6, note: '250 / 3 en enteros da 83 (descarta .333).', mem: { limpio: '"LUCAS GOMEZ"', prom: 83 }, out: '' },
              { line: 7, note: 'Imprime etiqueta + nombre limpio.', mem: { limpio: '"LUCAS GOMEZ"', prom: 83 }, out: 'ALUMNO: LUCAS GOMEZ\n' },
              { line: 8, note: 'Imprime promedio entero.', mem: { limpio: '"LUCAS GOMEZ"', prom: 83 }, out: 'ALUMNO: LUCAS GOMEZ\nPROM: 83\n' }
            ]
          },
          {
            type: 'sandbox',
            kicker: 'Practicá con otros datos',
            title: 'Probá entero vs decimal en JavaRun',
            duration: 24,
            sub: 'Cambiá / 3 por / 3.0 en un double para ver la diferencia entre truncar y promediar con decimales.',
            starter: 'public class Main {\n  public static void main(String[] args) {\n    String cliente = "  sofia rios  ";\n    int compra1 = 100, compra2 = 150, compra3 = 120;\n    System.out.println("CLIENTE: " + cliente.trim().toUpperCase());\n    System.out.println("PROM ENTERO: " + ((compra1 + compra2 + compra3) / 3));\n    System.out.println("PROM DECIMAL: " + ((compra1 + compra2 + compra3) / 3.0));\n  }\n}',
            hint: 'Después pasá a la pestaña Ejercicio y resolvé el examen con tus propias variables.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Caza-bugs',
            title: 'Si te piden promedio ENTERO de 70, 88 y 92, ¿qué da (70+88+92)/3?',
            duration: 18,
            sub: '250 dividido 3 entre enteros.',
            prompt: 'Elegí la salida correcta:',
            options: ['83', '83.33', '84', '250'],
            answer: 0,
            explain: 'Correcto: 250 / 3 en int trunca el .33 y devuelve 83.'
          },
          {
            type: 'summary',
            kicker: 'Listo para rendir',
            title: 'Ya tenés la receta completa',
            duration: 12,
            sub: 'Andá al ejercicio con confianza: leé los datos exactos y armalo paso a paso.',
            cards: [
              { top: 'TEXTO', main: 'trim + upper', foot: 'orden correcto' },
              { top: 'ENTERO', main: '/ 3', foot: 'corta decimales' },
              { top: 'DECIMAL', main: '/ 3.0', foot: 'conserva' }
            ]
          }
        ]
      },
      {
        key: 'general',
        badge: 'Video 3 · Panorama y Java hoy',
        icon: '🚀',
        theme: 'paper',
        title: 'Todo Súper Básico en un mapa + qué sigue',
        subtitle: 'Resumen de atajos IDE y vista previa del nivel Básico (if, bucles y arrays).',
        durationSec: 95,
        scenes: [
          {
            type: 'visual',
            kicker: 'Tu progreso hasta acá',
            title: 'Lo que ya podés construir',
            duration: 16,
            sub: 'Pasaste de cero absoluto a leer, escribir, calcular, limpiar texto y convertir tipos en Java. Es un salto gigante.',
            html: '<div class="jv-five-grid">' +
              '<div class="jv-five o"><span class="jv-pill">L1</span><strong>Consola</strong><small>class, main, println</small></div>' +
              '<div class="jv-five b"><span class="jv-pill">L2</span><strong>Variables</strong><small>int, double, boolean, String, char</small></div>' +
              '<div class="jv-five g"><span class="jv-pill">L3</span><strong>Cuentas</strong><small>+ - * / %</small></div>' +
              '<div class="jv-five p"><span class="jv-pill">L4</span><strong>Texto</strong><small>trim, equals, charAt</small></div>' +
              '<div class="jv-five pk"><span class="jv-pill">L5</span><strong>Math</strong><small>cast, parseInt, round</small></div>' +
            '</div>'
          },
          {
            type: 'tips',
            kicker: 'Kit rápido de atajos',
            title: 'Los 4 atajos que te acompañan todo el curso',
            duration: 16,
            sub: 'Si practicás estos 4 atajos en el nivel Básico vas a programar con mucha menos fricción.',
            items: [
              { tag: 'psvm + Tab', text: 'Método main completo.' },
              { tag: 'soutv + Tab', text: 'Imprimir rápido nombre y valor de una variable.' },
              { tag: 'Ctrl + D', text: 'Duplicar la línea actual.' },
              { tag: 'Alt + Enter', text: 'Corregir errores o aplicar sugerencias modernas en IntelliJ.' }
            ],
            hoy: 'En el nivel Básico vas a sumar decisiones (if/switch), teclado (Scanner), bucles (while/for) y arrays.'
          },
          {
            type: 'quiz',
            kicker: 'Probá vos · Paso a Básico',
            title: '¿Cuál es el orden ideal antes de escribir código en un examen?',
            duration: 16,
            sub: 'Pensá en el método E-P-S.',
            prompt: 'Elegí la opción correcta:',
            options: ['Entrada → Proceso → Salida', 'Copiar → Pegar → Rezar', 'Imprimir → Borrar → Empezar', 'Compilar sin leer la consigna'],
            answer: 0,
            explain: '¡Excelente! Separar qué entra, qué calculás y qué imprimís evita casi todos los errores.'
          },
          {
            type: 'summary',
            kicker: '¡A por el nivel Básico!',
            title: 'Completá el examen y desbloqueá if / else',
            duration: 10,
            sub: 'Te queda un clic para probar todo lo que aprendiste en Súper Básico.',
            cards: [
              { top: 'SIGUIENTE', main: 'if / else', foot: 'tomar decisiones' },
              { top: 'DESPUÉS', main: 'for / while', foot: 'repetir tareas' },
              { top: 'META', main: 'Arrays + POO', foot: 'programas reales' }
            ],
            nextLabel: 'Ir al examen →'
          }
        ]
      }
    ]
  };
})();
