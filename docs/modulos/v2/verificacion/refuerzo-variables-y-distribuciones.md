# Verificación F4 (refuerzo v2): Variables y distribuciones

- **Tema:** `probabilidad-estadistica/variables-y-distribuciones`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 0 medios, 2 menores)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | E[X+Y] siempre suma (texto y q-promedio) | mit1805 | Reading 4b, §2.2 | ✅ |  |
| 2 | Cov y Var(X+Y) | mit1805 | Reading 7b, §2 y §2.1 | ✅ |  |
| 3 | Cov 0 no implica independencia (Y = X²) | mit1805 | 7b, prop. 6 y ejemplo 2 | ✅ |  |
| 4 | Exponencial: cola y media | mit1805 | Reading 6a, ejemplo 3 | ⚠️ | Ver H1 |
| 5 | Sin memoria (texto y q-sin-memoria) | mit1805 | Reading 5c, §4 | ✅ |  |
| 6 | Cola pesada: α<2 varianza infinita, α≤1 media infinita | crovella | §2.3 | ✅ | La extracción pierde el ≤; coincide con la teoría |
| 7 | Archivos y transferencias web de cola pesada | crovella | §5.2 | ✅ |  |
| 8 | e-parejas-modelo | mit1805 | — | ✅ | Parejas únicas |
| 9 | e-espera-exponencial = 0,135; errores 0,865 y 0,5 | mit1805 | Reading 5c, §4 | ✅ |  |
| 10 | q-covarianza-cero | mit1805 | 7b, §2.1 | ✅ | Las tres incorrectas no se sostienen |
| 11 | q-var-suma-covarianza = 19 | mit1805 | 7b, §2.1, prop. 5 | ✅ |  |
| 12 | q-cola-pesada-media (α = 1,5) | crovella | §2.3 | ✅ |  |

**Estado del tema: OBSERVADO** (2 abiertos).

## Hallazgos abiertos

### H1 (menor) — Profundizar, cita «Reading 6a, ejemplo 3»
- **Qué pasa:** El ejemplo 3 calcula la media 1/λ; la fórmula P(X > x) = e^(−λx) está en Reading 5c, §4.
- **Arreglo sugerido:** Citar las dos ubicaciones.

### H2 (menor) — `tema.mdx` → frontmatter, `ubicacion` de `mit1805`
- **Qué pasa:** La fuente reutilizada no amplió su `ubicacion`: falta Readings 4b, 5c, 6a y 7b. Los ejercicios no tienen campo `ubicacion` propio, así que la página no les señala el lugar correcto.
- **Arreglo sugerido:** Sumar esas secciones a `ubicacion`.
