# Verificación: Embotelladora de escritorio con parada y alarmas

- **Proyecto:** `embotelladora-de-escritorio`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Extraje las cuatro partes del sketch del YAML, las compilé con `g++` contra un reemplazo propio de la API de Arduino y las corrí con reloj simulado: parada y seta en cada uno de los cinco estados, arranque y reconocer con ellas abiertas, caja de 6, sensor sostenido, pulso de 20 ms y parada llenando. Leí los pasajes citados de Jack, ATmega328P §28.1 y §28.2, «Bounce Stats» de Ganssle y la referencia de `millis` y `pinMode` (repositorio `arduino/reference-en`). No compilé con el Arduino IDE ni probé en placa; el simulado no modela rebotes ni parte eléctrica.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | La parada y la seta ganan en todos los estados; no rearranca sola | simulación | s-prog3 | ✅ | Parada: DETENIDA (en EN_FALLA queda la falla). Seta: EN_FALLA; arranque sin reconocer no hace nada |
| 2 | Sacar el puente o cortar el cable equivale a apretar | simulación | s-armar | ✅ | `INPUT_PULLUP`: abierto = HIGH |
| 3 | Temporizador 3 s, 1 s y 5 s; contador 6 = CAJA COMPLETA | simulación | s-prog3 | ✅ | |
| 4 | Registro del recorrido | simulación | s-recorrido | ✅ mismo formato y secuencia | Los tiempos dependen de cuándo se aprieta |
| 5 | Antirrebote 30 ms | ganssle | Bounce Stats | ✅ pasaje leído | Máximo 6,2 ms sin dos casos raros (11,3 ms y 157 ms) |
| 6 | 40 mA por pin | atmega328p | §28.1 | ✅ pasaje leído | Es máximo absoluto (H5). Nota de ±30 mA por puerto: hay un solo LED prendido a la vez |
| 7 | Pull-up interno | atmega328p, referencia `pinMode` | §28.2 | ✅ pasaje leído | 20 a 50 kΩ |
| 8 | Unos 9 mA por LED con 330 Ω | cálculo propio | — | Parcial | (5 − Vf)/330: 5,5 a 9 mA con Vf típicas supuestas (H5) |
| 9 | Los LED de actuador se apagan sin el tercer puente | análisis del circuito | s-cableado | ✅ | Los tres cátodos quedan flotando; los LED inversos no conducen. No armado |
| 10 | Parada real cableada e independiente del programa | jack | §31.3 | ✅ pasaje leído | El texto lo dice y aclara que es simulación |
| 11 | Uno compatible USD 9, original USD 24 | búsqueda web | — | ❌ sin confirmar | H6 |
| 12 | Horas 3 a 5, magnitud chico | esquema | — | ✅ | Dentro de 1 a 6; la duración real no se probó |
| 13 | «Está listo cuando» | simulación | — | ✅ comprobables | |

## Hallazgos de la primera vuelta (texto original; su estado está abajo)

**H1 (menor): una seta apretada estando ya en falla no queda registrada.** Con `SIN BOTELLAS` activa, sacar el puente de la seta no imprime nada (`if (estado != EN_FALLA)`); el caso del tema trata justamente de saber si alguien tocó el botón rojo. Corrección: antes de la lógica, `if (antes[SETA] == LOW && firme[SETA] == HIGH && estado == EN_FALLA) pasar(EN_FALLA, "EMERGENCIA");`.

**H2 (menor): la prueba 2 de `s-fallas` no sale como se lee.** «dejarlo apretado hasta que venza la espera»: si se aprieta con el verde prendido pasa a LLENANDO, y la falla `SENSOR TRABADO` recién sale unos 9 s después, con una botella más contada. Corrección: «2) mantené apretado el sensor antes de dar arranque (o desde que lo ve) y no lo sueltes: cuando vuelva a AVANZANDO, a los 5 s tiene que salir SENSOR TRABADO».

**H3 (menor): volver a poner solo el tercer puente reenciende el actuador sin arranque.** El paso pide sacarlo solo, pero no dice qué pasa al reponerlo: la salida vuelve al instante, que en una máquina sería el rearranque peligroso. Corrección: agregar «Volvé a ponerlo: el LED se prende solo, sin que nadie dé arranque. En una máquina real eso no puede pasar: el corte exige un rearme aparte.»

**H4 (menor): faltan el tercer puente en materiales y las transiciones de parada y seta en `s-estados`.** `materiales` dice «dos puentes sueltos» y `s-cableado` usa un tercero; `s-estados` pide la tabla estado por evento sin decir qué hacen la parada y la seta. Corrección: «incluidos tres puentes sueltos»; agregar a `s-estados` «La parada lleva a DETENIDA (salvo que haya una falla) y la seta a EN_FALLA, desde cualquier estado.»

**H5 (menor): corrientes.** Corrección: «Cada LED toma como mucho unos 9 mA (el azul y el verde, menos), lejos de los 40 mA que la hoja de datos da como máximo absoluto por pin».

**H6 (menor): precio de la placa original sin confirmar.** Una búsqueda (resultados sin fecha) muestra el Uno Rev3 a USD 27,60 en la tienda oficial de EE. UU., no 24; con piezas puede pasar `usdMax: 30`. No abrí la página de la tienda. Corrección: confirmar el precio y, si es 27,60, «original (unos USD 28)» y `usdMax: 40`; revisar igual `semaforo-con-peaton`, que usa la misma nota.

## Segunda vuelta (2026-12-27): `24788f5`

Leí el diff completo. Volví a extraer el sketch del YAML, lo compilé y corrí con el mismo simulado (todos los casos de la primera vuelta) más: tercer puente solo y repuesto a los 8 s, tercer puente con la seta, seta repetida en falla y encendido con la seta afuera. Precio: SparkFun, «Arduino Uno - R3», USD 27,60 (WebFetch). Sin Arduino IDE ni placa.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 seta en falla | Cerrado | Ahora registra `EMERGENCIA` estando en `SIN BOTELLAS`; no duplica en los otros estados ni cambia las salidas |
| H2 prueba 2 | Cerrado | Sensor apretado antes del arranque: `SENSOR TRABADO` a los 5 s |
| H3 reponer el tercer puente | Cerrado | El paso lo avisa (ver N2) |
| H4 materiales y `s-estados` | Cerrado | «tres puentes sueltos» y las dos transiciones, iguales al simulado |
| H5 corrientes | Cerrado | Texto en `s-armar` |
| H6 precio | Cerrado | 27,60 confirma «unos USD 28»; `usdMax: 40` alcanza. La nota todavía dice «sin confirmar», que peca de prudente; `semaforo-con-peaton` sigue en 24, fuera de este informe |

Cambios no pedidos: ninguno fuera de lo de la tabla.

## Hallazgos nuevos (abiertos)

**N1 (medio): `s-cableado` afirma algo que el sketch no hace.** «Sacalo junto con el de la seta: los actuadores se apagan aunque el programa siga creyendo que están prendidos». Al sacar la seta el programa pasa a `EN_FALLA` (registra `EMERGENCIA`) y apaga las salidas él mismo. Estaba en la primera versión y se me pasó. Corrección: «Sacalo junto con el de la seta: los LED de actuador quedan sin masa al instante, haga lo que haga el programa, y aparte el programa se entera por la seta y pasa a EN_FALLA.»

**N2 (menor): «el LED se prende solo» solo pasa si se repone enseguida.** Sacando solo el tercero, el programa sigue su ciclo: si el sensor no se aprieta, a los 5 s de verde pasa a `SIN BOTELLAS`, y al reponer el puente a los 8 s no se prende ningún actuador. Corrección: «Probá sacar solo el tercero con el verde prendido: el registro no se entera. Volvé a ponerlo antes de 5 s: el LED se prende solo...».

## Tercera vuelta (2026-12-27): `6eeb338`

Leí el diff y los textos en el archivo; contrasté con la simulación de la segunda vuelta (el sketch no cambió) y con `man systemd.unit` y `man systemctl` locales.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| N1 `s-cableado` | Cerrado | Coincide con el simulado: seta afuera da `EN_FALLA`; los cátodos sin masa apagan los LED |
| N2 reponer antes de 5 s | Cerrado | En verde, el programa sigue en `AVANZANDO` 5 s; «está listo cuando» sigue coherente (tercer puente afuera, ningún LED de actuador) |

**N3 (menor, abierto; el texto es de `linux-procesos-systemd-logs`, no del proyecto): la analogía sugiere que `reset-failed` solo ya levanta la unidad.** «Para que vuelva [...] le avisás que el problema se arregló (`reset-failed`), o dejás pasar esos segundos y lo mandás a mano (`start`)». `reset-failed` limpia el estado y el contador y deja la unidad arrancable, pero no la arranca (`man systemctl`: «to make it startable again»). El resto coincide con el man. Corrección exacta: «Para que vuelva, lo tenés que mandar vos (`start`): o le avisás antes que el problema se arregló (`reset-failed`), o dejás pasar esos segundos.» Con eso este informe queda en `APROBADO · 0 abiertos`: los textos del proyecto no tienen nada pendiente.

**N3 cerrado** (`15900f2`): leí el diff de `linux-procesos-systemd-logs/tema.mdx`; el texto es el propuesto y coincide con `man systemctl` (`reset-failed` deja arrancable, `start` arranca).

Estado del tema: APROBADO · 0 abiertos
