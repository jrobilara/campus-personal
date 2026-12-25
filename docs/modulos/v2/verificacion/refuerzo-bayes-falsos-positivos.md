# Verificación F4 (refuerzo v2): Bayes y falsos positivos

- **Tema:** `probabilidad-estadistica/bayes-falsos-positivos`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 1 medios, 2 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Beta(a,b); Beta(1,1) plana | mit1805 | Reading 15, §3 y §5 | ✅ |  |
| 2 | Posterior Beta(a+x, b+N−x) | mit1805 | Reading 15, §5.1 | ✅ |  |
| 3 | Media a/(a+b) | nist-beta | §1.3.6.6.17 | ✅ | NIST los llama p y q |
| 4 | 4/22 ≈ 0,18 | propia | — | ✅ |  |
| 5 | Intervalo creíble | mit1805 | Reading 16b, §2 | ✅ |  |
| 6 | 95 % de Beta(4,18): 5,4 % a 36,3 % | propia | colas iguales | ✅ | Recalculado: 5,446 % y 36,342 % |
| 7 | Confianza habla del procedimiento | mit1805 | Reading 22, §3 | ✅ |  |
| 8 | e-media-posterior-beta = 0,182; errores 0,15 y 0,222 | mit1805 | Reading 15 | ✅ |  |
| 9 | e-parejas-terminos-test | mit1805 | Reading 3, §7.1 | ⚠️ | Parejas correctas; ver H2 |
| 10 | q-previa-plana | mit1805 | Reading 15, §3 | ⚠️ | Ver H1 |
| 11 | q-actualizar-en-dos-tandas: Beta(4,18) | mit1805 | §3.2 y §5.1 | ✅ |  |
| 12 | q-creible-vs-confianza | mit1805 | Reading 16b, §2 | ✅ |  |
| 13 | q-mas-datos: 0,182 → 0,150 | nist-beta | media | ✅ |  |
| 14 | q-prevalencia-sube-vpp | mit1805 | Reading 3, §7.1 | ✅ |  |

**Estado del tema: OBSERVADO** (3 abiertos).

## Hallazgos de la ronda 1

### H1 (medio) — `q-previa-plana`, cuarta opción
- **Qué pasa:** «Ya se observó una venta y una no venta segura» se puede defender: es habitual leer Beta(1,1) como «un éxito y un fracaso imaginarios» (regla de sucesión de Laplace). La frase además se entiende mal.
- **Arreglo sugerido:** Cambiarla por un distractor sin doble lectura, p. ej. «La tasa vale 0 o 1, con igual chance».

### H2 (menor) — `e-parejas-terminos-test` → `mit1805`
- **Qué pasa:** Reading 3 no usa los nombres sensibilidad, especificidad ni valor predictivo positivo (habla de verdaderos/falsos positivos y tasa base). v1 aceptó los dos primeros como nombres usuales.
- **Arreglo sugerido:** Citar la fuente del tema que defina los nombres (mendenhall o soong) si lo hace.

### H3 (menor) — `tema.mdx` → frontmatter, `ubicacion` de `mit1805`
- **Qué pasa:** La fuente reutilizada no amplió su `ubicacion`: falta Readings 15, 16b y 22. Los ejercicios no tienen campo `ubicacion` propio, así que la página no les señala el lugar correcto.
- **Arreglo sugerido:** Sumar esas secciones a `ubicacion`.

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 distractor de `q-previa-plana` | ✅ «La tasa vale 0 o 1, con igual chance»: falso, sin doble lectura | MIT Reading 15, §3 | leído en el original |
| H2 sensibilidad, especificidad, VPP | ✅ Las tres definiciones están | Health Knowledge | fragmento buscado |
| H2 «prevalencia» | ✅ No la define aparte, pero la llama probabilidad previa al test («pre-test probability»): alcanza para P(D+) | Health Knowledge | fragmento buscado |
| H3 `ubicacion` 15 y 16b | ✅ Ampliada | MIT Readings 15 y 16b | leído en el original |
| H3 `ubicacion` 22 | ✅ Ampliada | MIT Reading 22 | leído en el original |

Estado del tema: APROBADO · 0 abiertos
