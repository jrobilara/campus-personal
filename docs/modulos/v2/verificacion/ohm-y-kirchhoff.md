# Verificación F4: Magnitudes, Ohm y Kirchhoff

- **Tema:** `electronica/ohm-y-kirchhoff`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO

**Método.** Texto original: PDF de Fiore (DC, AC, Semiconductor) y Ganssle bajados con WebFetch y pasados a texto con `pdftotext` (página citada = página del PDF); OpenStax por WebFetch pidiendo frases literales de cada sección. Cuentas, ejercicios y trivia recalculados con Python. Los componentes de estos simuladores no están en este worktree: las props y consignas se contrastaron contra `CONTRATO-V2.md` §9 y el esquema de ahí, no en pantalla. Sin build.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 1 A = 1 C/s; sentido convencional de + a − | openstax-up2 | §9.1 | ✅ | |
| 2 | Ohm es experimental; óhmicos, recta por el origen; R varía con T | openstax-up2 | §9.4 | ✅ | "not considered a law of nature" |
| 3 | El diodo no es óhmico | openstax-up2 | §9.4 | ✅ | umbral ~0,7 V en silicio |
| 4 | P = VI = I²R = V²/R; doble V, cuádruple P | openstax-up2 | §9.5 | ✅ | |
| 5 | 9 V, 40 Ω: 225 mA, 2,025 W | fiore-dc | Ex. 3.3, p. 79 | ✅ | |
| 6 | Nodos = carga; mallas = energía | openstax-up2 | §10.3 | ✅ | |
| 7 | Serie, paralelo (menor que la menor); la corriente se divide entre ramas | openstax-up2 | §10.2 | ✅ | |
| 8 | Regla del divisor | fiore-dc | §3.6, p. 82 | ✅ | |
| 9 | Divisor cargado: 8 / 6 / 7,5 / ~1 V (deducción propia) | openstax-up2 | §10.2 | ✅ | 6,00; 7,50; 1,04 V |
| 10 | LED rojo ~1,8 V; azul/UV 3-4 V | fiore-semi | pp. 49-50 | ✅ | |
| 11 | 50 mA máx. rojo; 10-30 mA de trabajo | fiore-semi | p. 51 | ✅ | hoja Cree C566D |
| 12 | 5 V, 2,1 V, 330 Ω → 8,8 mA | fiore-semi | Ex. 2.7, p. 53 | ✅ | |
| 13 | 5 V, 2 V, 220 Ω → 13,6 mA, 41 mW | cálculo | — | ✅ | |
| 14 | V = ε − Ir; r crece al gastarse; 88 mA, 8,8 V | openstax-up2 | §10.1 | ✅ | |
| 15 | e-resistencia-led-9v: 466,7 Ω; errores 600 y 0,467 | fiore-semi | p. 53 | ✅ | |
| 16 | e-divisor-cargado: 1,67 V | openstax-up2 | §10.2 | ✅ | |
| 17 | e-potencia-nominal: 1,44 W → 2 W | openstax-up2 | §9.5 | ⚠️ | Ver H1 |
| 18 | e-orden-resistencia-led (criterio propio) | fiore-semi | pp. 51, 53 | ⚠️ | orden defendible; sin margen, ver H1 |
| 19 | e-parejas-kirchhoff, pareja única | openstax-up2 | §10.2-10.3 | ✅ | |
| 20 | Trivia (6): correctas e incorrectas | openstax-up2 | §9.4-10.2 | ✅ | ningún distractor defendible |
| 21 | Caso c-led-apagado | fiore-semi | pp. 49-53 | ⚠️ | Ver H2 |
| 22 | Tarjetas (10) | varias | — | ⚠️ | t-led-no-ohmico, ver H3 |
| 23 | p-divisores-fiore: ejercicios 35 y 36 de divisor | fiore-dc | cap. 3, p. 103 | ✅ | |
| 24 | p-divisor-medido | openstax-up2 | §10.2 | ✅ | 5 V USB, seguro |
| 25 | Props y consignas (led, ohm, divisor, serie-paralelo) | CONTRATO-V2 §9 | §9.2 | ✅ | dentro de rango; LED pasa 20 mA bajo 150 Ω; divisor a la mitad bajo ~667 Ω |
| 26 | Materia 3634 Física II | unlam-planes.md | — | ✅ | |

**Estado del tema: OBSERVADO** (3 abiertos).

## Hallazgos abiertos
**H1 (medio): potencia nominal sin margen.** `tema.mdx` §Potencia, `e-potencia-nominal` y `e-orden-resistencia-led`: se da por buena una resistencia de 2 W disipando 1,44 W (72 % de su nominal) y "que la aguante" se lee como que alcanza con no superar el número. Un ingeniero lo marcaría incompleto: cerca del nominal queda muy caliente (quema al tocar) y la especificación vale hasta cierta temperatura. Corrección: agregar que en la práctica se deja margen (elegir bastante por encima) y que puede quemar al tacto. El autor no tenía fuente: sirve la curva de reducción (derating) de una hoja de datos de resistencias (no abrí ninguna).

**H2 (menor): el caso del LED verde no cierra.** `practica.yaml` c-led-apagado: con LED verde dice que aparecen "unos 3 V" en la resistencia (implica LED de 2 V), pero la fuente citada da 3,4 V típicos para verde (p. 51), o sea ~1,6 V. Además el desenlace `quemado` dice que el LED estaba al derecho con un cable flojo y `invertido` que estaba al revés. Corrección: LED rojo, y una sola causa real.

**H3 (menor): citas y ubicaciones.** `t-led-no-ohmico` cita fiore-semi, pero "no es óhmico" lo sostiene OpenStax §9.4. El frontmatter de fiore-dc dice "pp. 75-83, 111 y 115" y lo usado son pp. 79, 82 y 103.

## Cierre de ronda 2 (2026-12-24, `git show 7469d3d`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (7469d3d) | Margen explicado y declarado en el enunciado como regla de criterio. 2 × 1,44 = 2,88 W: la única primera opción que la cumple es 3 W (valor que la propia hoja Yageo lista). Hoja abierta (p. 3, V.2, 27-09-2023): 100 % hasta 70 °C y cero a 155 °C |
| H2 | CERRADO (7469d3d) | LED rojo, ~3 V en la resistencia, y una sola causa (polaridad) en los dos desenlaces |
| H3 | CERRADO (7469d3d) | `t-led-no-ohmico` cita openstax-up2; frontmatter pp. 79, 82 y 103 |

Hallazgos nuevos: ninguno. El YAML parsea.

**Estado del tema: APROBADO** · 0 abiertos
