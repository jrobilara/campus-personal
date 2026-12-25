# FUENTES — Inteligencia artificial, temas 4 a 6
- Escritor: ia-b · Fecha: 2026-12-24

## busqueda-y-geneticos
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Estado, acción, costo, objetivo, espacio de estados | Intuición | cs188-estados | §1.2 | Leí la página (resumen de WebFetch). |
| 2 | f = g + h; h = 0 es costo uniforme | Formal; t-f-de-a-estrella, q-h-cero, e-f-a-estrella | hart-1968 (ec. 2), cs188-informada (§1.4.5) | | Leí PDF (pp. 101-104) y página. |
| 3 | Admisible con reapertura ⇒ óptimo; consistente ⇒ no hace falta reabrir | Formal, tabla; t-admisible, t-consistente, q-reabrir, e-sobreestima | hart-1968 | teorema 1, lema 2, algoritmo §II | Leí las páginas escaneadas. |
| 4 | Búsqueda en grafo sin reabrir falla con solo admisible | Formal | cs188-informada | graph search | Leí la página; el grafo S-A-B-C-G es el de ese ejemplo y lo corrí. |
| 5 | Desempate a favor del objetivo | Formal | hart-1968 | §II, paso 2 | Leído. |
| 6 | Minimax y corte en profundidad | Formal | cs188-minimax | §3.2 | Resumen de WebFetch. |
| 7 | Escalada, óptimo local; recocido e^(Δ/t); explorar/explotar | Formal; tarjetas, e-recocido | luke | §2.1, §2.2, §2.4 | Leí el PDF. |
| 8 | Cruza, mutación necesaria, elitismo, convergencia prematura | Formal; t-mutacion, t-elitismo | luke | §3.2, §3.3.1 | Leí el PDF. |
| 9 | Metaheurísticas: sirven cuando sabés calificar pero no construir | Formal | luke | §0.1 | Leí el PDF. |
| 10 | Hechos, reglas, encadenamiento adelante y atrás, explicación | Formal; t-encadenamiento | mit-reglas | transcripción clase 3 | Leí la transcripción en PDF. |
| 11 | Heurística por relajación | Profundizar | cs188-informada | §1.4.1 | Resumen y texto de la página. |

### Números (scripts en Python 3.12 y el propio código del simulador con Node 24.22)
- 4^360: 217 cifras; a 1e9/s, ~10^200 años. 12 personas, 30 días, 4 estados: ilustrativo.
- Dijkstra oeste→colinas: 18 min, 7 cerrados; con tráfico ×3 cambia a Oeste-Sur-Mercado-Colinas (25 min).
- A* con la h inventada (línea recta del dibujo × factor, redondeada abajo; admisible y consistente): 4 cerrados.
- Genético por defecto (semilla 42): generación 0 mejor 14; 20 unos en la generación 16; mutación 0: 16; mutación 0,5: promedio ~10-11.
- Recocido Δ=−2: t=10 → 0,819; t=1 → 0,135; t=0,5 → 0,018. 0,98^20 = 0,668.
- "Probar un solver antes que un genético" está marcado en el texto como criterio propio, sin fuente.
- No abrí Russell y Norvig ni Mitchell: no se citan.

## redes-neuronales
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | XOR no es separable; capa oculta lo resuelve | Intuición, Profundizar; t-xor, q-xor | gf-mlp | §6.1 | Leí el texto web. La demostración por desigualdades es propia. |
| 2 | Nombre por inspiración; no busca modelar el cerebro | Ojo | gf-mlp | intro cap. 6 | Leído. |
| 3 | Neurona, activaciones; sin no linealidad queda lineal | Formal; t-neurona, t-sin-activacion | gf-mlp | §6.1, §6.3 | Leído. |
| 4 | Retropropagación calcula el gradiente; no es el descenso | Formal; t-backprop-vs-descenso, q-backprop | gf-mlp §6.5; rumelhart-1986 ecs. 4-6 | | Leí ambos (PDF pp. 533-534). |
| 5 | Minilotes; romper simetría | Formal; t-pesos-iguales | gf-opt | §8.1.3, §8.4 | Leído. |
| 6 | Saturación y gradientes que se apagan | Formal; t-saturacion | gf-mlp §6.3.2; gf-opt §8.2.5 | | Leído. §8.2.5 habla sobre todo de redes recurrentes; por eso "una de las causas". |
| 7 | Parada temprana, dropout | Formal; t-parada-temprana | gf-reg | §7.8, §7.12 | Leído. |
| 8 | Filtro compartido | Formal; q-filtro | gf-conv | §9.2 | Leído. |
| 9 | Aproximación universal y lo que no promete | Formal; t-universal, q-universal | gf-mlp | §6.4.1 | Leído literal. |

### Números
- Paso de dos pesos y diferencias finitas: corrido en Python 3.12 (el bloque del tema imprime 0.75 y 0.5). Pérdida 0,25 → 0,176.
- Pesos XOR a mano: corridos con `adelante` del simulador.
- Simulador (semilla 42, tasa 2): 4 neuronas, 100 épocas 3/4 (ECM 0,249), 500 → 4/4; 1 neurona queda en 3/4 (ECM 0,167 a 10 000 épocas).
