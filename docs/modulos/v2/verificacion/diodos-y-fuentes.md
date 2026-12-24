# Verificación F4: Diodos y fuentes de alimentación

- **Tema:** `electronica/diodos-y-fuentes`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes abiertas con WebFetch; de cada PDF se leyó el archivo guardado (pdftotext). Números, ejercicios y trivia recalculados con Python. `SimSemiconductor` todavía es un stub (`EnConstruccion`): props y consignas se contrastaron contra `CONTRATO-V2.md` §9.5, no contra la pantalla (repasar cuando exista).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Red de 50 Hz | se-frecuencia | §2.1 a) | ✅ | cita literal leída |
| 2 | Juntura PN, directa e inversa; banda = cátodo | fiore-semi | §2.2 | ✅ | |
| 3 | Puente aprovecha los dos semiciclos; rizado crece con la corriente | fiore-semi | §3.2 | ✅ | |
| 4 | Sobre unos 50 V de alterna hay riesgo | hse-tension | FAQ | ✅ | |
| 5 | Shockley, n 1 a 2, V_T ≈ 26 mV | fiore-semi | §2.2 | ✅ | |
| 6 | Recta de carga, método gráfico | mit6002-nolineal | Lecture 6 | ✅ | |
| 7 | Modelos simplificados, Rbulk | fiore-semi | §2.4 | ✅ | |
| 8 | Si 0,7; LED 1,8 a 3-4 V; Zener en inversa; fotodiodo | fiore-semi | §2.5 | ✅ | |
| 9 | Schottky "cae 0,2 a 0,3 V"; "con 1 A, 0,3 W" | fiore-semi | §2.5 | ⚠️ | Ver H3 |
| 10 | Dos diodos en el puente; 15,57 V | fiore-semi | §3.2 | ✅ | |
| 11 | ΔV = I/(f_r C), 100 Hz con puente | uky-rizado | derivación y onda completa | ✅ | la diapositiva da Vp/(2 f R C) para onda completa: es la misma cuenta; 1 V, 2 V y 2500 µF bien |
| 12 | Dropout 2 V a 1 A | ti-lm340 | §6.6 | ✅ | |
| 13 | "El valle tiene que quedar por encima de 7 V" | ti-lm340 | §6.6 | ❌ | Ver H2 |
| 14 | θJA 54 (§6.1) y 23,9 (§6.4), corte a 150 °C; 189, 214 y 109 °C | ti-lm340 | §6.1 nota 3, §6.4 | ✅ | los dos son del TO-220 (NDE); usar el peor está bien |
| 15 | Conmutado: realimentación, bobina, capacitor | fiore-semi | §15.4 | ✅ | está dentro de "IGBT Applications" (ejemplo elevador) |
| 16 | LM2596 5 V: 80 % típico a 12 V y 3 A | ti-lm2596 | §7.6 | ✅ | |
| 17 | La conmutada calienta menos porque la llave está toda abierta o cerrada (tarjeta t-conmutada-frio) | ti-lm2596 | hoja | ⚠️ | Ver H4 |
| 18 | Schottky en serie contra polaridad invertida | ti-polaridad | §2.1 | ✅ | |
| 19 | Simulador diodo: 0,603 V y 13,3 mA; 0,536 y 0,595 V | contrato | §9.5 | ✅ | |
| 20 | Consigna del rectificador | contrato | §9.5 | ❌ | Ver H1 |
| 21 | e-salida-puente 11,3; e-capacitor 2000; e-calor 1,6 W y 86 °C; errores comunes | cálculo | | ✅ | |
| 22 | ordenar, emparejar, verdadero-falso, caso, 7 de trivia | | | ✅ | un solo orden y pareja; ninguna incorrecta defendible |
| 23 | Marcas academica (mit, uky) | | | ✅ | |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (medio): la consigna del rectificador se contradice con el simulador.** `tema.mdx`, segundo `SimSemiconductor`: pide bajar la capacidad a 0 y "por último" subir a 500 mA. Con C = 0 la ondulación es el pico entero con cualquier corriente (CONTRATO §9.5), así que no cambia nada y parece desmentir "más corriente, más rizado". Corrección: subir la corriente con 1000 µF y dejar C = 0 para el final.

**H2 (medio): margen de entrada del 7805.** Formal, "El regulador lineal": dice que el valle debe superar 7 V. La hoja que se cita pide 7,5 V ("input voltage required to maintain line regulation", 25 °C, ≤1 A). Poner 7,5 V.

**H3 (menor): caída del Schottky.** La fuente dice que *puede empezar a conducir* con 0,2-0,3 V, no que esa sea la caída a 1 A, que suele ser mayor. Aclararlo en la tabla o no usar 0,3 V a 1 A como dato.

**H4 (menor): cita de t-conmutada-frio.** La hoja del LM2596 da la eficiencia, no explica el porqué. Citar fiore-semi u otra.

**H5 (menor): capacitor electrolítico.** En todo el tema no se dice que tiene polaridad y que al revés o pasado de tensión puede reventar. Agregar una línea (hay "tensión nominal holgada", falta la polaridad).

**H6 (menor): protoboard con 7805 y módulo reductor.** No menciona los capacitores de entrada y salida que la hoja pide o recomienda (0,22 y 0,1 µF, sobre todo lejos del filtro). En el caso, el módulo conmutado "probado con carga" debería decir además: ajustado y medido en 5 V antes de conectar la placa (los ajustables pueden venir en otra tensión).

## Re-verificación / Cierre de ronda 2 (2026-12-24, `git show c4f1371`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (c4f1371) | la consigna sube a 500 mA antes de poner C = 0 |
| H2 | CERRADO | 7,5 V, como la hoja del LM340 §6.6 |
| H3 | CERRADO | 1N5819 0,6 V y 1N4001 1,1 V máx. a 1 A y 25 °C, leídos en las hojas de Vishay |
| H4 | CERRADO | fiore-semi §14.2: en conmutación el transistor idealmente no disipa |
| H5 | CERRADO | Chemi-Con: polaridad y sobretensión, apertura de la válvula |
| H6 | CERRADO | 0,22 y 0,1 µF (§6.6 nota 1, §8.2.1); el módulo se ajusta y mide en 5 V |

Hallazgos nuevos: ninguno. Simuladores: pendiente de ver en pantalla.

Estado del tema: APROBADO · 0 abiertos
