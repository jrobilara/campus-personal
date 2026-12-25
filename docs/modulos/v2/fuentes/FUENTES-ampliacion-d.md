# FUENTES — Ampliación de v1 (escritor d)
- Fecha: 2026-12-25 · Temas: analisis-datos/series-de-tiempo (5), modelo-relacional (6) y warehouse-y-nosql (7)

## series-de-tiempo
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Tendencia, estación de período fijo, ciclo sin frecuencia fija. | Intuición, tarjeta, emparejar | fpp3 | §2.3 | Página descargada y leída. |
| 2 | Aditiva o multiplicativa según si la oscilación crece con el nivel. | Formal | fpp3 | §3.2 | Leída. |
| 3 | Media móvil 2×4, pasos de la descomposición, índices a suma 0 (o m), puntas sin tendencia, limitaciones. | Formal, ejercicios, trivia | fpp3 | §3.3, §3.4 | Leída. |
| 4 | Fórmula de r_k; tendencia y estación en la ACF. | Formal, tarjeta | fpp3 | §2.8 | Leída. |
| 5 | Ingenuo e ingenuo estacional. | Formal, trivia | fpp3 | §5.2 | Leída. |
| 6 | Entrenar y probar; origen móvil. | Formal, opción múltiple | fpp3 | §5.8, §5.10 | Leída. |
| 7 | MAE; MAPE indefinido o extremo, y penaliza más el error negativo. | Formal | fpp3 | §5.8 | Leída. |
| 8 | SES: alfa, pronóstico plano, sin tendencia ni estación. | Formal | fpp3, nist-ses | §8.1; NIST §6.4.3.1 | Leídas. NIST escribe la recursión con y(t−1) y menciona la forma con y(t). |
| 9 | Deflactar con índice de precios. | Formal | fpp3 | §3.1 | Leída. |
| 10 | Regresión espuria; diferenciar. | Formal | fpp3 | §7.3, §9.1 | Leída. |

Números: Python 3.12, stdlib. Inventados: todas las ventas, el índice de precios y los generadores. La comparación de 200 semillas favorece por construcción al método con crecimiento, y el tema lo dice. Los valores de los simuladores salen de correr `datasets.ts` y `series.ts` con Node 24 (semilla 42).
