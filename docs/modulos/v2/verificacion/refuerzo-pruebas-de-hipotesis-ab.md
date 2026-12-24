# Verificación F4 (refuerzo v2): Pruebas de hipótesis y A/B

- **Tema:** `probabilidad-estadistica/pruebas-de-hipotesis-ab`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 1 medios, 1 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Bonferroni α/m, controla al menos un falso positivo | benjamini-hochberg | §1, §3 | ✅ |  |
| 2 | BH: mayor i con p(i) ≤ i·q/m; independencia | benjamini-hochberg | §3.1, ec. 1 y teorema 1 | ✅ |  |
| 3 | Tabla: Bonferroni 2, BH 6 | propia | — | ✅ | Recalculado |
| 4 | Unidad: usuario, experiencia consistente | kohavi-guia | §3.1 | ✅ |  |
| 5 | SRM, ~6 % en Microsoft | fabijan-srm | §4.1 | ✅ |  |
| 6 | SRM se detecta con chi cuadrado | fabijan-srm | §2.1 | ⚠️ | Ver H2 |
| 7 | e-orden-diseno-ab | kohavi-guia | §3 | ✅ | Sin orden alternativo defendible |
| 8 | e-parejas-errores-test | mit1805 | Reading 17b | ✅ | El distractor es falso |
| 9 | q-bonferroni-veinte = 0,0025 | benjamini-hochberg | §3 | ✅ |  |
| 10 | q-srm-grupos-desparejos | fabijan-srm | §4 | ✅ | χ² = 22,8; p ≈ 2·10⁻⁶ |
| 11 | q-unidad-de-asignacion | kohavi-guia | §3 | ✅ |  |
| 12 | q-mirar-todos-los-dias | johari-peeking | resumen | ✅ |  |
| 13 | q-significativo-y-diminuto | mendenhall | §9.5, p. 370 | sin verificar | z = 4,1 con 10 M por grupo; ver H1 |

**Estado del tema: OBSERVADO** (2 abiertos).

## Hallazgos de la ronda 1

### H1 (medio) — `q-significativo-y-diminuto` → `mendenhall` §9.5
- **Qué pasa:** No pude abrir el libro: sin verificar contra el original. La respuesta es correcta por cálculo y v1 ya había usado la fuente.
- **Arreglo sugerido:** Pasar el PDF al verificador o citar una fuente abierta.

### H2 (menor) — Profundizar, cita «§4 y §4.1»
- **Qué pasa:** El 6 % está en §4.1; la prueba chi cuadrado, en §2.1.
- **Arreglo sugerido:** Sumar §2.1.

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 `q-significativo-y-diminuto` | ✅ Punto 7: en estudios grandes, efectos muy chicos salen significativos; sostiene la respuesta. Revista y vol. 31 (2016) coinciden | Greenland y otros 2016, punto 7 | fragmento buscado |
| H2 chi cuadrado | ✅ Sumado §2.1 | Fabijan §2.1 | fragmento buscado |

Estado del tema: APROBADO · 0 abiertos
