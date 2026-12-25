# FUENTES — Proyectos de matemática y física

- Escritor: v2-proyectos-matematica · Fecha: 2026-12-25
- El código publicado se extrajo del YAML a una carpeta vacía y se corrió en Linux (Python 3.12.3, Node 25.9.0), sin bibliotecas. Nada se probó en Windows.
- Las horas son estimación propia, sin cronometrar con un lector.

## gravedad-con-un-hilo

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | T = 2π√(L/g), ángulo chico; g cambia con latitud y altura | s-colgar, s-tuyos | openstax | §15.4 y §13.2 | WebFetch |
| 2 | T ≅ T0 (1 + θ²/16) | s-angulo, s-grande | mit | ap. 24A, ec. 24.C.59 | PDF con pdftotext |
| 3 | Evaluación tipo A, propagación, Student, ajuste por cuadrados mínimos | s-puntos, s-recta | gum | §4.2, §5.1.2, G.3, H.3 | PDF: índice y arranque de las secciones |
| 4 | Propagación de productos y potencias | s-resultado | nist | Simplified forms | WebFetch |
| 5 | γ = γe (1 + k sen²φ)/√(1 − e² sen²φ) y sus constantes | s-angulo, s-tuyos | grs80 | Gravity Formula 1980 | PDF con pdftotext |

- Cuentas propias: masa del hilo (masa del hilo / 6 M), radio de la tuerca, corrección por altura (3,086e-6 por metro, derivada del inverso del cuadrado; no salió de una fuente).
- Nadie hizo el experimento: los datos de ejemplo son simulados. La cobertura del intervalo (95 %; 88 % con el doble de error de largo) sale de 4000 experimentos simulados por caso.

## rutas-de-tu-barrio

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Crédito, ODbL y compartir igual los datos derivados | s-mapa, s-svg | osm-licencia | página | WebFetch, cita literal |
| 2 | El botón «Exportar» entrega XML; si falla, área más chica | s-mapa | osm-exportar | Export tab | WebFetch |
| 3 | La interfaz de edición no es para leer datos | s-mapa | osm-api | política | WebFetch, cita literal |
| 4 | node, way, nd ref, tag | s-inventado a s-grafo | osm-xml | Basics y ejemplo | WebFetch |
| 5 | Dijkstra y Bellman-Ford | s-dijkstra, s-comprobar | ocw | pp. 1-4 | la misma cita del tema publicado de grafos; no la reabrí |
| 6 | Heurística admisible; en búsqueda en grafo no alcanza sola | s-astar | cs188 | §1.4.3 y §1.4.4 | WebFetch |
| 7 | Vecino más cercano y 2-opt | s-exacta, s-heuristica | mit | lec. 17 | PDF con pdftotext |
| 8 | Definición de centralidad de intermediación | s-central | networkx | betweenness_centrality | WebFetch |

- La consistencia de la recta (desigualdad del triángulo) es argumento propio; la fuente 6 no la define.
- Brandes (2001) no se usó: el repositorio de la universidad respondió 403.
- Probado solo con el mapa inventado, grafos al azar (contra Floyd-Warshall y fuerza bruta) y una grilla de 2025 nodos. No se probó con una exportación real de OpenStreetMap, ni con osmnx o networkx.
