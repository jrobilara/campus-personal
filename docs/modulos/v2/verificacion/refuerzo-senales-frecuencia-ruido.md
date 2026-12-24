# Verificación F4 (refuerzo v2): Señales, frecuencia y ruido

- **Tema:** `matematica-fisica/senales-frecuencia-ruido`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 1 medios, 3 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | N muestras → N/2+1 frecuencias de 0 a fs/2 | smith-dsp | cap. 8, ch8/2 y ch8/3 | ✅ | Supone N par |
| 2 | Línea k = k/N de fs; separación fs/N | smith-dsp | cap. 8, ch8/3 | ✅ |  |
| 3 | 440 Hz: 1 Hz con N=8000; 7,8125 Hz y posición 56,32 con 1024 | propia | — | ✅ | Recalculado |
| 4 | Ventanas, fuga y ancho de pico | smith-dsp | cap. 9, ch9/1 | ⚠️ | Ver H3 |
| 5 | e-resolucion-dft = 7,8125; errores 3,9063 y 0,128 | smith-dsp | cap. 8 | ✅ |  |
| 6 | e-parejas-defectos-senal | bhandari-clipping | §I | ⚠️ | Parejas únicas y correctas; ver H1 |
| 7 | q-linea-mas-alta-dft = 4000 Hz | smith-dsp | cap. 8 | ✅ | Ver H2 |
| 8 | q-mejorar-resolucion: grabar más | smith-dsp | cap. 8 | ✅ |  |
| 9 | q-ventana-para-que | smith-dsp | cap. 9 | ✅ |  |
| 10 | q-db-de-potencia = 1000 | smith-dsp | cap. 14, ch14/1 | ✅ | La ec. es imagen; la forma en ln de la página equivale a 10·log10 |
| 11 | q-bits-y-cuantizacion | smith-dsp | cap. 3, ch3/1 | ✅ |  |

**Estado del tema: OBSERVADO** (4 abiertos).

## Hallazgos de la ronda 1

### H1 (medio) — `e-parejas-defectos-senal` → `fuente`
- **Qué pasa:** `bhandari-clipping` §I habla de saturación y recorte; no respalda el ruido de cuantización ni la fuga espectral, ni el alias por muestrear lento como causa de un defecto.
- **Arreglo sugerido:** Usar `smith-dsp` (caps. 3 y 9) como fuente del ejercicio y dejar a Bhandari para el recorte en el texto o en la explicación.

### H2 (menor) — `q-linea-mas-alta-dft` y Profundizar
- **Qué pasa:** La última línea cae en fs/2 y hay N/2+1 líneas solo con N par; no se dice.
- **Arreglo sugerido:** Agregar «con N par» (o «1024 muestras» en la pregunta).

### H3 (menor) — Profundizar, «la ventana que menos fuga deja es la que hace el pico más ancho»
- **Qué pasa:** Smith lo dice comparando Blackman, Hamming y rectangular; como ley general es demasiado fuerte.
- **Arreglo sugerido:** «entre estas, la que menos fuga deja…».

### H4 (menor) — `tema.mdx` → frontmatter, `ubicacion` de `smith-dsp`
- **Qué pasa:** La fuente reutilizada no amplió su `ubicacion`: falta cap. 8 y cap. 9. Los ejercicios no tienen campo `ubicacion` propio, así que la página no les señala el lugar correcto.
- **Arreglo sugerido:** Sumar esas secciones a `ubicacion`.

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 Recorte | ✅ La frase nueva del texto está respaldada | Bhandari §I | leído en el original |
| H1 fuente del ejercicio: cuantización, alias, fuga | ✅ Cambiada a `smith-dsp`; el recorte queda respaldado en el texto, como se sugirió | Smith caps. 3 y 9 | fragmento buscado |
| H2 N par | ✅ Agregado en texto y trivia | Smith cap. 8 | fragmento buscado |
| H3 generalización de ventanas | ✅ Acotada a rectangular, Hamming y Blackman | Smith cap. 9 | fragmento buscado |
| H4 `ubicacion` | ✅ Sumados cap. 3 «Quantization», 8 y 9 | Smith | fragmento buscado |

Estado del tema: APROBADO · 0 abiertos
