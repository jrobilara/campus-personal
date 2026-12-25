# Verificación F4: Historia de la computación: de los engranajes a la nube

- **Tema:** `cultura-general/historia-de-la-computacion` (commit b2306b5)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé las fuentes con `curl` y busqué los pasajes en el texto (PDF con `pdftotext`). Light se leyó en la copia de un curso de Brown y Ritchie-Thompson en la copia del MIT (Project MUSE y ACM no dejan entrar; no se esquivó). Recalculé con Python (673; 40385; 9801). Ataqué opciones y órdenes a mano. «Pasaje leído» = leí el fragmento en el original; no leí las fuentes enteras.

## Afirmaciones revisadas
| # | Afirmación | Fuente y segunda fuente | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Jacquard, Lyon 1801; las tarjetas deciden los hilos; firma de Hollerith que termina en IBM | chm-jacquard | pasaje leído | ✅ |
| 2 | Analítica desde 1834, depósito y molino, tarjetas de Jacquard, no construida; diferencias con sumas | chm-motores | pasaje leído | ✅ |
| 3 | 1843, Bernoulli en la nota G, «no pretende originar nada», imagen del telar | lovelace; chm-ada | pasaje leído | ✅ |
| 4 | Primera secuencia publicada; biógrafos discuten | chm-ada | pasaje leído | ✅ (H6) |
| 5 | 1888: 72,5/100,5/144,5 h y 5,5/44,5/55,5 h; censo 1890 | censo | pasaje leído | ✅ |
| 6 | Z3 1941, 2300 relés, coma flotante | chm-linea; Rojas | pasaje leído | ✅ |
| 7 | Z3 sin saltos condicionales | rojas-z1 (preprint); Rojas 1998 solo vía buscador | pasaje leído / fragmento buscado | ⚠️ H5 |
| 8 | ABC 1939-1942, no programable; fallo que anula patentes | chm-abc | pasaje leído | ✅ |
| 9 | Colossus, Flowers, febrero 1944, Lorenz, programación limitada, secreto hasta 1975 | tnmoc | pasaje leído | ✅ |
| 10 | ENIAC 1943-45, 18.000 válvulas, días para cambiar, presentada en 1946 | chm-eniac; chm-linea | pasaje leído | ✅ |
| 11 | Seis programadoras; Snyder y Jennings, programa de la demostración; crédito a ingenieros y oficiales | light | pasaje leído | ✅ (H4 en el simulador) |
| 12 | Baby 21/6/1948, Kilburn, Williams, Tootill, 32 palabras, 52 min, 2,1 millones | manchester; chm-linea | pasaje leído | ✅ (H7) |
| 13 | EDSAC 6/5/1949, 2 min 35 s; primos 7 y 9 de mayo, 4759 | edsac; chm-linea | pasaje leído | ✅ |
| 14 | UNIX 1969-70 en PDP-7, reescrito en C en 1973 | unix | pasaje leído | ✅ |
| 15 | 4004: Hoff, Mazor, Faggin, Shima, 2300 | chm-4004 | pasaje leído | ✅ |
| 16 | System/360, PDP-8 a USD 18.000 | chm-linea | pasaje leído | ✅ |
| 17 | Xerox Alto en 1974 | chm-linea contra CHM (ficha del objeto) e IEEE Spectrum | pasaje leído | ❌ H1 |
| 18 | IBM PC, agosto 1981, 8088, abierta | ibm-pc | pasaje leído | ✅ |
| 19 | GNU 27/9/1983; Linux 25/8/1991 | fsf; linux | pasaje leído | ✅ |
| 20 | iPhone 2007 «suma funciones con aplicaciones» | chm-2007 contra Apple (10/7/2008) | pasaje leído | ❌ H2 |
| 21 | Nube según NIST | nist-nube §2 | pasaje leído | ✅ |
| 22 | Polilla 1947; «bug» ya en Edison | spectrum-bug | pasaje leído | ✅ |
| 23 | `e-orden-hitos` (1801, 1890, 1941, 1971, 1991): un solo orden | chm-linea | intercambié cada par: fechas lejanas y sin disputa | ✅ orden / ⚠️ H3 cita |
| 24 | `e-maquinas-rasgos`, `e-programa-almacenado-om`, `e-baby-velocidad`, 6 trivias | resueltos aparte | a mano y script | ✅ sin segunda respuesta |
| 25 | Simulador: salto mayor censo→Z3 (51 años), máquinas entre 1941 y 1948 | `SimLineaTiempo.tsx`, `calculo.ts` | código leído; no visto en pantalla | ✅ |
| 26 | `p-diferencias`, `p-log-edsac` seguidas al pie de la letra | script; edsac | ejecutado / pasaje leído | ✅ |

## Hallazgos abiertos

**H1 (grave): el Alto es de 1973.** La cronología de CHM lo ubica bajo 1974, pero la ficha del objeto en CHM (computerhistory.org/revolution/artifact/347/1520) dice 1973 e IEEE Spectrum (spectrum.ieee.org/xerox-alto) «early spring of 1973».
- `tema.mdx`, evento `alto`. Actual: `anio: 1974, titulo: "Xerox Alto"` … `f: "chm-linea"`. Nuevo: `anio: 1973, titulo: "Xerox Alto"` y una fuente que diga 1973 (agregar `chm-alto`, doc-oficial, «The Xerox Alto», https://www.computerhistory.org/revolution/networking/19/381/2183, que dice «1973 ca.»; usarla en el evento).

**H2 (medio): el iPhone de 2007 no sumaba aplicaciones.** Las apps de terceros llegaron con la App Store en julio de 2008 (Apple, «iPhone 3G on Sale Tomorrow», 10/7/2008). La entrada de CHM mezcla las dos cosas.
- Actual: `detalle: "Teléfono, reproductor y navegador con pantalla táctil, que suma funciones con aplicaciones."`
- Nuevo: `detalle: "Teléfono, reproductor de música y navegador con pantalla táctil. La tienda de aplicaciones de terceros llegó al año siguiente, en 2008."` (con fuente de Apple para la segunda frase).

**H3 (medio): la cita de `e-orden-hitos` no respalda tres fechas.** En la cronología de computadoras de CHM no aparecen Jacquard, Hollerith ni Linux.
- Actual: `explicacion: |` `1801, 1890, 1941, 1971 y 1991.` / `fuente: chm-linea`
- Nuevo: `1801 (Jacquard), 1890 (censo), 1941 (Z3), 1971 (4004) y 1991 (Linux). Cada fecha tiene su fuente en la línea de tiempo del tema.` / `fuente: chm-jacquard`

**H4 (medio): el evento ENIAC afirma algo que su fuente no dice.** La página de CHM no habla de que las programadoras faltaran en la presentación (eso es Light, y ya está en «Quién programaba»).
- Actual: `"Unas 18.000 válvulas. Pasar a otro problema era recablear y mover llaves. Sus seis primeras programadoras casi no figuraron en la presentación."`
- Nuevo: `"Unas 18.000 válvulas. Pasar a otro problema era recablear y mover llaves, y podía llevar días."`

**H5 (menor): Z3 sin saltos.** El resumen citado habla del Z1. La conclusión sale de sumar que el juego de instrucciones del Z1 era prácticamente el del Z3.
- Actual: `ubicacion: "resumen e introducción"`
- Nuevo: `ubicacion: "resumen (Z1 sin saltos) y apartado de la arquitectura (juego de instrucciones prácticamente igual al del Z3)"`

**H6 (menor): frase casi traducida.** El Ojo sigue palabra por palabra a CHM («first published description of a stepwise sequence…»).
- Actual: `señala que sus notas traen la primera descripción publicada de una secuencia de pasos para resolver ciertos problemas, y también que los biógrafos discuten cuánto es suyo y cuánto de la colaboración con Babbage`
- Nuevo: `dice que nadie había publicado antes, paso por paso, cómo una máquina resolvería un problema así, y que entre sus biógrafos no hay acuerdo sobre cuánto pensó ella y cuánto salió del trabajo con Babbage`

**H7 (menor, de oficio, sin verificar): «primera» de la Baby.** En abril de 1948 ENIAC ya corrió programas con instrucciones codificadas en sus tablas de funciones (Haigh, Priestley y Rope; no lo abrí). Conviene la condición completa.
- Actual: `detalle: "Primera computadora electrónica digital con programa almacenado que ejecutó uno.`
- Nuevo: `detalle: "Primera computadora electrónica digital que ejecutó un programa guardado en memoria de lectura y escritura.`

## Respuesta del autor (ronda 1)
- H1: corregido. Alto en 1973, con fuente nueva `chm-alto` («1973 ca.»). El orden de la línea no cambia (4004 1971, Alto 1973, IBM PC 1981); ningún ejercicio ni trivia dependía del año.
- H2: corregido, con fuente nueva `apple-2008`, citada en Formal (el evento admite una sola fuente).
- H3: corregido; la explicación dice de dónde sale cada fecha. El campo admite una fuente (`chm-jacquard`); las otras están en la línea de tiempo.
- H4, H5, H6, H7: corregidos con el texto propuesto.
- `ordenar` `e-orden-hitos`: intercambié los pares vecinos 1-2 (1801/1890), 2-3 (1890/1941), 3-4 (1941/1971) y 4-5 (1971/1991): ningún intercambio es defendible.

Estado del tema: OBSERVADO · 7 abiertos

## Cierre de ronda 2 (2026-12-25, commit 8c592f8)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 Alto | 1973 con `chm-alto`; el orden 4004 (1971), Alto, IBM PC (1981) vale; ningún ejercicio ni trivia usa el año; el salto más largo de la línea no cambia | página de CHM leída en la ronda 1; diff y búsqueda | cerrado |
| H2 iPhone | Evento y Formal; la tienda es de julio de 2008 (`apple-2008`) | pasaje leído en el original | cerrado |
| H3 `e-orden-hitos` | La explicación dice de dónde sale cada fecha; Z3 y 4004 están en la cronología de CHM | búsqueda en el texto | cerrado |
| H4-H7 | Textos aplicados | diff leído | cerrados |
| `ordenar` | `e-orden-hitos`: cambié cada par vecino; ningún otro orden vale | a mano | ✅ |
| Fuentes y campos | Sin fuentes sin usar ni inexistentes | script | ✅ |

Sugerencia que no abre hallazgo (la frase es la que propuse): en el Ojo, «un problema así» no tiene antecedente; se lee mejor «problemas matemáticos como ese».

Estado del tema: APROBADO · 0 abiertos
