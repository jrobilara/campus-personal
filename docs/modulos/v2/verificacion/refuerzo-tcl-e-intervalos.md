# Verificación F4 (refuerzo v2): TCL e intervalos

- **Tema:** `probabilidad-estadistica/tcl-e-intervalos`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 3 medios, 3 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Efron 1979: remuestrear para estimar la variación | efron | §1-2 | ✅ |  |
| 2 | Receta percentil con la mediana | mit1805 | Class 24, §7 y §9 | ✅ |  |
| 3 | Mismo tamaño y con reposición | mit1805 | Class 24, §5, §6.2 | ✅ |  |
| 4 | No mejora la estimación puntual | mit1805 | Class 24, §8 | ✅ |  |
| 5 | Supone muestra al azar | efron | §2 | ✅ |  |
| 6 | Sesgo y dependencia se heredan o rompen | deducción del autor | — | ⚠️ | Correcto; ver H4 |
| 7 | Muestra chica: la aproximación es más tosca | mit1805 | Class 24, §11 | ⚠️ | Ver H1 |
| 8 | e-orden-bootstrap | mit1805 | §6-9 | ✅ | Orden único |
| 9 | e-om-margen-a-un-tercio: 9 | mendenhall | §8.9 | sin verificar | Cuenta correcta; ver H2 |
| 10 | q-cuantos-no-cubren ≈ 5 | mit1805 | Reading 22 | ✅ | Ver H5 |
| 11 | q-tcl-datos-no-se-vuelven-normales | mit1805 | Reading 6b | ⚠️ | Ver H3 |
| 12 | q-muestra-sesgada-grande | mit1805 | Reading 6b, §2.1 | ✅ |  |
| 13 | q-bootstrap-reposicion | mit1805 | Class 24, §5-6 | ✅ |  |
| 14 | q-bootstrap-muchas-repeticiones | mit1805 | Class 24, §8-9 | ✅ |  |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos de la ronda 1

### H1 (medio) — Profundizar, última frase
- **Qué pasa:** La cita a §11 es una nota de Hesterberg que dice que con muestras chicas la distribución bootstrap de la mediana no se parece a la verdadera, pero que aun así el intervalo percentil no es malo (cercano al exacto). El texto se queda con la primera mitad.
- **Arreglo sugerido:** Agregar que, aun así, el intervalo percentil suele quedar cerca del exacto.

### H2 (medio) — `e-om-margen-a-un-tercio` → `mendenhall` §8.9
- **Qué pasa:** Fuente en papel/PDF local que no pude abrir: sin verificar contra el original. v1 la verificó para «cuadruplicar n» (p. 330) y la regla de 9 veces sale de la misma fórmula, recalculada.
- **Arreglo sugerido:** Pasarle al verificador el PDF de Mendenhall, o citar una fuente abierta (MIT Reading 22).

### H3 (medio) — `q-tcl-datos-no-se-vuelven-normales` → `ubicacion`
- **Qué pasa:** §5.2 es el enunciado del TCL; que el histograma de muchos datos copia la distribución original está en §4.1.
- **Arreglo sugerido:** `Reading 6b, §4.1 y §5.2`.

### H4 (menor) — Profundizar, sesgo y dependencia
- **Qué pasa:** Las dos afirmaciones son correctas (bootstrap i.i.d.), pero no tienen cita propia: Efron §2 solo da el supuesto.
- **Arreglo sugerido:** Marcarlo como consecuencia («de ahí que…») o citar una fuente que lo diga.

### H5 (menor) — `q-cuantos-no-cubren` → `ubicacion`
- **Qué pasa:** §3 de Reading 22 trae la advertencia sobre la interpretación; la frecuencia «95 % de las veces» aparece en la sección siguiente.
- **Arreglo sugerido:** `Reading 22, §3 y §4`.

### H6 (menor) — `tema.mdx` → frontmatter, `ubicacion` de `mit1805`
- **Qué pasa:** La fuente reutilizada no amplió su `ubicacion`: falta Class 24, que es el sostén principal del Profundizar. Los ejercicios no tienen campo `ubicacion` propio, así que la página no les señala el lugar correcto.
- **Arreglo sugerido:** Sumar esas secciones a `ubicacion`.

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 mediana con muestra chica | ✅ Dice las dos mitades: distribución distinta, percentil cerca del exacto (la fuente lo plantea para población continua, que es el caso de los tiempos) | MIT Class 24 §11 | leído en el original |
| H2 fuente de `e-om-margen-a-un-tercio` | ✅ x̄ ± z·σ/√n: un tercio pide 9n | MIT Reading 22 §4.1 | leído en el original |
| H3 `ubicacion` del histograma | ✅ §4.1: el histograma de muchos datos copia la densidad | MIT Reading 6b §4.1 | leído en el original |
| H4 dependencia sin cita | ✅ Frase nueva respaldada: el caso dependiente no es el de Efron; se remuestrean bloques consecutivos | Bühlmann 1999 §1 y §2.3 | leído en el original |
| H4 sesgo sin cita | ✅ La frase se sacó; el sesgo sigue cubierto por `q-muestra-sesgada-grande` | — | fragmento buscado |
| H5 `q-cuantos-no-cubren` | ✅ «95 % de las veces» está en el resumen | MIT Reading 22 §4.1 y §4.5 | leído en el original |
| H6 `ubicacion` Class 24 | ✅ Ampliada | MIT Class 24 | leído en el original |

Estado del tema: APROBADO · 0 abiertos
