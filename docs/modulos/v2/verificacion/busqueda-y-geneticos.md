# Verificación F4: Búsqueda, heurísticas y algoritmos genéticos

- **Tema:** `ia/busqueda-y-geneticos` (commit 8306d55)
- **Fecha:** 2026-12-24
- **Verificador:** ia-b (Sonnet 5.6, distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Hart 1968: las 8 páginas del artículo leídas como imagen; corrección de 1972 (SIGART 37, https://www.cse.sc.edu/~mgv/csce580f12/astarHNR1972.pdf): primera página, en texto. CS188 (§1.2, §1.4, §3.2), Luke y la transcripción del MIT: pasajes buscados en el original. A* y Dijkstra sobre `red-ciudad` corridos con todos los desempates (script propio); heurística contrastada contra h* con tráfico ×1, ×3 y ×5; grafo S-A-B-C-G con y sin reapertura; genético corrido con `evolucionar` del simulador (500 generaciones); números recalculados. YAML leído con un parser: ningún campo cortado.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Estado, acción, costo, objetivo, espacio de estados | cs188-estados | §1.2 | ✅ | pasaje leído |
| 2 | 4^360 tiene 217 cifras; años ~200 cifras | cálculo | — | ✅ | 217 y 201 |
| 3 | f = g + h; h = 0 es costo uniforme | hart-1968, cs188 | ec. 2, §1.4.5 | ✅ | leídos |
| 4 | Dijkstra: 18 min, 7 cerrados; ×3 cambia el camino | simulador | — | ✅ | ×3: Oeste, Sur, Mercado, Colinas, 25 min |
| 5 | h inventada nunca se pasa | cálculo | — | ✅ | admisible **y consistente** con ×1, ×3 y ×5 |
| 6 | f de Centro 15, Puerto y Sur 18, Mercado 15, Colinas 18 | cálculo | — | ✅ | — |
| 7 | El original desempata a favor del objetivo | hart-1968 | §II, paso 2 | ✅ | leído |
| 8 | "A* cierra 4 barrios" | cálculo | — | ⚠️ | Ver H2 |
| 9 | Admisible: óptimo reabriendo; consistente: sin reabrir | hart-1968 | teorema 1, lema 2, paso 4 | ✅ | leído. La corrección de 1972 toca los teoremas 2 y 3 (eficiencia óptima), que el tema no usa |
| 10 | Búsqueda en grafo sin reabrir falla con solo admisible | cs188 | §1.4, graph search | ✅ | leído; con h(A)=4 da 6, reabriendo 5 |
| 11 | Sobreestimar quita la garantía | hart-1968 | teorema 1 (contrario), §IV | ✅ | ejemplo: entrega 5, había 4 |
| 12 | Minimax y corte por profundidad | cs188-minimax | §3.2.2 | ✅ | leído |
| 13 | Escalada, óptimo local, reinicios, explorar/explotar | luke | §2.1, §2.2 | ✅ | leído |
| 14 | Recocido e^(Δ/t); 82, 14 y 2 % | luke | §2.4 | ✅ | leído y recalculado |
| 15 | Torneo, cruza de un punto, mutación necesaria, elitismo, convergencia prematura | luke | §3.2, §3.3.1 | ✅ | leído |
| 16 | 0,4 bits y 67 % | cálculo | — | ✅ | 0,98^20 = 0,668 |
| 17 | No garantiza el óptimo | luke | §2.2, §3 | ✅ | nada en tema ni práctica sugiere lo contrario |
| 18 | Metaheurísticas: calificar sí, construir no | luke | §0.1 | ✅ | leído |
| 19 | Probar un solver antes que un genético | criterio | — | ✅ | está rotulado como criterio |
| 20 | Sistema experto, encadenamiento, explicación | mit-reglas | transcripción | ✅ | fragmentos leídos |
| 21 | SimGrafo y SimAprendizaje `genetico`: consignas y números | código | — | ✅ | 14 → 20 en gen. 16; mutación 0: 16 y 4 posiciones sin ningún 1; 50 %: promedio ~10,5 |
| 22 | "Dijkstra o A* dan el óptimo" | — | — | ⚠️ | Ver H4 |

**Ejercicios, `ordenar`, `emparejar` y trivia:** resueltos antes de mirar. e-f 21; e-recocido 22,3 %; errores comunes 51,3 y 5 correctos; `ordenar` sin ningún intercambio vecino válido; `emparejar` sin segunda pareja defendible. Trivia: solo H3.

**Estado del tema: OBSERVADO** (5 abiertos).

## Hallazgos abiertos

**H1 (medio): falta cuándo termina A\*.** El tema nunca dice que A* termina cuando **elige** el objetivo, no cuando lo descubre (Hart, pasos 2 y 3). El problema `p-a-estrella-a-mano` pide hacerlo a mano: quien corte al generar G obtiene 6 aun reabriendo, y concluye lo contrario de la lección.
- Actual: `**A\*** ordena los estados abiertos por<Cita f="hart-1968" loc="§II, ec. 2" />:`
- Nuevo: `**A\*** saca siempre el estado abierto de menor $f$ y termina recién cuando **saca** el objetivo, no cuando lo descubre<Cita f="hart-1968" loc="§II, pasos 2 y 3" />. Ordena por<Cita f="hart-1968" loc="§II, ec. 2" />:`

**H2 (menor): "4 barrios" depende del desempate.** Con f = 18 quedan abiertos Puerto, Sur y Colinas. A favor del objetivo: 4; con otro desempate: 5 o 6. El tema cita el desempate del artículo pero no avisa que la cuenta depende de él.
- Actual: `que empata con Puerto y Sur; el artículo original desempata a favor del objetivo<Cita f="hart-1968" loc="§II, paso 2" />. A* cierra 4 barrios donde Dijkstra cerraba 7, y da el mismo camino.`
- Nuevo: `que empata con Puerto y Sur; usamos el desempate del artículo original, a favor del objetivo<Cita f="hart-1968" loc="§II, paso 2" />. Así A* cierra 4 barrios donde Dijkstra cerraba 7 (con otro desempate podrían ser 5 o 6), y da el mismo camino.`

**H3 (menor): distractor de `q-admisible`.** "La cantidad de semáforos" sin unidad puede no pasarse nunca (distancia en metros). Actual: `"La cantidad de semáforos"`. Nuevo: `"La línea recta más 1 km por cada semáforo"` (puede sobreestimar, sin discusión).

**H4 (menor): frase sin condición.**
- Actual: `para un camino mínimo, Dijkstra o A* dan el óptimo y el genético no pinta nada.`
- Nuevo: `para un camino mínimo con costos positivos, Dijkstra (o A* con una heurística como las de la tabla) da el óptimo y el genético no pinta nada.`

**H5 (menor): largo.** Cuerpo ≈1.480 palabras sin código ni etiquetas (≈1.700 con todo), `<Formal>` ≈910 contra 250-700 de `GUIA-ESTILO.md`; H1 y H2 suman unas 35. Recortes que no dejan ningún ejercicio sin respuesta (≈85 palabras):
- Borrar entero: `Un cruce a mano, con aptitud igual a la cantidad de unos: […] la cruza combina, la selección filtra.`
- Borrar en `<Profundizar>`: `Una forma usual de inventar heurísticas admisibles es **relajar** el problema: […]<Cita f="cs188-informada" loc="§1.4.1" />.` (`cs188-informada` sigue usada).

**Nota para el director:** el prerrequisito `informatica/complejidad-algoritmica` no está en esta rama (ya lo anotó el autor).
