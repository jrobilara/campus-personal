# Validación final de cultura general (8 temas)

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 30a5ac3
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: C1 a C7; 0 graves, 2 medios, 5 menores)

Los hechos, las cuentas y las claves de los ejercicios están bien en todo lo que miré. Los dos medios son frases que dicen algo distinto de lo que se quiso decir: una da vuelta el sentido de la entropía de un idioma y la otra le regala el mouse a Xerox.

| Tema | Veredicto |
|---|---|
| Historia de la computación | aprobado con C2 (medio) y C7 (menor) |
| Del transistor al chip | aprobado con C3 (menor) |
| Cómo nació Internet | aprobado sin cambios |
| Turing | aprobado con C5 (menor) |
| Shannon | aprobado con C1 (medio) y C6 (menor) |
| Matemática que cambió el mundo | aprobado con C4 (menor) |
| Fallas famosas | aprobado sin cambios |
| Órdenes de magnitud | aprobado sin cambios |

## Qué miré de verdad

- **Los 8 temas enteros**, con tarjetas, ejercicios, problemas y trivia. De los informes del contraste leí solo el cierre.
- **Parte formal:** la demostración de la parada (contradicción en los dos casos, y la reducción del recuadro), entropía, Huffman por bloques, capacidad del canal binario, repetición, Hamming, RSA (31, 4 y d = 7), Fourier de 8 muestras, escalado de Dennard, rendimiento de Poisson, reloj del Patriot, logs y nacimientos. Todo coincide.
- **Código:** corrí los 9 programas de Python publicados. Todos dan la salida que dice el tema.
- **Ejercicios:** todos los numéricos, a mano o con script, y los problemas de Collatz, del contador de un byte, de obleas, de `zlib` y de RSA con 5 y 11. En los `ordenar` probé los pasos vecinos: ninguno se puede cambiar. En la trivia no encontré una segunda respuesta defendible.
- **Simuladores:** solo el cálculo del MOSFET (10 mW y 360 mW), las claves de RSA de juguete y el grafo de barrios (ningún tramo aísla un barrio; Colinas es el único a tres tramos de Puerto).
- **Tono:** en Fallas y en la condena y muerte de Turing es sobrio. La muerte cuenta lo que dice el gobierno, lo que cree el biógrafo y que hubo otras explicaciones, igual que las fuentes.
- **Interés:** cada tema tiene una idea que lo ordena («primera en qué», el supuesto heredado, el método que no existe) y no es una lista de fechas.

### Citas contrastadas

"Original" es la página o el PDF pasado a texto, donde busqué el pasaje puntual. "Imagen" es la página escaneada, leída a ojo. "Fragmento" es lo que devuelve WebFetch, que recorta.

| Tema | Pasajes confirmados |
|---|---|
| historia | Original: censo (72,5 y 5,5 horas), Baby (21 de junio, 52 minutos), ABC (fallo de las patentes), Lovelace en CHM, cronología de CHM (Z3, PDP-8, Alto). Fragmento: registro de la EDSAC |
| transistor | Original: Spectrum (100 millones por mm², 26 y 8 nm), Horowitz (130 nm y Vth), entrevista a Moore (18 meses), SIA (0/31/69 % y más del 40 %) |
| Internet | Original: UCLA (22:30, «lo», una hora), Internet Society (tres trabajos en paralelo, nota 5, Tomlinson, política de uso y abril de 1995) |
| Turing | Original: TNMOC (marzo y agosto de 1940, 1676 y 263 personas, cribs). Fragmento: SEP (condena y muerte), GCHQ (París, enero de 1940) |
| Shannon | Original: Shannon 1948 (Tukey, 50 % y ocho letras, teoremas 9 y 11, §14), MacKay (§4.2, LDPC en 1962 y 1995) |
| matemática | Original: RSA (secciones I, II y VI), MacTutor sobre el cero (700 y 400 a. C., Brahmagupta) y sobre Leibniz (1675). Fragmento: GCHQ sobre Ellis |
| fallas | Original: Therac (seis accidentes, 8 segundos, 256 pasadas, fusibles), GAO (28 muertos, datos israelíes, aviso sin plazo, 26 de febrero), Skeel entero, MCO (226, 57 y 80 km, 4,45), Challenger (36 °F, 15 menos, 53 °F, «major customer»). Imagen: Ariane §2.1 (primera página) y una página de Billah y Scanlan (0,2 Hz, flameo) |
| órdenes | Original: DEIS (460.902 y 46,7 millones), natalidad (35,6 %), OpenStax §1.5 (media geométrica) |

Ninguna de estas citas dice algo distinto de lo que afirma el tema, y no vi frases calcadas en estos pasajes.

### Contradicciones entre temas

Ninguna de hechos: 4004 y sus 2300 transistores, Colossus contra Lorenz, la Baby, RSA y la capacidad del canal se cuentan igual en todos lados. Dos cosas pueden confundir: el tema publicado de autómatas dice «problema de la detención» y Turing dice «problema de la parada» (C5), y del transistor al chip usa «puerta» y «compuerta» para la misma pieza (C3).

### Enlaces internos

No hay ninguno en los 8 temas, así que no hay ninguno mal. Dos frases mandan a «el tema de señales» y «el tema de criptografía» sin enlace (C4 y C6).

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/`.

### C1 · MEDIO · `cultura-general/shannon/tema.mdx`, «Entropía»
Está al revés. Contar letra por letra, sin mirar las anteriores, da una entropía **mayor** que la real, porque ignora lo que ya se podía anticipar. «Se queda corta» se lee como que da de menos.

- **Actual:** «esta cuenta letra por letra se queda corta: saber lo anterior baja la sorpresa.»
- **Nuevo:** «esta cuenta letra por letra da de más: saber lo anterior baja la sorpresa.»

### C2 · MEDIO · `cultura-general/historia-de-la-computacion/practica.yaml`, `e-maquinas-rasgos`
El mouse no llega con la Alto (1973): el primer prototipo es de 1964, de Engelbart y English en SRI, según el catálogo del Computer History Museum (visto en el buscador). Lo de la Alto fue juntarlo con las ventanas.

- **Actual:** «Las ventanas y el mouse llegan con la Alto de Xerox.»
- **Nuevo:** «Las ventanas y el mouse se juntan más tarde, en la Alto de Xerox; el mouse ya existía.»

### C3 · MENOR · `cultura-general/del-transistor-al-chip/tema.mdx`, «Intuición»
El tema presenta la pieza como «puerta» y después habla del «largo de la compuerta» sin avisar que es lo mismo.

- **Actual:** «una tensión en la puerta (*gate*) deja o no deja pasar corriente.»
- **Nuevo:** «una tensión en la puerta (*gate*, también llamada compuerta) deja o no deja pasar corriente.»

### C4 · MENOR · `cultura-general/matematica-que-cambio-el-mundo/tema.mdx`, «Así no protege nada»
Falta el enlace. Además, el tema dice que factorizar es impracticable «con lo que se sabe» y no avisa que el publicado de criptografía explica qué cambia con una computadora cuántica.

- **Actual:** «Más en el tema de criptografía.»
- **Nuevo:** «Más en el tema de [criptografía](/campus-personal/redes-seguridad/criptografia/), que cuenta también qué le pasaría a RSA con una computadora cuántica grande.»

### C5 · MENOR · `cultura-general/turing/tema.mdx`, «La demostración, en cuatro movidas»
El tema de autómatas, que es prerrequisito de este, lo llama «problema de la detención». Quien viene de ahí no tiene cómo saber que es el mismo.

- **Actual:** «La pregunta se llama hoy **problema de la parada** (*halting problem*):»
- **Nuevo:** «La pregunta se llama hoy **problema de la parada** (*halting problem*), o de la detención, como en el tema de [autómatas](/campus-personal/informatica/automatas-y-gramaticas/):»

### C6 · MENOR · `cultura-general/shannon/tema.mdx`, «Canal con ruido»
Manda a otro tema sin enlace.

- **Actual:** «está en el tema de señales.»
- **Nuevo:** «está en el tema de [señales](/campus-personal/matematica-fisica/senales-frecuencia-ruido/).»

### C7 · MENOR · `cultura-general/historia-de-la-computacion/tema.mdx`, «Del salón al bolsillo»
La frase empieza con «En 1964» y sigue con la PDP-8 sin fecha: parece del mismo año, y es de 1965.

- **Actual:** «La PDP-8, la primera minicomputadora con éxito comercial,»
- **Nuevo:** «La PDP-8, de 1965, la primera minicomputadora con éxito comercial,»

## Lo que no comprobé

- La página del Nobel 2000 respondió 403 y no insistí: que Noyce conocía el trabajo de Kilby al presentar su patente queda con lo que leyó el verificador.
- No abrí Dennard, Moore 1975, Berkeley, Turing 1936 y 1950, Hamming, Heideman, Light, Noether ni los RFC: los contrasté con lo que sé.
- Del informe del Ariane leí dos páginas de 60; los 0,05 segundos y las siete conversiones no los releí. Tampoco los remolinos de 1 Hz de Tacoma.
- Los simuladores en pantalla, y el sitio armado: no corrí builds.
- `dig +trace` y `df` no los corrí.

## Cierre (2026-12-25, director)

C1 a C7: aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
