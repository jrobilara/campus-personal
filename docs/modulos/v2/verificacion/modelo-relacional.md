# Verificación F4: Modelo relacional: normalizar, claves y transacciones

- **Tema:** `analisis-datos/modelo-relacional` (commit b988468)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor; Claude Sonnet 5.6)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Descargué las diapositivas de Cambridge (leídas clases 4, 5 y el comienzo de la 6), las notas CS186, las páginas de PostgreSQL 18 y de SQLite, y busqué los pasajes en el texto original. Extraje los bloques SQL del `tema.mdx` y los corrí en orden en SQLite 3.45.1 desde una base vacía; corrí también los tres problemas, el caso BCNF y los planes de ejecución. PostgreSQL no está instalado: nada se ejecutó allí.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Anomalías, redundancia, DF, 1FN, 2FN, 3FN, BCNF, ACID | cambridge | clases 4 y 5 | ✅ | pasaje leído; 2FN y 3FN coinciden con la diapositiva |
| 2 | Superclave, candidata, sin pérdida, preservación de dependencias | cs186-diseno | nota 13 | ✅ | pasajes leídos |
| 3 | Conjuntos; selección y proyección | cs186-algebra | nota 6 | ✅ | pasaje leído |
| 4 | Árbol balanceado con muchas entradas por nodo | cs186-arboles | nota 4 | ✅ | fragmento buscado; el "10" sale por cuenta propia |
| 5 | Foránea, índice de la PK, foránea sin índice | pg-restricciones | §5.5.4, §5.5.5 | ✅ | fragmento buscado; ver H5 |
| 6 | NULL; vista sin filas; CREATE PROCEDURE | pg | §9.2; Description | ✅ | fragmento buscado |
| 7 | Niveles, tabla de anomalías, nivel de fábrica, reintento | pg-aislamiento | §13.2 | ✅ | pasaje leído (tabla, 13.2.1 a 13.2.3) |
| 8 | Guardia: write skew, pasa en repeatable read, serializable cancela | propio + pg | §13.2.3 | ⚠️ | es el fenómeno que dice ser; no ejecutado; ver H2 |
| 9 | SQLite serializable, un escritor | sqlite-aislamiento | — | ✅ | pasaje leído |
| 10 | Foráneas apagadas; NULL en PK; ABORT | sqlite | §2 y otras | ✅ | fragmento buscado |
| 11 | SCAN y SEARCH; EXPLAIN de PostgreSQL | sqlite-plan, pg-explain | §1.1, §14.1 | ✅ | planes reproducidos; ver H4 y H6 |
| 12 | Índice multicolumna y costo | pg-indices | §11.1, §11.3 | ✅ | pasaje leído |
| 13 | SQL: (1, 2); dos restas vacías; 7 pares contra 4; cargar cliente sin pedido falla; Don Tito desaparece; yerba a 4300 | propio | — | ✅ | ejecutado; ver H7 |
| 14 | BCNF: claves, 3FN sí y BCNF no; entran dos vendedores | propio | — | ✅ | ejecutado |
| 15 | Ejercicios, trivia, emparejar | — | — | ✅ | 7 y 10 correctos; no encontré segunda respuesta defendible |
| 16 | `ordenar` | — | — | ⚠️ | ningún par de vecinos admite el intercambio; ver H1 y H3 |
| 17 | Problemas para casa | — | — | ✅ | corren en segundos; sobran 3 filas; el cambio se deshace como dice |
| 18 | Consignas de simulador (8 y 777; 12 filas) | — | — | ✅ | leído el código; no visto en pantalla |
| 19 | Materias 3636 y 3641 | `v1/investigacion/unlam-planes.md` | §1.3 | ✅ | los dos programas figuran leídos |
| 20 | YAML sin campos cortados; `$` pareados | — | — | ✅ | script |

**Estado del tema: OBSERVADO** (7 abiertos: 0 graves, 3 medios, 4 menores).

## Hallazgos abiertos

**H1 (medio): reemplazar "en producción" sin frenar escrituras ni respaldar pierde datos.** `practica.yaml`, `e-orden-descomponer`. Lo que se cargue en la planilla entre la copia y su retiro se pierde.
- Actual: `Tenés que reemplazar una planilla en producción por tablas normalizadas sin perder datos. Ordená los pasos.`
- Nuevo: `Tenés que reemplazar una planilla en uso por tablas normalizadas sin perder datos. Ya frenaste las escrituras y guardaste una copia de respaldo. Ordená los pasos que siguen.`

**H2 (medio): serializable solo cuida si las dos transacciones lo usan.** La garantía de §13.2.3 es entre transacciones serializables; con una sola en ese nivel la guardia puede quedar vacía.
- `tema.mdx`, actual: `serializable cancela una<Cita f="pg-aislamiento" loc="§13.2.3" />.`
- Nuevo: `si las dos corren en serializable, se cancela una<Cita f="pg-aislamiento" loc="§13.2.3" />. Con una sola en ese nivel no alcanza.`
- `practica.yaml`, `e-guardia-nivel`, actual: `¿Qué nivel garantiza que no queden cero?`
- Nuevo: `¿En qué nivel tienen que correr las dos para garantizar que no queden cero?`

**H3 (medio): la redacción del `ordenar` delata la cadena** ("de esas dependencias", "respecto de esa clave").
- Actual: `- Deducir de esas dependencias cuál es la clave candidata.` / `- Decidir cómo partir, mirando qué dependencias violan la 3FN respecto de esa clave.` / `- Restar el JOIN de las tablas nuevas y la planilla, en los dos sentidos.`
- Nuevo: `- Deducir cuál es la clave candidata.` / `- Elegir cómo partir, buscando violaciones de la 3FN.` / `- Comparar el JOIN con la planilla, en los dos sentidos.`

**H4 (menor): SQLite también aprovecha el índice filtrando solo por fecha.** Después de `ANALYZE`, 3.45.1 muestra `SEARCH ... USING INDEX (ANY(cliente_id) AND fecha=?)`.
- Actual: `otros motores pueden aprovecharlo igual en algunos casos`
- Nuevo: `en algunos casos el motor lo aprovecha igual (SQLite, por ejemplo, después de ANALYZE)`

**H5 (menor): "crea solo el de la clave primaria" se lee como "únicamente".** PostgreSQL también crea índice para `UNIQUE`.
- Actual: `PostgreSQL crea solo el de la clave primaria, no el de la columna que referencia en una foránea`
- Nuevo: `PostgreSQL crea por su cuenta los índices de la clave primaria y de UNIQUE, no el de la columna que referencia en una foránea`

**H6 (menor): la tabla de planes no dice qué se consulta.** Con `count(*)` la salida dice `COVERING INDEX`.
- Actual: `Sobre 200 000 pedidos inventados:`
- Nuevo: `Sumando el total de 200 000 pedidos inventados:`

**H7 (menor): "Volvé a crear" no dice que antes hay que borrar.** Corriendo los bloques en orden, el tercero falla con `UNIQUE constraint failed: cliente.cliente_id`.
- Actual: `Volvé a crear la tabla original antes de seguir.`
- Nuevo: `Antes de seguir, borrala (DROP TABLE planilla;) y volvé a crear la original.`

**No comprobado:** la guardia en PostgreSQL; los simuladores en el navegador; que no haya frases copiadas (sin comparación sistemática).

## Cierre de ronda 2 (2026-12-25, `git diff 22d932d..5ed7700`)

Re-corrí el SQL del tema en orden desde una base vacía (con el `DROP TABLE` nuevo), intercambié cada par del `ordenar` y releí en PostgreSQL 18 §13.2.3 y §13.4.1.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 reemplazo en uso | CERRADO (5ed7700) | enunciado y explicación coinciden; queda H8 en el tema |
| H2 serializable | CERRADO (5ed7700) | §13.4.1 pide serializable en las escrituras y lecturas que deban ser consistentes; el reintento entero coincide con §13.2.3; al releer hay un solo técnico. No ejecutado en PostgreSQL |
| H3 `ordenar` | CERRADO (5ed7700) | sin referencias al paso anterior; ningún par admite intercambio |
| H4 índice por fecha | CERRADO (5ed7700) | queda H9 por el lugar de la cita |
| H5, H6 | CERRADOS (5ed7700) | PK y UNIQUE; "Sumando el total" |
| H7 `DROP TABLE` | CERRADO (5ed7700) | los bloques corren; dos restas vacías |

**H8 (menor): el tema pone el respaldo antes de frenar y el ejercicio al revés.** Con el respaldo primero, lo escrito entre una cosa y la otra no queda en la copia.
- Actual: `antes de todo esto se hace un respaldo y se frenan las escrituras`
- Nuevo: `antes de todo esto se frenan las escrituras y se hace un respaldo`

**H9 (menor): la cita de PostgreSQL quedó después del ejemplo de SQLite.** §11.3 respalda la frase general, no lo de `ANALYZE` (eso lo comprobé ejecutando). Venía así de mi texto de la ronda 1.
- Actual: `en algunos casos el motor lo aprovecha igual (SQLite, por ejemplo, después de \`ANALYZE\`)<Cita f="pg-indices" loc="§11.3" />.`
- Nuevo: `en algunos casos el motor lo aprovecha igual<Cita f="pg-indices" loc="§11.3" /> (SQLite, por ejemplo, después de \`ANALYZE\`).`

Estado del tema: OBSERVADO · 2 abiertos (menores)

## Cierre final (2026-12-25, director)
Los menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
