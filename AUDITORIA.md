# Auditoría del tutorial Java INPRO

**Fecha:** 30 de octubre de 2026
**Alcance:** código de `public/`, contenido de las 35 lecciones, reglas de Firebase, archivos del repositorio y material del Módulo Didáctico 2024.

## Resultado

El contenido teórico era sólido, pero la evaluación no medía lo que decía medir. El botón **Ejecutar** solo ejecutaba programas de pocos `println`. Desde la lección 7 buscaba palabras en el texto, así que aprobaba programas incorrectos y rechazaba soluciones correctas.

| Medición | Antes | Después |
|---|---|---|
| Programas incorrectos de prueba que aprobaban | 6 de 8 | 0 de 17 |
| Soluciones oficiales rechazadas por el validador | 4 (lecciones 5, 17, 20 y 29) | 0 |
| Lecciones con preguntas que mostraban "undefined" | 2 (30 y 32) | 0 |
| Tipos de actividad | 2 (opción múltiple y código) | 9 |
| Actividades evaluables | 30 ejercicios y 29 preguntas | Las mismas, más 313 nuevas |
| Pruebas automáticas | Ninguna | 2.875 verificaciones contra el JDK real |

## Cómo se auditó

- Se compilaron y ejecutaron con **javac/java 17** las soluciones oficiales y los ejemplos del tutorial.
- Se probaron programas incorrectos a propósito contra el validador.
- Se leyó el código de la aplicación y las reglas de Firestore.
- Se compararon los HTML legados contra `public/`, lección por lección.
- Se usó en **Edge** real, con Firebase simulado: 42 pasos en escritorio, más capturas en escritorio y móvil.

## Hallazgos corregidos

### Críticos

| # | Problema | Efecto | Solución |
|---|---|---|---|
| 1 | El validador buscaba palabras clave y no ejecutaba | Seis `println` aprobaban la lección de `while`; un `for` que imprimía cualquier cosa aprobaba la de `for` | Intérprete real (`javarun.js`) que compara la salida y exige usar el concepto de la lección |
| 2 | Falsos errores del emulador | Las soluciones oficiales de las lecciones 5, 17, 20 y 29 se marcaban como incorrectas | El intérprete decide primero; las heurísticas solo mejoran el mensaje de un error real |
| 3 | La lección 34 tenía `expected` vacío | El proyecto final se aprobaba **sin escribir nada**. El camino oficial (comandos git sueltos en un `.java`) no compilaba | Proyecto con entrada simulada y salida exacta, con solución verificada. Git se evalúa en su pestaña Práctica |
| 4 | Las lecciones 30 y 32 usaban `q` en vez de `question` | Cuestionarios con "undefined" como pregunta | Datos corregidos y prueba automática |
| 5 | Las reglas de Firestore limitaban a 34 lecciones y 500 puntos, según la copia local. No se pudo confirmar cuáles están publicadas | Al completar las 35, el ranking dejaría de actualizarse y el bono de certificado no llegaría | Reglas en 35 lecciones, 75 de quizzes y 525 puntos. Publicadas |

### Altos

| # | Problema | Solución |
|---|---|---|
| 6 | `users/{uid}` tenía lectura pública, y ese documento guarda el **email** | Solo lo lee quien es dueño. El ranking usa otra colección. Publicado |
| 7 | La fecha del certificado se reescribía en cada ejercicio y en cada inicio de sesión | Se fija una sola vez y se recupera desde Firestore |
| 8 | El certificado no aparecía si la última lección era un cuestionario, como la 35 | Se ofrece al completar por cualquier vía |
| 9 | El quiz 35 no sumaba puntos en el ranking | Agregado, y el código comparte una sola lista |
| 10 | `firestore.rules`, los índices y `.gitignore` existían solo en `repo original/`, fuera de git | Recuperados en la raíz y versionados |
| 11 | La solución de la lección 29 no imprimía el output esperado | Reescrita con `Scanner` real y verificada |

### Medios

| # | Problema | Solución |
|---|---|---|
| 12 | Diez lecciones tenían una explicación simple de 250 a 550 caracteres, contra unos 1.300 del resto | Escalera "De la vida diaria al código" en las 35 lecciones |
| 13 | Toda la evaluación era opción múltiple o código | Nueve tipos, con devolución inmediata |
| 14 | Los quizzes se podían enviar en blanco | Se exigen todas las respuestas |
| 15 | "Scanner no funciona en esta consola" | Funciona con entrada simulada, y la lección 10 ya lo usa de verdad |
| 16 | Mini-quizzes y pistas sin tildes ni signo de apertura | 345 correcciones solo en texto visible, sin tocar código |
| 17 | Un `println` partido en dos líneas daba un falso error | Resuelto por el mismo cambio del hallazgo 2 |
| 18 | Salidas esperadas sin escapar en HTML | Escapadas |
| 19 | La fila de botones de la barra lateral se desbordaba | Ajuste con varias líneas |

### Limpieza de archivos

| Archivo | Por qué se quitó |
|---|---|
| `introduccion a java/java-tutorial-v2.html` | Copia idéntica byte a byte de la de `HTML JAVA/` |
| `HTML JAVA/java-tutorial-v2.html` | Versión vieja de 28 lecciones |
| `repo original/java-tutorial-v2.html` | Versión de 34 lecciones. El texto de cada lección coincide con `public/` |
| `repo original/public/index.html` | Versión anterior del sitio |

Los cuatro quedaron en la **Papelera de reciclaje**, porque no estaban en git. Antes de quitarlos se comparó el texto de las 34 lecciones: no había contenido único. Solo queda `public/index.html`.

## Decisión pedagógica

El curso sigue una secuencia de andamiaje, que va retirando la ayuda a medida que crece la autonomía:

1. **Vida diaria:** una situación conocida, como repartir facturas o un cajero.
2. **La idea:** el concepto, sin código.
3. **En pasos:** el pseudocódigo.
4. **En Java:** la sintaxis.
5. **En un sistema real:** para qué se usa en un trabajo.

Las actividades repiten esa escala: reconocer, leer código, completar, encontrar el error, explicar con palabras propias y escribir desde cero. Además:

- **Devolución inmediata y explicada:** cada respuesta explica el porqué, no solo si estuvo bien.
- **Dos intentos:** primero una pista y después la respuesta. Es una forma de aprender del error.
- **Maestría:** la meta es 80% de dominio por lección.
- **Repaso de errores:** lo fallado vuelve hasta resolverlo.
- **Evaluación sin ayudas:** los simulacros no dan pistas hasta entregar, y dicen qué lecciones repasar.
- **Práctica auténtica:** la lección 29 reproduce el Parcial 1 real de la materia, con su criterio de puntaje.

Las respuestas abiertas se corrigen por palabras clave, que no leen matices. Por eso, después de dos intentos la persona ve la respuesta modelo y puede autoevaluarse. La práctica mide dominio aparte: **no cambia el certificado ni el ranking**, y nadie pierde su progreso.

El programa no incluye SQL. La única "consulta" del curso es consultar el historial con Git, así que "encontrar el error en la consulta" se resolvió con comandos `git`, `javac` y `java`.

## Limitaciones conocidas

- **El intérprete no reemplaza a javac.** Detecta los errores que enseña el curso, pero sin un análisis de tipos completo. Un error en una rama que no se ejecuta, como una variable mal escrita, puede pasar sin aviso.
- **Sin soporte:** `HashMap`, `enum`, `record`, lambdas y streams. Si un alumno los usa, se revisa la estructura y se avisa que la salida no se verificó.
- **El puntaje se calcula en el navegador.** Las reglas acotan los valores, pero una persona con conocimientos podría escribirse un puntaje alto dentro de esos límites.
- **Las respuestas abiertas** dependen de palabras clave, compensadas con la autoevaluación.
- **Los quizzes originales** muestran la respuesta correcta al fallar y no explican el porqué.

## Propuestas pendientes

Ordenadas por impacto sobre el aprendizaje y el producto.

| Prioridad | Propuesta | Por qué |
|---|---|---|
| Alta | Agregar explicación a las preguntas de los quizzes originales | Hoy son la parte con menos devolución |
| Alta | Calcular el ranking en una Cloud Function | Es la única forma de que el puntaje sea confiable |
| Media | Lecciones de `HashMap`, `enum`, testing con JUnit y SOLID | Se piden en entrevistas junior y el curso no las cubre |
| Media | Repetición espaciada por fechas en el repaso | Hoy el repaso no considera cuánto tiempo pasó |
| Media | Panel docente con resultados por tema | Permitiría ver dónde se traba un grupo |
| Media | Acceso por teclado en los quizzes originales | Hoy dependen del mouse |
| Baja | Compilación real en servidor (Judge0) | Cerraría las limitaciones del intérprete, con costo de infraestructura |
| Baja | Unificar los archivos y minificarlos | El sitio creció y carga más JavaScript |
| Baja | Encabezado Content-Security-Policy | Una capa más contra inyección de código |

## Auditoría del segundo semestre

**Fecha:** 30 de octubre de 2026. Se revisó `PR1 - Agosto 2026`: 9 clases en video, con transcripción automática.

| Hallazgo | Decisión |
|---|---|
| El repositorio es público, y los videos muestran caras, nombres y voces de compañeros | Videos y transcripciones quedan fuera de git |
| Cada video pesa más de 100 MB, el límite de GitHub | Quedan en Descargas |
| Las transcripciones confunden términos: "Sprint" por Spring, "Moquito" por Mockito | Los conceptos se reescribieron y se verificaron con código real |
| No está el enunciado escrito de los parciales | Se reconstruyeron los criterios desde las clases, con enunciados propios |
| Faltan las clases 10 a 12 y el segundo parcial | Quedan como pendiente en el plan |

### Error encontrado después de publicar

La pestaña **Práctica se veía vacía en las lecciones con cuestionario** (14, 25, 30, 32 y 35). `buildQuiz` abría un `<div>` sin cerrarlo, y esa pestaña quedaba dentro de la del cuestionario, que está oculta. Las pruebas contaban elementos en el DOM y pasaban. Ahora se comprueba que se vea en cada lección.

### Auditoría previa a publicar la Fase 2

Se revisó con ojo crítico lo que las pruebas todavía no cubrían. Todo quedó corregido.

| Hallazgo | Efecto | Solución |
|---|---|---|
| Ids repetidos entre el simulacro y la lección abierta | El simulacro leía la respuesta de la lección de atrás y la daba por errónea | Se vacía la práctica de atrás mientras dura el simulacro |
| Las 64 preguntas de cuestionario de la Fase 2 tenían la correcta en la opción A | Se aprobaba sin leer | Las opciones se mezclan en cada intento |
| El repaso de errores incluía retos de código | Quedaban como "sin responder" | Solo entran actividades que se puedan responder ahí |
| `ArrayList<int>` y `Optional<String>` sin escapar | El navegador borraba el `<...>` | Escapados, con prueba permanente de HTML |
| El certificado 2 ocupaba 3 páginas | Se repetía al imprimir | Se oculta el resto de la página, solo para este certificado |
| El manejador global convertía en 500 los errores de Spring | Una ruta o un id inválidos daban 500 | Hereda de `ResponseEntityExceptionHandler` |
| Falsos errores del intérprete en Java válido | Atributo privado repetido en una hija, clase anidada calificada, `getClass` en un número | Corregidos, con un corpus de casos difíciles |
| Etiquetas, bloques de texto y clases internas | Daban un error falso | Ahora figuran como no soportados |

### Errores que detectó la verificación

| Qué se probó | Qué apareció |
|---|---|
| Levantar la API de ejemplo | Un verbo no permitido daba 500 en vez de 405 |
| Correr sus tests | `@EnableJpaAuditing` en la clase principal rompe `@WebMvcTest` |
| Ejecutar el SQL en H2 | Una consulta "corregida" no era válida, y un `JOIN` sin `ON` no falla: combina todas las filas |

Los tres quedaron como contenido de las lecciones.

## Segunda auditoría: 31 de octubre de 2026

**Conclusión:** la base estaba sana. El contenido enseña bien y la corrección de ejercicios es sólida: 42 de 44 ejercicios rechazaban imprimir la salida a mano. El punto débil era que el sitio no recordaba al alumno: no sabía dónde quedó, qué olvidó ni qué le convenía hacer hoy.

| Medición | Antes | Después |
|---|---|---|
| Ejercicios que entregaban la solución sin pedirla | 44 de 44 | 0 |
| Preguntas de cuestionario con explicación | 0 de 93 | 93 de 93 |
| Actividades de error y opción múltiple con pista propia | 0 de 139 | 141 de 141 |
| Programas que javac rechaza y JavaRun también | 36 de 52 | 52 de 52, con un banco permanente de 31 casos |
| Elegir siempre la opción más larga | 65% de aciertos | 48% |
| Responder siempre "Falso" | 63% de aciertos | 49% |
| Pantallas con desborde horizontal a 360 px | 4 de 9 | 0 de 9 |
| Código perdido al cerrar Evaluaciones o cambiar de lección | Sí | No |
| Reingreso en la lección donde quedó | No | Sí |
| Repaso por fechas | No | Sí, sobre 519 actividades |

### Errores corregidos

| Hallazgo | Efecto | Solución |
|---|---|---|
| Cada fallo abría otra pista y la última era la solución, con el rótulo "no da la respuesta" | Se aprobaba copiando, sin costo | Pistas con estructura y huecos. La solución se pide aparte y agrega el ejercicio al repaso |
| `closeSimulacro` redibujaba toda la lección y no había borradores | Se perdía el código escrito | Solo redibuja si hubo examen, y hay borradores por lección y usuario |
| `currentLesson` se guardaba y nunca se leía | Cada ingreso arrancaba en la lección 1 | Se guarda `place` y se vuelve ahí |
| Un error de simulacro en algo aprobado desaparecía al recargar | Se perdía lo que más había que repasar | Se combina por fecha, y el dominio baja |
| La Práctica no mostraba lo resuelto, y salir y volver reiniciaba los intentos | Ver la respuesta y repetir daba 100% | Estado por actividad. Lo fallado espera hasta mañana |
| 37 de 56 respuestas abiertas se aprobaban con una sola idea clave | Una palabra daba "¡Bien!" | Mínimo de texto, comparación con la respuesta y autoevaluación en tres niveles |
| Un programa con etiquetas y salida incorrecta aprobaba cinco ejercicios | Aprobación sin verificar | `unsupported` se rechaza, igual que en los retos |
| "Clase abstracta" aparecía dos veces en una actividad de Unir | Una respuesta correcta se marcaba mal | Se compara el texto, y las opciones no se repiten |
| `main` sin `min-width:0` | Una tabla ensanchaba toda la pantalla en el teléfono | Corregido, con medición permanente |
| El botón Fase 1 no respondía desde la vista bloqueada | Había que usar otro botón | Corregido |
| La página decía 35 lecciones | Dato viejo | Corregido, y el costado muestra la fase activa |

### Errores que detectó la verificación

| Qué se probó | Qué apareció |
|---|---|
| Encender Docker en esta PC | La virtualización está apagada en el BIOS: WSL2 no arranca. Es un requisito del parcial, y quedó en la lección 124 como primer paso |
| Comparar el proyecto con la clase 9 | El profesor nombró `@ApiResponse` y `@Parameter`, y el ejemplo y la lección 119 solo usaban `@Tag` y `@Operation` |
| Banco de Java válido contra la revisión nueva | Dos errores viejos: una variable declarada en otro `case` y `name()` dentro de un `enum` daban falso rechazo |
| Medir a 360 px con emulación móvil | `innerWidth` crece con la página y daba un falso OK: hay que comparar contra el ancho del teléfono |

### Propuestas pendientes

| Propuesta | Por qué |
|---|---|
| Reescribir distractores de los cuestionarios | En 35 de 93 preguntas la correcta sigue siendo claramente la más larga. Las 22 corregidas eran de la Práctica |
| Puntos clave por respuesta abierta | Hoy se compara contra una respuesta modelo. Una lista de ideas calibraría mejor la autoevaluación |
| Búsqueda entre fases | El buscador mira el contenido, pero solo de la fase activa |
| Pistas por opción elegida | Hoy la pista es una por actividad, no una por cada error posible |
| CSP | Primero hay que sacar los `onclick` en línea |

## Tercera auditoría: 17 de noviembre de 2026

**Pregunta:** ¿alguien que nunca programó sale sabiendo Java: qué es, para qué sirve, qué se puede hacer y qué no?

**Conclusión:** el motor sigue siendo lo más sólido del proyecto. Lo que falla es lo que lo rodea:
- el progreso se puede perder;
- 7 cuestionarios se aprueban sin leer;
- unas 25 afirmaciones del contenido enseñan algo falso;
- falta el primer paso: no hay una entrada que explique qué es Java antes de escribir `public static void main`.

Se cruzó con una auditoría externa: lo que se pudo confirmar en el código está incluido y lo que no, descartado al final.

### Puntaje

| Área | Nota | Por qué |
|---|---|---|
| Corrección automática e intérprete | 8,5 | 40.899 verificaciones; igual que Java en 321 programas. Algunos falsos rechazos y un fallo interno sin atrapar |
| Actividades de la Fase 1 | 7,5 | Variadas y explicadas; unas 15 con una respuesta discutible o demasiado estrecha |
| Interfaz y móvil | 7 | Sin errores de JavaScript ni desborde a 360 px, pero con fallas de teclado y de diálogos |
| Contenido de la Fase 2 | 7 | Fiel al proyecto real; 8 errores, uno de configuración que rompe Docker |
| Contenido de la Fase 1 | 6,5 | La escalera funciona; unas 15 afirmaciones falsas y consignas que contradicen la salida |
| Validez de los cuestionarios | 5 | 7 de 16 se aprueban eligiendo siempre la opción más larga |
| Guardado del progreso | 4 | Una carga fallida o dos pestañas abiertas pueden borrar el avance |
| Práctica de código en la Fase 2 | 4 | Solo 3 de 25 lecciones hacen escribir código |
| Orientación para alguien de cero | 4 | No explica qué es Java, dónde se usa, qué no conviene hacer con él ni cómo instalarlo |
| **Global** | **6** | Base técnica muy sólida; faltan el primer paso, un guardado confiable y corregir contenido |

### Mediciones

| Prueba | Resultado |
|---|---|
| `node tests/run.js` | OK, 40.899 verificaciones |
| `node tests/browser.js` | OK, sin errores de JavaScript; 9 pantallas sin desborde |
| 40 programas típicos de principiante, contra Java 21 | 35 iguales, 5 distintos |
| Elegir siempre la opción más larga en los 16 cuestionarios | Aprueba 7: L25, L113, L116, L119, L120, L121 y L125 |
| Preguntas de cuestionario cuya correcta mide más de 1,3 veces cualquier otra | 37 de 93 |

### Guardado del progreso

| Prioridad | Hallazgo | Efecto | Arreglo propuesto |
|---|---|---|---|
| Crítica | Si `loadRemote` falla, devuelve cero lecciones, y `afterLogin` igual sincroniza (`progress.js:358`, `auth.js:185`) | Con una red inestable en un dispositivo nuevo, se pisa el progreso de la nube con cero | No escribir si la carga falló; usar `arrayUnion` para las lecciones |
| Crítica | Cada pestaña escribe su copia completa de `completedLessons`, `fase2` y `practice` | Con dos pestañas o dispositivos abiertos, una borra lo que hizo la otra | Escrituras por clave, o escuchar los cambios y combinarlos |
| Alta | El ranking usa el email cuando la cuenta no tiene nombre (`ranking.js:59`), y esa colección es de lectura pública | El email queda visible para cualquiera | Usar "Estudiante" como nombre de respaldo |
| Alta | Las reglas de `rankings` no limitan `displayName`, `photoURL` ni los campos extra | Se puede guardar texto enorme o una imagen de cualquier servidor | `hasOnly` y largo máximo |
| Alta | Sin conexión, la entrada espera para siempre | Queda en "Sincronizando…" | Abrir con la caché y sincronizar después |
| Alta | Reiniciar el progreso solo borra la caché de ese navegador | Otro dispositivo lo vuelve a subir | Guardar la fecha del reinicio |

### Intérprete

| Caso | JavaRun | Java |
|---|---|---|
| `import java.time.LocalDate;` | Falso error "cannot find symbol" | Funciona. Debería dar `unsupported` |
| `java.util.Arrays.sort(a)` con el nombre completo | Falso error "cannot find symbol: java" | Funciona |
| `Integer c = 128, d = 128; c == d` | `true` | `false`, porque Java solo reutiliza los objetos `Integer` de -128 a 127 |
| `new Random()` | No soportado | Muy usado al empezar: dados, adivinar un número |
| `printf("%.2f", 1.6543)` en una PC en español | `1.65` | `1,65`. `JavaOracle.java` fija `Locale.ROOT` y lo oculta |
| `Arrays.sort(a, 1, 3)` | Error interno sin atrapar: traba "Entregar" en el parcial práctico | Ordena el rango |
| `sb.setCharAt`, `map.merge`, `list.subList` | "El método no existe" | Existen. Deberían dar `unsupported` |

### Errores de contenido que enseñan algo falso

| Lección | Dice | En realidad |
|---|---|---|
| 6 | Pide redondear con `Math.round` y la pista dice que con `int` "no hace falta" | Truncar no es redondear. `int p = Math.round(x)` no compila porque devuelve `long`, y la lección 5 no lo explica |
| 18 | "Sin `new`, la variable es `null`" | Una variable local sin valor no compila; solo los atributos empiezan en `null` |
| 33 | "Si olvido `git add`, el commit se crea vacío" | Git no hace el commit y avisa que no hay nada preparado |
| 14 | "Todo es un objeto" | `int`, `double`, `boolean` y `char` son primitivos |
| 4 | Muestra `==` con dos literales `"hola"` | Da `true`, porque Java reutiliza los textos literales iguales, así que el alumno prueba la regla y deja de creerle. Usar `new String` o Scanner |
| 9 | `null!=null && obj.isValid()`; "`&` es AND bit a bit" | El ejemplo está roto; con `boolean`, `&` es un AND que evalúa los dos lados |
| 3 | "`% 2 == 1` es impar" | Falla con negativos: usar `!= 0` |
| 10 y 26 | No cerrar es un "memory leak" | Sin `close`, el archivo puede quedar incompleto; cerrar `System.in` trae más problemas |
| 27 | Dividir por cero detiene el programa | Solo con enteros; `10.0 / 0` da `Infinity` |
| 17 | `int sumar(3, 4)` | No es Java: mezcla declarar con llamar |
| 22 | "El polimorfismo se logra con `@Override`" | Lo logra la sobrescritura; la anotación solo la verifica |
| 31 | "Commit sin `-m` aborta" | Abre vim; hay que enseñar a salir |
| 32 | VS Code necesita una extensión para Git | Lo trae incorporado, así que la respuesta del quiz es discutible |
| 1 | "Todo lo demás termina con `;`" | Induce a escribir `if (...);` |
| P3 #8 | Marca la línea 2 como la que "falla al ejecutar" | Falla la 3 |
| P102 #5 | El IVA como `neto + 21` | Es `neto * 1.21` |
| P112 #3 | Sin `@PathVariable` el endpoint da error | Responde 200 con `producto null` |
| 118 | "El Dockerfile define un contenedor" | Define una imagen |
| 116 y 118 | El yml fija `localhost:3306` y Compose pasa `DB_HOST` | Nadie lee `DB_HOST`: Docker falla. El proyecto real usa `${DB_HOST:localhost}` |
| 121 | `@Min` sin `@NotNull` en `stock` | Un stock nulo pasa la validación y termina en 500 |
| 117 y 121 | Sumar `@ExceptionHandler(MethodArgumentNotValidException)` | Choca con `ResponseEntityExceptionHandler` y la app no arranca. Hay que sobrescribir `handleMethodArgumentNotValid` |

### Consignas y corrección

| Dónde | Problema |
|---|---|
| Lección 29 | Ofrece dos temas pero solo acepta uno; muestra el prompt "Elegí una opción:" y la salida esperada no lo tiene |
| Lección 34 | Pide "género" y no está ni en la entrada ni en la salida |
| Lección 8 | La pista no tiene tildes y la salida sí |
| Lección 23 | El texto del tutorial no coincide con el del ejercicio, y la lección de abstractas no usa ninguna clase abstracta |
| `conceptCheck` | Rechaza código correcto: L3 `b + a`, L11 `i = i + 1`, L18 y L19 con espacio antes de `(`, y `git commit -m '...'` con comillas simples |
| `conceptCheck` | Aprueba sin el concepto: L10 sin Scanner y L20 sin validar en `setEdad` |
| Ejercicios que no ejercitan | L7 prueba una sola nota, en L8 el `default` nunca corre, L9 no usa `\|\|` ni `!`, y en L29 `contarCompletadas` siempre da 0 |
| Ítems de error | Con más de una línea válida: L8 #6, L10 #6, L17 #7 y #8, L23 #7, L25 #8 y L107 #4 |
| Huecos de completar | Demasiado estrictos: distingue mayúsculas en SQL (L116 #7), y no acepta `+=1` (L11 #8) ni `var` (L2 #5) |
| Respuestas abiertas | L9 #9 se aprueba con casi cualquier texto; en L125, varias se cumplen repitiendo la pregunta |
| Práctica | Acertar en el segundo intento muestra la tarjeta en rojo, como si hubiera fallado |
| Cuestionario | Con el teclado se puede cambiar la respuesta después de "Verificar" |
| Resaltador `jHL` | Colorea palabras clave y números dentro de comentarios y textos |
| kiosco-api y ApiLab | Un `PUT` con nombre duplicado da 500 en vez de 409 |
| Leyenda del ranking | Dice "máx 60 · 500", y el cálculo real es 75 y 525 |

### Pedagogía para alguien de cero

**Lo que más falta es la orientación.** La lección 1 arranca con `public static void main` y una tabla de modificadores. Falta una entrada previa que responda:

- Qué es programar y qué es un algoritmo.
- Dónde se usa Java: Android, sistemas de bancos y comercios, aplicaciones empresariales, big data (Kafka, Hadoop), Minecraft y tarjetas SIM.
- Qué no conviene hacer con Java: lo que corre en el navegador (eso es JavaScript), scripts rápidos, drivers y el día a día de machine learning.
- Que Java y JavaScript son lenguajes distintos.
- JDK, JRE y JVM, juntos y con un dibujo.
- Las versiones LTS y el recolector de basura.
- Por qué Java es estricto con los tipos.
- Error de compilación frente a error de ejecución.
- Instalar el JDK y un IDE, y correr el primer programa fuera del navegador. Hoy recién aparece en la lección 32, y solo como comparación de IDEs.

Conviene empezar con una victoria rápida (cambiar el texto y ejecutar) y explicar después.

**Temas ausentes:**
- bucles anidados y matrices;
- alcance de variables;
- `toString()`, `StringBuilder` y `Random`;
- `long` y desbordamiento;
- aritmética con `char`;
- inmutabilidad de String (recién en L35);
- `static` frente a instancia;
- recursión, sobrecarga y paso por valor.

**Solo al pasar:** `printf`, `do-while`, `break`/`continue` y el error de `nextInt` seguido de `nextLine`.

**Saltos:**
- La lección 26 (archivos) usa try-catch antes de la 27, que es la que lo enseña.
- La lección 29 junta de golpe bucle, Scanner, interfaz, ArrayList, try-catch y `parseInt(nextLine())`, y entre la 11 y la 28 no se vuelve a leer entrada.
- La lección 28 mezcla excepciones, depuración, aserciones, logging y `.jar`.
- Las lecciones 8, 13 y 17 repiten el mini-quiz de la anterior.

**Recursos que ayudarían:**
- un dibujo de la variable apuntando al objeto, en L4, L13 y L18;
- una tabla de traza, vuelta por vuelta, en L11 y L12;
- que un `;` faltante no destape pistas solo.

### Ejercicios propuestos

| Dónde | Qué sumar |
|---|---|
| Lecciones con pocas actividades | L6 y L15 tienen 3, L29 tiene 4, L33 tiene 3 y L34 tiene 5: llevarlas a 6 o más. L33 promete "revertir un commit" y no tiene ningún ítem de `revert` |
| Fase 1, con `push` en `practica-5-extra.js` | Bucles anidados, una matriz, alcance de variables, `toString`, `StringBuilder`, inmutabilidad, `static`, `nextLine` después de `nextInt`, y borrar de un `ArrayList` dentro de un bucle |
| Fase 2, en Java puro (el intérprete ya soporta records, interfaces, Map, Optional y streams) | SRP en `Factura` (103), regla de negocio en el service (107), query methods en memoria (110), inyectar una `Tasa` (111), Request → entidad → Response (112), elegir el código HTTP (106), bordes y excepciones (114), `verify(never())` a mano (115), borrado lógico (116), mensaje amable con detalle en el log (117), JOIN con streams (120), `@Valid` propio (121), Builder (122) y 409 por duplicado (124) |
| Fase 2, avisos | `jakarta` frente a `javax`, `FetchType` por defecto, `@Data` con relaciones (`StackOverflowError`), `201` con `Location`, `.dockerignore`, y que `down -v` borra los datos |

### Prioridades

1. Guardado: no escribir si la carga falló, usar `arrayUnion` y sacar el email del ranking.
2. Cuestionarios: reescribir los distractores de los 7 vulnerables y sumar una prueba que falle si se aprueban eligiendo la opción más larga.
3. Una lección 0 de orientación, fuera de `LESSONS` para no tocar el certificado.
4. Corregir las tablas de errores de contenido y de consignas.
5. Actividades nuevas para los temas ausentes y código en la Fase 2.
6. Intérprete: `unsupported` en vez de falsos errores, `Random`, la caché de `Integer` y un aviso sobre la coma decimal.

### Descartado de la auditoría externa

| Afirmación | Por qué no |
|---|---|
| "Ninguna lección define `antes`" | 18 lo tienen, en `practica-6-ayudas.js` |
| La lección 16 rechaza un espacio antes de `(` | La regla no incluye el paréntesis: pasa |

### Estado del repositorio

El trabajo de la segunda auditoría estuvo 17 días sin commitear ni publicar, y la CI nunca había corrido. Quedó commiteado y publicado junto con este informe.

### Corregido el mismo día: guardado y ranking

| Hallazgo | Solución |
|---|---|
| Una carga fallida pisaba la nube con cero lecciones | `loadRemote` avisa `{ failed: true }`. La app abre con lo de este navegador, muestra un aviso y reintenta (5 s, 15 s, 30 s… y enseguida si vuelve la conexión). Nunca sube sobre lo que no pudo leer |
| Dos pestañas o dispositivos se pisaban | Lecciones, Fase 2, práctica y ranking se escriben en una transacción que lee la nube y suma: las lecciones se unen, el repaso más reciente gana, las fechas se quedan con la primera y el puntaje no baja. La pestaña adopta lo que se completó en otra |
| El ranking podía publicar el email | Sin nombre, o con un nombre que es un email, se publica "Estudiante". Solo se publican fotos `https` |
| Las reglas del ranking no limitaban texto ni campos | `hasOnly` con los 7 campos, nombre de hasta 60 caracteres y sin `@`, foto de hasta 500 |
| Lo que no se pudo subir se perdía hasta el próximo cambio | Se reintenta con el evento `online`, y al entrar se sube la práctica y la Fase 2 combinadas |
| Reiniciar en un navegador no llegaba a los otros, y el otro volvía a subir lo viejo a la nube (lo vio el autor con dos navegadores) | El reinicio deja una marca `resetAt` en la nube. Un navegador con otra marca descarta su caché al entrar; una pestaña abierta deja de escribir, avisa y se recarga. Sin conexión, reiniciar avisa que no se pudo en vez de recargar como si hubiera funcionado |

**Cómo se verificó:**
- `tests/sync.js`, nuevo, simula Firestore con lecturas que fallan, dos pestañas sobre la misma nube y reinicios desde otro navegador: 51 verificaciones. Contra el código anterior, la misma prueba muestra los errores: la nube pasaba de 35 lecciones a cero y perdía el certificado, y después de reiniciar, una caché vieja de 20 lecciones volvía.
- `tests/browser.js` suma `#offline`: sin poder leer la nube, la app abre, avisa y no sube lecciones.
- Las reglas compilan con `firebase deploy --dry-run`.
- En producción había 2 documentos de ranking y ninguno con email, así que el cambio de reglas no deja ninguno inválido.

**Para tener en cuenta:**
- La práctica se combina por actividad: si dos pestañas responden la misma actividad a la vez, gana el repaso con la fecha más reciente, que es lo esperado.
- Una pestaña abierta en otro navegador se entera del reinicio la próxima vez que guarda algo; hasta entonces muestra lo de antes.
- Los reinicios hechos antes de este cambio no dejaron marca: si otro navegador ya volvió a subir lo viejo, hay que reiniciar otra vez.

## El manual y los diálogos: 17 de noviembre de 2026

### Auditoría del manual anterior

| Hallazgo | Efecto |
|---|---|
| Unas 1.550 líneas de HTML fijo dentro de `index.html`, solo de la Fase 1 | Se cargaba en cada visita y se desactualizaba respecto de las lecciones |
| Solo texto, tablas y código: ninguna figura, actividad ni ejemplo para probar | No seguía la pedagogía del curso, que arranca de la vida diaria |
| Sin orientación: qué es Java, para qué sirve, qué no conviene hacer, cómo instalarlo | Le faltaba justo lo que necesita alguien de cero |
| Se imprimía con el fondo oscuro del sitio, sin tapa ni índice paginado | Mucha tinta y nada de libro |
| Tenía 2 `div` sin cerrar | Los modales que venían después (ranking, historial) quedaban adentro del overlay del manual, que mientras no se usa es transparente, y heredaban esa transparencia |
| `confirm()` y `alert()` del navegador | Diálogos fuera de la página, con el nombre del dominio y sin el estilo del curso |
| La fuente de código une símbolos | `>=` se veía `≥` y `!=` se veía `≠`: alguien que aprende no sabe qué tipear. Pasaba también en el sitio |

### Qué se hizo

| Parte | Resultado |
|---|---|
| Libro "Java desde cero" (`manual.html`) | Tapa, cómo usarlo, índice, capítulo 0 de orientación (9 secciones), 5 partes con las 35 lecciones y 5 apéndices: respuestas, soluciones, errores traducidos, referencia rápida y glosario |
| Sale de los datos del curso | Cada capítulo usa la escalera, los objetivos, la pregunta previa, la lección, las actividades y el ejercicio. Corregir una lección corrige el libro |
| Ilustrado | 41 figuras SVG propias: compilación, variables como cajas, `if` como diagrama, bucles, arrays, objetos y referencias, herencia, try/catch, Git… |
| Interactivo en pantalla | Los ejemplos completos se ejecutan y se editan (▶ Ejecutar, ✎ Editar), con entrada para Scanner; las respuestas arrancan tapadas; índice desplegable y barra de lectura |
| PDF A4 (`tools/manual-pdf.js`) | 304 hojas con índice paginado, encabezado con el capítulo, número de página y 574 marcadores para navegar. Se genera solo antes de cada deploy |
| Diálogos (`ui.js`) | Los 7 `confirm`/`alert` pasan a diálogos del sitio, con teclado y foco; borrar el progreso arranca con el foco en Cancelar |
| Contenido | 28 afirmaciones falsas o consignas que contradecían la salida, de la tercera auditoría, corregidas en las lecciones; 2 preguntas discutibles de la lección 32 reemplazadas; 3 mini-quiz repetidos quitados; leyenda del ranking corregida (75 · 525) |

### Cómo se verificó

- `tests/browser.js` comprueba el manual: 36 capítulos, 41 figuras, 326 actividades con respuesta, ejemplos que se ejecutan y se editan, errores explicados, sin ligaduras, sin diálogos nativos y sin desborde a 360 px.
- `tools/manual-pdf.js` falla si hay errores de JavaScript, entradas del índice sin página o contenido más ancho que la hoja. Las 41 figuras se revisaron recortadas del PDF real.
- La impresión del certificado se probó a PDF después de tocar `@media print`: sigue en una sola hoja.

**Queda pendiente:**
- Unas 27 lecciones heredadas tienen palabras sin tilde en tablas y analogías ("metodo", "MAYUSCULAS"). No se corrigieron en bloque, porque las mismas palabras aparecen como nombres de variables dentro del código.

## Edición por Tomos, Guía 0 Conocimiento, JavaBot y QA Integral: 25 de noviembre de 2026

### Qué se sumó y corrigió

| Área | Resultado |
|---|---|
| Guía 0 Conocimiento (`guia-cero.js`) | Cubre las 60 lecciones (35 de Fase 1 + 25 de Fase 2) con Qué estás haciendo, Por qué existe, Para qué sirve, Ejemplo del día a día y Buena práctica profesional |
| Figuras SVG (`manual-figuras.js`) | 66 figuras SVG (6 de orientación + 60/60 lecciones de ambas fases) con IDs únicos por marcador (`f-arrow-N`), adaptadas a modo oscuro (app) y papel (manual/PDF) |
| Manual en 6 Tomos + Completos F1 y F2 (`manual.js`, `manual-contenido.js`) | 8 PDFs A4 (`java-desde-cero.pdf`, `java-fase-2.pdf` y Tomos I a VI), con vista imprimible hoja A4 en pantalla, retos de código en Tomos/F2 y Apéndices C/D específicos de Fase 2 |
| Generador PDF (`tools/manual-pdf.js`) | `generateTaggedPDF: true` + `generateDocumentOutline: true` restaurados; falla automáticamente si faltan marcadores (`/Outlines`), si hay fuentes Type 3, entradas del índice sin página o desbordes |
| Asistente offline `JavaBot` + capa opcional Ollama (`bot.js`, `tests/bot-regression.js`) | Integrado en app y manual (capítulo visible + `.mn-editor` activo + `stdin`), 68 fichas (incluye `Garbage Collector`, `variables de entorno`, `break/continue`, `equals/hashCode`, `checked/unchecked`, `BigDecimal`, `record`, herencia simple vs interfaces), motor TF-IDF + stemming en español sin falsos positivos de palabras cotidianas (`nunca`, `número`, `dinero`, `imagen`), respuestas honestas *"sin ficha exacta"*, memoria por faceta, sugerencias Damerau-Levenshtein, *focus trap* con `Tab`, FAB móvil compacto y capa opcional local de **Ollama** (`nomic-embed-text` + chat socrático con *fallback* offline) |
| Intérprete `JavaRun` (`javarun.js`) | Soporta `Arrays.sort(a, from, to)`, `StringBuilder.setCharAt`, `Map.merge`, `switch` con flechas, nombres calificados (`java.util.*`), caché de `Integer` (`-128..127`), `java.util.Random` con LCG exacto de 48 bits, validación estricta de narrowing `int -> byte/short/char` sin cast (respetando constantes `final`) y aviso visual de coma decimal en `printf("%f")` |
| Práctica, Pedagogía y API (`practica-5-extra.js`, `guia-cero.js`, `kiosco-api`, CI) | Un solo ejemplo cotidiano en `Explicación simple`; +8 actividades verificadas contra JDK (`StringBuilder`, `Random`, `toString()`, paso por valor, sobrecarga → 549 ítems); entidad `Producto` con `@Getter`/`@Setter`, `DataIntegrityViolationException -> 409`, cabecera `Location` con `ServletUriComponentsBuilder` en `POST 201`, pruebas JUnit/MockMvc, `docker-compose.yml` con variables `${DB_PASSWORD:-root}` y GitHub Actions en `@v5` (Node 24) |
| Correcciones técnicas | Eliminadas afirmaciones imprecisas en Lección 18 (`new` y variables locales sin inicializar) y Lección 118 (`Dockerfile` define una imagen, no un contenedor), protegidas con guardia en `tests/run.js` |

## Videos Interactivos en Código, Trucos/Versiones Java y QA Samsung S20 FE: 18 de diciembre de 2026

### Qué se sumó

| Área | Resultado |
|---|---|
| Videos en código (`videos.js`, `videos-super.js`) | 180 videos interactivos (3 por cada una de las 60 lecciones) en una nueva 5.ª pestaña `🎬 Videos` con acceso rápido desde *Explicación Simple* y *Tutorial Técnico*. Los 18 videos de Súper Básico (L1–L6) están diseñados artesanalmente con estética papel cálido (`#FFF9F0`), ilustraciones SVG, subtítulos rioplatenses y caso análogo en L6 (sin filtrar la solución literal). |
| Interactividad y voz (`videos.js`) | Widgets en vivo (Tarjeta SUBE, Kiosco, Laboratorio de `String`, Conversor/`Math`), trazas línea por línea con memoria en vivo, sandboxes ejecutables en `JavaRun`, preguntas *"Probá vos"* clicables, voz opcional con Web Speech API (`0 MB`) + timer de respaldo y progreso visto por `uid`. |
| Trucos, atajos y versiones Java (`trucos-java.js`) | Ficha específica para las 60/60 lecciones con atajos de IDE/abreviaturas (`psvm`, `sout`, `soutv`, `fori`, `var`, etc.), trucos, comparativa interactiva `Java 8 → 11 → 17 LTS → 21+ LTS`, *"Qué se usa hoy"* y método de estudio, integrada en la app, el manual web y los **8 PDFs A4** (`java-desde-cero.pdf` 346 págs / 645 marcadores, `java-fase-2.pdf` 221 págs / 381 marcadores, Tomos I–VI: 79, 98, 167, 63, 118 y 113 págs; `0` fuentes Type 3, `0` desbordes). |
| Botón de rotación y móvil (`videos.js`, `main.css`) | Botón `🔄 Rotar` (`#jv-rotate-btn`) usando Screen Orientation API + Fullscreen con *fallback* automático a rotación CSS 90° (`rotated-css`), modo compacto horizontal (`800×360` y `safe-area-inset-*`) y detección en vivo de `resize`/`orientationchange`. |

### Hallazgos QA corregidos (`QA-01` a `QA-09`)

| ID | Problema detectado | Corrección aplicada |
|---|---|---|
| QA-01 | Sin botón de rotación ni layout compacto horizontal `800×360` | Botón `🔄 Rotar`, `rotated-css` 90° y media query landscape compacta con `safe-area-inset-*` |
| QA-02 | `#java-bot-fab` solapaba el reproductor en móvil y no se ocultaba en pantalla completa | Atenuación durante reproducción móvil (`body.jv-playing`) y ocultamiento de FAB, hamburguesa y scroll de fondo en `body.jv-fullscreen-active` |
| QA-03 | *Reproducir* no reiniciaba en `summary`, se repausaba en `quiz` respondido y *Continuar* no retomaba reproducción | `togglePlay()` reinicia al final y salta `quiz` respondido; `continueFromQuiz()` retoma reproducción automáticamente |
| QA-04 | `cycleRate()` no reprogramaba timer/voz; `trace` repetía `scene.sub`; riesgo de corte a `0.85x` | Reprogramación en vivo, narración por `step.note` en trazas y respaldo dinámico según largo del texto |
| QA-05 | Slider `mathconv` (L5) se destruía en cada `oninput` | Actualización directa por IDs sin reconstruir `#jv-math-range` |
| QA-06 | `stringlab` (L4) perdía foco, ocultaba espacios iniciales y carecía de *Reset* | Actualización solo de `#jv-str-console`, comillas visibles y botón `↺ Original` |
| QA-07 | Tarjetas apiladas bajaban el reproductor a `546 px` en S20 FE vertical y `quickStrip` no se actualizaba en vivo | Tarjetas compactas en `<= 640 px` (reproductor arranca en `488 px`), `scrollIntoView` y actualización inmediata de `X/3 vistos` + `✓` |
| QA-08 | Contraste roto en tarjetas internas al activar modo oscuro en videos `paper` | Reglas de contraste oscuro completas para todas las tarjetas, tablas, widgets, `quiz` y `summary` |
| QA-09 | `stop()` no limpiaba rotación ni pantalla completa al cambiar de pestaña/lección | Separación entre `pause()` (mantiene inmersivo) y `stop()` (limpia todo) |

### Re-auditoría verificada

- `node tests/qa-s20fe.js` (Samsung S20 FE DPR 3, vertical `360×800`, rotado 90° y horizontal `800×360` + capturas inspeccionadas visualmente): **OK: 23 verificaciones** (`errores JS = []`, subtítulos completos sin recorte `t=234, b=268, stB=297`).
- `node tests/videos-check.js`: **OK: 3863 verificaciones** (`60/60`, `180` videos, `18` artesanales L1–L6, `10` sandboxes en `JavaRun`).
- `node tests/run.js` (JDK `21.0.10`): **OK: 43174 verificaciones** (`337/337` iguales al JDK 21).
- `node tests/bot-regression.js`: **OK: 62 verificaciones**.
- `node tests/sync.js`: **OK: 51 verificaciones**.
- `node tests/browser.js`: **OK: navegador sin fallas ni errores de JavaScript** (`360 px` exactos en todas las vistas, `videos`, `manual` y `tomo 1`).
- `node tools/manual-pdf.js --all`: **OK: 8/8 PDFs A4** (`0` errores JS, `0` fuentes Type 3, `0` desbordes, marcadores completos).

### Seguimiento posterior (siglas Java + CI en Ubuntu)

- **Siglas en palabras simples (Lección 1 y 3 videos de L1):** se agregó la tabla `Siglas comunes en Java` en `LESSONS[0].simple()` (`JVM`, `JRE`, `JDK`, `IDE`, `POO`, `LTS`, `CLI`, `API`, `JSON`/`HTTP`/`SQL`, propagada también al Manual y PDFs) y escenas/quiz dedicados en los 3 videos artesanales de L1 (incluido diagrama `JDK ⊃ JRE ⊃ JVM` y aclaración de `JVM` en el paso 1 del `trace`).
- **Fix de condición de carrera en CI (`tests/qa-s20fe.js`):** el run `50398587650` en `evaluaciones-y-auditoria` falló con `TypeError: Cannot read properties of null (reading 'classList')` al leer `document.body.classList` antes de que Chrome en Ubuntu terminara de parsear `<body>`. Se agregó espera previa y chequeo `!!(document.body && document.body.classList.contains('authed'))`.
- **Repaso en espiral acumulativo (`public/js/repaso-espiral.js`, `tests/repaso-check.js`):** agregado al inicio de *Explicación Simple* en las 58 lecciones con temas previos (`mode: 'spiral'` acumulando el tramo, `L2→[1]`, `L3→[1,2]`, `L4→[1..3]`… acotado a `5` preguntas priorizando los 2 temas más recientes; `mode: 'bridge'` en `L7, L16, L30, L105, L114, L120`), con chips relámpago (`GuiaCero` + `TrucosJava`), rotación *"Otra tanda"* y progreso por `uid` (`java_repaso_espiral:<uid>`). Verificado con `tests/repaso-check.js` (**2528 OK**), `tests/browser.js` (`L3` y `L7` a `360 px`, `errores JS: []`), `videos-check.js` (`3876 OK`), `qa-s20fe.js` (`23 OK`), `run.js` JDK 21 (`43411 OK`), `bot-regression.js` (`62 OK`) y `sync.js` (`51 OK`).

## Cuarta auditoría: 19 de diciembre de 2026

**Alcance:** lo que las pruebas no miraban, sobre todo el contenido nuevo (repaso en espiral, 180 videos y Trucos) y los agujeros que seguían abiertos de la tercera auditoría. Antes de empezar, todas las suites pasaban y la CI estaba en verde.

**Conclusión:** el motor sigue sólido. Las fallas estaban en las capas nuevas: el repaso, los videos y el libro se respondían eligiendo siempre la primera opción, y algunos ejercicios se aprobaban sin usar el concepto.

### Mediciones

| Medición | Antes | Después |
|---|---|---|
| Repaso: opción múltiple con la correcta en la posición 0 | 380 de 380 | 92 de 380 (24%) |
| Videos: opción múltiple con la correcta en la posición 0 | 112 de 112 (las artesanales también) | 35 de 112 (31%) |
| Manual: respuestas de opción múltiple que son "a)" | 51 de 73 en la Fase 1 y 82 de 82 en la Fase 2 | 10 de 73 en la Fase 1; `tests/browser.js` exige menos del 40% |
| Preguntas con distractores absurdos ("cambiar el fondo del navegador") | 15 en el repaso y 9 en los videos | 0 |
| Ejercicios que aprobaban sin el concepto (L7, L8, L9, L10 y L20) | 5 programas incorrectos aprobaban | 0: 5 casos nuevos en `wrong-programs.js` |

### Errores corregidos

| # | Prioridad | Hallazgo | Efecto | Solución |
|---|---|---|---|---|
| 1 | Alta | En los datos, la correcta casi siempre es la primera opción (62 de 62 en la Práctica y 64 de 64 en los cuestionarios de la Fase 2). La Práctica y los cuestionarios mezclaban las opciones; el repaso, los videos y el manual no | Se aprobaba sin leer, y en el libro casi todo el apéndice A eran "a)" | Mezcla con semilla fija en `repaso-espiral.js`, `videos.js` y `manual.js`: el orden se mantiene entre repintados y en cada PDF. Verdadero/Falso conserva su orden |
| 2 | Alta | Después de ver la corrección, el repaso dejaba elegir otra opción y guardaba el puntaje. Lo mismo pasaba en el quiz de los videos | El repaso siempre terminaba en "✓ 5/5" | La respuesta queda fija. "Otra tanda" permite reintentar |
| 3 | Media | Las preguntas de respaldo (en lecciones sin opción múltiple) tenían distractores absurdos | Se respondían sin saber el tema | Los distractores son las ideas de lecciones vecinas (`GuiaCero`) |
| 4 | Media | "Borrar todo mi progreso" no borraba `java_repaso_espiral:<uid>` ni `java_videos_seen:<uid>` | Después de reiniciar seguían "✓ Repaso 4/5" y "3/3 vistos" | `clearLocalForUid` borra las dos claves. Lo vigila `tests/sync.js` |
| 5 | Media | "Verificar respuestas" seguía activo después de corregir | Cada clic guardaba otro intento en `attempts` y duplicaba las explicaciones | El botón se deshabilita hasta "Reintentar" |
| 6 | Media | Cada ejercicio se probaba con un solo caso: L7 aprobaba con `if (nota > 0) "Bueno"`, L10 sin `Scanner`, L20 sin validar en `setEdad`, y en L8 y L9 una condición a medias alcanzaba | Se aprobaba sin el concepto | Nuevo campo `exercise.variants`, que cambia el valor inicial de la variable o la entrada y exige la salida que corresponde (`tests/run.js` la verifica con el JDK). Además, `conceptCheck` exige `Scanner` en L10 y un `if` en `setEdad` en L20 |
| 7 | Baja | Trucos L22: `switch (forma) { case Circulo c -> …; }` como sentencia no compila, y lo rotulaba "Java 17/21". L1: `IO.println` "preview en 21". L18: "Hasta Java 14" para los records. Widget de `Math`: mostraba `10L` | Enseñaban algo inexacto | `double area = switch …;` con "Java 21 LTS"; `IO` es de Java 25 (en 21 la preview usaba `System.out.println`); "Hasta Java 15"; se muestra `10` y se aclara que devuelve `long` |
| 8 | Baja | Las trazas generadas (54 lecciones) mostraban una "memoria" que solo decía `línea: N`, y algunas gastaban sus 5 pasos en `class` y `main` | La traza no enseñaba el tema | Los pasos saltean `class` y `main`, no se muestra memoria inventada, y el último paso muestra la consola real de JavaRun |
| 9 | Baja | El sandbox "Solo lectura / inspección" se podía editar | Confundía | `readonly` |

### Señalado, sin tocar

| Hallazgo | Por qué no se tocó |
|---|---|
| `firestore.rules` acepta cualquier `photoURL` en `rankings`. El cliente solo publica `https`, pero alguien con conocimientos podría poner una imagen de su servidor, y quien abre el ranking la cargaría | El ranking quedó en pausa por pedido del autor. Arreglo propuesto: `photoURL == '' \|\| photoURL.matches('https://.*')` |
| En el repaso, la correcta sigue siendo la opción más larga en unas 314 de 772 preguntas | Es la propuesta pendiente de reescribir distractores: hay que hacerlo pregunta por pregunta |

### Descartado al verificar

- Trucos L8 (`switch` con `when`) compila: el falso error venía del arnés de prueba.
- Las trazas artesanales de L1 a L6 coinciden con la salida real.
- La respuesta de Ollama se escapa antes de mostrarse.

### Cómo se verificó

Con JDK 21.0.10, sobre la rama `evaluaciones-y-auditoria`:

- `node tests/run.js`: **OK, 43.456 verificaciones**. 345 de 345 programas dan lo mismo que Java, incluidas las 8 variantes nuevas, que corren sobre la solución oficial.
- `node tests/repaso-check.js`: **OK, 3.534**. Suma el orden estable, la ausencia de distractores absurdos, menos del 40% de correctas en la posición 0 y la respuesta fija.
- `node tests/videos-check.js`: **OK, 4.128**. Suma lo mismo para los 188 quizzes, que `VIDEOS_CURATED` no se modifica y que las trazas no inventan memoria.
- `node tests/sync.js`: **OK, 53**. Reiniciar borra el repaso y los videos.
- `node tests/bot-regression.js`: **OK, 62**.
- `node tests/browser.js`: **OK, sin errores de JavaScript**. Suma el segundo clic en "Verificar", la respuesta fija del video, la variante `nota = 40` y que en el manual solo 10 de 73 respuestas sean "a)".
- `node tests/qa-s20fe.js`: **OK, 23**. QA-05 ahora espera `10` en lugar de `10L`.
- `node tools/manual-pdf.js --all`: **OK, 8 de 8 PDFs**. En una muestra del apéndice A del PDF de la Fase 2, 6 de 28 respuestas son "a)"; antes eran todas.

La verificación también encontró tres pruebas que confirmaban el error en lugar de detectarlo:
- El escenario de navegador daba por correcta una L7 sin la rama "Insuficiente".
- Otra prueba tocaba siempre la primera opción del video.
- QA-05 exigía `10L`.

Además, si el script que revisa el manual fallaba, `browser.js` no lo contaba como falla. Ahora sí.

## Cómo verificar

```bash
node tests/run.js
```

Requiere Node y un JDK en el `PATH`. Compila cada programa con Java real y compara cada respuesta. Si alguien cambia una actividad y deja una respuesta incorrecta, la prueba falla.

Para la Fase 2:

```bash
node tests/spring-check.js
```

Para videos en código, trucos y QA en Samsung S20 FE:

```bash
node tests/videos-check.js
node tests/repaso-check.js
node tests/qa-s20fe.js
```

Para el sitio en un navegador real:

```bash
node tests/browser.js
```
