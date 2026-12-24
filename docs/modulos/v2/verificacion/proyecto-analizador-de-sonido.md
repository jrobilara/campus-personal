# Proyecto: analizador-de-sonido
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| Micrófono: −44 dB, 0,5 mA máx., 3 V típ., −3 dB de 3 a 2 V, 2,2 kΩ | original | ✅ |
| ≈2 V en el micrófono | script | ✅ 2,15 V a 0,5 mA |
| 6,3 mV a 94 dB → 0,64 V; ganancia 101; continua 1 | script | ✅ con GBW 1 MHz: 97 a 2,8 kHz, 80 a 7,56 kHz (no afecta el cociente de `s-respuesta`) |
| MCP6002 1,8–6 V, riel a riel, 1 MHz | original | ✅ |
| Sallen-Key: fc 2,8 kHz, Q 0,73, fórmula | original SLOA024 §3.2 y script | ✅ 2831 Hz, 0,729 |
| Respuesta 1,00 / 0,92 / 0,73 / 0,46 | script | ✅ salvo 2,8 kHz (0,737); ver H1 |
| Alias 7560 → 440, queda 0,14 (−17 dB) | script | ✅ (con tolerancias 0,11–0,19) |
| Alias sobre fs/2; ventana y largo del registro | cita (dspguide cap. 3 y 9) | ✅ |
| `captura.py` | solo compilación de sintaxis; no corrida en Pico | — |
| `fft.py` | corrido con tonos sintéticos | ✅ 440 → 439,5 Hz; ver H1 |
| Costo USD 15–35 | no abrí tiendas | sin verificar; creíble |

**Lo armo de verdad:** filtro y amplificador se dibujan sin ambigüedad y los valores de la lista alcanzan. USB, 3,3 V.

## Hallazgos
**H1 (grave): el punto de 4 kHz de `s-respuesta` no se puede medir.** A 8000 muestras/s, 4000 Hz es justo fs/2: la amplitud depende de la fase y `fft.py` además descarta ese casillero (corrido: con un tono de 4000 Hz el primer «pico» sale en 1095, 3966 o 2998 Hz con 0,0 mV). Cambiar la oración por: «A 1, 2, 2,8 y 3,5 kHz la cuenta predice 1,00, 0,92, 0,74 y 0,56.» (El 0,46 a 4 kHz es correcto como cuenta, no como medición.)

**H2 (medio): falta el multímetro en `materiales`** y dos pasos lo usan. Agregar `- { nombre: Multímetro }`.

**H3 (medio): faltan patas y polaridades en los pasos.** En `s-amplificar` agregar: «MCP6002: 1 salida A, 2 − A, 3 + A, 4 GND, 5 + B, 6 − B, 7 salida B, 8 VDD. El 100 µF lleva el + en el punto de 100 Ω; el 10 µF de Vref, + en Vref; el 10 µF de la realimentación, + hacia la resistencia de 1 kΩ; si el de 1 µF es electrolítico, + hacia el micrófono.» Y en `s-microfono`: «La pata − del micrófono es la unida a la cápsula metálica.» (patas del operacional: hoja; marca del micrófono: oficio).

**H4 (menor, oficio):** un electret al revés no da 0 ni 3,3 V (suele dar menos de 1 V). Cambiar «Si da 0 o 3,3 V» por «Si no da cerca de 2 V (0, menos de 1 V o 3,3 V)».

Estado al cierre de ronda 1: OBSERVADO (1 grave, 2 medios, 1 menor abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1 a H4: **cerrados**. 3,5 kHz → 0,56 y 2,8 kHz → 0,74: coinciden texto y cuenta (0,563 y 0,737); no queda ningún 4 kHz como medición ni otra tabla que repita los valores; `fft.py` da el pico correcto a 1, 2, 2,8 y 3,5 kHz. `captura.py` y `fft.py`, extraídos de sus bloques, coinciden con lo probado. Circuito vuelto a armar: patas y polaridades correctas salvo lo que sigue.

**H5 (menor, nuevo; el texto venía de mi corrección): el orden de la rama de realimentación queda libre.** Si el 10 µF va pegado a la entrada −, «+ hacia la resistencia» lo deja al revés (1,65 V). En `s-amplificar` cambiar «y de entrada − a AGND, 1 kΩ en serie con 10 µF.» por «y de entrada − a 1 kΩ, de ahí al + de un 10 µF, y el − de ese capacitor a AGND.»

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 1 menor abierto)

## Cierre final (2026-12-24, director)
H5: aplicado con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
