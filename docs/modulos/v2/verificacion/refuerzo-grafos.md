# Verificación F4 (refuerzo v2): Grafos

- **Tema:** `matematica-fisica/grafos`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 1: OBSERVADO, 0 graves, 2 medios, 1 menores; ronda 2: cerrados)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Suma de grados = 2E (texto y q-suma-de-grados) | ocw-6042-grafos | §1.2, teorema 1.1 | ✅ |  |
| 2 | Componentes conexas | ocw-6042-grafos | §2.2 | ⚠️ | Ver H3 |
| 3 | Árbol: n−1 aristas; q-aristas-de-un-arbol = 49 | ocw-6042-grafos | §3.1, teorema 3.1(6) | ✅ |  |
| 4 | Árbol generador mínimo | ocw-6046-mst | p. 1 | ✅ |  |
| 5 | Kruskal | ocw-6046-mst | p. 5 | ✅ |  |
| 6 | Ejemplo A-B 4, B-C 4, A-C 5 | propia | — | ✅ | Árbol 8; directo A-C 5 |
| 7 | e-orden-kruskal: 2, 3, 4, 9; total 18 | ocw-6046-mst | p. 5 | ✅ | Pesos distintos: orden único |
| 8 | e-parejas-problema-algoritmo | ocw-6046-mst | — | ⚠️ | Ver H1 y H2 |
| 9 | q-unir-dos-componentes = 3 | ocw-6042-grafos | §2.2, prueba del t. 2.9 | ✅ |  |
| 10 | q-mst-y-camino-minimo | ocw-6046-mst | p. 1 | ✅ | Las otras tres son falsas |
| 11 | q-pesos-negativos: Bellman-Ford | ocw-6006 | p. 1, tabla | ✅ |  |

Nota: la «errata» del pseudocódigo de Kruskal que anota FUENTES parece ser de la extracción de texto (`pdftotext` pierde la barra de ≠). No afecta al tema.

**Estado del tema: OBSERVADO** (3 abiertos).

## Hallazgos de la ronda 1

### H1 (medio) — `e-parejas-problema-algoritmo` → `fuente`
- **Qué pasa:** `ocw-6046-mst` solo respalda el árbol generador mínimo; no trata BFS, Dijkstra ni orden topológico (cita que no respalda tres de las cuatro parejas).
- **Arreglo sugerido:** Cambiar la fuente a `mcs` u `ocw-6006`, que ya están en el tema, verificando que cubran las cuatro, o partir la referencia.

### H2 (medio) — `e-parejas-problema-algoritmo`, primera pareja
- **Qué pasa:** «Menor cantidad de trasbordos» con BFS solo es cierto si cada arista del grafo es un viaje sin trasbordo. Sobre el grafo usual de estaciones, BFS minimiza paradas, no trasbordos.
- **Arreglo sugerido:** Decir «con la menor cantidad de paradas» o «de saltos».

### H3 (menor) — Profundizar, primer párrafo
- **Qué pasa:** «Cada componente conexa es un grupo de vértices que se alcanzan entre sí» omite que es el grupo completo (maximal).
- **Arreglo sugerido:** «cada grupo completo de vértices que se alcanzan entre sí».

## Cierre de ronda 2

Sobre `a241768`. `git diff 3fd6e9d..a241768 -- src`: las únicas 6 líneas borradas son `ubicacion` de v1, y cada una conserva el texto anterior y agrega al final; nada más de v1 cambió. Sin build.

«Leído en el original» es el pasaje citado, no la obra entera; «fragmento buscado» es una búsqueda en el texto extraído o una cita literal pedida a WebFetch. Lo mismo vale para la tabla de la ronda 1: ninguna fuente se leyó completa.

| Hallazgo / cambio | Resultado | Fuente y ubicación | Lectura |
|---|---|---|---|
| H1 fuente de `e-parejas-problema-algoritmo`: BFS | ✅ Longitud = cantidad de aristas | Erickson §8.4 (página vista) | leído en el original |
| H1 orden topológico | ✅ Definición e imposibilidad con ciclos | Erickson cap. 6 | fragmento buscado |
| H1 Dijkstra | ✅ Cola de prioridad; pesos no negativos | Erickson §8.6 y aristas negativas | fragmento buscado |
| H1 árbol generador mínimo | ✅ Definición | Erickson cap. 7 | fragmento buscado |
| Datos de la fuente nueva | ✅ 1.ª ed., junio 2019 | página del libro | fragmento buscado |
| H2 «trasbordos» | ✅ Ahora «paradas»: correcto | Erickson §8.4 | leído en el original |
| H3 componente maximal | ✅ «grupo completo… no queda ninguno afuera» | ocw-6042 §2.2 | fragmento buscado |

Estado del tema: APROBADO · 0 abiertos
