# Verificación F4: Datos distribuidos: réplicas, particiones y consenso

- **Tema:** `arquitecturas/datos-distribuidos` (commit `2908814`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** PostgreSQL 17, Vogels, Cassandra, CS186, MongoDB y Azure bajados y buscados como texto; Raft, Dynamo, Sagas, Lamport y Gilbert-Lynch con pdftotext. `quorum.py` corrido tal cual y con (1,3) y (1,2); anillo propio; simulador con `sincrono.ts`. Respuestas a la vista. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué hice |
|---|---|---|---|---|
| 1 | Asíncrona por defecto, síncrona, `remote_apply`, commits que esperan | PostgreSQL §26.2.8 | ✅ | pasaje leído en el original |
| 2 | STONITH | PostgreSQL §26.3 | ✅ | pasaje leído |
| 3 | `R+W>N`, leer lo propio, monótonas, sesiones | Vogels | ✅ | pasaje leído; el tema lo acota mejor que la fuente ("strong consistency") |
| 4 | LWW, escritura a todas | Cassandra, Dynamo | ✅ | fragmento buscado |
| 5 | Reparación de lectura | Cassandra, Read repair | ⚠️ | pasaje leído; ver H2 |
| 6 | Relojes vectoriales, quórum flojo, anillo | Dynamo §4.2, §4.4, §4.6 | ✅ | fragmento buscado |
| 7 | Linealizable como una sola copia | Gilbert-Lynch §2 | ✅ | pasaje leído |
| 8 | Clave creciente | MongoDB | ✅ | pasaje leído |
| 9 | 2PC y bloqueo; bloqueos retenidos | CS186 n.16; PREPARE TRANSACTION | ✅ | pasaje leído |
| 10 | Saga sin aislamiento; outbox al menos una vez | Sagas §1; Azure | ✅ | pasaje leído |
| 11 | Raft: hipótesis, mayoría, elección, números de serie | Raft §2, §5, §8 | ⚠️ | pasaje leído; ver H3 |
| 12 | Orden parcial | Lamport | ✅ | fragmento buscado |
| 13 | Salida de `quorum.py`; 80 % y 17 % | ejecución | ✅ | idéntica; anillo 17-23 % según cómo se nombren los puntos |
| 14 | Problemas: quórum y anillo | ejecución | ✅ | se pueden seguir. Raft (`p-dd-raft-figura`): no lo dibujé; el enunciado alcanza y §5.4.2 lo cubre |
| 15 | Consigna del simulador | `sincrono.ts` | ✅ | caído: 32 errores, 3650 ms; asíncrono 160 ms, 39 pendientes (ver H4) |
| 16 | `ordenar` 2PC, trivia, numérico, verdadero-falso | — | ✅ | pares vecinos probados |
| 17 | `emparejar` | Lamport | ❌ | ver H1 |

**`R+W>N`, contraejemplos propios.** Escritura en curso (dos lecturas que retroceden), escritura fallida que queda en una réplica, réplica reemplazada y escrituras concurrentes: los cuatro quedan fuera de la promesa tal como está escrita. La tabla y las condiciones se sostienen. Coherente con `resiliencia-y-cap` y con `sincrono-vs-asincrono` (outbox); en `modelo-relacional` no encontré nada que se contradiga (búsqueda por palabras).

## Hallazgos abiertos

**H1 (medio): un reloj lógico de Lamport no dice qué pudo causar a qué.** Lamport: si a→b entonces C(a)<C(b), y la inversa no vale. Para detectar causalidad hacen falta relojes vectoriales.
- Actual: `{ izquierda: 'Saber qué evento pudo causar a otro sin mirar la hora', derecha: 'Reloj lógico' }`
- Nuevo: `{ izquierda: 'Numerar eventos para que un efecto nunca quede antes que su causa, sin mirar la hora', derecha: 'Reloj lógico' }`

**H2 (medio): "reparar" del modelo no es la de Cassandra.** Cassandra completa hasta el nivel de consistencia de la **lectura** ("until the CL is reached"), no hasta `W`. Con `R=1` hay una sola réplica y nada que comparar (deducción mía), así que la fila `W=3 R=1 reparar=sí: 0` sale solo del modelo.
- Actual: `"Reparar" es escribir la versión nueva en `W` réplicas antes de contestar la lectura; Cassandra lo hace para que dos lecturas de quórum no retrocedan<Cita f="cass-repair" />.`
- Nuevo: `En el programa, "reparar" es escribir la versión nueva en `W` réplicas antes de contestar la lectura. Cassandra hace algo parecido, pero completa hasta el nivel de la lectura, y así dos lecturas de quórum no retroceden<Cita f="cass-repair" />. Con `R=1` no tiene con qué comparar: la fila `W=3 R=1 reparar=sí` vale solo para el modelo.`

**H3 (menor): la lectura segura en Raft pide dos cosas** (§8).
- Actual: `Para leer sin datos viejos, el líder primero comprueba con una mayoría que sigue siéndolo.`
- Nuevo: `Para leer sin datos viejos, el líder necesita dos cosas: haber confirmado una entrada de su propio mandato (aunque sea vacía), para saber qué está confirmado, y comprobar con una mayoría que sigue siendo líder.`

**H4 (menor): el simulador da error donde PostgreSQL espera.**
- Actual: `con B caído hay errores y esperas largas.`
- Nuevo: `con B caído hay errores y esperas largas (PostgreSQL no daría error: el commit quedaría esperando).`

**H5 (menor): el desenlace regular contradice su camino** ("Se recupera casi todo").
- Actual: `No se perdió la información, a costa de tiempo sin servicio o de arreglo a mano.`
- Nuevo: `Se evitó o se reparó casi toda la pérdida, a costa de tiempo sin servicio o de arreglo a mano.`

Estado del tema: OBSERVADO · 5 abiertos

## Cierre de ronda 2
Revisado `8779472`. H1 a H5 cerrados. El párrafo de "reparar" separa bien lo que es del modelo (fila `W=3 R=1 reparar=sí` y cantidades); el par nuevo del `emparejar` tiene una sola pareja. `quorum.py` no cambió.

**H6 (menor, nuevo en lo agregado): los relojes vectoriales tampoco dicen qué causó qué.** La frase nueva niega que un número de Lamport diga "que haya causado al otro" y sigue "Para eso hacen falta relojes vectoriales". Un reloj vectorial dice si un suceso pasó antes (pudo influir) o si son concurrentes, no que lo causó (Dynamo §4.4 habla de orden causal entre versiones).
- Actual: `La inversa no vale: que un suceso tenga un número de Lamport menor no dice que haya causado al otro, ni permite saber si son concurrentes. Para eso hacen falta relojes vectoriales<Cita f="dynamo" loc="§4.4" />.`
- Nuevo: `La inversa no vale: que un suceso tenga un número de Lamport menor no dice que haya pasado antes en el orden causal; pueden ser concurrentes. Los relojes vectoriales sí distinguen las dos cosas: si uno pudo influir en el otro o si son concurrentes<Cita f="dynamo" loc="§4.4" />.`

Estado del tema: OBSERVADO · 1 abiertos

## Cierre final (2026-12-25, director)
H6: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
