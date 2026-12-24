# Verificación F4 (refuerzo v2): Vectores y matrices

- **Tema:** `matematica-fisica/vectores-y-matrices`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 0 medios, 1 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Sistema 3×3 como intersección de planos | ila | §1.1 | ✅ |  |
| 2 | Tres operaciones de fila | ila | §1.2.1 | ✅ |  |
| 3 | 0 = 5: incompatible | ila | §1.2.3 | ✅ |  |
| 4 | Única / libre / infinitas | ila | §1.3.1-1.3.2 | ⚠️ | Ver H1 |
| 5 | Rango y teorema del rango | ila | §2.9 | ✅ |  |
| 6 | No calcular la inversa; 7x = 21 | moler | §2.1 | ✅ |  |
| 7 | e-orden-gauss-jordan: (1, 2, 3) | ila | §1.2 | ✅ | El criterio del enunciado deja un único orden |
| 8 | e-parejas-matriz-efecto | ila | §3.3 | ✅ | Columnas = T(eᵢ); el giro no encaja en ninguna |
| 9 | q-fila-cero-igual-cinco | ila | §1.2 | ✅ |  |
| 10 | q-incognita-sin-pivote | ila | §1.3 | ✅ |  |
| 11 | q-rango-filas-proporcionales = 1 | ila | §2.9 | ✅ |  |
| 12 | q-rango-y-nucleo = 2 | ila | §2.9 | ✅ |  |
| 13 | q-resolver-sin-invertir | moler | §2.1 | ✅ |  |

**Estado del tema: OBSERVADO** (1 abiertos).

## Hallazgos de la ronda 1

### H1 (menor) — Profundizar, «Si cada incógnita tiene su pivote, la solución es una sola»
- **Qué pasa:** Falta «si es compatible» (la fuente pide que la columna aumentada no tenga pivote). El orden de las frases lo sugiere, pero en un sistema con más ecuaciones que incógnitas puede haber pivote en todas y además 0 = 5.
- **Arreglo sugerido:** «Si es compatible y cada incógnita tiene su pivote…».

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 «si es compatible» | ✅ Agregado | ILA §1.3.2 | fragmento buscado |

Estado del tema: APROBADO · 0 abiertos
