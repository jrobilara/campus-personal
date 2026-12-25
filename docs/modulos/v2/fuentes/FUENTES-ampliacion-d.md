# FUENTES — Ampliación de v1 (escritor d)
- Fecha: 2026-12-25 · Temas: analisis-datos/series-de-tiempo (5), modelo-relacional (6) y warehouse-y-nosql (7)

## series-de-tiempo
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Tendencia, estación de período fijo, ciclo sin frecuencia fija. | Intuición, tarjeta, emparejar | fpp3 | §2.3 | Página descargada y leída. |
| 2 | Aditiva o multiplicativa según si la oscilación crece con el nivel. | Formal | fpp3 | §3.2 | Leída. |
| 3 | Media móvil 2×4, pasos de la descomposición, índices a suma 0 (o m), puntas sin tendencia, limitaciones. | Formal, ejercicios, trivia | fpp3 | §3.3, §3.4 | Leída. |
| 4 | Fórmula de r_k; tendencia y estación en la ACF. | Formal, tarjeta | fpp3 | §2.8 | Leída. |
| 5 | Ingenuo e ingenuo estacional. | Formal, trivia | fpp3 | §5.2 | Leída. |
| 6 | Entrenar y probar; origen móvil. | Formal, opción múltiple | fpp3 | §5.8, §5.10 | Leída. |
| 7 | MAE; MAPE indefinido o extremo, y penaliza más el error negativo. | Formal | fpp3 | §5.8 | Leída. |
| 8 | SES: alfa, pronóstico plano, sin tendencia ni estación. | Formal | fpp3, nist-ses | §8.1; NIST §6.4.3.1 | Leídas. NIST escribe la recursión con y(t−1) y menciona la forma con y(t). |
| 9 | Deflactar con índice de precios. | Formal | fpp3 | §3.1 | Leída. |
| 10 | Regresión espuria; diferenciar. | Formal | fpp3 | §7.3, §9.1 | Leída. |

Números: Python 3.12, stdlib. Inventados: todas las ventas, el índice de precios y los generadores. La comparación de 200 semillas favorece por construcción al método con crecimiento, y el tema lo dice. Los valores de los simuladores salen de correr `datasets.ts` y `series.ts` con Node 24 (semilla 42).

## modelo-relacional
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Anomalías, redundancia y bloqueo, DF, 1FN, 2FN, 3FN, BCNF, ACID. | Intuición, Formal, práctica | cambridge | diapositivas de las clases 4, 5 y 6 | PDF descargado y leído. |
| 2 | Entidad-relación, superclave, clave candidata, BCNF, sin pérdida, preservación de dependencias. | Formal, BCNF | cs186-diseno | nota 13 | Leída. |
| 3 | Relaciones como conjuntos; selección, proyección, junta. | Formal, emparejar | cs186-algebra | nota 6 | Leída. |
| 4 | Árbol balanceado con muchas entradas por nodo. | Intuición | cs186-arboles | nota 4 | Leída la parte de propiedades. |
| 5 | PK crea B-tree único; foránea no indexa la columna que referencia. | Formal, trivia | pg-restricciones | §5.5.4, §5.5.5 | Leída. |
| 6 | NULL y IS NULL; vista sin filas; CREATE PROCEDURE. | Formal, trivia | pg-comparacion, pg-vista, pg-procedimiento | §9.2; Description | Leídas. |
| 7 | Niveles, anomalías, default, reintento. | Formal, práctica | pg-aislamiento | §13.2 | Leída. El ejemplo de la guardia es propio; no se corrió en PostgreSQL (no está instalado). |
| 8 | Seq/Index Scan; índice multicolumna; costo de mantener índices. | Formal | pg-explain, pg-indices | §14.1, §11.1, §11.3 | Leídas. |
| 9 | Foráneas apagadas; NULL en PK; ABORT deja la transacción abierta; un escritor, serializable; SCAN y SEARCH. | Formal, práctica | sqlite-fk, sqlite-tabla, sqlite-conflicto, sqlite-aislamiento, sqlite-plan | ver frontmatter | Leídas y probadas en 3.45.1. |

Todo el SQL corrió en sqlite3 3.45.1. Inventados: clientes, pedidos, precios, vendedores y técnicos. La 1FN que muestra la tabla es hipotética. No usé Silberschatz (no lo abrí como libro) ni Codd 1970 (no hizo falta citarlo).

## warehouse-y-nosql
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | OLTP contra OLAP (tabla de Kleppmann), ETL hacia otra base, clave-valor, documento, columna ancha, escalado. | Intuición, Formal | cs186-nosql | nota 17 | Leída. |
| 2 | BASE, mezcla con ACID. | Formal, trivia | cambridge-nosql | clase 12 | PDF leído. |
| 3 | Estrella, grano, aditivas/semi/no aditivas, tipo 2. | Formal, práctica | kimball-* | páginas de técnicas | Leídas. No abrí el libro de Kimball y Ross. |
| 4 | ETL y ELT; lake, esquema al leer, pantano sin catálogo. | Formal | ms-etl, ms-lake | páginas | Leídas. |
| 5 | Columnas leen menos; imitarlas en filas no alcanza. | Formal | abadi | resumen, introducción y §5.2 | PDF. |
| 6 | KDD de nueve pasos; minería como paso. | Profundizar | fayyad | pp. 39-43 | PDF. |
| 7 | Embeber o referenciar, validación; tope de 16 MiB. | Formal | mongo-modelado, mongo-documento | páginas, 2026-12-25 | Leídas. |
| 8 | Grafo: nodos y relaciones. | Formal | neo4j | página de introducción | Leída. |
| 9 | Lectores no bloquean escritores. | Intuición | pg-mvcc | §13.1 | Leída. |

SQL corrido en sqlite3 3.45.1; datos inventados. La columna "Cuesta" de la tabla NoSQL es criterio propio, no de una fuente. InfoQ respondió 202 y ACM Queue 403 (artículo sobre BASE): no insistí y usé las diapositivas de Cambridge.

## Pedidos al director
- Los prerrequisitos están como dice el plan. `warehouse-y-nosql` menciona en texto el tema de Resiliencia (área Arquitecturas) sin enlace.

## Control de los `ordenar` (cada par de vecinos intercambiado)
- `e-orden-descomposicion`: 1↔2 no se puede restar una tendencia que no existe; 2↔3 no hay diferencias que promediar; 3↔4 no hay promedios que correr; 4↔5 el resto usa los índices ya ajustados.
- `e-orden-descomponer`: 1↔2 la clave sale de las dependencias; 2↔3 las violaciones se miden contra la clave; 3↔4 no se sabe qué tablas crear; 4↔5 no hay JOIN que restar; 5↔6 sin la planilla no hay contra qué comparar.
- `e-orden-estrella`: 1↔2 el grano es de un proceso; 2↔3 las columnas dependen del grano; 3↔4 no hay tablas que cargar; 4↔5 los hechos necesitan las claves de las dimensiones.
