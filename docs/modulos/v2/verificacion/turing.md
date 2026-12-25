# Verificación F4: Turing y los límites de lo computable

- **Tema:** `cultura-general/turing` (commit `de9bf1b`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 1 grave, 1 medio, 7 menores)

**Método.** Páginas y PDF bajados con curl y leídos como texto (las diapositivas de MIT, en su versión PDF de las clases 8 a 10, con búsqueda de fragmentos). Código y números del tema corridos con Python 3.12.3 desde una carpeta vacía. Sin build: los simuladores se contrastaron leyendo `ModoContador.tsx` y `SimLineaTiempo.tsx`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 1936; no hay procedimiento general; máquina universal; persona que calcula | turing36 | §6-§9 | ✅ | fragmentos buscados |
| 2 | Modelo abstracto; "parada" es nombre posterior; Church en paralelo | sep-maquinas | §2.4 | ✅ | fragmentos buscados |
| 3 | Demostración: se supone `termina` total y correcta, `contrera(contrera)` contradice en los dos casos | mit-toc | clase 8 | ⚠️ | la lógica es correcta; ver M1 |
| 4 | Ciclo en memoria finita; reducción | mit-toc | clases 9 y 10 | ✅ | fragmentos buscados; ver m5 |
| 5 | Código de `contrera`, de `se_detiene`; Collatz 27: 111 pasos y 9232; 6: 8 pasos | propia | — | ✅ | corrido: salidas iguales |
| 6 | Collatz sin demostrar | lagarias | introducción | ✅ | fragmento buscado |
| 7 | Tesis de Church-Turing, no demostrable | sep-tesis, sep-maquinas | §3.2 | ✅ | pasaje leído; ver m5 |
| 8 | Polonia, 31/12/1932; bomba 1938; Pyry 25-27/7/1939 | aw-enigma | PDF | ✅ | pasaje leído; ver m4 |
| 9 | París, enero de 1940, base de la Bombe | gchq | ficha | ✅ | pasaje leído; ver m3 |
| 10 | Cribs, letra nunca a sí misma, Welchman, BTM, ~2000 personas (1676 WRNS + 263 RAF) | tnmoc-bombe | página | ✅ | pasaje leído |
| 11 | "La primera [de Turing y Welchman] arrancó en marzo de 1940" | tnmoc-bombe | página | ❌ | ver G1 |
| 12 | Colossus atacaba Lorenz | tnmoc-colossus | página | ✅ | pasaje leído |
| 13 | Juego de 1950; 50 años, 5 minutos, 70 % | turing50 | §1, §6 | ✅ | pasaje leído |
| 14 | Arresto 1952, castración química, pérdida de habilitación; indulto real 24/12/2013 | perdon | nota | ✅ | pasaje leído; ver m1, m2 |
| 15 | Estrógeno para evitar la cárcel; muerte 7/6/1954; "lo más probable" suicidio y otras hipótesis | sep-vida | resumen | ✅ | pasaje leído; lo discutido no se da por cierto |
| 16 | Gobierno habla de suicidio; ley del 31/1/2017 | ley-turing | nota | ✅ | pasaje leído |
| 17 | `e-orden-parada` (ningún par vecino se puede invertir), `e-estados-10` = 1024, `e-parejas-turing`, `e-vf-indecidible` | — | — | ✅ | resueltos |
| 18 | Trivia: 6, sin segunda respuesta defendible; ninguna pide solo una fecha | — | — | ✅ | ver m6 |
| 19 | SimLogica contador (8 flancos); consigna de la línea (Bombe ← Polonia) | — | componentes | ✅ | |
| 20 | Prácticas `p-tu-revisor`, `p-collatz` | — | — | ⚠️ | ver m7 |
| 21 | Paráfrasis, YAML, `$`, enlaces | — | — | ✅ | sin calcos; nada cortado; sin enlaces internos. Prosa: 1324 palabras (tope 1500) |

**Estado del tema: OBSERVADO** (9 abiertos).

## Hallazgos abiertos

### G1 (grave) — La fecha de la Bombe de Turing y Welchman está mal
La misma página de TNMOC dice que la primera Bombe («Victory») empezó el 14 de marzo de 1940 y que la primera **Turing-Welchman** (con el tablero diagonal), «Agnus Dei», quedó operativa en **agosto de 1940**.
- Actual (línea de tiempo, `bombe`): «Máquina electromecánica que buscaba la clave diaria a partir de fragmentos de texto adivinados. La primera arrancó en marzo de 1940.»
- Nuevo: «Máquina electromecánica que buscaba la clave diaria a partir de fragmentos de texto adivinados. La primera, de Turing, arrancó en marzo de 1940; la primera con el tablero de Welchman, en agosto.»

### M1 (medio) — La clase citada demuestra otro problema
La clase 8 demuestra que A_TM (aceptación) es indecidible; el problema de la parada (HALT_TM) se prueba en la clase 9, por reducción.
- Actual: «Las dos respuestas posibles son falsas, así que `termina` no existe<Cita f="mit-toc" loc="clase 8" />.»
- Nuevo: «…así que `termina` no existe<Cita f="mit-toc" loc="clases 8 y 9" />.»

### m1 (menor) — Condena
`perdon` no dice que aceptara el tratamiento para evitar la cárcel (lo dice `sep-vida`), y el delito eran los actos, no ser homosexual.
- Actual: «titulo: "Condena por ser homosexual" … f: "perdon"»
- Nuevo: «titulo: "Condena por tener relaciones con un hombre" … f: "sep-vida"»

### m2 (menor) — Falta la disculpa y la norma del indulto
En septiembre de 2009 el primer ministro Gordon Brown pidió perdón en nombre del gobierno (https://www.manchester.ac.uk/about/news/gordon-brown-issues-apology-for-treatment-of-alan-turing/, visto solo en resultados de búsqueda: abrirla antes de citar). El indulto de 2013 fue por la Prerrogativa Real de Clemencia; el de 2017, por la Policing and Crime Act 2017.
- Actual: «En 2013 recibió un indulto real<Cita f="perdon" />, y en 2017 se extendió a miles de hombres condenados por las mismas leyes<Cita f="ley-turing" />.»
- Nuevo: «En 2009 el primer ministro pidió perdón en nombre del gobierno. En 2013 recibió un indulto por la Prerrogativa Real de Clemencia<Cita f="perdon" />, y en 2017 la Policing and Crime Act indultó a título póstumo a miles de hombres condenados por las mismas leyes<Cita f="ley-turing" />.» (con su fuente para 2009)

### m3 (menor) — París como origen del diseño
Que la reunión de enero de 1940 le dio lo necesario para diseñar la Bombe es la versión de GCHQ; otras cronologías ubican el diseño inicial a fines de 1939 (solo vi resúmenes de búsqueda).
- Actual: «y lo que le contaron le sirvió para diseñar la suya<Cita f="gchq" />.»
- Nuevo: «y, según GCHQ, lo que le contaron fue clave para diseñar la suya<Cita f="gchq" />.»

### m4 (menor) — Quién hizo la primera lectura
De oficio, no de la fuente citada: el quiebre de diciembre de 1932 fue de Rejewski; Zygalski y Różycki se sumaron después. `aw-enigma` habla de «criptólogos polacos» sin repartirlo en ese pasaje.
- Actual (`t-polacos`): «Criptólogos polacos, como Rejewski, Zygalski y Różycki, a fines de 1932.»
- Nuevo: «Criptólogos polacos, con Marian Rejewski a la cabeza, a fines de 1932.» (igual en la línea de tiempo)

### m5 (menor) — Dos frases sin su condición
- Actual: «Si el programa tiene memoria finita y no lee nada de afuera» → Nuevo: «Si el programa es determinista, tiene memoria finita y no lee nada de afuera»
- Actual: «No es un teorema: "método mecánico" es una idea intuitiva, así que no se puede demostrar» → Nuevo: «No se la considera un teorema: "método mecánico" es una idea intuitiva y, en sentido estricto, no se puede demostrar» (la SEP recoge intentos de derivarla de axiomas)

### m6 (menor) — `q-test`, opción correcta incompleta
- Actual: «Que el interrogador la confunda al conversar por escrito»
- Nuevo: «Que el interrogador la tome por una persona al conversar por escrito»

### m7 (menor) — `p-tu-revisor` falla con un revisor azaroso o que ejecute `p`
Si el revisor contesta al azar, las dos llamadas pueden diferir y no hay contradicción; si llama a `p()`, da `TypeError`.
- Actual: «cada una una función que reciba p y devuelva True o False,»
- Nuevo: «cada una una función que reciba p, no lo ejecute y devuelva True o False (siempre lo mismo para el mismo p),»

## Sin comprobar
- Texto oficial de la disculpa de 2009.
- Las obras de Hodges en papel (no son fuente del tema).

## Respuesta del autor (2026-12-25)
- G1: corregido en la línea de tiempo (Turing, marzo; con el tablero de Welchman, agosto).
- M1: cita a clases 8 y 9, en las dos frases sobre la parada.
- m1: título y fuente (`sep-vida`) del evento de la condena.
- m2: sumada la disculpa de 2009, con la nota de la Universidad de Manchester que cita la declaración (leída; fuente `disculpa`). El enlace original de number10 no se abrió. Indultos con sus normas.
- m3: "según GCHQ".
- m4: Rejewski a la cabeza, en tarjeta y línea de tiempo (`aw-enigma` lo nombra en el quiebre de diciembre de 1932).
- m5, m6, m7: textos aplicados.

## Cierre de ronda 2 (2026-12-25, `git diff 61f319e..ff1e927`)

Releí solo lo cambiado. Abrí en esta ronda la nota de la Universidad de Manchester (con `curl`, fechada en septiembre de 2009) y releí el pasaje de la condena en la biografía de la SEP. `chk.py`: 1358 palabras, sin campos YAML cortados; `practica.yaml` se lee sin error.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| G1 fecha de la Bombe | cerrado | La línea de tiempo separa marzo (Turing) y agosto (con el tablero de Welchman), como TNMOC (ronda 1). |
| M1 cita de `termina` | cerrado | «clases 8 y 9», en las dos frases. |
| m1 título y fuente de la condena | cerrado | La SEP dice que fue arrestado por una relación con un hombre, que aceptó el estrógeno para no ir preso y que quedó inhabilitado para el trabajo criptográfico secreto. Sostiene el detalle entero. |
| m2 disculpa e indultos | cerrado | El texto («el primer ministro Gordon Brown pidió perdón en nombre del gobierno británico») no dice más que la nota: «on behalf of the British government (…) we're sorry». El enlace de number10 no se abrió. |
| m3 «según GCHQ» | cerrado | Texto atribuido. |
| m4 Rejewski | cerrado | Tarjeta y línea de tiempo. |
| m5 determinismo y tesis | cerrado | Texto aplicado. |
| m6 opción del juego | cerrado | «la tome por una persona». |
| m7 `p-tu-revisor` | cerrado | Pide no ejecutar `p` y contestar siempre lo mismo. |

**Estado del tema: APROBADO · 0 abiertos**
