# Verificación F4: Transistores como llave: BJT y MOSFET

- **Tema:** `electronica/transistores-como-llave`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes abiertas con WebFetch; de cada PDF se leyó el archivo guardado (pdftotext). Números, ejercicios y trivia recalculados con Python. `SimSemiconductor` todavía es un stub (`EnConstruccion`): props y consignas se contrastaron contra `CONTRATO-V2.md` §9.5, no contra la pantalla (repasar cuando exista).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 40 mA máximo absoluto por pin | ds-atmega328p | §28.1 | ✅ | |
| 2 | Saturación, β forzada ≈ 10, ej. 4.3 (915 µA, 9,7 mA) | fiore-semi | §4.7 | ✅ | |
| 3 | Diodo de rueda libre y pico inductivo | fiore-semi | §4.7 | ✅ | falta elegirlo, ver H1 |
| 4 | Compuerta aislada | fiore-semi | §12.4 | ✅ | |
| 5 | VCE(sat) máx 1,0 V a 500 mA / 50 mA | ds-p2n2222a | ON | ✅ | |
| 6 | Modelos S y SR, RON | mit6002-llave | clase 5 | ✅ | |
| 7 | 22/25/35 mΩ a 10/5/4 V; umbral 1-2 V a 250 µA; nivel lógico; no especifica 3,3 V | ds-irlz44n | estáticas | ✅ | |
| 8 | Resistencia serie de compuerta: más R, más lento | ti-compuerta | | ✅ | |
| 9 | R compuerta-fuente al energizar | ti-compuerta | §3.5 | ✅ | la duda del autor queda resuelta; 100 kΩ es ejemplo propio |
| 10 | NMOS en lado alto necesita compuerta sobre la fuente | ti-loadswitch | §3.1 | ✅ | |
| 11 | Definición de lado bajo (tarjeta t-lado-bajo) | ti-loadswitch | §3.1 | ⚠️ | Ver H3 |
| 12 | CMOS complementario; reposo ideal sin consumo | mit6004-cmos | c3s1 | ✅ | |
| 13 | "El gasto aparece al cambiar de estado" | mit6004-cmos | c3s1 | ⚠️ | Ver H4 |
| 14 | 6,25 mW, 12,5 mV, 80 veces; 0,5 W | cálculo | | ✅ | |
| 15 | Simulador mosfet: 0 / 360 / 10 mW; máximo cerca de 2,5 V | contrato | §9.5 | ✅ | |
| 16 | e-resistencia-base 537,5; e-potencia 140; errores comunes | cálculo | | ✅ | |
| 17 | opción múltiple, ordenar, emparejar, caso, 6 de trivia | | | ✅ | ninguna incorrecta defendible |
| 18 | Materia 3631 | plan | solo por nombre | ✅ | |

**Estado del tema: OBSERVADO** (4 abiertos).

## Hallazgos abiertos
**H1 (medio): no dice qué diodo poner.** Formal, "circuito completo" punto 4. Alguien que arme el motor de 500 mA puede poner un diodo de señal chico (tipo 1N4148), que no está para esa corriente. Corrección: decir que tiene que soportar al menos la corriente del motor y una inversa mayor que la alimentación (con fuente citada, p. ej. un 1N400x con su hoja).

**H2 (medio): corriente de arranque del motor.** Todo se dimensiona con los 500 mA "andando". Al arrancar o trabado el motor toma varias veces eso; la llave, el diodo y las pilas se eligen con ese pico. No aparece en ninguna parte (el caso lo roza al hablar de caída de tensión).

**H3 (medio): cita que no respalda.** t-lado-bajo cita SLVA652A, que no habla de lado bajo. Cambiar la fuente o la cita.

**H4 (medio): cita que no respalda del todo.** En la página c3s1 leída están "complementary" y el objetivo de disipación nula en reposo, pero no que el consumo aparezca al conmutar. Citar la unidad que lo diga o sacar la frase.

Nota sin contar como abierto: no se da el orden de patas; en el P2N2222A difiere de otros 2N2222 (está en el registro de fuentes, convendría que llegue al texto).

## Re-verificación / Cierre de ronda 2 (2026-12-24, `git show c4f1371`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (c4f1371) | 1N4001: 1 A, 30 A de pico, 50 V (hoja Vishay); alcanza para encendido y apagado |
| H2 | CERRADO | DRV8833 §8.2.1: 0,8 A en marcha y 2 A de arranque; 6 V / 3 Ω = 2 A; 0,1 W en la llave. Ver H6 |
| H3 | ABIERTO en la ubicación | SLVA505A sí dice lado alto a la alimentación y lado bajo a masa, pero en §1.1, no en §2 (que es protección de sobrecorriente). Ver H5 |
| H4 | CERRADO | MIT c8s1: disipación dinámica por carga y descarga, y fugas en transistores chicos |
| (nota) patas | CERRADO | P2N2222A, STYLE 17: 1 colector, 2 base, 3 emisor |

**H5 (medio): ubicación errada.** `tema.mdx`, fuente `ti-motor`: `ubicacion: "§2, …"`. Poner §1.1.

**H6 (menor): "frená el eje" confunde.** "El pico de arranque": la cuenta usa la resistencia medida con el motor desconectado, así que la orden de frenar el eje sobra y puede leerse como trabar el motor alimentado. Sacarla, o decir que el eje quede quieto mientras se mide, sin alimentación.

Simuladores: pendiente de ver en pantalla.

Estado del tema: OBSERVADO · 2 abiertos

## Cierre final (2026-12-24, director)
Aplicadas las dos correcciones exactas de la ronda 2: ubicación de `ti-motor` en §1.1 y se quitó «frená el eje». Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
