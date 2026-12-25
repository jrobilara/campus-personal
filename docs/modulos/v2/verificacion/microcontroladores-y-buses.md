# Verificación F4: Microcontroladores y buses

- **Tema:** `electronica/microcontroladores-y-buses`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé la hoja del ATmega328P (7810D), UM10204 Rev. 7.0 (copia de NXP) y las diapositivas de Berkeley como texto. En la hoja y en UM10204 ubiqué por búsqueda los pasajes citados y leí esos fragmentos, no los documentos enteros. Recalculé con Python caudal, temporizador y divisor de pull-ups. Props contra contrato §9.6 y §9.9; `SimBits` y `SimLogica` son `EnConstruccion`: su comportamiento real queda sin ver. No hice comparación sistemática de texto copiado; en lo visto no noté copia.

## Afirmaciones revisadas
| # | Afirmación | Fuente y ubicación | Resultado |
|---|---|---|---|
| 1 | DDRx/PORTx/PINx, pull-up por software, 20-50 kΩ | atmega §13, §28.2 | ✅ |
| 2 | VCC+0,5 / −0,5 V salvo RESET; 40 mA máximo absoluto | atmega §28.1 | ✅ |
| 3 | Sondeo, interrupciones, concurrencia, `volatile` | berkeley diap. 7, 12, 23-28 | ✅ |
| 4 | Watchdog con oscilador propio, 16 ms a 8 s | atmega §10.8 | ✅ |
| 5 | Trama UART, ±2 %, 0,2 % y −3,5 % a 16 MHz | atmega §19.4, tablas 19-2 y 19-12 | ✅ |
| 6 | Open-drain, pull-up, 100/400 k, 7 bits + R/W, MSB | um10204 §3.1 | ✅ (ACK/NACK: ubiqué la sección, no releí todo el texto) |
| 7 | Rp mínima y máxima | um10204 §7.1 | ✅ (967 Ω, 11,8 kΩ, 3,5 kΩ) |
| 8 | SPI full-duplex y cuatro modos | atmega §18, §18.4 | ✅ |
| 9 | Ejercicios (5 s, 250, orden, pares, escáner) y 6 trivias | resueltos aparte | ✅ sin opción incorrecta defendible |
| 10 | Materias 3660, 3638, 3631 (por nombre) | plan y `unlam-planes.md` | ✅ |

## Hallazgos abiertos
- **H1 (medio).** «De 5 V hacia 3,3 V alcanza un divisor de 1 kΩ y 2 kΩ» no dice cuál va en serie y cuál a masa. Al revés da 1,67 V. Corregir: «1 kΩ en serie con la señal y 2 kΩ de la entrada a masa».
- **H2 (medio).** `c-consola-basura`, opción correcta: propone «9600 o el modo de doble velocidad». En doble velocidad, 115200 a 16 MHz queda en +2,1 % (tabla 19-12) y el recomendado para 8 bits en ese modo es ±1,5 % (tabla 19-3): tampoco cumple. Sacar esa mitad o decir que mejora pero sigue fuera.
- **H3 (menor).** `e-timer-un-milisegundo`: «cargar 249» vale en el modo de comparación con reinicio (CTC), que el texto no nombra (criterio de oficio).
- **H4 (menor).** Los 40 mA aparecen solo como máximo absoluto; conviene decir que no es un valor para diseñar (criterio de oficio).
- **H5 (menor).** Falta el sentido 3,3 V → 5 V (la hoja da VIH = 0,6·VCC = 3,0 V: pasa con poco margen).

Estado del tema: OBSERVADO · 5 abiertos

## Cierre de ronda 2 (commit 80c8f5e)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 divisor | 1 kΩ en serie y 2 kΩ a masa: 5 × 2/3 = 3,33 V; al revés 1,67 V | cálculo propio | cerrado |
| H2 doble velocidad | ±1,5 % en tabla 19-3 y +2,1 % en tabla 19-12 | pasaje leído en el original | cerrado |
| H3 CTC | Existe §14.7.2, modo CTC; 250 cuentas = comparar con 249 | fragmento buscado (título de la sección) | cerrado |
| H4 40 mA | El texto ya no lo presenta como valor de diseño | no verificado en fuente: criterio de oficio | cerrado |
| H5 3,3 → 5 V | VIH = 0,6·VCC en §28.2 | pasaje leído en el original | cerrado |

Simuladores: pendiente de ver en pantalla.

Estado del tema: APROBADO · 0 abiertos
