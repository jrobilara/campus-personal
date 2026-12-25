# Verificación F4: Amplificadores operacionales y realimentación

- **Tema:** `electronica/amplificadores-operacionales`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes abiertas con WebFetch; de cada PDF se leyó el archivo guardado (pdftotext). Números, ejercicios y trivia recalculados con Python. `SimSemiconductor` todavía es un stub (`EnConstruccion`): props y consignas se contrastaron contra `CONTRATO-V2.md` §9.5, no contra la pantalla (repasar cuando exista).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Ganancia abierta de decenas de miles (70/140 V/mV) | ds-lm358 | §5.5 | ✅ | |
| 2 | Supuestos ideales, saturación cerca de los rieles | ti-oafe | §3.1 | ✅ | |
| 3 | No inversor, inversor, masa virtual, seguidor, sumador, diferencial | ti-oafe | §3.2-3.5 | ✅ | |
| 4 | Salida hasta V+ − 1,4 V (LM358B) | ds-lm358 | §5.5 | ✅ | |
| 5 | Offset máx 3 mV; GBW 1,2 MHz; SR 0,5 V/µs (LM358B) | ds-lm358 | portada, §5.5 | ✅ | pero ver H2 |
| 6 | GBW constante; slew rate | ti-oafe | §11.3.15, §11.3.12 | ✅ | |
| 7 | Fuente simple y polarización | ti-oafe | §4.1 | ✅ | falta rango de entrada, ver H3 y H4 |
| 8 | A/(1+Aβ); 99,9 y 99,8 | ti-oafe | §5.3 | ✅ | |
| 9 | Realimentación positiva, histéresis, ±Vs·R1/(R1+R2) | mit6002-positiva | clase 21 | ✅ | falta decir cuál es R1, ver H5 |
| 10 | LM393 colector abierto con pull-up | ds-lm393 | §6 | ✅ | |
| 11 | "Para el caso: no inversor de ganancia 100" sobre un sensor de puente | ti-oafe | | ❌ | Ver H1 |
| 12 | 4,9 mV por escalón, 61 escalones, 300 mV, 12 kHz, 40 kHz | cálculo | | ✅ | |
| 13 | Simulador opamp: −5 V, recorte a −12 V | contrato | §9.5 | ✅ | |
| 14 | e-ganancia 2,2; e-saturación −9; e-ancho-de-banda (dos etapas: unos 28 kHz totales) | cálculo | | ✅ | |
| 15 | ordenar, emparejar, 6 de trivia | | | ✅ | ninguna incorrecta defendible |
| 16 | Caso c-salida-pegada (historia inventada) | ti-oafe | | ✅ | 3,5 V, 0,035 V y 40 V cierran; ver H1 |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): circuito equivocado para el caso real.** El CasoReal es un sensor de **puente**, cuya señal es la diferencia entre dos cables que están los dos cerca de media alimentación. Formal dice "Para el caso: no inversor con 99 kΩ y 1 kΩ… los 3 mV pasan a 300 mV". Con un puente, el no inversor amplifica también la tensión común (2,5 V × 100) y la salida queda saturada: justo la falla que después muestra c-salida-pegada. Corrección: diferencial (o amplificador de instrumentación, porque el diferencial simple carga el puente) para el caso, o cambiar el sensor del CasoReal por uno de una sola salida referida a masa.

**H2 (medio): LM358 no es LM358B.** El caso y p-offset-medido mandan usar "un LM358", que es el que se consigue, pero todos los números son del B. En la misma hoja el LM358 común tiene offset 3 mV típico y **7 mV máximo** (700 mV a ganancia 100), GBW 0,7 MHz (unos 7 kHz a G = 100) y 0,3 V/µs. Decirlo en "Lo que el ideal no cuenta".

**H3 (medio): falta el rango de entrada en modo común.** Con 5 V las entradas del LM358 solo trabajan hasta V+ − 1,5 V (− 2 V en temperatura): unos 3 a 3,5 V. No aparece; un seguidor para leer 0-5 V, o una señal de 4 V, no anda.

**H4 (medio): tensión negativa en la entrada con fuente simple.** La entrada no puede bajar de −0,3 V (máximo absoluto de la hoja): se puede dañar el chip. La sección "Fuente simple" habla de montar la señal sobre 2,5 V pero no avisa del riesgo.

**H5 (medio): R1 y R2 sin definir.** La fórmula ±Vs·R1/(R1+R2) y p-umbrales no dicen que R1 va de + a masa y R2 de la salida a +. Al revés los umbrales salen ±11 V en el ejemplo.

**H6 (menor): 99 kΩ no es un valor comercial.** Quien arme necesita saber que se hace con dos resistencias o usar 100 kΩ (ganancia 101).

## Re-verificación / Cierre de ronda 2 (2026-12-24, `git show c4f1371`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 (grave) | CERRADO (c4f1371) | INA125 (hoja leída): G = 4 + 60 kΩ/RG, 625 Ω para 100 (620 da 100,8); fuente simple desde 2,7 V; entradas a 2,5 V (piden ≥1 V); con referencia en 2,5 V la salida va a 2,8 V, bajo el máximo de V+ − 1,7 = 3,3 V |
| H1: caso, práctica y trivia | CERRADO | 2,5 V, 0,035 V, ganancia 101 y unos 250 V coinciden; 3 mV → 300 mV → 61 escalones |
| H2 | CERRADO | §5.7: 7 mV, 0,7 MHz, 0,3 V/µs; 7 kHz, 32 kHz y 700 mV recalculados |
| H3 | CERRADO | V+ − 1,5 V (− 2 V en temperatura) |
| H4 | CERRADO | −0,3 V, máximo absoluto §5.1 |
| H5 | CERRADO | R1 y R2 definidos en el texto y en p-umbrales, como en la clase 21 |
| H6 | CERRADO | 100 kΩ y 1 kΩ |
| Nuevo: diferencial al 1 % e instrumentación | ✅ | 0,099 V de modo común; TI §12.2 y §3.5 |

Hallazgos nuevos: ninguno. Nota para cuando se arme de verdad (no abierto): el INA125 pide SLEEP a V+ y VREFOUT unido a una de las referencias. Simuladores: pendiente de ver en pantalla.

Estado del tema: APROBADO · 0 abiertos
