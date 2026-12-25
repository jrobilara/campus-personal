# FUENTES — Proyectos de matemática y física

- Escritor: v2-proyectos-matematica · Fecha: 2026-12-25
- El código publicado se extrajo del YAML a una carpeta vacía y se corrió en Linux (Python 3.12.3, Node 25.9.0), sin bibliotecas. Nada se probó en Windows.
- Las horas son estimación propia, sin cronometrar con un lector.

## gravedad-con-un-hilo

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | T = 2π√(L/g), ángulo chico; g cambia con latitud y altura | s-colgar, s-tuyos | openstax | §15.4 y §13.2 | WebFetch |
| 2 | T ≅ T0 (1 + θ²/16) | s-angulo, s-grande | mit | ap. 24A, ec. 24.C.59 | PDF con pdftotext |
| 3 | Evaluación tipo A, propagación, Student | s-puntos | gum | §4.2, §5.1.2, G.3 | PDF: índice y arranque de las secciones |
| 6 | Ajuste de recta con pesos 1/δy² e incertidumbre de la pendiente | s-recta | ubc | Weighted fit, non-zero intercept | PDF con pdftotext |
| 4 | Propagación de productos y potencias | s-resultado | nist | Simplified forms | WebFetch |
| 5 | γ = γe (1 + k sen²φ)/√(1 − e² sen²φ) y sus constantes | s-angulo, s-tuyos | grs80 | Gravity Formula 1980 | PDF con pdftotext |

- Cuentas propias: masa del hilo (masa del hilo / 6 M), radio de la tuerca, corrección por altura (3,086e-6 por metro, derivada del inverso del cuadrado; no salió de una fuente).
- Nadie hizo el experimento: los datos de ejemplo son simulados. La cobertura del intervalo no se publica.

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
- Probado con el mapa inventado, grafos al azar (contra Floyd-Warshall y fuerza bruta), una grilla de 2025 nodos y, tras la verificación, el recorte real de La Plata que bajó el verificador. No se probó con osmnx ni networkx.

## motor-de-fisica

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Störmer-Verlet es simpléctico y conserva bien la energía; RATTLE y SHAKE | s-integrador, s-varas, s-paso | cotter | Störmer-Verlet y §2.2 | PDF con pdftotext |
| 2 | Cantidad de movimiento en todo choque; energía cinética solo en el elástico | s-choques, s-choques-prueba | openstax-choques | §9.4 | WebFetch |
| 3 | Período del péndulo y del resorte | s-exactos, s-pendulo | openstax-oscilar | §15.4 (el resorte, §15.1, como lo cita el tema publicado de mecánica) | WebFetch §15.4 |
| 4 | Dos masas y tres resortes: ω² = k/m y 3k/m | s-modos | modos | §3.1 | PDF con pdftotext |
| 5 | Frecuencia de los cuadros según la pantalla; marca de tiempo | s-jugar | mdn | requestAnimationFrame | WebFetch |

- unige.ch (Hairer, Lubich y Wanner sobre Störmer-Verlet) respondió 403 y farside.ph.utexas.edu falló el certificado: se usaron Cotter y Reich, y Caltech.
- Las medias aritmético-geométricas del período exacto son matemática estándar; se comprobaron contra la simulación (10° y 90°).
- La pantalla se probó en el navegador integrado de la herramienta con los guiones unidos en un solo HTML (ese visor no carga archivos vecinos) y, por separado, en Node con un lienzo simulado. No se probó con doble clic en un navegador común ni en pantalla táctil.
- El nivel lo ganan a la primera 12 de 533 combinaciones de ángulo y fuerza.
- La corrección de rapidez al separar de algo fijo es cuenta propia (energía potencial mgΔy); se comprueba con `rebotes.js`.
