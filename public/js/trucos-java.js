// Java INPRO — Trucos, atajos de IDE, abreviaturas, evolución de Java (8 → 11 → 17 → 21+)
// y qué se usa hoy en empresas. Cobertura específica para las 60 lecciones (IDs 1..35 y 101..125).
var TrucosJava = (function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var DATA = {
    1: {
      atajos: [
        { key: 'psvm + Tab', desc: 'IntelliJ: escribe public static void main(String[] args) al instante.' },
        { key: 'sout + Tab', desc: 'IntelliJ / VS Code (sysout): genera System.out.println().' },
        { key: 'Shift + F10', desc: 'Ejecutar el programa en IntelliJ sin buscar el botón play.' },
        { key: 'Ctrl + Alt + L', desc: 'Ordenar sangría y llaves automáticamente (VS Code: Shift + Alt + F).' }
      ],
      trucos: [
        'Leé el error de compilación de arriba hacia abajo: arreglar la primera línea roja suele eliminar 3 o 4 errores falsos de abajo.',
        'Cada llave { que abrís necesita su } de cierre; si se pierde una, usá el formateo automático del IDE para ver dónde quedó desalineado.',
        'System.out.print("Hola ") NO baja de línea; println sí. Ideal para combinar un cartel con un valor en la misma fila.'
      ],
      versiones: [
        {
          ver: 'Java 8–17',
          code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hola");\n  }\n}',
          note: 'Forma clásica obligatoria en cursos, entrevistas y código de producción tradicional.'
        },
        {
          ver: 'Java 11+',
          code: 'java Main.java',
          note: 'Podés ejecutar un solo archivo directo sin correr javac antes (Single-File Source Launch).'
        },
        {
          ver: 'Java 25',
          code: 'void main() {\n  IO.println("Hola");\n}',
          note: 'Sintaxis simplificada, estándar desde Java 25 y pensada para aprender sin tanto ruido inicial. En Java 21 era una vista previa (--enable-preview) y se escribía con System.out.println: la clase IO llegó en Java 23 (preview) y quedó fija en la 25.'
        }
      ],
      hoy: 'En empresas sigue dominando public static void main (sobre todo en apps Spring Boot y Java 17/21 LTS), mientras que java Archivo.java se usa mucho para probar scripts rápidos.',
      metodo: 'Técnica Feynman: explicale a alguien en 2 frases qué hace class (la caja), main (la puerta de entrada) y ; (el punto final de cada orden).'
    },
    2: {
      atajos: [
        { key: 'soutv + Tab', desc: 'IntelliJ: imprime nombre y valor de la última variable (System.out.println("edad = " + edad);).' },
        { key: 'var', desc: 'Desde Java 10: infiere el tipo cuando el lado derecho es obvio (var total = 1500.0;).' },
        { key: 'Shift + F6', desc: 'Renombrar una variable en todo el archivo de una sola vez (VS Code: F2).' },
        { key: '1_000_000', desc: 'Guiones bajos en números largos para leer millones sin equivocarte de cero.' }
      ],
      trucos: [
        'Decimales en código Java siempre con PUNTO (1.75), nunca con coma (1,75): la coma separa parámetros.',
        'String lleva comillas dobles ("Ana") y char lleva comillas simples (\'A\'). No son intercambiables.',
        'Preferí nombres claros en camelCase (precioFinal, tieneSaldo) antes que abreviaturas misteriosas (p, x1, flag).'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'String nombre = "Ana";\nint edad = 25;\nfinal double IVA = 0.21;',
          note: 'Siempre había que repetir el tipo a la izquierda, incluso si era muy largo.'
        },
        {
          ver: 'Java 11 LTS',
          code: 'var nombre = "Ana";\nvar edad = 25;\nvar items = new ArrayList<String>();',
          note: 'var (Java 10+) deduce el tipo al compilar. Java sigue siendo estrictamente tipado.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'var precio = new BigDecimal("1999.50");\nfinal var MAX_INTENTOS = 3;',
          note: 'En proyectos modernos se usa var cuando mejora la lectura y el tipo explícito en APIs públicas o si no es obvio.'
        }
      ],
      hoy: 'Java 17 y 21 LTS dominan el mercado. Para dinero real se usa BigDecimal (no double), para IDs de base de datos long o UUID, y var para acortar declaraciones locales obvias.',
      metodo: 'Regla de los frascos: antes de declarar una variable preguntate "¿qué entra y qué NO entra?" — número entero (int), decimal (double), sí/no (boolean), una letra (char) o texto (String).'
    },
    3: {
      atajos: [
        { key: '+= -= *= /=', desc: 'Atajos de asignación: saldo += 500 equivale a saldo = saldo + 500.' },
        { key: '++ / --', desc: 'Suman o restan 1 (muy usados en contadores).' },
        { key: 'n % 2 == 0', desc: 'Truco universal para saber si un entero es par.' },
        { key: '1_500_000', desc: 'Separador visual de miles desde Java 7 (no cambia el valor).' }
      ],
      trucos: [
        'Si dividís dos enteros (7 / 2), Java tira los decimales y da 3. Poné .0 en al menos uno (7.0 / 2 o (double) a / b).',
        'El operador % también sirve para ciclos circulares (ej. índice % 7 repite los días de la semana sin salirse de rango).',
        'Cuidado con 0.1 + 0.2 en double: da 0.30000000000000004 por cómo se guardan los binarios.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int total = a + b;\nint limitado = Math.max(0, Math.min(100, x));',
          note: 'Para acotar un número entre mínimo y máximo había que anidar Math.max y Math.min.'
        },
        {
          ver: 'Java 17 LTS',
          code: 'BigDecimal subtotal = new BigDecimal("19.99");\nBigDecimal total = subtotal.multiply(new BigDecimal("3"));',
          note: 'Estándar consolidado en facturación y fintech para evitar errores de centavos.'
        },
        {
          ver: 'Java 21 LTS',
          code: 'int nota = Math.clamp(puntos, 0, 100);',
          note: 'Nuevo Math.clamp(valor, min, max): más claro y sin anidar max/min.'
        }
      ],
      hoy: 'Para contadores y lógica general se usan int y +=/++. Para plata, impuestos y bancos se usa siempre BigDecimal con RoundingMode.HALF_UP.',
      metodo: 'Asociación visual: imaginá los 7 alfajores repartidos entre 2 personas: / te dice cuántos enteros come cada una (3) y % cuántos quedan en la bandeja (1).'
    },
    4: {
      atajos: [
        { key: '"a".equals(b)', desc: 'Yoda check: evita NullPointerException si b llega null.' },
        { key: '.trim() / .strip()', desc: 'Quita espacios de los bordes antes de validar un texto.' },
        { key: 'Ctrl + /', desc: 'Comentar o descomentar rápido líneas en el editor.' },
        { key: '""" ... """', desc: 'Text Block (Java 15+): texto multilínea sin llenar de \\n ni +.' }
      ],
      trucos: [
        'NUNCA compares textos con ==: usá .equals() o .equalsIgnoreCase(). == compara si son la misma dirección de memoria, no si dicen lo mismo.',
        'String es inmutable: s.toUpperCase() NO cambia s; tenés que guardar el resultado (s = s.toUpperCase();).',
        'Para saber si un texto está vacío o solo tiene espacios, usá .isBlank() (Java 11+) en lugar de .trim().isEmpty().'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'String msg = "Hola " + nombre + "\\n" +\n  "Saldo: " + saldo;\nboolean vacio = s.trim().isEmpty();',
          note: 'Concatenar varias líneas obligaba a usar \\n y +, y limpiar espacios Unicode fallaba con trim().'
        },
        {
          ver: 'Java 11 LTS',
          code: 'boolean vacio = s.isBlank();\nString limpio = s.strip();\nString sep = "-".repeat(10);',
          note: 'Sumó isBlank(), strip() (Unicode), repeat(), lines().'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'String json = """\n  {"nombre": "%s", "edad": %d}\n  """.formatted(nombre, edad);',
          note: 'Text Blocks ("""") + .formatted(): mucho más limpio para JSON, SQL y plantillas.'
        }
      ],
      hoy: 'En proyectos Java 17/21 se usan Text Blocks para JSON/SQL, .formatted() para interpolar, .isBlank()/.strip() para validar entradas y StringBuilder si armás texto dentro de bucles.',
      metodo: 'Regla de oro en una frase: "Números con ==, textos con .equals(), textos vacíos con .isBlank()". Repetila antes de escribir cualquier if.'
    },
    5: {
      atajos: [
        { key: 'Integer.parseInt(s)', desc: 'Convierte texto "42" a int 42.' },
        { key: 'Double.parseDouble(s)', desc: 'Convierte texto "19.5" a double 19.5.' },
        { key: 'String.valueOf(n)', desc: 'Convierte cualquier primitivo a String (también seguro con null).' },
        { key: 'Math.abs / pow / sqrt', desc: 'Valor absoluto, potencia y raíz cuadrada sin importar nada.' }
      ],
      trucos: [
        '(int) 3.9 NO redondea a 4: corta la parte decimal y devuelve 3. Para redondear usá Math.round(3.9) (que devuelve long).',
        'Convertir "1500.50" con Integer.parseInt explota con NumberFormatException; usá Double.parseDouble o limpiá primero.',
        'De int a double Java convierte solo (no pierde datos); de double a int te exige escribir (int) para confirmar que aceptás perder decimales.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int n = Integer.parseInt("42");\nint r = (int) Math.round(3.6);\ndouble raiz = Math.sqrt(16);',
          note: 'Math.round(double) devuelve long, por eso hace falta (int) si querés guardarlo en un int.'
        },
        {
          ver: 'Java 17 LTS',
          code: 'BigDecimal m = new BigDecimal("3.456")\n  .setScale(2, RoundingMode.HALF_UP);',
          note: 'Redondeo comercial exacto con escala controlada en aplicaciones de negocio.'
        },
        {
          ver: 'Java 21 LTS',
          code: 'int seguro = Math.clamp(valor, 1, 10);\n// RandomGenerator.getDefault() desde 17',
          note: 'Nuevas utilidades en Math y la API RandomGenerator más moderna que java.util.Random.'
        }
      ],
      hoy: 'Para parsear datos de formularios/JSON se usan DTOs o parseadores con manejo de NumberFormatException; para redondeo monetario, BigDecimal.setScale().',
      metodo: 'Metáfora del embudo: int cabe fácil en double (pasa solo); double no cabe entero en int (tenés que cortar a la fuerza con (int) y asumir la pérdida).'
    },
    6: {
      atajos: [
        { key: 'Ctrl + Shift + Enter', desc: 'IntelliJ: completa ; y llaves faltantes de la línea actual.' },
        { key: 'Ctrl + D', desc: 'IntelliJ: duplicar la línea actual (VS Code: Shift + Alt + ↓).' },
        { key: 'soutv + Tab', desc: 'Imprimir rápido cada variable para chequear tu cuenta paso a paso.' },
        { key: 'Alt + Enter', desc: 'IntelliJ: arreglo rápido sugerido (VS Code: Ctrl + .).' }
      ],
      trucos: [
        'Encadená métodos de String de izquierda a derecha: nombre.trim().toUpperCase() primero limpia y después pasa a mayúsculas.',
        'En un examen revisá tres cosas antes de ejecutar: ¿punto en decimales?, ¿división entera o decimal?, ¿espacios exactos en println?',
        'Probá mentalmente tu código con otro juego de datos: si solo funciona para el ejemplo fijo, te faltó usar variables.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int prom = (n1 + n2 + n3) / 3;\nString out = "PROMEDIO: " + prom;',
          note: 'Clásico: división entera exacta cuando te piden truncar decimales.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'var limpio = nombre.strip().toUpperCase();\nvar out = "NOMBRE: %s\\nPROMEDIO: %d".formatted(limpio, prom);',
          note: 'Código más corto, legible y seguro con espacios Unicode usando strip() y formatted().'
        }
      ],
      hoy: 'En pruebas técnicas iniciales se evalúa exactamente esta base: limpiar entradas, no perder decimales por accidente y mantener salidas claras y reproducibles.',
      metodo: 'Checklist E-P-S (Entrada → Proceso → Salida): antes de programar escribí 3 comentarios: qué datos entran, qué cuenta hacés y qué imprimís.'
    },
    7: {
      atajos: [
        { key: 'ifn + Tab', desc: 'IntelliJ: genera if (x == null) { } automáticamente.' },
        { key: 'inn + Tab', desc: 'IntelliJ: genera if (x != null) { } automáticamente.' },
        { key: 'cond ? a : b', desc: 'Operador ternario: if/else corto en una sola expresión.' },
        { key: 'Ctrl + Shift + ↑/↓', desc: 'Mover una rama completa hacia arriba o abajo sin copiar/pegar.' }
      ],
      trucos: [
        'Ordená else if de lo más estricto a lo más amplio (>= 90 antes que >= 75); si no, el 95 entra en >= 75 y nunca llega a Excelente.',
        'Usá retornos tempranos (guard clauses) para evitar "flechas" de 5 if anidados uno adentro del otro.',
        'Cuidado con poner ; justo después del paréntesis: if (x > 5); { ... } rompe la condición sin avisar.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'String cat;\nif (nota >= 90) cat = "Excelente";\nelse cat = "Regular";',
          note: 'Patrón imperativo clásico.'
        },
        {
          ver: 'Java 17 LTS',
          code: 'String cat = (nota >= 90) ? "Excelente" : "Regular";\nif (obj instanceof String s) {\n  System.out.println(s.length());\n}',
          note: 'Ternario para dos opciones simples y pattern matching con instanceof (Java 16+).'
        },
        {
          ver: 'Java 21 LTS',
          code: 'if (obj instanceof String s && !s.isBlank()) {\n  System.out.println(s.toUpperCase());\n}',
          note: 'El patrón se combina directo con condiciones extra y evita casts manuales.'
        }
      ],
      hoy: 'Se priorizan guard clauses (salir temprano si algo es inválido) y ternarios simples. Los if anidados profundos suelen marcarse en code review.',
      metodo: 'Test de los bordes: probá siempre tu if con el número exacto del límite (89, 90, 91), no solo con uno del medio como 95.'
    },
    8: {
      atajos: [
        { key: 'case 1, 2 ->', desc: 'Switch moderno (Java 14+): múltiples valores y sin break.' },
        { key: 'yield', desc: 'Devuelve un valor desde un bloque { } dentro de una switch expression.' },
        { key: 'Alt + Enter', desc: 'En IntelliJ convierte un switch viejo con break a flechas -> con un clic.' }
      ],
      trucos: [
        'En el switch clásico con : SIEMPRE poné break; salvo que busques fall-through intencional (error número 1 en principiantes).',
        'No te olvides del default para manejar opciones inesperadas o inválidas.',
        'Si dos casos hacen exactamente lo mismo, en Java 14+ podés agruparlos en una línea: case 6, 7 -> "Finde";'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'switch (dia) {\n  case 1: nombre = "Lunes"; break;\n  case 2: nombre = "Martes"; break;\n  default: nombre = "Inválido";\n}',
          note: 'Más largo y peligroso si olvidás un break.'
        },
        {
          ver: 'Java 14/17 LTS',
          code: 'String nombre = switch (dia) {\n  case 1 -> "Lunes";\n  case 2 -> "Martes";\n  case 6, 7 -> "Finde";\n  default -> "Inválido";\n};',
          note: 'Switch expression: devuelve valor directo, no necesita break y el compilador exige cubrir todos los casos.'
        },
        {
          ver: 'Java 21 LTS',
          code: 'String tipo = switch (obj) {\n  case Integer i when i > 0 -> "Positivo";\n  case String s -> "Texto: " + s;\n  default -> "Otro";\n};',
          note: 'Pattern matching for switch + guardas when.'
        }
      ],
      hoy: 'En proyectos Java 17/21 prácticamente todo código nuevo usa switch con flechas (->) y lo asigna directo a una variable.',
      metodo: 'Pensá en el tablero de un ascensor: apretás un botón fijo (1, 2, 3) y te lleva directo sin bajar piso por piso (eso es break).'
    },
    9: {
      atajos: [
        { key: '&& / || / !', desc: 'Y lógico, O lógico y negación con cortocircuito.' },
        { key: 'isActive', desc: 'Escribí if (activo) en vez de if (activo == true).' },
        { key: '!lista.isEmpty()', desc: 'Mucho más legible que lista.size() > 0.' }
      ],
      trucos: [
        '&& tiene prioridad sobre ||: si mezclás ambos, poné siempre paréntesis para no llevarte sorpresas.',
        'Cortocircuito: en (s != null && s.length() > 3), si s es null Java NO evalúa la segunda parte y evitás el crash.',
        'Truco de De Morgan: !(a && b) es lo mismo que (!a || !b). Útil para simplificar negaciones confusas.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'if (edad >= 18 && tieneEntrada == true) {\n  entrar();\n}',
          note: 'Evitá == true / == false: la variable booleana ya es una pregunta.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'boolean puedeEntrar = edad >= 18 && tieneEntrada;\nif (puedeEntrar) {\n  entrar();\n}',
          note: 'Nombrar la condición booleana antes del if convierte lógica compleja en español claro.'
        }
      ],
      hoy: 'En código limpio profesional se extraen condiciones compuestas a variables o métodos booleanos con nombre claro (esMayorDeEdad, puedeComprar).',
      metodo: 'Tabla de 2 palabras: && es "TODOS sí"; || es "AL MENOS UNO sí"; ! es "da vuelta el resultado".'
    },
    10: {
      atajos: [
        { key: 'try (Scanner sc = ...)', desc: 'Try-with-resources: cierra Scanner automáticamente al salir.' },
        { key: 'Integer.parseInt(sc.nextLine())', desc: 'Evita el clásico bug del Enter suelto después de nextInt().' },
        { key: 'sc.useLocale(Locale.US)', desc: 'Fuerza punto decimal aunque Windows esté en español.' }
      ],
      trucos: [
        'Si usás nextInt() y luego nextLine(), el segundo lee una cadena vacía (el Enter pendiente). Solución: leé siempre con nextLine() y parseá.',
        'En una PC en español nextDouble() puede esperar COMA (1,75) en vez de punto: configurar Locale.US lo evita.',
        'En ejercicios de esta web, Scanner lee de la entrada simulada que aparece arriba de la consola.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'Scanner sc = new Scanner(System.in);\nString nombre = sc.nextLine();\nint edad = Integer.parseInt(sc.nextLine());\nsc.close();',
          note: 'Forma clásica en consola (ojo: cerrar System.in impide volver a leerlo más tarde).'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'var sc = new Scanner(System.in);\nvar linea = sc.nextLine().strip();\n// En Java 25: IO.readln("Nombre: ");',
          note: 'En Java real de empresa se reciben datos por HTTP/JSON o archivos; Scanner queda para CLI y aprendizaje.'
        }
      ],
      hoy: 'Scanner se usa en aprendizaje, entrevistas de consola y scripts chicos; en producción backend los datos llegan por HTTP (REST), formularios o colas.',
      metodo: 'Regla anti-bug del buffer: "Todo lo leo como línea (nextLine) y si es número lo convierto (parseInt/parseDouble)". Cero saltos fantasma.'
    },
    11: {
      atajos: [
        { key: 'Ctrl + C', desc: 'En una terminal real: corta un bucle infinito de emergencia.' },
        { key: 'break / continue', desc: 'break corta todo el bucle; continue salta solo la vuelta actual.' },
        { key: 'do { } while (cond);', desc: 'Variante que se ejecuta al menos 1 vez (ideal para menús).' }
      ],
      trucos: [
        'Antes de ejecutar un while revisá una línea obligatoria: "¿qué variable cambia adentro para que la condición pase a false?"',
        'Si la condición es while (opcion != 0), iniciá opcion con un valor distinto de 0 o usá do-while.',
        'Un debug con System.out.println("vuelta " + i) adentro te salva en segundos si algo se repite de más.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int i = 1;\nwhile (i <= 5) {\n  System.out.println(i);\n  i++;\n}',
          note: 'Control explícito de condición y avance.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'String linea;\nwhile ((linea = reader.readLine()) != null) {\n  procesar(linea);\n}',
          note: 'Sigue siendo idéntico y súper usado para leer streams, colas y reintentos con condición abierta.'
        }
      ],
      hoy: 'while se prefiere cuando NO sabés cuántas vueltas habrá (reintentos, leer hasta fin de archivo, menús); cuando sí sabés el límite, se usa for o streams.',
      metodo: 'Pregunta filtro: "¿Sé cuántas vueltas doy antes de empezar?" -> NO = while (revolver el café hasta que se disuelva).'
    },
    12: {
      atajos: [
        { key: 'fori + Tab', desc: 'IntelliJ: arma for (int i = 0; i < ; i++) automáticamente.' },
        { key: 'iter + Tab', desc: 'IntelliJ: arma el for-each sobre la última lista/array.' },
        { key: 'IntStream.range(0, n)', desc: 'Versión funcional moderna para rangos de números.' }
      ],
      trucos: [
        'Usá i < n si arrancás en 0 (recorre n elementos: 0..n-1). Usá i <= n si arrancás en 1 y querés incluir n.',
        'Para ir de atrás hacia adelante: for (int i = n - 1; i >= 0; i--).',
        'Un acumulador (int suma = 0;) se declara SIEMPRE afuera del for; si va adentro, se reinicia en 0 cada vuelta.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'for (int i = 0; i < notas.length; i++) {\n  System.out.println(notas[i]);\n}',
          note: 'Útil cuando necesitás el índice i.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'for (int nota : notas) {\n  System.out.println(nota);\n}\nIntStream.rangeClosed(1, 5).forEach(System.out::println);',
          note: 'for-each evita errores de índice y Streams simplifica transformaciones en colecciones.'
        }
      ],
      hoy: 'for-each para recorrer sin índice, fori clásico cuando importa la posición i, y Streams para filtrar/sumar/transformar listas.',
      metodo: 'Las 3 partes del for como un viaje: "Arranco en (i=0) · Sigo mientras (i<n) · Avanzo de a (i++)".'
    },
    13: {
      atajos: [
        { key: 'Arrays.toString(arr)', desc: 'Imprime [1, 2, 3] en vez de la dirección rara [I@3b07d329.' },
        { key: 'Arrays.sort(arr)', desc: 'Ordena el array en el lugar.' },
        { key: 'arr.length', desc: 'Cantidad de casillas (SIN paréntesis, distinto a String.length()).' }
      ],
      trucos: [
        'Último elemento válido: arr[arr.length - 1]. Poner <= arr.length dispara ArrayIndexOutOfBoundsException.',
        'No hagas System.out.println(arr) directo: usá Arrays.toString(arr) o recorrelo.',
        'Un array NO puede crecer ni achicarse después de crearse; si necesitás agregar/quitar, usá ArrayList.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int[] nums = {5, 2, 9};\nList<String> lista = Arrays.asList("a", "b");',
          note: 'Arrays.asList tiene tamaño fijo pero deja modificar elementos.'
        },
        {
          ver: 'Java 11/17/21 LTS',
          code: 'int[] nums = {5, 2, 9};\nvar lista = List.of("a", "b");\nint max = Arrays.stream(nums).max().orElse(0);',
          note: 'List.of() (Java 9+) crea listas inmutables en una línea, preferidas sobre arrays en negocio.'
        }
      ],
      hoy: 'En el código de negocio casi siempre se prefiere List<T> / ArrayList; los arrays puros se reservan para buffers binarios, rendimiento extremo y sintaxis puntual.',
      metodo: 'Regla de la huevera: si tiene 6 lugares, las etiquetas son 0, 1, 2, 3, 4 y 5. El 6 no existe.'
    },
    14: {
      atajos: [
        { key: 'List.stream()', desc: 'Atajo funcional moderno en Java (filtrar, mapear, reducir).' },
        { key: '()->', desc: 'Lambda: función corta que se pasa como dato.' },
        { key: '::', desc: 'Referencia a método (ej. System.out::println).' }
      ],
      trucos: [
        'Imperativo = decís CÓMO paso a paso; Declarativo/Funcional = decís QUÉ resultado querés.',
        'Java es multiparadigma: mezcla POO (clases/objetos) con funcional (lambdas y streams) desde Java 8.',
        'No memorices definiciones de memoria: asociá cada paradigma con un ejemplo real (POO = objeto Auto, Funcional = filtrar lista).'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'list.stream().filter(n -> n > 10).count();',
          note: 'El gran punto de inflexión: Java sumó programación funcional con lambdas y streams.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'record Pedido(String id, double total) {}\nvar grandes = pedidos.stream()\n  .filter(p -> p.total() > 1000).toList();',
          note: 'Programación orientada a datos (records + sealed + pattern matching) combinada con funcional.'
        }
      ],
      hoy: 'Hoy se trabaja en estilo híbrido: arquitectura con objetos/servicios + lógica de listas en estilo funcional con streams y datos inmutables con records.',
      metodo: 'Cuatro palabras clave: Imperativo (pasos), Estructurado (if/for), POO (moldes y objetos), Funcional (transformar datos sin mutarlos).'
    },
    15: {
      atajos: [
        { key: 'Shift + F9', desc: 'IntelliJ: depurar (debug) paso a paso en vez de adivinar.' },
        { key: 'Ctrl + Shift + F', desc: 'Buscar en todo el proyecto.' },
        { key: 'Alt + Shift + F10', desc: 'Elegir qué main ejecutar cuando tenés varios.' }
      ],
      trucos: [
        'En un integrador dividí el problema en 3 mini-bloques: leer/preparar datos, recorrer con reglas (for + if), imprimir resumen.',
        'No intentes escribir las 40 líneas de golpe: ejecutá cada 5 líneas para validar que vas bien.',
        'Verificá los casos borde: ¿qué pasa si la lista está vacía o todos los números son iguales?'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'int max = nums[0];\nfor (int n : nums) if (n > max) max = n;',
          note: 'Búsqueda clásica del máximo.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'int max = Arrays.stream(nums).max().orElseThrow();',
          note: 'Ambas son válidas; en entrevistas suelen valorar que sepas hacerlo también con el bucle.'
        }
      ],
      hoy: 'Las pruebas técnicas junior combinan bucles, condicionales y manejo de arrays/listas en ejercicios tipo cajero, notas o carrito de compras.',
      metodo: 'Estrategia "divide y vencerás": hacé primero que compile e imprima 1 dato, después sumá el bucle, y al final el formato exacto.'
    },
    16: {
      atajos: [
        { key: 'Ctrl + Alt + M', desc: 'IntelliJ: selecciona un bloque y extrae automáticamente un método limpio (VS Code: Ctrl + Shift + R).' },
        { key: 'Ctrl + B', desc: 'Saltar directo a la definición del método (o Ctrl + clic).' },
        { key: 'Alt + ←', desc: 'Volver al lugar desde donde llamaste al método.' }
      ],
      trucos: [
        'Un método void hace una acción (imprimir, guardar, enviar), no devuelve un valor para guardar en una variable.',
        'Si estás copiando y pegando el mismo bloque de 4 líneas dos veces, es señal de crear un método.',
        'Usá verbos en infinitivo o imperativo claro: imprimirResumen, saludarUsuario, validarEdad.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'static void saludar(String nombre) {\n  System.out.println("Hola " + nombre);\n}',
          note: 'Un método declarado pero NO llamado nunca se ejecuta.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'static void saludar(String nombre) {\n  Objects.requireNonNull(nombre, "nombre requerido");\n  System.out.println("Hola " + nombre);\n}',
          note: 'Los métodos modernos validan rápido sus parámetros al inicio (fail fast).'
        }
      ],
      hoy: 'En empresas los métodos suelen ser cortos (10–25 líneas) y con una sola responsabilidad clara para que sean fáciles de leer y testear.',
      metodo: 'Analogía del control remoto: cada botón (método) tiene una etiqueta clara y encapsula los cables internos.'
    },
    17: {
      atajos: [
        { key: 'return', desc: 'Entrega el resultado y termina inmediatamente ese método.' },
        { key: 'Alt + Enter', desc: 'IntelliJ: genera el método completo cuando ya escribiste cómo querés llamarlo.' },
        { key: 'Ctrl + P', desc: 'Muestra los parámetros que espera el método dentro de los paréntesis.' }
      ],
      trucos: [
        'Un método que devuelve valor (int, double, String) es más fácil de probar y reutilizar que uno que solo hace println.',
        'Si Java dice "missing return statement", revisá que TODAS las ramas (incluido el else) devuelvan algo.',
        'Podés usar el retorno directo sin variable intermedia: return a + b; o return edad >= 18;.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'static double promedio(int a, int b) {\n  return (a + b) / 2.0;\n}',
          note: 'Ojo con / 2.0 para no truncar.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'static Optional<String> buscar(String id) {\n  return id.isBlank() ? Optional.empty() : Optional.of("OK");\n}',
          note: 'Cuando un método puede no encontrar resultado, hoy se prefiere devolver Optional en vez de null.'
        }
      ],
      hoy: 'Separar cálculo (métodos con return) de presentación (imprimir o devolver JSON) es la base del backend y del testing unitario con JUnit.',
      metodo: 'Pensá en una licuadora: le metés fruta (parámetros) y te devuelve un licuado (return) que vos decidís si tomar o guardar.'
    },
    18: {
      atajos: [
        { key: 'new Clase()', desc: 'Crea una nueva instancia (objeto) en memoria Heap.' },
        { key: 'Alt + Insert', desc: 'IntelliJ: genera constructor, getters, setters, toString y equals.' },
        { key: 'this.', desc: 'Se refiere a "este mismo objeto" (útil cuando parámetro y atributo se llaman igual).' }
      ],
      trucos: [
        'La clase es el plano/molde (se escribe en PascalCase: CuentaBancaria); los objetos son cada instancia real creada con new.',
        'No confundas == (¿son exactamente el mismo objeto en memoria?) con .equals() (¿tienen el mismo contenido?).',
        'Cada objeto guarda su propia copia de los atributos no estáticos; los static se comparten entre todos.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'public class Punto {\n  private final int x, y;\n  // + constructor, getters, equals, hashCode, toString...\n}',
          note: 'Hasta Java 15, crear una clase solo para datos llevaba 40–60 líneas repetitivas (record es estándar desde Java 16).'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'public record Punto(int x, int y) {}',
          note: 'Un record genera constructor, getters x()/y(), equals, hashCode y toString en 1 línea.'
        }
      ],
      hoy: 'Clases normales para entidades con comportamiento/estado mutable; records para DTOs, mensajes y objetos de valor inmutables.',
      metodo: 'Diferencia rápida: "Clase = molde de galletitas; Objeto = cada galletita ya horneada (con su propio sabor o chispas)".'
    },
    19: {
      atajos: [
        { key: 'Alt + Insert → Constructor', desc: 'IntelliJ genera el constructor y asigna this.campo = campo solo.' },
        { key: 'this(...)', desc: 'Llama a otro constructor de la misma clase (constructor chaining).' },
        { key: 'super(...)', desc: 'Llama al constructor de la clase padre (siempre primera línea).' }
      ],
      trucos: [
        'El constructor NO lleva tipo de retorno (ni siquiera void) y se llama exactamente igual que la clase.',
        'Si escribís un constructor con parámetros, Java deja de crear el constructor vacío por defecto.',
        'Validá los datos obligatorios dentro del constructor para no dejar nacer objetos en estado inválido.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'class Producto {\n  String nombre;\n  Producto(String nombre) { this.nombre = nombre; }\n}',
          note: 'Asignación manual de cada atributo.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'record Producto(String nombre, double precio) {\n  Producto {\n    if (precio < 0) throw new IllegalArgumentException();\n  }\n}',
          note: 'Compact constructor de record: valida sin tener que repetir this.campo = campo.'
        }
      ],
      hoy: 'Se favorece la inyección e inicialización completa por constructor (sin dejar objetos "a medio armar" con 10 setters).',
      metodo: 'Un constructor es el "control de calidad al nacer": si el objeto nace con datos válidos, ahorrás errores en todo el programa.'
    },
    20: {
      atajos: [
        { key: 'private', desc: 'Protege el atributo para que nadie lo rompa desde afuera.' },
        { key: 'Alt + Insert → Getter/Setter', desc: 'Generación instantánea de getters y setters.' },
        { key: 'final', desc: 'Hace que el campo no pueda reasignarse después de construirse.' }
      ],
      trucos: [
        'No generes setters ciegos para todo: si un saldo no debería poder ponerse en negativo, exponé retirar(monto) con validación.',
        'Un getter de boolean se llama isActivo() en Java tradicional (en records se llama activo()).',
        'Encapsular te permite cambiar cómo se guarda un dato adentro sin romper a quienes usan tu clase.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'public class Cuenta {\n  private double saldo;\n  public double getSaldo() { return saldo; }\n  public void depositar(double m) { if (m > 0) saldo += m; }\n}',
          note: 'JavaBeans clásico con private + getters/métodos de dominio.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: '// Para datos inmutables:\npublic record ClienteDTO(String nombre, String email) {}\n// En clases con reglas, seguir usando private + métodos de negocio',
          note: 'Menos setters públicos, más objetos inmutables y métodos con nombre de negocio.'
        }
      ],
      hoy: 'Lombok (@Getter/@Builder) se sigue viendo en proyectos legacy, pero en Java 17/21 nuevo muchos equipos eligen records + constructores validados.',
      metodo: 'Analogía del cajero automático: no podés meter la mano en la bóveda y cambiar el saldo (private); solo apretás botones permitidos (depositar / extraer).'
    },
    21: {
      atajos: [
        { key: '@Override', desc: 'Ponelo siempre al sobrescribir: el compilador te avisa si tipeaste mal el nombre.' },
        { key: 'super.', desc: 'Accede a métodos o constructores de la clase padre.' },
        { key: 'Ctrl + O', desc: 'IntelliJ: muestra lista rápida de métodos heredados para sobrescribir.' }
      ],
      trucos: [
        'En Java se hereda de UNA sola clase (extends), pero podés implementar varias interfaces (implements A, B).',
        'Aplicá el test "ES UN": Perro ES UN Animal (herencia). Auto TIENE UN Motor (composición: atributo, no extends).',
        'La llamada super(...) debe ir siempre en la primera línea del constructor hijo.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'class Perro extends Animal {\n  @Override void hablar() { System.out.println("Guau"); }\n}',
          note: 'Herencia abierta: cualquiera podía extender una clase no-final.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'public sealed class Pago permits Tarjeta, Efectivo {}\nfinal class Tarjeta extends Pago {}\nfinal class Efectivo extends Pago {}',
          note: 'sealed classes (Java 17+): controlás exactamente qué subclases están permitidas.'
        }
      ],
      hoy: 'La regla industrial es "composición antes que herencia". Usá herencia solo para relaciones verdaderas ES-UN y sealed cuando el dominio es cerrado.',
      metodo: 'Regla de los 2 segundos: si te cuesta decir "X ES UN Y" en español natural, no uses extends — usá un atributo.'
    },
    22: {
      atajos: [
        { key: 'Ctrl + Alt + B', desc: 'IntelliJ: ir a las implementaciones reales de un método polimórfico.' },
        { key: 'instanceof Tipo x', desc: 'Pattern matching (Java 16+): verifica y castea en una sola línea.' }
      ],
      trucos: [
        'El tipo de la VARIABLE decide qué métodos podés escribir al compilar; el tipo del OBJETO REAL decide cuál se ejecuta.',
        'Polimorfismo elimina cadenas eternas de if (tipo.equals("perro")) ... else if (tipo.equals("gato")).',
        'Programá contra el tipo más general posible (List<String> lista = new ArrayList<>(), no ArrayList<String> lista = ...).'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'Animal a = new Perro();\na.hablar(); // "Guau"\nif (a instanceof Perro) { Perro p = (Perro) a; }',
          note: 'Para usar un método exclusivo del hijo hacía falta cast manual.'
        },
        {
          ver: 'Java 21 LTS',
          code: 'double area = switch (forma) {\n  case Circulo c -> Math.PI * c.r() * c.r();\n  case Rectangulo r -> r.w() * r.h();\n};',
          note: 'Pattern matching en switch (estándar desde Java 21; en 17 era vista previa): como expresión, devuelve el área. Con una interfaz sealed, el compilador exige cubrir todos los casos.'
        }
      ],
      hoy: 'Polimorfismo mediante interfaces + inyección de dependencias es el corazón de Spring Boot y de los plugins intercambiables.',
      metodo: 'Analogía del enchufe: la pared no sabe si conectaste una lámpara, un cargador o una tostadora — todos responden a "dar corriente".'
    },
    23: {
      atajos: [
        { key: 'Ctrl + I', desc: 'IntelliJ: implementa automáticamente todos los métodos de la interfaz.' },
        { key: 'default method', desc: 'Método con cuerpo dentro de una interfaz (desde Java 8).' },
        { key: '@FunctionalInterface', desc: 'Interfaz con 1 solo método abstracto (usable como lambda).' }
      ],
      trucos: [
        'Clase abstracta = base común con atributos/código compartido (ES UN). Interfaz = contrato de capacidad (PUEDE HACER).',
        'Una clase puede implementar múltiples interfaces (implements Volador, Nadador), pero extender una sola clase.',
        'No podés hacer new sobre una clase abstracta ni sobre una interfaz; necesitás una clase concreta que la implemente.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'interface Notificador {\n  void enviar(String msg);\n  default void saludar() { enviar("Hola"); }\n}',
          note: 'Java 8 permitió default y static methods en interfaces sin romper implementaciones viejas.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'public sealed interface Resultado permits Ok, Error {}\npublic record Ok(String data) implements Resultado {}\npublic record Error(String msg) implements Resultado {}',
          note: 'Combinación top de Java moderno: sealed interface + records para modelar resultados seguros.'
        }
      ],
      hoy: 'En backend Java se definen contratos con interfaces (PaymentGateway, UserRepository) para poder cambiar proveedor o mockear fácil en tests.',
      metodo: 'Regla simple: "Si compartís estado/atributos -> abstract class. Si compartís solo un contrato de qué hacer -> interface".'
    },
    24: {
      atajos: [
        { key: 'List<String> l = new ArrayList<>()', desc: 'Operador diamante <>: no repetís String a la derecha.' },
        { key: 'List.of(...)', desc: 'Lista inmutable en una sola línea (Java 9+).' },
        { key: 'removeIf(x -> ...)', desc: 'Borra elementos que cumplen condición sin romper el bucle.' }
      ],
      trucos: [
        'No uses genéricos con primitivos (ArrayList<int> falla); usá clases wrapper: ArrayList<Integer>, Double, Boolean.',
        'NUNCA borres elementos dentro de un for-each común (ConcurrentModificationException): usá .removeIf(...) o un Iterator.',
        'Recordá: String usa .length(), array usa .length, ArrayList/List usa .size().'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'List<String> nombres = new ArrayList<String>();\nnombres.add("Ana");\nnombres.removeIf(n -> n.startsWith("A"));',
          note: 'Colecciones mutables clásicas.'
        },
        {
          ver: 'Java 11/17 LTS',
          code: 'var fijos = List.of("Ana", "Luis");\nvar filtrados = fijos.stream().filter(n -> n.length() > 3).toList();',
          note: '.toList() (Java 16+) acorta el viejo .collect(Collectors.toList()).'
        },
        {
          ver: 'Java 21 LTS',
          code: 'String primero = lista.getFirst();\nString ultimo = lista.getLast();',
          note: 'Sequenced Collections (Java 21): chau lista.get(lista.size() - 1)!'
        }
      ],
      hoy: 'Se declara siempre con la interfaz List<T>, se crean constantes con List.of() y se manipulan con streams + .toList().',
      metodo: 'Trío de tamaños en Java: texto = .length() (paréntesis), array = .length (sin nada), lista = .size(). Anotalo en un post-it.'
    },
    25: {
      atajos: [
        { key: 'src/main/java', desc: 'Carpeta estándar de código fuente en Maven y Gradle.' },
        { key: 'src/test/java', desc: 'Carpeta estándar de pruebas automatizadas JUnit.' },
        { key: 'dominio.empresa.app', desc: 'Convención de paquetes en minúsculas e inverso al dominio.' }
      ],
      trucos: [
        'El paquete (package com.kiosco.service;) debe coincidir exactamente con las carpetas dentro de src/main/java.',
        'No metas todo en una sola carpeta ni en una sola clase Main: separá model, service, repository/ui.',
        'Usá src/main/resources para archivos de configuración (application.properties, SQL, plantillas).'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'src/\n  com/miapp/Main.java (Ant / Eclipse manual)',
          note: 'Antes había proyectos con carpetas arbitrarias y JARs copiados a mano.'
        },
        {
          ver: 'Java 17/21 + Maven/Gradle',
          code: 'pom.xml (o build.gradle)\nsrc/main/java/com/kiosco/...\nsrc/main/resources/\nsrc/test/java/com/kiosco/...',
          note: 'Estructura universal que cualquier IDE, CI y desarrollador entiende al abrir el repo.'
        }
      ],
      hoy: 'Prácticamente el 100% de proyectos Java profesionales usan la estructura Maven/Gradle (y muchas veces paquetes por funcionalidad/feature).',
      metodo: 'Imaginá un placard: main/java es la ropa de todos los días, resources son los accesorios, test/java son los controles de calidad.'
    },
    26: {
      atajos: [
        { key: 'Path.of("datos.txt")', desc: 'API moderna NIO.2 (Java 11+) mucho más cómoda que File.' },
        { key: 'Files.readString(path)', desc: 'Lee todo un archivo chico en 1 sola línea (UTF-8 por defecto).' },
        { key: 'try (var br = ...)', desc: 'Try-with-resources cierra el archivo aunque haya un error.' }
      ],
      trucos: [
        'Indicá siempre UTF-8 (StandardCharsets.UTF_8) si usás FileReader/FileWriter para no romper tildes ni ñ en Windows.',
        'Nunca dejes un archivo abierto sin cerrar: usá try-with-resources siempre.',
        'Para archivos gigantes no uses readAllLines() (llena la RAM): procesá línea por línea con Files.newBufferedReader().'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {\n  String l;\n  while ((l = br.readLine()) != null) System.out.println(l);\n}',
          note: 'Bastante verboso para leer un texto simple.'
        },
        {
          ver: 'Java 11/17/21 LTS',
          code: 'Path p = Path.of("a.txt");\nFiles.writeString(p, "Hola Java");\nString todo = Files.readString(p);',
          note: 'NIO.2 moderno: legible, seguro y UTF-8 por defecto.'
        }
      ],
      hoy: 'En Java moderno se prefiere java.nio.file (Path + Files) sobre la vieja clase java.io.File; en backend cloud los archivos grandes van a S3/Cloud Storage.',
      metodo: 'Las 3 fases de un archivo: Abrir (try-with-resources) → Usar (leer/escribir con UTF-8) → Cerrar (solo al salir del bloque).'
    },
    27: {
      atajos: [
        { key: 'Ctrl + Alt + T', desc: 'IntelliJ: rodea el bloque seleccionado con try / catch automáticamente.' },
        { key: 'catch (A | B e)', desc: 'Multi-catch (Java 7+): atrapa dos excepciones iguales en una línea.' },
        { key: 'e.getMessage()', desc: 'Obtiene el detalle legible del error.' }
      ],
      trucos: [
        'Ordená los catch de lo más ESPECÍFICO a lo más GENERAL (NumberFormatException antes que Exception).',
        'NUNCA dejes un catch (Exception e) {} vacío: te oculta el error y hace imposible encontrar bugs.',
        'No uses try/catch para lógica normal (por ejemplo, si podés validar antes con un if, es más claro y rápido).'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'try {\n  int n = Integer.parseInt(txt);\n} catch (NumberFormatException e) {\n  log.warn("No es número: " + txt);\n}',
          note: 'Manejo explícito y limpio.'
        },
        {
          ver: 'Java 17/21 + Spring',
          code: '// En APIs: no llenar cada método de try/catch;\n// se usa @RestControllerAdvice global.',
          note: 'Cada capa maneja solo los errores que puede resolver; los demás se propagan al manejador central.'
        }
      ],
      hoy: 'En apps reales se prefiere lanzar excepciones de dominio significativas y registrarlas con un logger (SLF4J), no printStackTrace().',
      metodo: 'Regla del "silencio mortal": un catch vacío es como desconectar la alarma de incendio porque hacía ruido.'
    },
    28: {
      atajos: [
        { key: 'F8 / F7 / F9', desc: 'Debug IntelliJ: Step Over (F8), Step Into (F7), Resume (F9).' },
        { key: 'RuntimeException', desc: 'Base para excepciones unchecked modernas de negocio.' },
        { key: 'super(mensaje)', desc: 'En tu excepción propia, pasale siempre el mensaje al padre.' }
      ],
      trucos: [
        'Al leer un stack trace, ignorá las líneas de librerías internas y buscá la PRIMERA línea que pertenezca a tu paquete.',
        'Poné un breakpoint y mirá los valores reales en vez de cambiar líneas al azar "a ver si anda".',
        'Elegí nombres de excepción que cuenten el problema: SaldoInsuficienteException, UsuarioNoEncontradoException.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'public class SaldoInsuficienteException extends Exception {\n  public SaldoInsuficienteException(String msg) { super(msg); }\n}',
          note: 'Checked exception: obligaba a poner throws o try/catch en todos los llamadores.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'public class SaldoInsuficienteException extends RuntimeException {\n  public SaldoInsuficienteException(String msg) { super(msg); }\n}',
          note: 'Unchecked (RuntimeException): código mucho más limpio en capas Spring y lambdas.'
        }
      ],
      hoy: 'Los equipos Java modernos usan mayormente excepciones propias que extienden RuntimeException, acompañadas de códigos HTTP adecuados en APIs.',
      metodo: 'Receta de debugging en 3 pasos: 1) Reproducí el error, 2) Poné un breakpoint antes de la línea que explota, 3) Leé cada variable.'
    },
    29: {
      atajos: [
        { key: 'Alt + Insert', desc: 'Armar rápido constructor, getters y toString de tus entidades.' },
        { key: 'Ctrl + Alt + M', desc: 'Separar cada opción del menú en un método propio.' },
        { key: 'do { ... } while', desc: 'Estructura natural para mostrar el menú hasta elegir 0 (Salir).' }
      ],
      trucos: [
        'Mantené el menú (Scanner + println) separado de tus clases de negocio (Cliente, Producto, Cuenta).',
        'Validá la entrada del menú con try/catch o parseInt para que escribir "hola" no cierre el programa.',
        'Mostrá siempre una confirmación clara después de agregar, borrar o listar.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'switch (opcion) {\n  case 1: agregar(); break;\n  case 0: salir = true; break;\n}',
          note: 'Menú tradicional con break.'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'switch (opcion) {\n  case 1 -> agregar();\n  case 2 -> listar();\n  case 0 -> salir = true;\n  default -> System.out.println("Opción inválida");\n}',
          note: 'Menú limpio y sin riesgo de olvidarse un break.'
        }
      ],
      hoy: 'Aunque las apps reales usan web/APIs en lugar de menús de consola, este patrón (separar UI de lógica POO) es exactamente la antesala de MVC y capas.',
      metodo: 'Construilo en capas: 1° la clase de datos, 2° la lista y operaciones en memoria, 3° recién ahí el menú que las llama.'
    },
    30: {
      atajos: [
        { key: 'git status', desc: 'Tu brújula: ejecutalo antes y después de cualquier comando.' },
        { key: 'git log --oneline -n 10', desc: 'Historial corto y legible de los últimos 10 commits.' },
        { key: 'git diff', desc: 'Ver línea por línea qué cambiaste antes de commitear.' }
      ],
      trucos: [
        'Commits chicos y con mensaje claro ("Validar edad en registro", no "cambios varios").',
        'Nunca trabajes directo en main en equipo: creá una rama por tarea o arreglo.',
        'Hacé git pull antes de empezar el día para evitar conflictos grandes al final.'
      ],
      versiones: [
        {
          ver: 'Flujo clásico',
          code: 'git checkout -b mi-rama\ngit add .\ngit commit -m "Mensaje"',
          note: 'checkout servía tanto para ramas como para archivos (a veces confuso).'
        },
        {
          ver: 'Git moderno (2.23+)',
          code: 'git switch -c mi-rama\ngit restore archivo.java\ngit status -sb',
          note: 'switch (ramas) y restore (archivos) son más claros y seguros.'
        }
      ],
      hoy: 'Git + GitHub/GitLab con Pull Requests (code review y CI automática) es obligatorio en prácticamente cualquier empleo de programación.',
      metodo: 'Tres zonas mentales: Working dir (tu escritorio) → Staging con add (la caja) → Repo con commit (el archivo sellado).'
    },
    31: {
      atajos: [
        { key: '.gitignore', desc: 'Evita subir target/, out/, .class, .idea/ y contraseñas.' },
        { key: 'git add -p', desc: 'Elegir qué cambios puntuales entran en cada commit.' },
        { key: 'git stash', desc: 'Guardar cambios temporales sin commitear para cambiar de rama.' }
      ],
      trucos: [
        'NUNCA subas archivos .env, claves API, ni la carpeta target/ o bin/ a Git.',
        'Si subiste una contraseña por error, borrala del historial y ROTÁ la clave igual (quedó expuesta).',
        'Configurá core.autocrlf o .gitattributes para evitar diffs falsos entre Windows y Linux.'
      ],
      versiones: [
        {
          ver: 'Proyecto sin .gitignore',
          code: '# Mal: archivos .class, out/ y .idea/\n# mezclados en cada commit',
          note: 'Genera conflictos innecesarios entre compañeros con distintos IDEs.'
        },
        {
          ver: 'Proyecto Java moderno',
          code: 'target/\nbuild/\n*.class\n.idea/\n*.env\napplication-local.properties',
          note: 'Plantilla estándar: solo se versiona código fuente, pom.xml/build.gradle y tests.'
        }
      ],
      hoy: 'Todo repositorio Java moderno trae .gitignore, mvnw/mvnw.cmd (wrapper) y README.md con comandos para levantar el proyecto en 1 minuto.',
      metodo: 'Checklist antes de push: git status limpio · ¿sin contraseñas? · ¿sin target/? · ¿corrieron los tests?'
    },
    32: {
      atajos: [
        { key: 'Ctrl + K / Alt + 9', desc: 'IntelliJ: abrir ventana de Commit y panel de Git integrado.' },
        { key: 'Shift + Shift', desc: 'IntelliJ: "Search Everywhere" — busca archivos, clases, acciones y ajustes.' },
        { key: 'Ctrl + Shift + P', desc: 'VS Code: paleta de comandos para todo.' }
      ],
      trucos: [
        'Usá la herramienta visual de Merge/Diff del IDE para resolver conflictos: verás izquierda, derecha y resultado en 3 columnas.',
        'No confíes solo en botones gráficos: entendé qué comando Git corre por detrás (commit, pull, push, branch).',
        'Aprovechá las inspecciones del IDE (subrayados amarillos): te enseñan mejoras de Java moderno mientras escribís.'
      ],
      versiones: [
        {
          ver: 'Antes',
          code: 'Compilar a mano en consola con javac -cp ...',
          note: 'Sin refactorizaciones seguras ni navegación rápida entre clases.'
        },
        {
          ver: 'Hoy',
          code: 'IntelliJ IDEA (Community/Ultimate) o VS Code + Extension Pack for Java',
          note: 'Refactor automático, debug visual, Maven/Gradle, Git, Docker y tests integrados.'
        }
      ],
      hoy: 'IntelliJ IDEA es el estándar de facto en backend Java/Spring; VS Code con el pack de Red Hat/Microsoft es muy popular para equipos livianos y fullstack.',
      metodo: 'Aprendé 1 atajo nuevo por día y pegalo cerca del monitor: en 2 semanas duplicás tu velocidad sin escribir más rápido.'
    },
    33: {
      atajos: [
        { key: 'git switch -c feat/algo', desc: 'Crear rama nueva con prefijo descriptivo (feat/, fix/, docs/).' },
        { key: 'git commit --amend', desc: 'Corregir el último commit (si todavía no hiciste push).' },
        { key: 'README.md', desc: 'Portada del repo: qué hace, requisitos y cómo ejecutarlo.' }
      ],
      trucos: [
        'Hacé un commit cada vez que una funcionalidad chica funciona, no un único commit gigante de 500 líneas al final.',
        'Antes de integrar una rama a main, corré el programa completo y verificá que compile limpio.',
        'Conventional Commits (feat:, fix:, refactor:, docs:) hace que tu historial parezca profesional en entrevistas.'
      ],
      versiones: [
        {
          ver: 'Flujo antiguo',
          code: 'proyecto_final_v2_AHORA_SI.zip',
          note: 'Inmantenible e imposible de comparar cambios.'
        },
        {
          ver: 'Flujo profesional',
          code: 'main protegida -> rama feat/* -> Pull Request -> CI verde -> Merge',
          note: 'Cada cambio queda documentado, probado y reversible.'
        }
      ],
      hoy: 'Los reclutadores miran el historial de commits y el README de tu GitHub tanto como el código en sí.',
      metodo: 'Regla de seguridad: "Si algo anda, commitealo". Así siempre tenés un punto de guardado antes de experimentar.'
    },
    34: {
      atajos: [
        { key: 'Alt + Enter', desc: 'Limpiar imports no usados y sugerencias de refactor.' },
        { key: 'Ctrl + Alt + O', desc: 'IntelliJ: organizar y quitar imports sobrantes.' },
        { key: 'git tag v1.0', desc: 'Marcar la entrega final en el historial de Git.' }
      ],
      trucos: [
        'Verificá que el código sea claro al leerlo sin vos al lado: nombres expresivos, métodos cortos y cero código comentado basura.',
        'Separar la lógica en clases hace mucho más fácil agregar una opción nueva sin romper las anteriores.',
        'Guardá una entrada de ejemplo para probar todo el flujo completo de principio a fin.'
      ],
      versiones: [
        {
          ver: 'Proyecto clásico',
          code: 'javac *.java && java Main',
          note: 'Excelente para cerrar Fundamentos de Java sin dependencias externas.'
        },
        {
          ver: 'Siguiente paso (Fase 2)',
          code: 'mvn test && mvn spring-boot:run',
          note: 'Pasás de consola a una API REST profesional con Maven, Spring Boot, JPA y Docker.'
        }
      ],
      hoy: 'Este proyecto final demuestra que ya sabés modelar con POO, validar entradas, usar colecciones y versionar con Git: la base real de un puesto trainee/junior.',
      metodo: 'Checklist de entrega: ¿compila sin warnings?, ¿maneja entradas raras?, ¿los commits cuentan la historia?, ¿tiene README claro?'
    },
    35: {
      atajos: [
        { key: 'Método STAR', desc: 'Situación · Tarea · Acción · Resultado para responder preguntas de experiencia.' },
        { key: 'equals vs ==', desc: 'Pregunta fija en casi todas las entrevistas Java junior.' },
        { key: 'JVM / JRE / JDK', desc: 'Tené clara la diferencia en 1 frase cada una.' }
      ],
      trucos: [
        'Si no sabés algo en una entrevista, decí cómo lo investigarías y razoná en voz alta — nunca inventes.',
        'Practicar respondiendo en voz alta 30 segundos por pregunta te quita la mitad de los nervios.',
        'Las preguntas más repetidas: Stack vs Heap, abstract vs interface, sobrecarga vs sobrescritura, String inmutable, ArrayList vs LinkedList.'
      ],
      versiones: [
        {
          ver: 'Java 8 (base histórica)',
          code: 'Lambdas, Streams, Optional, java.time (LocalDate)',
          note: 'Todavía aparece en entrevistas para comprobar si dominás Java moderno básico.'
        },
        {
          ver: 'Java 17 & 21 LTS (hoy)',
          code: 'records, sealed classes, text blocks, switch ->, pattern matching, virtual threads',
          note: 'Mencionar novedades LTS reales suma muchísimos puntos frente a otros candidatos junior.'
        }
      ],
      hoy: 'En entrevistas técnicas suelen mezclar fundamentos de Java (POO, colecciones, excepciones), 1 ejercicio práctico y una charla sobre tu proyecto en GitHub.',
      metodo: 'Armá 10 tarjetas (flashcards): adelante la pregunta ("¿Diferencia entre abstract e interface?"), atrás una frase + un ejemplo real.'
    },
    101: {
      atajos: [
        { key: 'SonarLint', desc: 'Plugin de IDE que avisa code smells y bugs mientras escribís.' },
        { key: 'Ctrl + Alt + L', desc: 'Formato consistente en todo el equipo.' },
        { key: 'TODO / FIXME', desc: 'Marca deuda técnica temporal (idealmente ligada a un ticket).' }
      ],
      trucos: [
        'Regla del Boy Scout: dejá cada archivo que toques un poquito más limpio de como lo encontraste.',
        'Código limpio NO es escribir menos líneas crípticas: es que otra persona entienda qué hace en 10 segundos.',
        'La deuda técnica intencional y documentada sirve para salir rápido; la accidental por desorden sale carísima.'
      ],
      versiones: [
        {
          ver: 'Antes',
          code: 'public void proc(int x, boolean f) {\n  // 300 líneas sin nombres claros\n}',
          note: 'Difícil de entender, imposible de testear.'
        },
        {
          ver: 'Hoy (Java limpio)',
          code: 'public void aprobarPedido(Pedido pedido) {\n  validarStock(pedido);\n  cobrar(pedido);\n  notificarCliente(pedido);\n}',
          note: 'Se lee como un resumen en español claro.'
        }
      ],
      hoy: 'Las empresas combinan Code Review, linters (SonarQube/Checkstyle/Spotless) y tests automáticos para frenar la deuda técnica en cada PR.',
      metodo: 'Test de lectura: tapá los comentarios y preguntate si los nombres de clases y métodos alcanzan solos para entender el flujo.'
    },
    102: {
      atajos: [
        { key: 'Ctrl + Alt + M', desc: 'Extract Method: clave para refactorizar funciones largas.' },
        { key: 'Ctrl + Alt + V', desc: 'Extract Variable: da nombre a una expresión difícil.' },
        { key: 'Ctrl + Alt + C', desc: 'Extract Constant: elimina números mágicos (ej. 0.21 -> IVA).' }
      ],
      trucos: [
        'Regla de tres antes de aplicar DRY: dos líneas parecidas no siempre son duplicación real; no mezcles conceptos que cambian por razones distintas.',
        'KISS: si una solución simple con un if claro resuelve el problema, no construyas 4 fábricas y 2 estrategias.',
        'Refactorizá SIEMPRE con tests verdes antes y después: así sabés que no rompiste nada.'
      ],
      versiones: [
        {
          ver: 'Sin refactor',
          code: 'double p1 = x * 1.21;\ndouble p2 = y * 1.21;',
          note: 'Número mágico repetido.'
        },
        {
          ver: 'Con refactor',
          code: 'private static final BigDecimal IVA = new BigDecimal("1.21");\nBigDecimal conIva(BigDecimal precio) { return precio.multiply(IVA); }',
          note: 'Una sola fuente de verdad (DRY) y fácil de leer (KISS).'
        }
      ],
      hoy: 'Hoy se valora la simplicidad pragmática (YAGNI + KISS) por encima de la sobre-ingeniería "por si algún día lo necesitamos".',
      metodo: 'Ciclo seguro de refactor: Verde (test pasa) → Paso chico (extraer/renombrar) → Verde otra vez.'
    },
    103: {
      atajos: [
        { key: 'SRP', desc: 'Una clase, un motivo para cambiar.' },
        { key: 'OCP', desc: 'Extensible sin modificar código ya probado.' },
        { key: 'DIP', desc: 'Depender de interfaces/abstracciones, no de implementaciones fijas.' }
      ],
      trucos: [
        'No fuerces los 5 principios SOLID en un script de 20 líneas: usalos cuando el código empieza a doler al cambiarlo.',
        'Si al agregar un medio de pago nuevo tenés que tocar 6 switch distintos, estás violando OCP.',
        'En Spring Boot, pasar dependencias por constructor contra interfaces aplica DIP casi sin esfuerzo.'
      ],
      versiones: [
        {
          ver: 'Acoplado',
          code: 'class PedidoService {\n  private final EmailSender email = new EmailSender();\n}',
          note: 'Imposible cambiar a WhatsApp o mockear en test.'
        },
        {
          ver: 'Con DIP (Java + Spring)',
          code: 'class PedidoService {\n  private final Notificador notificador;\n  PedidoService(Notificador notificador) {\n    this.notificador = notificador;\n  }\n}',
          note: 'Intercambiable y 100% testeable.'
        }
      ],
      hoy: 'SRP y DIP son los dos principios SOLID que más se usan y preguntan en el día a día de Java/Spring Boot.',
      metodo: 'Acrónimo mental: S = una tarea · O = sumar sin romper · L = el hijo cumple la promesa del padre · I = interfaces chicas · D = depender de contratos.'
    },
    104: {
      atajos: [
        { key: 'STUPID', desc: 'Singleton abusivo · Tight Coupling · Untestability · Premature Opt. · Indescriptive Naming · Duplication.' },
        { key: 'git blame', desc: 'Averiguar el contexto de un cambio raro (para entender, no culpar).' }
      ],
      trucos: [
        'Cuidado con el antipatrón "God Class": una clase Manager/Utils de 2.000 líneas que hace absolutamente todo.',
        'El estado global oculto (static mutable) hace que los tests fallen de forma aleatoria según el orden.',
        'Medí antes de optimizar: optimizar prematuramente suele volver el código ilegible para ahorrar 0.1 milisegundos.'
      ],
      versiones: [
        {
          ver: 'Antipatrón Singleton manual',
          code: 'public class Config {\n  public static Config getInstance() { ... }\n}',
          note: 'Oculta dependencias y complica los tests unitarios.'
        },
        {
          ver: 'Hoy con DI (Spring)',
          code: '@Service\npublic class ConfigService { ... }',
          note: 'Spring gestiona el ciclo de vida singleton sin acoplamiento estático.'
        }
      ],
      hoy: 'En code reviews se detectan estos antipatrones temprano buscando clases enormes, static mutables y acoplamiento fuerte.',
      metodo: 'Si te cuesta escribir un test unitario para una clase porque pide 10 cosas estáticas o de red, hay acoplamiento (Tight Coupling).'
    },
    105: {
      atajos: [
        { key: './mvnw spring-boot:run', desc: 'Levanta la app usando la versión exacta de Maven del proyecto.' },
        { key: './mvnw test', desc: 'Corre toda la suite de tests sin depender del Maven global.' },
        { key: 'start.spring.io', desc: 'Spring Initializr: generador oficial de proyectos.' }
      ],
      trucos: [
        'Nunca modifiques dependencias a ciegas: elegí siempre versiones compatibles desde el parent spring-boot-starter-parent.',
        'No hagas commit de target/; sí versioná pom.xml, mvnw, mvnw.cmd y la carpeta .mvn/.',
        'Usá application-dev.properties / perfiles Spring para separar configuración local de producción.'
      ],
      versiones: [
        {
          ver: 'Spring Boot 2 (Java 8–17)',
          code: 'import javax.persistence.Entity;\nimport javax.validation.constraints.NotNull;',
          note: 'Proyectos heredados todavía en mantenimiento.'
        },
        {
          ver: 'Spring Boot 3 (Java 17/21+)',
          code: 'import jakarta.persistence.Entity;\nimport jakarta.validation.constraints.NotNull;',
          note: 'Migración obligatoria de javax.* a jakarta.*, mínimo Java 17 y soporte a Virtual Threads (Java 21).'
        }
      ],
      hoy: 'Hoy los proyectos nuevos arrancan en Spring Boot 3.x sobre Java 21 LTS (con Maven o Gradle).',
      metodo: 'Pensá en Maven como la lista de compras + la receta automática: lee pom.xml, baja las librerías y empaqueta el JAR ejecutable.'
    },
    106: {
      atajos: [
        { key: 'GET / POST / PUT / PATCH / DELETE', desc: 'Verbos HTTP según la acción.' },
        { key: '200 / 201 / 204 / 400 / 404 / 409 / 500', desc: 'Códigos HTTP que tenés que dominar.' },
        { key: 'curl -i URL', desc: 'Ver encabezados + estado HTTP + cuerpo desde la terminal.' }
      ],
      trucos: [
        'Las URLs nombran RECURSOS en plural (/api/productos), nunca verbos (/obtenerProductos).',
        '201 Created debería incluir el header Location apuntando al nuevo recurso creado.',
        '4xx es culpa del cliente (datos malos, no existe, sin permiso); 5xx es culpa del servidor.'
      ],
      versiones: [
        {
          ver: 'REST clásico',
          code: 'POST /productos -> 201 Created\nGET  /productos/7 -> 200 OK\nDELETE /productos/7 -> 204 No Content',
          note: 'Semántica HTTP clara y predecible.'
        },
        {
          ver: 'Hoy (RFC 9457 Problem Details)',
          code: '{ "type": "...", "title": "No encontrado", "status": 404, "detail": "Producto 99 no existe" }',
          note: 'Spring Boot 3 soporta respuestas de error estándar ProblemDetail de forma nativa.'
        }
      ],
      hoy: 'REST + JSON con OpenAPI/Swagger sigue siendo el estándar mayoritario en backends empresariales; GraphQL y gRPC se usan en casos puntuales.',
      metodo: 'Fórmula mental: "VERBO dice QUÉ hacés · RUTA dice SOBRE QUÉ · CÓDIGO dice CÓMO salió".'
    },
    107: {
      atajos: [
        { key: 'Controller → Service → Repository', desc: 'Flujo clásico de responsabilidades en backend.' },
        { key: 'Ctrl + Alt + B', desc: 'Navegar rápido de la interfaz Service a su implementación.' }
      ],
      trucos: [
        'El Controller no hace lógica de negocio ni SQL: solo valida HTTP, llama al Service y arma la respuesta.',
        'El Repository no decide reglas de descuento: solo lee/escribe datos.',
        'Si respetás las capas, podés probar toda la lógica de negocio con JUnit sin levantar servidor ni base de datos.'
      ],
      versiones: [
        {
          ver: 'Por capa (tradicional)',
          code: 'controller/  service/  repository/  model/',
          note: 'Muy claro para proyectos chicos y medianos.'
        },
        {
          ver: 'Por feature / Hexagonal',
          code: 'productos/ (api, application, domain, infra)\npedidos/ (...)',
          note: 'Muy popular en proyectos medianos/grandes porque agrupa todo lo que cambia junto.'
        }
      ],
      hoy: 'En Spring Boot se arranca casi siempre con 3 capas (Controller / Service / Repository) y en sistemas grandes se evoluciona a arquitectura por módulos o hexagonal.',
      metodo: 'Analogía del restaurante: Mozo (Controller) toma el pedido → Cocina (Service) aplica la receta → Despensa (Repository) busca ingredientes.'
    },
    108: {
      atajos: [
        { key: 'record', desc: 'Clase de datos inmutable en 1 línea (Java 16+).' },
        { key: 'Optional.orElseThrow()', desc: 'Extrae el valor o lanza error claro si está vacío.' },
        { key: '.stream().filter().map().toList()', desc: 'Tubería de transformación legible sobre listas.' }
      ],
      trucos: [
        'Evitá optional.get() sin chequear: usá .orElse(...), .orElseThrow(...) o .ifPresent(...).',
        'No uses Optional como tipo de atributo en entidades JPA ni como parámetro de método; reservalo para valores de retorno.',
        'En un Map, map.getOrDefault(clave, 0) te ahorra un if (map.containsKey(...)) en una sola línea.'
      ],
      versiones: [
        {
          ver: 'Java 8',
          code: 'list.stream().filter(p -> p.getPrecio() > 10)\n  .map(Producto::getNombre)\n  .collect(Collectors.toList());',
          note: 'Verboso por Collectors.toList() y getters getX().'
        },
        {
          ver: 'Java 17/21 LTS',
          code: 'record Item(String nombre, double precio) {}\nvar nombres = items.stream()\n  .filter(i -> i.precio() > 10)\n  .map(Item::nombre).toList();',
          note: 'Más conciso, inmutable y seguro frente a nulos.'
        }
      ],
      hoy: 'records para DTOs, Map para índices O(1), Optional para retornos opcionales y Streams para colecciones son el pan diario de Java 17/21.',
      metodo: 'Regla rápida de Optional: "Es una caja que puede venir vacía; nunca la abras a ciegas con .get()".'
    },
    109: {
      atajos: [
        { key: '@Entity / @Id / @GeneratedValue', desc: 'Mapean una clase Java a una tabla con clave primaria.' },
        { key: 'spring.jpa.show-sql=true', desc: 'Ver en consola el SQL real que genera Hibernate.' },
        { key: 'spring.jpa.open-in-view=false', desc: 'Buena práctica para evitar consultas escondidas al serializar JSON.' }
      ],
      trucos: [
        'En JPA toda entidad necesita un constructor sin argumentos (protected o public) para que Hibernate pueda instanciarla.',
        'No uses ddl-auto=create-drop ni update en producción: usá Flyway o Liquibase para migraciones controladas.',
        'H2 en memoria es excelente para desarrollo rápido y tests, pero probá contra el motor real (MySQL/Postgres) antes de publicar.'
      ],
      versiones: [
        {
          ver: 'Spring Boot 2',
          code: 'import javax.persistence.*;\n@Entity class Producto { ... }',
          note: 'Paquete javax.persistence.'
        },
        {
          ver: 'Spring Boot 3 (Java 17/21)',
          code: 'import jakarta.persistence.*;\n@Entity class Producto { ... }',
          note: 'Hibernate 6 + Jakarta Persistence 3.'
        }
      ],
      hoy: 'Spring Data JPA + Hibernate con PostgreSQL o MySQL + migraciones Flyway es el stack backend más pedido en el mercado.',
      metodo: 'Mapeo mental: Clase @Entity = tabla · Atributo = columna · Instancia (objeto) = fila · @Id = DNI único de la fila.'
    },
    110: {
      atajos: [
        { key: 'findByNombreContainingIgnoreCase', desc: 'Derived query: Spring genera el SQL leyendo el nombre del método.' },
        { key: '@Query', desc: 'Cuando el nombre del método se vuelve larguísimo, escribí JPQL claro.' },
        { key: 'Pageable', desc: 'Paginación nativa (?page=0&size=20) sin escribir LIMIT a mano.' }
      ],
      trucos: [
        'Nunca devuelvas findAll() sin paginación en una tabla que puede crecer a millones de filas.',
        'Usá Optional<Producto> findByCodigo(String codigo) cuando puede no existir.',
        'Revisá el SQL en los logs para detectar el clásico problema N+1 (una consulta por cada fila).'
      ],
      versiones: [
        {
          ver: 'JDBC clásico',
          code: 'PreparedStatement ps = conn.prepareStatement("SELECT ...");\nResultSet rs = ps.executeQuery();',
          note: 'Control total pero mucho código repetitivo.'
        },
        {
          ver: 'Spring Data JPA hoy',
          code: 'public interface ProductoRepo extends JpaRepository<Producto, Long> {\n  Page<Producto> findByActivoTrue(Pageable p);\n}',
          note: 'CRUD, paginación y consultas derivadas con cero código repetido.'
        }
      ],
      hoy: 'Spring Data JPA resuelve el 80% de consultas; para reportes complejos o alto rendimiento se combina con @Query nativa, jOOQ o JdbcClient (Spring 6.1).',
      metodo: 'El nombre del método es una oración: findBy + Campo + Condición (ej. findByPrecioLessThan).'
    },
    111: {
      atajos: [
        { key: 'Constructor Injection', desc: 'Preferido: campos private final recibidos en el constructor.' },
        { key: '@Service / @Component / @Repository', desc: 'Registran la clase como bean administrado por Spring.' }
      ],
      trucos: [
        'Si la clase tiene un único constructor, Spring inyecta automáticamente SIN necesitar @Autowired.',
        'Evitá @Autowired sobre atributos (field injection): oculta dependencias y hace más difícil escribir tests unitarios puros.',
        'Si hay dos beans de la misma interfaz, usá @Qualifier("nombre") o @Primary.'
      ],
      versiones: [
        {
          ver: 'Spring antiguo',
          code: '@Autowired\nprivate ProductoRepo repo; // field injection',
          note: 'Oculta dependencias y impide marcar el campo como final.'
        },
        {
          ver: 'Spring Boot 3 moderno',
          code: 'private final ProductoRepo repo;\npublic ProductoService(ProductoRepo repo) {\n  this.repo = repo;\n}',
          note: 'Inmutable, seguro contra nulos y testeable con new ProductoService(mockRepo).'
        }
      ],
      hoy: 'Inyección por constructor con atributos final es el estándar oficial recomendado por el equipo de Spring.',
      metodo: 'Pensá en pedir ingredientes por la puerta (constructor) en vez de salir vos mismo al supermercado adentro de la cocina (new).'
    },
    112: {
      atajos: [
        { key: '@RestController', desc: 'Combina @Controller + @ResponseBody (serializa a JSON).' },
        { key: '@RequestMapping("/api/...")', desc: 'Prefijo común de rutas en la clase.' },
        { key: 'ResponseEntity.created(uri)', desc: 'Devuelve 201 Created + header Location.' }
      ],
      trucos: [
        'Nunca devuelvas tu @Entity directo en el JSON: usá DTOs (record) para no filtrar contraseñas ni romper contratos.',
        'Recibí @RequestBody con @Valid y un record DTO de entrada separado del DTO de respuesta si los campos difieren.',
        'Mantené el controller delgado: si tiene más de 10–15 líneas por endpoint, mové la lógica al Service.'
      ],
      versiones: [
        {
          ver: 'Antes (POJO DTO)',
          code: 'public class ProductoDTO {\n  private String nombre; // + getters/setters\n}',
          note: 'Mucho boilerplate para mover 3 campos JSON.'
        },
        {
          ver: 'Hoy (Java 17/21 + Boot 3)',
          code: 'public record ProductoResponse(Long id, String nombre, double precio) {}\n@GetMapping("/{id}")\npublic ProductoResponse obtener(@PathVariable Long id) { ... }',
          note: 'Records + Jackson funcionan directo sin escribir getters/setters.'
        }
      ],
      hoy: 'Controllers REST finos + DTOs con Java record + mapeo explícito o MapStruct son el patrón más limpio actual.',
      metodo: 'Separá la vitrina (DTO que ve el cliente) del depósito (Entity que vive en la base de datos).'
    },
    113: {
      atajos: [
        { key: 'curl / Postman / Insomnia', desc: 'Clientes HTTP rápidos para probar endpoints reales.' },
        { key: 'requests.http', desc: 'Archivo de pruebas HTTP versionable directo en IntelliJ / VS Code.' },
        { key: 'jq', desc: 'Formatea respuestas JSON en terminal.' }
      ],
      trucos: [
        'No pruebes solo el camino feliz (200 OK): probá ID inexistente (404), campo vacío (400) y duplicado (409).',
        'Guardar un archivo .http en el repo deja ejemplos ejecutables para todo tu equipo.',
        'Verificá tanto el código HTTP como la estructura JSON y headers (Location, Content-Type).'
      ],
      versiones: [
        {
          ver: 'Manual antiguo',
          code: 'Probar solo en el navegador (solo permite GET)',
          note: 'No deja enviar POST/PUT/DELETE ni verificar headers.'
        },
        {
          ver: 'Hoy',
          code: 'Colecciones versionadas (.http / Postman) + MockMvc / Testcontainers en CI',
          note: 'Las pruebas se automatizan para detectar regresiones en cada push.'
        }
      ],
      hoy: 'En equipos ágiles se combinan pruebas exploratorias rápidas (Postman/archivo .http/Swagger UI) con tests automáticos en CI.',
      metodo: 'Checklist por endpoint: 1 caso válido + 1 dato inválido + 1 recurso que no existe + 1 caso borde.'
    },
    114: {
      atajos: [
        { key: 'AAA (Arrange-Act-Assert)', desc: 'Preparar → Ejecutar → Verificar en cada test.' },
        { key: 'Ctrl + Shift + T', desc: 'IntelliJ: crea o salta al archivo de test de la clase actual.' },
        { key: 'assertThrows(...)', desc: 'Verifica que un error esperado efectivamente se lance.' }
      ],
      trucos: [
        'Un buen test prueba UN comportamiento concreto y se lee como una frase (ej. debeRechazarPrecioNegativo).',
        'Los tests unitarios deben correr en milisegundos, sin red, sin reloj real y sin base de datos.',
        'Usá @ParameterizedTest con @CsvSource para probar 5 casos de borde sin copiar y pegar el mismo test 5 veces.'
      ],
      versiones: [
        {
          ver: 'JUnit 4 (legacy)',
          code: 'import org.junit.Test;\n@Test(expected = IllegalArgumentException.class)',
          note: 'Todavía presente en sistemas viejos.'
        },
        {
          ver: 'JUnit 5 (estándar hoy)',
          code: 'import org.junit.jupiter.api.Test;\nassertThrows(IllegalArgumentException.class, () -> svc.crear(-1));',
          note: 'JUnit Jupiter + AssertJ (assertThat(x).isEqualTo(y)) para lecturas clarísimas.'
        }
      ],
      hoy: 'JUnit 5 + AssertJ es el estándar indiscutido en proyectos Java 17/21.',
      metodo: 'Escribí cada test en 3 bloques separados por una línea en blanco: Arrange (datos) · Act (llamar) · Assert (comprobar).'
    },
    115: {
      atajos: [
        { key: 'when(...).thenReturn(...)', desc: 'Define qué responde el mock cuando lo llaman.' },
        { key: 'verify(repo).save(any())', desc: 'Confirma que el servicio realmente interactuó con el repositorio.' },
        { key: '@WebMvcTest', desc: 'Levanta solo la capa web para probar Controllers rápido con MockMvc.' }
      ],
      trucos: [
        'No mockees todo: mockeá solo las dependencias externas (DB, HTTP, reloj) y dejá real la lógica que querés probar.',
        'Si un test tiene 12 when(...) distintos, suele ser señal de que el método hace demasiadas cosas.',
        'Con @ExtendWith(MockitoExtension.class) evitás levantar todo Spring solo para un test unitario.'
      ],
      versiones: [
        {
          ver: 'Tests pesados antiguos',
          code: '@SpringBootTest // levanta todo en cada test',
          note: 'Lento cuando hay cientos de tests.'
        },
        {
          ver: 'Pirámide moderna',
          code: '@ExtendWith(MockitoExtension.class) // unitario (ms)\n@WebMvcTest // slice web con MockMvc\n@DataJpaTest // slice DB',
          note: 'Tests en capas (slices) mucho más rápidos y precisos.'
        }
      ],
      hoy: 'Mockito + @WebMvcTest + Testcontainers para tests de integración reales conforman la tríada de calidad backend en Java.',
      metodo: 'Pensá en Mockito como un doble de acción: ocupa el lugar de la base de datos durante el ensayo para que el test no dependa del exterior.'
    },
    116: {
      atajos: [
        { key: 'EXPLAIN SELECT ...', desc: 'Muestra si tu consulta usa índices o escanea toda la tabla.' },
        { key: 'WHERE ... / LIMIT', desc: 'Filtrá y acotá siempre tus SELECT y revisá dos veces UPDATE/DELETE.' },
        { key: 'JOIN ON', desc: 'Conecta tablas por sus claves primaria/foránea.' }
      ],
      trucos: [
        'NUNCA ejecutes UPDATE o DELETE sin probar primero exactamente el mismo WHERE con un SELECT.',
        'Concatenar texto del usuario en SQL abre SQL Injection; usá siempre parámetros (?) o JPA.',
        'Agregá índices a las columnas que filtrás o unís frecuentemente (FKs, emails, códigos).'
      ],
      versiones: [
        {
          ver: 'SQL básico',
          code: 'SELECT p.nombre, c.nombre FROM productos p\nINNER JOIN categorias c ON p.categoria_id = c.id;',
          note: 'Base inmutable que sirve en MySQL, PostgreSQL, Oracle y SQL Server.'
        },
        {
          ver: 'Java + SQL hoy',
          code: '// Text Blocks + JdbcClient / JPA / Flyway\nString sql = """\n  SELECT nombre FROM productos WHERE precio > :min\n  """;',
          note: 'SQL versionado con migraciones Flyway y embebido de forma legible con Text Blocks.'
        }
      ],
      hoy: 'Saber leer/escribir SQL real (JOIN, GROUP BY, índices, transacciones) sigue siendo indispensable aunque uses Hibernate/JPA.',
      metodo: 'Orden lógico de lectura SQL: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'
    },
    117: {
      atajos: [
        { key: 'log.info("Pedido {}", id)', desc: 'Placeholder {}: no concatena strings si el nivel está desactivado.' },
        { key: '@RestControllerAdvice', desc: 'Captura excepciones de todos los controllers en un solo lugar.' },
        { key: 'ERROR / WARN / INFO / DEBUG', desc: 'Niveles ordenados de más grave a más detallado.' }
      ],
      trucos: [
        'En producción no uses System.out.println(): usá SLF4J/Logback con niveles configurables.',
        'NUNCA loguees contraseñas, tokens JWT, tarjetas ni datos personales sensibles.',
        'Devolver el stack trace completo al cliente HTTP filtra detalles internos: devolvé un mensaje limpio + un ID de rastreo.'
      ],
      versiones: [
        {
          ver: 'Antes',
          code: 'e.printStackTrace();\nSystem.out.println("fallo " + e.getMessage());',
          note: 'Sin fecha, sin nivel, imposible de filtrar en servidores.'
        },
        {
          ver: 'Hoy (Boot 3 + SLF4J)',
          code: 'log.error("Error procesando pedido {}", id, e);\n// + ProblemDetail en @RestControllerAdvice',
          note: 'Logs estructurados (JSON) + respuestas de error estandarizadas RFC 9457.'
        }
      ],
      hoy: 'En la nube se usan logs JSON estructurados con traceId/MDC (Micrometer/OpenTelemetry) para seguir cada request entre servicios.',
      metodo: 'Regla de los niveles: ERROR = alguien tiene que actuar · WARN = raro pero se recuperó · INFO = hecho normal de negocio · DEBUG = detalle técnico.'
    },
    118: {
      atajos: [
        { key: 'docker compose up -d --build', desc: 'Construye y levanta app + base de datos en segundo plano.' },
        { key: 'docker compose logs -f', desc: 'Sigue los logs en vivo de los servicios.' },
        { key: '.dockerignore', desc: 'Evita copiar target/, .git/ o archivos enormes dentro de la imagen.' }
      ],
      trucos: [
        'Usá Dockerfile multi-stage: compilás con el JDK completo y ejecutás en una imagen chica JRE Alpine/Slim.',
        'No pongas contraseñas fijas en el Dockerfile ni en docker-compose.yml: usá variables de entorno.',
        'El orden de instrucciones importa: copiá pom.xml y bajá dependencias antes de copiar src/ para aprovechar el caché.'
      ],
      versiones: [
        {
          ver: 'Despliegue antiguo',
          code: '"En mi máquina anda" + instalar JDK/MySQL a mano en cada servidor',
          note: 'Diferencias de versión provocaban caídas al publicar.'
        },
        {
          ver: 'Hoy (Docker multi-stage)',
          code: 'FROM maven:3.9-eclipse-temurin-21 AS build\n...\nFROM eclipse-temurin:21-jre-alpine\nCOPY --from=build /app/target/*.jar app.jar',
          note: 'Mismo contenedor exacto en tu PC, en CI y en producción.'
        }
      ],
      hoy: 'Docker + Compose (en local/CI) y Kubernetes o Cloud Run/ECS (en producción) son el estándar actual de entrega Java.',
      metodo: 'Imagen = molde congelado (como una Clase); Contenedor = copia corriendo (como un Objeto creado con new).'
    },
    119: {
      atajos: [
        { key: '/swagger-ui.html', desc: 'Documentación interactiva generada directo desde tu código.' },
        { key: '@Operation(summary = ...)', desc: 'Describe brevemente qué hace cada endpoint.' },
        { key: 'springdoc-openapi', desc: 'Librería actual para Swagger/OpenAPI 3 en Spring Boot 3.' }
      ],
      trucos: [
        'La documentación que vive pegada al código (OpenAPI) no queda vieja tan rápido como un Word olvidado.',
        'Revisá que tu README incluya requisitos, variables de entorno, cómo correr tests y cómo levantar con Docker.',
        'Antes de entregar, cloná tu propio repo en una carpeta limpia y seguí tu README paso a paso.'
      ],
      versiones: [
        {
          ver: 'Antes (Spring Boot 2)',
          code: 'springfox-swagger2 (abandonado)',
          note: 'Dejó de actualizarse y rompe en Spring Boot 3.'
        },
        {
          ver: 'Hoy (Spring Boot 3)',
          code: 'springdoc-openapi-starter-webmvc-ui\n// genera /v3/api-docs y /swagger-ui.html',
          note: 'Estándar vivo con OpenAPI 3 y soporte a Jakarta y records.'
        }
      ],
      hoy: 'Contrato OpenAPI 3 + colección de pruebas + Docker Compose + CI verde componen una entrega profesional completa.',
      metodo: 'Prueba del recién llegado: ¿alguien que nunca vio tu proyecto puede levantarlo en 5 minutos leyendo solo el README?'
    },
    120: {
      atajos: [
        { key: '@ManyToOne(fetch = LAZY)', desc: 'Evita traer objetos enteros innecesarios en cada consulta.' },
        { key: '@JoinColumn(name = ...)', desc: 'Define el nombre exacto de la columna FK en la tabla.' }
      ],
      trucos: [
        'En JPA la relación @ManyToOne / @OneToOne trae datos en modo EAGER por defecto; pensá si conviene LAZY.',
        'No pongas relaciones bidireccionales en @ToString o JSON directo: causan bucle infinito (StackOverflowError). Usá DTOs.',
        'Usá CascadeType.ALL y orphanRemoval solo cuando el hijo NO tiene sentido sin el padre (ej. renglones de una factura).'
      ],
      versiones: [
        {
          ver: 'Error frecuente',
          code: 'Entidades bidireccionales serializadas directo a JSON',
          note: 'Pedido -> Items -> Pedido -> Items... hasta explotar.'
        },
        {
          ver: 'Hoy',
          code: 'Relaciones mínimas + FetchType.LAZY + JOIN FETCH en @Query + DTO record de salida',
          note: 'Consultas predecibles, cero N+1 accidental y JSON limpio.'
        }
      ],
      hoy: 'Muchos equipos evitan @ManyToMany implícito y crean una entidad intermedia cuando la relación necesita datos propios (fecha, cantidad, rol).',
      metodo: 'La tabla que tiene el "Muchos" (@ManyToOne) es siempre la que guarda la clave foránea (FK).'
    },
    121: {
      atajos: [
        { key: '@Valid', desc: 'Activa las reglas de validación en el parámetro @RequestBody del controller.' },
        { key: '@NotBlank', desc: 'Para Strings: rechaza null, "" y solo espacios.' },
        { key: '@Positive / @Min / @Email', desc: 'Validaciones declarativas claras en el DTO.' }
      ],
      trucos: [
        '@NotNull NO rechaza "" en un String; @NotEmpty deja pasar "   "; para textos obligatorios usá @NotBlank.',
        'Validá en dos lugares cuando importa: en el borde HTTP (DTO con @Valid) y en la base (NOT NULL / UNIQUE) como última red.',
        'Devolvé errores campo por campo (ej. { "precio": "debe ser positivo" }) para que el frontend pueda marcarlos.'
      ],
      versiones: [
        {
          ver: 'Spring Boot 2',
          code: 'import javax.validation.constraints.*;',
          note: 'Paquete javax.validation.'
        },
        {
          ver: 'Spring Boot 3 (Java 17/21)',
          code: 'public record CrearProductoRequest(\n  @NotBlank String nombre,\n  @Positive BigDecimal precio\n) {}',
          note: 'Jakarta Validation directo en componentes de record.'
        }
      ],
      hoy: 'Validación declarativa en records DTO + MethodArgumentNotValidException manejada en @RestControllerAdvice.',
      metodo: 'Escalera de texto: @NotNull (no null) < @NotEmpty (algo adentro) < @NotBlank (algo visible que no sea espacio).'
    },
    122: {
      atajos: [
        { key: 'Strategy', desc: 'Cambiar un algoritmo (descuento, envío) sin llenar de if/else.' },
        { key: 'Factory / Builder', desc: 'Construir objetos complejos con claridad.' },
        { key: 'Observer / Eventos', desc: 'Avisar a otros módulos sin acoplarlos.' }
      ],
      trucos: [
        'Un patrón es una solución probada a un problema que YA tenés — nunca un adorno para meter en todos lados.',
        'En Spring ya usás varios sin notarlo: Proxy (transacciones), Singleton (beans), Template Method (JdbcTemplate), Front Controller (DispatcherServlet).',
        'El patrón Builder es ideal cuando un objeto tiene 5+ parámetros opcionales del mismo tipo.'
      ],
      versiones: [
        {
          ver: 'Strategy clásico (Java 8)',
          code: 'interface Descuento { BigDecimal aplicar(BigDecimal p); }\n// varias clases concretas',
          note: 'Sigue plenamente vigente.'
        },
        {
          ver: 'Strategy moderno (Java 17/21)',
          code: 'Map<String, UnaryOperator<BigDecimal>> reglas = Map.of(\n  "VIP", p -> p.multiply(new BigDecimal("0.85"))\n);',
          note: 'Las lambdas eliminan muchas clases de 1 solo método.'
        }
      ],
      hoy: 'Conocer 5–6 patrones esenciales (Strategy, Builder, Adapter, Factory, Observer, Decorator) alcanza para el 90% del trabajo diario.',
      metodo: 'Preguntate siempre: "¿qué cambia seguido en este código?" — el patrón sirve para aislar exactamente esa parte.'
    },
    123: {
      atajos: [
        { key: 'mvn test', desc: 'Ejecutá la verificación completa antes de entregar.' },
        { key: 'git status && git diff', desc: 'Chequeo rápido de que solo cambiaste lo pedido.' }
      ],
      trucos: [
        'Leé el enunciado entero dos veces y marcá en papel: endpoints, códigos HTTP, validaciones y casos borde.',
        'Priorizá primero que compile y pase los tests básicos; después pulí los detalles y mensajes de error.',
        'Controlá el tiempo: si te trabás más de 10 minutos en una parte, dejá nota y asegurá los otros puntos.'
      ],
      versiones: [
        {
          ver: 'Enunciado típico',
          code: 'API CRUD + capas + DTOs + validaciones + respuestas HTTP exactas',
          note: 'La mayoría de parciales y challenges técnicos siguen esta forma.'
        },
        {
          ver: 'Plus profesional (Java 21)',
          code: 'records DTO + constructor injection + @RestControllerAdvice + JUnit 5',
          note: 'Código limpio y moderno fácil de corregir y defender.'
        }
      ],
      hoy: 'Las pruebas técnicas para roles backend junior suelen parecerse muchísimo a este parcial: construir una mini API REST bien estructurada en tiempo acotado.',
      metodo: 'Estrategia en 4 bloques: 1° Modelo/DTO (10 min), 2° Service + reglas (20 min), 3° Controller + validaciones (15 min), 4° Tests y repaso (15 min).'
    },
    124: {
      atajos: [
        { key: './mvnw verify', desc: 'Compila, corre tests y empaqueta el artefacto final.' },
        { key: 'docker compose config', desc: 'Valida la sintaxis de tu compose sin levantar nada.' }
      ],
      trucos: [
        'Simulá una entrega real: revisá logs, respuestas 400/404, tests unitarios y que el contenedor levante limpio.',
        'Verificá que no dejaste credenciales, puertos repetidos ni TODOs críticos sin resolver.',
        'Dejá documentado en el README cualquier decisión técnica importante (por qué elegiste H2 en test o cierto código HTTP).'
      ],
      versiones: [
        {
          ver: 'Checklist básico',
          code: 'Compila + Endpoints responden 200',
          note: 'No alcanza para producción.'
        },
        {
          ver: 'Checklist producción',
          code: 'Tests verdes + Logs claros + Excepciones globales + Docker + Swagger + README',
          note: 'Estándar profesional de entrega.'
        }
      ],
      hoy: 'Un pipeline de CI/CD en GitHub Actions ejecuta exactamente estos mismos pasos automáticamente en cada push.',
      metodo: 'Autoevaluación de 60 segundos: si hoy te reemplazara otro desarrollador, ¿podría ejecutar, probar y entender tu entrega sin preguntarte?'
    },
    125: {
      atajos: [
        { key: '¿Qué? → ¿Por qué? → ¿Qué alternativa?', desc: 'Fórmula de oro para defender cualquier decisión técnica en voz alta.' }
      ],
      trucos: [
        'Defendé tus decisiones con trade-offs reales: "elegí X porque ganamos simplicidad, a costa de Y".',
        'Tené listos 3 ejemplos concretos de TU proyecto (un bug que resolviste, un test que te salvó, un refactor que hiciste).',
        'Si te preguntan algo que no implementaste, explicá dónde encajaría en tu arquitectura (por ejemplo, seguridad JWT con filtros).'
      ],
      versiones: [
        {
          ver: 'Respuesta floja',
          code: '"Lo puse así porque lo vi en un tutorial."',
          note: 'No demuestra criterio propio.'
        },
        {
          ver: 'Respuesta sólida',
          code: '"Usé record DTO + Service con inyección por constructor para desacoplar la entidad JPA y poder testear las reglas con Mockito sin DB."',
          note: 'Muestra comprensión real de causa y efecto.'
        }
      ],
      hoy: 'En un coloquio o entrevista senior/junior importa más explicar tu razonamiento y reconocer mejoras posibles que recitar definiciones.',
      metodo: 'Ensayo de 3 minutos: abrí tu proyecto y contá el viaje de una petición HTTP desde que entra al Controller hasta que vuelve en JSON.'
    }
  };

  function get(lessonId) {
    return DATA[Number(lessonId)] || null;
  }

  function switchVer(uid, idx) {
    var root = document.getElementById(uid);
    if (!root) return;
    var tabs = root.querySelectorAll('.tj-ver-tab');
    var panels = root.querySelectorAll('.tj-ver-panel');
    for (var i = 0; i < tabs.length; i++) {
      var on = i === idx;
      tabs[i].classList.toggle('active', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle('active', j === idx);
    }
  }

  function renderCard(lesson) {
    var id = typeof lesson === 'object' ? lesson.id : lesson;
    var d = get(id);
    if (!d) return '';
    var uid = 'tj-' + id;
    var atajosHtml = (d.atajos || []).map(function (a) {
      return '<div class="tj-shortcut"><kbd>' + esc(a.key) + '</kbd><span>' + esc(a.desc) + '</span></div>';
    }).join('');
    var trucosHtml = (d.trucos || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');
    var tabsHtml = (d.versiones || []).map(function (v, i) {
      return '<button type="button" class="tj-ver-tab' + (i === 0 ? ' active' : '') + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '" onclick="TrucosJava.switchVer(\'' + uid + '\',' + i + ')">' + esc(v.ver) + '</button>';
    }).join('');
    var panelsHtml = (d.versiones || []).map(function (v, i) {
      return '<div class="tj-ver-panel' + (i === 0 ? ' active' : '') + '" role="tabpanel">' +
        '<pre class="tj-code cblock-body">' + esc(v.code) + '</pre>' +
        '<p class="tj-ver-note">' + esc(v.note) + '</p></div>';
    }).join('');

    return '<section class="tj-card" id="' + uid + '" aria-label="Trucos, atajos y versiones de Java">' +
      '<div class="tj-head">' +
        '<div><h3>⚡ Trucos, atajos y Java moderno</h3><p>Ahorrá pasos, compará versiones de Java y mirá qué se usa hoy en empresas.</p></div>' +
      '</div>' +
      '<div class="tj-grid">' +
        '<div class="tj-box">' +
          '<div class="tj-lbl">⌨ Atajos y abreviaturas</div>' +
          '<div class="tj-shortcuts">' + atajosHtml + '</div>' +
        '</div>' +
        '<div class="tj-box">' +
          '<div class="tj-lbl">💡 Trucos para ahorrar pasos</div>' +
          '<ul class="tj-list">' + trucosHtml + '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="tj-box tj-versions">' +
        '<div class="tj-lbl">🔄 Evolución en Java (hacé clic para comparar)</div>' +
        '<div class="tj-ver-tabs" role="tablist">' + tabsHtml + '</div>' +
        panelsHtml +
      '</div>' +
      '<div class="tj-bottom">' +
        '<div class="tj-hoy"><strong>🏭 Qué se usa hoy:</strong> ' + esc(d.hoy) + '</div>' +
        '<div class="tj-metodo"><strong>🧠 Método para fijarlo:</strong> ' + esc(d.metodo) + '</div>' +
      '</div>' +
    '</section>';
  }

  // Versión compacta para manual web y PDF A4 (Paged.js). Sin emojis complejos para mantener 0 fuentes Type 3.
  function renderManualSection(lessonId) {
    var d = get(lessonId);
    if (!d) return '';
    var atajosHtml = (d.atajos || []).map(function (a) {
      return '<li><code>' + esc(a.key) + '</code> — ' + esc(a.desc) + '</li>';
    }).join('');
    var trucosHtml = (d.trucos || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');
    var versHtml = (d.versiones || []).map(function (v) {
      return '<div class="mn-tj-ver">' +
        '<strong>' + esc(v.ver) + '</strong>' +
        '<pre class="mn-code">' + esc(v.code) + '</pre>' +
        '<p class="mn-tj-note">' + esc(v.note) + '</p></div>';
    }).join('');

    return '<aside class="mn-trucos" aria-label="Trucos, atajos y evolución de Java">' +
      '<h4 class="mn-tj-title">Atajos, trucos y versiones de Java</h4>' +
      '<div class="mn-tj-cols">' +
        '<div class="mn-tj-box"><strong>Atajos y abreviaturas</strong><ul>' + atajosHtml + '</ul></div>' +
        '<div class="mn-tj-box"><strong>Trucos para ahorrar pasos</strong><ul>' + trucosHtml + '</ul></div>' +
      '</div>' +
      '<div class="mn-tj-vers">' + versHtml + '</div>' +
      '<div class="mn-tj-foot">' +
        '<p><strong>Qué se usa hoy:</strong> ' + esc(d.hoy) + '</p>' +
        '<p><strong>Método de estudio:</strong> ' + esc(d.metodo) + '</p>' +
      '</div>' +
    '</aside>';
  }

  function ids() { return Object.keys(DATA).map(Number); }

  return { get: get, renderCard: renderCard, switchVer: switchVer, renderManualSection: renderManualSection, ids: ids };
})();
