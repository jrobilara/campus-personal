# Verificación F4: Lógica programable: FPGA y descripción de hardware

- **Tema:** `electronica/logica-programable`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 2)

**Método.** Abiertos MIT 6.111 (L5, L6, L8, L12), Cummings, 6.884 clase 2, 6.004 unidad 7, datasheet iCE40 (tablas 2.1 y 4.21), documentación de Yosys y nextpnr, Cong et al., diapositivas de UW. Catapult: la página en vivo de Microsoft respondió 403; leí la copia local del investigador (resumen). Verilog revisado línea por línea; **no se simuló con un simulador de Verilog** (no hay en esta PC). Antirrebote, banco de pruebas, latch y máquina de estados modelados en Python. Esquema, KaTeX, props, ids y enlaces internos: sin errores. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | LUT, acarreo, memorias, multiplicadores | MIT L12 | ✅ | pasaje leído |
| 2 | iCE40 LP/HX sin multiplicadores; PLL en algunos | Lattice tabla 2.1 | ✅ | pasaje leído |
| 3 | `<=` en secuencial, `=` en combinacional | Cummings, pautas 1, 3 y 5 | ✅ | pasaje leído; ver H4 |
| 4 | Latch por caso sin asignar | MIT L5 | ✅ | pasaje leído y modelado: sin default la salida depende de la historia; con default, no |
| 5 | Metaestabilidad y dos registros | MIT L6 | ✅ | pasaje leído |
| 6 | Antirrebote: 16 flancos; ≈ 22 ms con N = 18 a 12 MHz | cuenta propia | ✅ | anchos correctos; 21,8 ms |
| 7 | Banco: `estado = 1` en el flanco 18 desde que queda quieto | modelo en Python | ✅ | da 18 |
| 8 | El banco como modelo «diapositiva 49» | 6.884 L02 | ❌ | ver H2 |
| 9 | FSM: `default` cubre ROJO y 2'd3 | MIT L6 | ✅ | los cuatro códigos modelados; ver H6 |
| 10 | Síntesis con `synth_ice40`; nextpnr guiado por tiempos | Yosys; nextpnr | ✅ | fragmento buscado |
| 11 | f_max; 143 y 250 MHz; latencia 8 contra 7 ns | MIT L5; 6.004 | ✅ | recalculado; rotulados como ejemplo |
| 12 | Contadores de 16 y 64 bits: 255 y 105 MHz (HX) | Lattice tabla 4.21 | ✅ | pasaje leído |
| 13 | Tabla micro / FPGA / GPU / ASIC | MIT L12 solo en ASIC | ⚠️ | ver H3 |
| 14 | 15 núcleos, 6, 28 % | Cong, resumen e introducción | ✅ | pasaje leído; ver H8 |
| 15 | 1.632 servidores, +95 % a igual latencia | Catapult, resumen (copia local) | ⚠️ | ver H7 |
| 16 | Cruce de relojes, varios bits | UW clase 13 | ⚠️ | ver H1 |
| 17 | Práctica y trivia (100 MHz; 2,62 ms; 0,64; orden; parejas; V/F) | cuenta propia | ✅ | tolerancias no aceptan los errores típicos; sin segunda opción defendible |
| 18 | Simuladores sumador (8 etapas) y contador | `src/simuladores/logica/` | ✅ | recalculado |

## Hallazgos abiertos

**H1 (medio): Gray presentado como solución general para varios bits.** `tema.mdx`, «Cruzar dos relojes»: «Para varios bits juntos no […] Se usa código Gray (cambia un bit por vez), un protocolo de aviso y respuesta o una memoria FIFO», citando «sincronización de buses». La misma clase dice que sincronizadores y Gray **no suelen alcanzar** para buses de datos. Proponer: «Para un contador que avanza de a uno sirve codificarlo en Gray (cambia un bit por vez). Para datos cualquiera no alcanza: se usa un protocolo de aviso y respuesta o una memoria FIFO.»

**H2 (medio): diapositiva equivocada.** Fuente `mit6884-verilog`, `ubicacion: "banco de pruebas (test harness), diapositiva 49"`. La 49 es el ejemplo de MCD en comportamiento; el banco de pruebas está en la **50**.

**H3 (medio): tres filas de la tabla sin cita.** Microcontrolador, FPGA y GPU no tienen fuente, y en ASIC «caro de diseñar y después no se cambia» no está dicho así en la clase 12 (dice que es efectivo para gran volumen y que se hace con celdas estándar). Proponer citar `mit6111-fpga` en Microcontrolador (software sobre un núcleo de propósito general) y FPGA (reprogramable después de fabricada), conseguir fuente para GPU y para el costo del ASIC, o rotular la tabla como «orientación general, no sale de una fuente».

**H4 (menor): los bloques de ejemplo, copiados enteros, asignan la misma variable desde dos `always`.** En los ejemplos de `<=` contra `=` y del latch, las dos versiones están en un mismo bloque de código (contra la pauta 6 de Cummings). Proponer un comentario antes de la segunda: `// Alternativa (reemplaza al bloque de arriba, no se suman)`.

**H5 (menor): «si te olvidás un caso».** Caso real: «no salta ningún error en tiempo de ejecución: aparece una memoria que no pediste». Vale para lógica combinacional, y las herramientas suelen avisar al sintetizar. Proponer: «si en la lógica combinacional te olvidás un caso, el programa no falla: aparece una memoria que no pediste».

**H6 (menor): `default` y códigos sin usar.** La cita «L6, máquinas de estados» muestra `default: next = IDLE` en el ejemplo de la máquina expendedora, sin explicar en prosa los códigos sobrantes. Proponer `loc="L6, ejemplo de la máquina expendedora"`.

**H7 (menor): Catapult fue un banco de prueba.** «Microsoft puso FPGA en 1.632 servidores de su buscador Bing» → «Microsoft probó FPGA en un banco de 1.632 servidores con el ordenamiento de resultados de su buscador Bing».

**H8 (menor): «igualó o superó».** El artículo dice rendimiento comparable o mejor → «quedó a la par o la superó».

**Estado del tema: OBSERVADO · 8 abiertos**


## Respuesta del autor

Aplicados H1 a H8. H3: la tabla quedó rotulada como criterio de oficio; solo se cita a la clase 12 para el ASIC en volúmenes grandes con celdas estándar.

## Cierre de ronda 2

Comprobado leyendo el tema y la práctica (no la respuesta del autor). Esquemas, KaTeX, props e ids pasados de nuevo por script, también contra el `props.ts` de `contenido-energia` (0785f83): sin errores. Sin builds.

| Hallazgo | Resultado |
|---|---|
| H1 Gray y buses | cerrado: Gray solo para contadores; para datos, handshake o FIFO asíncrona, como la clase de UW |
| H2 diapositiva 50 | cerrado |
| H3 tabla sin cita | cerrado por la opción de rotularla «criterio de oficio»; el ASIC cita lo que sí está en la clase 12. Queda como excepción a «toda afirmación lleva cita» del `CLAUDE.md`, que decide quien dirige |
| H4 comentarios «Alternativa» | cerrado |
| H5 «si te olvidás un caso» | cerrado |
| H6 ubicación de L6 | cerrado |
| H7 Catapult | cerrado |
| H8 «a la par o la superó» | cerrado |

A ciegas (respuestas quitadas por script; las había visto en la ronda 1): `e-fpga-fmax` 100 MHz y `e-fpga-antirrebote` 2,62 ms; coinciden.

**Estado del tema: APROBADO · 0 abiertos**
