# Verificación F4: Data warehouse, NoSQL y el resto del zoológico

- **Tema:** `analisis-datos/warehouse-y-nosql` (commits d8354f7 y 5f2b517)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor; Claude Sonnet 5.6)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Descargué todas las fuentes del frontmatter. Leí enteras la nota 17 de CS186 y las cuatro páginas de Kimball; del resto busqué los pasajes en el texto original. Corrí los bloques SQL en orden en SQLite 3.45.1 desde una base vacía, los dos problemas de la estrella y dos cargas que el tema no prueba.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | OLTP y OLAP, tabla de Kleppmann, ETL, escalado | cs186-nosql | nota 17 | ✅ | leída entera; el libro de Kleppmann no |
| 2 | Clave-valor, documento, columna ancha | cs186-nosql | Data Models | ✅ | leída |
| 3 | Grafo: nodos y relaciones | neo4j | introducción | ✅ | fragmento buscado |
| 4 | Columna "Cuesta" | ninguna | — | ⚠️ | ver H1 |
| 5 | BASE; mezcla con ACID | cambridge-nosql | clase 12 | ✅ | pasaje leído |
| 6 | Grano, estrella, aditivas, tipo 2 | kimball | páginas | ✅ | leídas enteras |
| 7 | ETL y ELT; lake, esquema al leer, pantano | ms-etl, ms-lake | — | ✅ | pasajes leídos |
| 8 | Columnas leen menos; imitarlas en filas no alcanza | abadi | resumen | ✅ | pasaje leído |
| 9 | Reconstruir filas cuesta más | abadi | — | ⚠️ | ver H5 |
| 10 | KDD y minería; valer en datos nuevos | fayyad | pp. 41-42 | ✅ | pasaje leído |
| 11 | Embeber o referenciar; validación; 16 MiB | mongo | — | ✅ | pasajes buscados |
| 12 | Leer no bloquea a quien escribe | pg-mvcc | §13.1 | ✅ | pasaje leído |
| 13 | Sumas 9000, 40000, 4000; 48000, 4500, 5000; 42,5 y 28,3 %; 57 500 y 110 000 | propio | — | ✅ | ejecutado |
| 14 | El UNIQUE impide duplicar al recargar | propio | — | ⚠️ | cierto en el ejemplo simple; ver H3 |
| 15 | SimTablaSQL: 4650, 4050, 6400, 15100, promedios, 1258,33 | — | — | ✅ | calculado sobre el preset; no visto en pantalla |
| 16 | Ejercicios, trivia, emparejar | — | — | ✅ | 15 % y 270; ningún par de tipos de base con dos respuestas entre las opciones ofrecidas; ver H7 |
| 17 | `ordenar` | — | — | ⚠️ | ningún par de vecinos admite el intercambio; ver H6 |
| 18 | Coherencia con CAP (Resiliencia) y con sql-analitico | — | — | ✅ | fragmentos buscados; no vi contradicciones |
| 19 | Materias 3641 y 3670 | `v1/investigacion/unlam-planes.md` | §1.3 | ✅ | programas leídos; respaldan NoSQL, BASE, KDD, warehousing y minería |
| 20 | YAML sin campos cortados; `$` pareados | — | — | ✅ | script |

**Estado del tema: OBSERVADO** (7 abiertos: 0 graves, 3 medios, 4 menores).

## Hallazgos abiertos

**H1 (medio): no dice que "Cuesta" es criterio propio.** `tema.mdx`, debajo de la tabla. "Es una guía" no avisa que las fuentes no lo respaldan (FUENTES sí lo dice).
- Actual: `La columna "cuesta" es una guía y cambia según el producto.`
- Nuevo: `La columna "Cuesta" es criterio nuestro (salvo el dato de repartir una base relacional, que está citado): tomala como guía, cambia según el producto.`

**H2 (medio): `p-modelar-documentos` no dice cómo corregirse.** `practica.yaml`. Agregar al final del `enunciado`:
- Actual: `...después cambiá una consulta y mirá qué parte del diseño deja de convenir.`
- Nuevo: `...después cambiá una consulta y mirá qué parte del diseño deja de convenir. Para corregirte: cada consulta frecuente se responde leyendo pocos documentos; ningún arreglo embebido crece sin límite; lo que está copiado en dos lugares lo podés nombrar y decir quién lo actualiza; y lo que existe por sí solo tiene su propia colección.`

**H3 (medio): tras el tipo 2, el UNIQUE deja pasar una recarga duplicada.** La restricción es sobre `(ticket, producto_key)`. Si al recargar una venta vieja se busca la fila actual de la yerba (key 3), entra: probado, el total pasa de 57 500 a 65 500. Además se le cambia la categoría a marzo.
- Actual (`tema.mdx`): `El \`UNIQUE\` sirve para algo concreto: si la carga de la noche corre dos veces, la segunda falla en vez de duplicar las ventas.`
- Nuevo: `El \`UNIQUE\` sirve para algo concreto: si la carga de la noche corre dos veces, la segunda falla en vez de duplicar las ventas. Vale mientras cada recarga encuentre la misma \`producto_key\`: cuando un producto tenga varias versiones (más abajo), la carga debe buscar la vigente en la fecha de la venta, no la actual.`

**H4 (menor): `p-cambio-categoria` no avisa que falta la fecha de mayo.** Con `foreign_keys` prendidas, la venta falla con `FOREIGN KEY constraint failed`.
- Actual: `cargá una venta de mayo y compará`
- Nuevo: `cargá una venta de mayo (antes, su fila en dim_fecha) y compará`

**H5 (menor): la cita de Abadi no respalda el costo de reconstruir filas** en la ubicación declarada ("resumen e introducción"). El artículo trata la reconstrucción de tuplas en la sección 6 y alrededores, no como costo general frente a un motor por filas.
- Actual (frontmatter): `ubicacion: "resumen e introducción"`
- Nuevo: `ubicacion: "resumen, introducción y §6.2 y §6.3 (reconstrucción de tuplas)"`, y en el texto `A cambio, reconstruir filas enteras cuesta más.` → `A cambio, hay que rearmar cada fila a partir de sus columnas.`

**H6 (menor): `e-orden-estrella` delata un enlace.**
- Actual: `Definir dimensiones y medidas compatibles con esa definición, y crear sus tablas.`
- Nuevo: `Definir dimensiones y medidas, y crear sus tablas.`

**H7 (menor): `q-grano-mezclado` solo infla si el ticket tiene más de un renglón.**
- Actual: `Cada renglón de un ticket guarda también el total del ticket.`
- Nuevo: `Cada renglón de un ticket de varios productos guarda también el total del ticket.`

**No comprobado:** los libros de Kimball y Ross y de Kleppmann; el simulador en el navegador; que no haya frases copiadas (sin comparación sistemática).

## Cierre de ronda 2 (2026-12-25, `git diff 22d932d..5ed7700`)

Corrí los tres bloques SQL en orden desde una base vacía y probé ventas del 30/04 y del 01/05 (día del cambio). Intercambié cada par del `ordenar` y leí Abadi §5.2 en el PDF.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 "Cuesta" | CERRADO (5ed7700) | dice que es criterio propio |
| H2 criterio de corrección | CERRADO (5ed7700) | cuatro condiciones en el enunciado |
| H3 recarga tras tipo 2 | CERRADO (5ed7700) | versión actual: 65 500; vigente en la fecha: `UNIQUE constraint failed` y 57 500. El 30/04 toma la clave 1 y el 01/05 la 3; recargarlas falla. Queda H8 |
| H4 fecha de mayo | CERRADO (5ed7700) | enunciado |
| H5 Abadi | CERRADO (5ed7700) | el autor tiene razón: §5.2 dice que un motor por columnas debe rearmar las filas ("tuple construction") y que es una operación muy común. Respalda mejor que las §6.2 y §6.3 que propuse |
| H6, H7 | CERRADOS (5ed7700) | sin "esa definición"; "varios productos" |

**H8 (menor): el comentario dice que marzo pasa a Desayuno y no es así.** Tras la carga mala la venta A1 queda dos veces: la original sigue en Almacén y la copia entra como Desayuno. En la ronda 1 escribí lo mismo en H3, y estaba mal.
- Actual: `SELECT sum(venta) FROM fact_venta;   -- 65500, y marzo pasa a Desayuno`
- Nuevo: `SELECT sum(venta) FROM fact_venta;   -- 65500: la venta queda dos veces, la copia como Desayuno`

Estado del tema: OBSERVADO · 1 abierto (menor)

## Cierre final (2026-12-25, director)
Los menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
