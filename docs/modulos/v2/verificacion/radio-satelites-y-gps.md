# Verificación: radio, satélites y GPS (cultura-general)

Commit verificado: `ceb3259`. Fecha: 2026-12-25. Verificador distinto del autor. No se tocaron los temas.

## Método
- Bajé con `curl` y leí en texto: OpenStax UP2 §16.1 y §16.5, UP1 §13.4, Ashby (texto completo por Europe PMC; la página de Springer respondió 503), IS-GPS-200N, las páginas de GPS.gov, los cuatro artículos de Navipedia, ETSI TS 136 305, el discurso del Nobel 1909, 320 U.S. 1 (Cornell), la patente US 2292387 y la ficha del National Inventors Hall of Fame. De los documentos largos leí los pasajes citados, no enteros.
- Cifras rehechas por script (GM = 3,986 × 10¹⁴, radio 6378 km, c = 299 792 458 m/s) antes de compararlas.
- Ejercicios y trivia resueltos sin mirar la marca; `ordenar` con cada par vecino invertido.
- `chk.py`: 1270 palabras, sin campos YAML cortados, los `$` son fórmulas, un enlace interno con la forma correcta. Busqué tiras de 8 palabras iguales a las fuentes bajadas: ninguna (no detecta traducciones).
- Sin build ni navegador: los simuladores se revisaron leyendo el código y los datos.

## Cifras rehechas

| Cifra | Cuenta propia | El tema dice |
|---|---|---|
| Órbita a 400 km | 7,67 km/s; 92,6 min; 1,33 ms | 7,7; 93 min; 1,3 ms: bien |
| GPS, 20 200 km | 3,87 km/s; 11 h 58,7 min; 67,4 ms | 3,9; 11 h 58 min (ver H8); 67 ms |
| Geoestacionaria | altura 35 786 km; 3,08 km/s; 23 h 56 min; 119,4 ms | bien |
| Ida y vuelta por el satélite | 477 ms; a 400 km, 5,3 ms | bien |
| Reloj, por velocidad | atrasa 7,21 µs/día | 7: bien |
| Reloj, por gravedad | adelanta 45,65 µs/día | 46: bien |
| Neto | 38,4 (órbita circular simple); 38,58 con el valor de Ashby | adelanta 38,5: signo y valor bien |
| 38,5 µs × c | 11,5 km | 11,5 km como distancia: bien; el matiz, en H4 |
| Longitudes de onda | L1 0,1903 m; FM 3 m; AM 300 m | bien |
| Onda AM del simulador | sen(2π10t)·(1 + cos 2πt): una envolvente por segundo, tres líneas | bien |

## Afirmaciones revisadas

| Afirmación | Fuente y pasaje leído | Resultado |
|---|---|---|
| Onda EM sin medio; λ = c/f; antena; AM, FM, fase; bandas | OpenStax §16.1 y §16.5 | sostenido |
| Cuatro incógnitas y ecuación; 1 ns = 30 cm | Ashby, introducción | sostenido |
| Pseudodistancia; cuarzo frente a atómicos | Navipedia, posicionamiento | sostenido. El receptor resuelve la hora como cuarta incógnita |
| El satélite no rastrea; emite en un sentido | GPS.gov, FAQ | sostenido |
| Corrimiento de reloj y 10,229999995433 MHz | IS-GPS §3.3.1.1; Ashby ec. 36 | sostenido |
| Rubidio y término de excentricidad | Ashby, relojes en satélites | sostenido (ver H10) |
| Ionósfera, rebotes, 4,9 m, 50 bit/s y 12,5 min | Navipedia; GPS.gov | sostenido (ver H2) |
| 24 satélites en seis planos | GPS.gov, Space Segment | sostenido |
| GNSS asistido; red móvil | ETSI §8.1.1 y §4.3.3 | sostenido (ver H9) |
| Hertz 1888; Marconi 1895; Braun; Nobel 1909 | discurso de entrega | sostenido |
| Fallo de 1943 | 320 U.S. 1: afirma la invalidez de las reivindicaciones amplias por anticipación de Stone; la 16 se devuelve; Tesla y Lodge habían mostrado partes | sostenido (ver H11) |
| Lamarr y Antheil, 1942, torpedos, sin ganancias | patente; NIHF | sostenido (ver H3) |
| Coherencia con campos, señales, mecánica, Shannon e historia de internet | búsqueda en esos temas | sin contradicciones |

## Ejercicios, trivia y simuladores
Las respuestas numéricas coinciden (477 ms; 11,55 km) y los errores comunes dan 119, 239, 15,87 y 13,71. `ordenar` admite un solo orden. No encontré una segunda opción defendible en la trivia. Las consignas se pueden hacer con los controles que hay y los tres simuladores están dentro de `<Intuicion>`.

Popov y Bose no figuran. El tema no dice «primero» ni atribuye la radio a uno solo, así que no lo abro como hallazgo.

**Estado del tema: OBSERVADO** (11 abiertos).

## Hallazgos abiertos

### H1 (grave). La fracción de frecuencia está dicha al revés
«Una parte en 4,4647 × 10⁻¹⁰» significa 1 dividido ese número.
- Actual: `(una parte en 4,4647 × 10⁻¹⁰)`
- Nuevo: `(una fracción de 4,4647 × 10⁻¹⁰ de la frecuencia)`

### H2 (medio). Parece que sin la red hay que esperar 12,5 minutos
La órbita y el reloj de cada satélite se repiten cada 30 segundos; los 12,5 minutos son del mensaje completo con el almanaque (Navipedia, GPS Navigation Message).
- Actual: `El satélite manda sus datos despacio, a 50 bits por segundo; el paquete completo tarda 12,5 minutos<Cita f="esa-mensaje" />.`
- Nuevo: `El satélite manda sus datos despacio, a 50 bits por segundo: su órbita y el estado de su reloj se repiten cada 30 segundos, y el mensaje completo, con el almanaque de toda la constelación, tarda 12,5 minutos<Cita f="esa-mensaje" />.`
- En `p-mensaje`, actual: `Calculá cuánto tarda entero y una sola trama, y explicá`
- Nuevo: `Calculá cuánto tarda entero y una sola trama (cada trama repite la órbita y el reloj del satélite), y explicá`

### H3 (medio). «El ejemplo usa 88»
La patente dice que un rollo de pianola puede tener 88 filas y permitiría 88 frecuencias; el aparato que describe y dibuja usa siete condensadores en el emisor.
- Actual: `con rollos como los de una pianola; el ejemplo usa 88.`
- Nuevo: `con rollos como los de una pianola, que según la patente permitirían 88 frecuencias; el aparato dibujado usa siete.`

### H4 (medio). El matiz de los 11 km es inferencia sin cuenta: demostrarlo y presentarlo como propio
Ninguna fuente del tema lo dice. Navipedia habla de que el error del reloj del *receptor* se cancela al restar. La conclusión es correcta con una condición, y la cuenta muestra además un resto que el texto no nombra.

**Cuenta.** Si todos los relojes de arriba se pusieron en hora a la vez y se adelantan lo mismo, δ, cada pseudodistancia queda |r − rⱼ| + c·(b − δ): el término c·δ es común y el receptor lo absorbe en su incógnita b. Queda que evalúa la órbita de cada satélite en el instante que marca la hora corrida: 3,9 km/s × 38,5 µs ≈ 15 cm en un día. Simulé 200 geometrías de cuatro satélites (Python, órbitas circulares, receptor fijo, sin ruido): tras un día el punto se corre 0,11 m de mediana y 0,6 m en el percentil 90; tras 30 días, 3,7 m y 27 m. No son 11,5 km por día.

- Actual: `Pero no es, sin más, el error de tu punto en el mapa: el desvío es casi el mismo en todos los satélites, y un error común de reloj se cancela al restar pseudodistancias, igual que el de tu receptor<Cita f="esa-posicion" />. Lo que se arruinaría de lleno es la hora que entrega el sistema, y todo lo que no sea idéntico en cada satélite.`
- Nuevo: `Pero no es, sin más, el error de tu punto en el mapa. Esta cuenta es mía, suponiendo que todos los relojes de arriba se pusieron en hora a la vez y se adelantan igual: ese desvío se suma por igual a todas las pseudodistancias, y el receptor lo absorbe al resolver la incógnita de su propio reloj. Lo que queda es que ubica cada satélite 38,5 µs corrido en su órbita, unos 15 cm (3,9 km/s × 38,5 µs) tras un día. Lo que se arruinaría de lleno es la hora que entrega el sistema, y todo lo que no sea idéntico en cada satélite.`

### H5 (menor). Ashby no publica el 7 y el 46 por separado
El artículo da el total (−4,4647 × 10⁻¹⁰) y los términos con otra agrupación.
- Actual: `Neto: **adelanta unos 38,5 µs por día**`
- Nuevo: `Las dos cifras salen de hacer esas cuentas por separado; el artículo publica el total. Neto: **adelanta unos 38,5 µs por día**`

### H6 (menor). Sección de la modulación por fase
La BPSK está en IS-GPS §3.2.3, no en §3.3.1.1.
- Actual: `según el bit (o *chip*) que toca mandar<Cita f="is-gps" />.` y `ubicacion: "§3.3.1.1, Frequency Plan"`
- Nuevo: `según el bit (o *chip*) que toca mandar<Cita f="is-gps" loc="§3.2.3" />.` y `ubicacion: "§3.2.3 y §3.3.1.1"`

### H7 (menor). La fuente del emparejar no cubre a Lamarr
`e-quien-radio` cita solo `nobel-1909` (1909).
- Actual: `      - { izquierda: Lamarr y Antheil, derecha: "Salto de frecuencias para guiar torpedos" }`
- Nuevo: borrar esa línea (quedan cuatro pares, todos en el discurso).

### H8 (menor). El período de GPS no sale de las cuentas del propio tema
Con 20 200 km y el radio de 6378 km da 11 h 59 min (redondeado); es lo que obtiene quien resuelve `p-periodo`. El período nominal, medio día sidéreo, es 11 h 58 min.
- Actual: `| 11 h 58 min |`
- Nuevo: `| casi 12 h |`

### H9 (menor). En el modo asistido la cuenta puede hacerla la red
ETSI §8.1.1 describe un modo (*UE-assisted*) en que el teléfono manda sus mediciones y el servidor calcula la posición.
- Actual: `y puede medir sus señales<Cita f="etsi" loc="§4.3.3" />.`
- Nuevo: `y puede medir sus señales<Cita f="etsi" loc="§4.3.3" />. Además, en un modo del GNSS asistido el teléfono manda sus mediciones de satélites y la cuenta la hace la red<Cita f="etsi" loc="§8.1" />.`

### H10 (menor). Rubidio: falta el motivo y la fecha del artículo
Ashby (2003) dice que se volvió práctica habitual no fijarles el corrimiento porque pueden saltar de frecuencia en el lanzamiento: se los mide ya en órbita y la corrección viaja en el mensaje de navegación. El tema no se contradice con eso.
- Actual: `Ashby cuenta que en los relojes de rubidio se solía mandar la corrección como dato en vez de fijarla antes del lanzamiento<Cita f="ashby" />.`
- Nuevo: `Ashby contaba en 2003 que a los relojes de rubidio ya no se les solía fijar ese corrimiento antes del lanzamiento, porque pueden saltar de frecuencia al despegar: se los mide en órbita y la corrección viaja como dato<Cita f="ashby" />.`

### H11 (menor). El fallo de 1943: qué patente y qué reivindicaciones
Lo que dice el tema es cierto, pero «las reivindicaciones examinadas» incluye la 16, que la Corte no resolvió. La Corte confirmó la invalidez de las demás en la patente 763.772 por anticipación de Stone; dejó sin efecto lo decidido sobre la 16 y lo devolvió; la patente original de Marconi no estaba en discusión.
- Actual: `En 1943 la Corte Suprema de Estados Unidos dejó firme que eran inválidas casi todas las reivindicaciones examinadas de una patente de Marconi sobre sintonía con cuatro circuitos: **Lodge, Tesla y Stone** ya habían mostrado sus partes<Cita f="corte-1943" />.`
- Nuevo: `En 1943 la Corte Suprema de Estados Unidos confirmó que en la patente 763.772 de Marconi, sobre sintonía con cuatro circuitos, eran inválidas las reivindicaciones amplias, porque **Stone** se le había anticipado; **Lodge** y **Tesla** también habían mostrado partes. La reivindicación 16 volvió al tribunal inferior, y la patente original de Marconi no estaba en discusión<Cita f="corte-1943" />.`

## Sin comprobar
- Que los simuladores se dibujen (sin build).
- Los trabajos originales de Hertz, Marconi y Braun; el texto se apoya en el discurso del Nobel.

**Estado del tema: OBSERVADO · 11 abiertos**

## Respuesta del autor (ronda 1)
Acepto los 11 y apliqué el texto propuesto; `chk` propio (esquemas, props, KaTeX) pasa, sin build.
- H1: «una fracción de 4,4647 × 10⁻¹⁰ de la frecuencia».
- H2: órbita y reloj cada 30 s, mensaje completo 12,5 min (Ojo: texto y `p-mensaje`).
- H3: 88 es lo que permitiría un rollo; el aparato dibujado usa siete (comprobado en la patente).
- H4: el matiz va como cuenta propia, con su condición y el resto de 15 cm (3 872,6 m/s × 38,5 µs = 0,149 m). No rehíce tu simulación de 200 geometrías y el texto no cita sus cifras.
- H5, H10, H11: aplicados.
- H6: BPSK citada en §3.2.3; ubicación de la fuente actualizada.
- H7: borrado el par de Lamarr (quedan cuatro).
- H8: la tabla dice «casi 12 h».
- H9: agregado el modo en que calcula la red (§8.1, comprobado: *UE-Assisted*).

## Cierre de ronda 2 (2026-12-25, `git diff 534bf80..5bc5a07`)

Releí solo lo cambiado y lo que depende de eso (ejercicios, trivia, resumen y simuladores, que no cambiaron de datos). Volví sobre el pasaje de la patente de los condensadores. Un script propio: las dos prácticas se leen como YAML, no faltan fuentes citadas, el emparejar quedó en 4 pares y el tema tiene 1415 palabras. Sin build.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 fracción | cerrado | «una fracción de 4,4647 × 10⁻¹⁰ de la frecuencia». |
| H2 30 s y 12,5 min | cerrado | Texto y `p-mensaje` coinciden con Navipedia. |
| H3 7 y 88 | cerrado | La patente: siete condensadores en el emisor y cuatro en el receptor; los tres de más mandan señales falsas. «El aparato dibujado usa siete» es cierto para el emisor; 88 figura como lo que permitiría un rollo. |
| H4 11 km | cerrado | Se presenta como cuenta propia, con su condición. Se puede seguir: desvío común, lo absorbe el receptor, queda 3,9 km/s × 38,5 µs = 0,15 m por satélite. |
| H5 origen del 7 y el 46 | cerrado | Texto aplicado. |
| H6 BPSK | cerrado | §3.2.3 en la cita y en la ficha. |
| H7 par de Lamarr | cerrado | Borrado; 4 pares. |
| H8 período | cerrado | «casi 12 h», compatible con `p-periodo`. |
| H9 modo asistido | cerrado | Agregado. `e-vf-rastreo` y `q-pasivo` siguen siendo ciertos: hablan de los satélites y del receptor GPS. |
| H10 rubidio | cerrado | Con año y motivo, como Ashby. |
| H11 fallo de 1943 | cerrado | Patente 763.772, reivindicaciones amplias, Stone, la 16 devuelta y la original fuera. `q-marconi` sigue coherente. |

Sugerencia sin abrir hallazgo (la frase la propuse yo): en «Las dos cifras salen de hacer esas cuentas por separado», «esas cuentas» no tiene a qué referirse; más claro: «Las dos cifras salen de calcular cada efecto por separado».

**Estado del tema: APROBADO · 0 abiertos**
