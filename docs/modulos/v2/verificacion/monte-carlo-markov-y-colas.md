# Verificación F4: Monte Carlo, Markov y colas

- **Tema:** `probabilidad-estadistica/monte-carlo-markov-y-colas` (commit 7ff8693)
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor (Sonnet)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** PDF de las fuentes pasados a texto y buscados en el pasaje citado; los tres programas corridos tal como están publicados (salidas idénticas); ráfagas, M/M/c, Markov y colas separadas rehechos con código propio; prácticas seguidas al pie de la letra; motor del simulador `cola` y del `tcl` corridos con Node 24. No se hicieron builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Error < 1/√n al menos 95 de 100 | grinstead-snell | §2.1 | ✅ pasaje leído | |
| 2 | Misma semilla, mismos `random()` | python-random | Reproducibility | ✅ pasaje leído | |
| 3 | Salidas de los tres programas | propio | Python 3.12.3 | ✅ idénticas | |
| 4 | Cadena, vP, Pⁿ | grinstead-snell | §11.1, teor. 11.2 | ✅ pasaje leído | |
| 5 | Irreducible: π única y positiva; fracción de tiempo → π | grinstead-snell | teor. 11.10 a 11.12 | ✅ pasaje leído | |
| 6 | Aperiodicidad, lazo propio, dos clases recurrentes | mit6041-l17 | transcripción | ✅ pasaje leído | |
| 7 | π = (50/57, 5/57, 2/57) | propio | cuenta | ✅ | |
| 8 | "Fracción caído de 0,033 a 0,036" (20 semillas) | propio | simulación | ⚠️ | H6 |
| 9 | Definición de Poisson | mit6041-l14 | Definition | ⚠️ incompleta | H3 |
| 10 | Hipótesis M/M/1, π_n, sin equilibrio si λ ≥ μ | stanford-colas, adan-resing | M/M/1; cap. 4 | ✅ pasaje leído | |
| 11 | L, W, Wq, tabla de W | stanford-colas | Similarly for the M/M/1 | ✅ pasaje y cuenta | unidades y "cola" vs "total" bien |
| 12 | Little: sin distribuciones; exacta de vacío a vacío; estabilidad | stanford-colas, little-2011, adan-resing | Little's Law; §2; §3.4 | ✅ pasaje leído | |
| 13 | Ráfagas de 10: 5,4 s contra 0,9 s | propio | Ojo | ⚠️ falta un dato | H2 |
| 14 | Servicio fijo: la espera cae a la mitad | propio / stanford | Ojo | ⚠️ ambigua | H2 |
| 15 | Erlang C, Wq, tabla c = 1, 2, 4, 8 | adan-resing | §5.1, §5.2 | ✅ pasaje leído; rehecha (898/425/196/87 ms) | |
| 16 | Colas separadas = espera de c = 1 | ninguna | Profundizar | ❌ | H1 |
| 17 | Tiempo total exponencial; p95 = 3,0 s | adan-resing | §4.4 | ✅ pasaje y cuenta | |
| 18 | Servicio fijo minimiza la espera (M/G/1) | stanford-colas | Corollary | ✅ pasaje leído | |

**Simuladores.** `cola`: a 5/s la lectura queda en 0,03 a 0,12 s; a 9/s salta de 0,04 a 2,9 s; a 11/s hay perdidos desde los 50 s. `tcl`: 0,143 / 0,072 / 0,035. Las consignas se pueden contestar.
**Ejercicios y trivia.** Resueltos antes de mirar: 250 ms, 10, 5 %, 80 000, y las seis trivias coinciden. Ninguna opción incorrecta defendible.
**Prácticas.** `p-servicio-fijo`: W = 0,552 s contra 1,004 s. `p-romper-la-cadena`: alterna; con 0,1 llega a (0,5263; 0,4737). `p-pi-semillas`: cocientes 1,68 / 1,96 / 1,79 en tres bloques. No abren nada en la PC.

## Hallazgos abiertos

**H1 (grave): las colas separadas no siempre son M/M/1.** `tema.mdx`, Profundizar. Solo vale con asignación al azar. Repartiendo por turnos (con ρ = 0,9) la espera simulada es 652 / 534 / 474 ms con c = 2 / 4 / 8, contra 890 al azar.
- Actual: "Con una cola separada por servidor, cada una es otra M/M/1 y la espera vuelve a ser la de $c = 1$."
- Nuevo: "Con una cola separada por servidor y cada pedido asignado al azar, cada una es otra M/M/1 y la espera vuelve a ser la de $c = 1$. Repartiendo por turnos mejora algo, pero sigue perdiendo contra la cola común."

**H2 (medio): el ejemplo de ráfagas no se puede rehacer con lo que dice el texto.** Con tandas que llegan por Poisson, Wq = 5,4 s (teoría; mis bloques de 10 semillas: 5,2 / 5,7 / 5,4). Con una tanda exactamente cada 10/9 s, "la misma tasa, de a 10 juntos", Wq = 0,77 s: **menos** que 0,9, lo contrario de lo que afirma. Además, la frase del servicio fijo se lee como si fuera con ráfagas, y ahí no cae a la mitad (5,0 contra 5,4).
- Actual: "pero llegando de a 10 juntos, $W_q$ dio en promedio 5,4 s contra 0,9 s (10 semillas, de 5,0 a 6,1). Con servicio fijo en vez de exponencial pasa lo contrario: la espera cae a la mitad."
- Nuevo: "pero llegando en tandas de 10 (las tandas, al azar por Poisson), $W_q$ dio en promedio 5,4 s contra 0,9 s (10 semillas de 200 000 pedidos, de 5,0 a 6,1). Otro cambio, sin tandas: con llegadas de Poisson y servicio fijo en vez de exponencial, la espera cae a la mitad."

**H3 (medio): la definición de Poisson deja entrar las ráfagas.** La fuente pide además que en un intervalo cortísimo casi nunca lleguen dos ("0 if k > 1") y homogeneidad en el tiempo. Tandas de 10 que llegan por Poisson cumplen lo que dice el texto y no son Poisson.
- Actual: "supone que las llegadas en intervalos que no se pisan son independientes y que la chance en un intervalo cortísimo es proporcional a su largo."
- Nuevo: "supone que las llegadas en intervalos que no se pisan son independientes, que en un intervalo cortísimo la chance de una llegada es proporcional a su largo (con la misma $\lambda$ a toda hora) y que la de dos o más es despreciable."

**H4 (menor): el caso suena a servicio fijo.** Con 100 ms fijos, W sería 0,55 s y no 1 s.
- Actual: "atiende, como máximo, 10 pedidos por segundo: 100 ms cada uno."
- Nuevo: "atiende, como máximo, 10 pedidos por segundo: cada uno le lleva 100 ms en promedio, unos más y otros menos."

**H5 (menor): par ambiguo en `e-parejas-cadenas`.** La cadena que alterna también tiene "dos estados de los que nunca se sale".
- Actual: "Dos estados de los que nunca se sale"
- Nuevo: "Dos estados, y desde ninguno se puede pasar al otro"

**H6 (menor): el rango de "caído" depende de las semillas.** Con tres bloques de 20 semillas obtuve de 0,033 a 0,038; el programa de esa simulación no está publicado.
- Actual: "la fracción de tiempo caído fue de 0,033 a 0,036 (cuenta propia)."
- Nuevo: "la fracción de tiempo caído quedó cerca de 0,035, el valor de $2/57$ (cuenta propia)."

**H7 (menor): pregunta de `t-aperiodica` poco clara.**
- Actual: "Una cadena finita irreducible alterna siempre entre A y B. ¿Qué no pasa con ella?"
- Nuevo: "Una cadena alterna siempre entre A y B. Si arranca en A, ¿la probabilidad de estar en A converge?"
- Dorso nuevo: "No: oscila entre 1 y 0, porque la cadena es periódica."

**Estado del tema: OBSERVADO · 7 abiertos**

## Cierre de ronda 2 (2026-12-25, `git diff 1a7ad6e~1 1a7ad6e`)
Colas separadas y tandas rehechas con código propio a partir del texto, con 3 y 4 bloques de 10 semillas de 200 000 pedidos. Los programas publicados no cambiaron.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (1a7ad6e) | Al azar: 867 a 901 ms (c = 1: 900). Por turnos: c = 2: 650 a 672; c = 4: 530 a 557; c = 8: 469 a 489; teoría 659 / 538 / 478. El texto dice "mejora algo" y sigue perdiendo contra la común (426 / 197 / 88): se cumple. |
| H2 | CERRADO (1a7ad6e) | El texto dice que las tandas llegan por Poisson, 0,9 por segundo. Teoría 5,4 s; mis bloques 5,17 / 5,71 / 5,40 / 5,57 (semillas sueltas de 4,3 a 7,1; el "de 5,0 a 6,1" es el de sus 10 semillas). Servicio fijo sin tandas: 0,45 s. |
| H3 | CERRADO (1a7ad6e) | La definición pide λ constante y descarta dos o más, como mit6041-l14 (pasaje leído). |
| H4 | CERRADO (1a7ad6e) | "100 ms en promedio". |
| H5 | CERRADO (1a7ad6e) | El par ya no se confunde con la cadena que alterna. |
| H6 | CERRADO (1a7ad6e) | "Cerca de 0,035", desde el estado normal. |
| H7 | CERRADO (1a7ad6e) | Frente y dorso claros. |

Hallazgos nuevos: ninguno.

Estado del tema: APROBADO · 0 abiertos
