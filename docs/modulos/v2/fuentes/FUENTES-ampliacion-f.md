# FUENTES — Ampliación, escritor f
- Escritor: Sonnet · Fecha: 2026-12-25 · Cálculos: Python 3.12.3, solo biblioteca estándar

## probabilidad-estadistica/monte-carlo-markov-y-colas
| # | Afirmación | Dónde | Fuente | Ubicación | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Monte Carlo estima probabilidades o áreas con puntos al azar; error menor que 1/√n al menos 95 % de las veces (para una proporción) | Intuición, Formal | grinstead-snell | §2.1, ejemplo 2.2 | PDF leído |
| 2 | Misma semilla, misma secuencia de `random()` | Formal, t-semilla | python-random | Notes on Reproducibility | página leída |
| 3 | Definición de cadena, vP, Pⁿ | Formal | grinstead-snell | §11.1, teoremas 11.1 y 11.2 | PDF |
| 4 | Irreducible (= ergódica): π única y positiva; la fracción de tiempo tiende a π aun sin ser regular | Formal | grinstead-snell | §11.3, def. 11.4 y 11.5, teoremas 11.10 a 11.12 | PDF |
| 5 | Convergencia: un solo grupo recurrente y no periódico; un lazo propio rompe la periodicidad; dos grupos: el arranque decide; ecuaciones de balance | Formal, ejercicios, q-periodica | mit6041-l17 | transcripción | PDF |
| 6 | Poisson: intervalos disjuntos independientes, P(k) con media λt, entre llegadas exponencial sin memoria | Formal, t-sin-memoria | mit6041-l14 | diapositivas | PDF |
| 7 | M/M/1: hipótesis, π_n = (1−ρ)ρⁿ, L, W, Wq; no hay régimen si λ ≥ μ | Formal | stanford-colas | The M/M/1 Queue; Similarly for the M/M/1 queue | PDF |
| 8 | Orden de llegada, un servidor, ρ como fracción ocupada | Formal | adan-resing | cap. 4 y §3.2 | PDF |
| 9 | Little sin supuestos de distribución; exacta en período vacío-a-vacío | Formal, trivia | stanford-colas, little-2011, adan-resing | Little's Law; §2; §3.4 | PDF |
| 10 | Erlang C, Wq en M/M/c; tiempo total en M/M/1 exponencial de parámetro μ−λ | Profundizar | adan-resing | §5.1, §5.2, §4.4 | PDF |
| 11 | Servicio determinista reduce la espera | p-servicio-fijo | stanford-colas | Corollary: Determinism Minimizes Delay | PDF |

Simulaciones propias (no publicadas): ráfagas de 10 juntos y servicio fijo (10 semillas, 200 000 pedidos), M/M/c (10 semillas), Markov (20 semillas, 100 000 pasos). Simulador `cola`: motor corrido con las semillas 0 a 199; a los 60 s, con ρ = 0,9, la "espera media" va de 0,14 a 1,95 s (percentiles 10 y 90). Simulador `tcl` (semilla 42, 100 muestras): desvío 0,143 / 0,072 / 0,035.
Inventado: el servidor de reportes, las probabilidades de la cadena.
No abiertas y por eso no citadas: Metropolis y Ulam (1949), Little (1961), Harchol-Balter.
Materias: `[]`; el programa de 3651 no menciona colas, Markov ni simulación.
