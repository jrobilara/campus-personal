# Verificación F4: Lógica secuencial: circuitos con memoria

- **Tema:** `electronica/logica-secuencial`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (rondas 1 y 2)

**Método.** Bajé con `curl` el original de ibiblio cap. 10 y 11, MIT 6.004 c5s1 y c6s1 y el PDF de UF (pasado con `pdftotext`). Recalculé con Python los ejercicios, el contador módulo 6 y el fragmento de código (la salida coincide). Rehíce a mano las transiciones del semáforo. Props contra `props.ts` y `CONTRATO-V2.md` §9.6; el simulador es todavía un `EnConstruccion`, así que su comportamiento real queda sin verificar.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Secuencial depende de la historia | kuphaldt-contadores | Finite State Machines | ✅ | |
| 2 | Latch por nivel, flip-flop por flanco | kuphaldt-latch | Edge-triggered latches | ✅ | |
| 3 | SR con NOR: S=R=1 da 0 y 0, carrera | kuphaldt-latch | The S-R latch | ✅ | Ver H4 |
| 4 | D latch: «R es siempre lo contrario de S» | mit-secuencial | D latch | ⚠️ | MIT no lo arma desde un SR; la frase está en kuphaldt cap. 10. H5 |
| 5 | Maestro-esclavo, setup y hold | mit-secuencial | §5.1 | ✅ | |
| 6 | T mínimo; ejemplo 3+5+2 = 10 ns; hold con el camino rápido | mit-secuencial | §5.1 | ✅ | |
| 7 | Contadores, divisor, ripple y sincrónico, procedimiento | kuphaldt-contadores | cap. 11 | ✅ | |
| 8 | FSM, Moore/Mealy, ⌈log2 K⌉, códigos sin usar al inicial | mit-fsm | §6.1 | ✅ | |
| 9 | Mealy asincrónica, un ciclo antes, menos estados | uf-moore-mealy | pp. 6-8 | ✅ | Leído en el PDF |
| 10 | Metaestabilidad, dos registros, probabilidad exponencial | mit-fsm | §6.1 | ✅ | |
| 11 | Profundizar: estados 11/00 «que la tabla no quería», dos luces | deducción del autor | — | ❌ | H1 |
| 12 | Ejercicios (50 MHz; 8 Hz; V; orden; parejas) y 6 trivias | — | — | ⚠️ | Números bien; sin opción incorrecta defendible. Orden: H3 |
| 13 | Materia 3638 | unlam-planes | contenidos mínimos | ⚠️ | Los contenidos listados (CPU, microprogramación, pipeline, caché, E/S) no nombran lógica secuencial. H6 |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): las «dos luces prendidas» no salen de la tabla y 00 no es un estado indeseado.** `tema.mdx`, Profundizar y `CasoReal`. La transición 01→10 con bits que ven distinto puede dar 11 o 00 (eso está bien deducido), pero: 00 es **Rojo**, un estado de la tabla (lo malo es saltearse el amarillo), y 11 en la tabla prende **solo la roja**. Con ese diseño nunca hay dos luces. La pregunta del caso queda contestada mal. Además el caso habla de un botón de peatón que la tabla no tiene. Corrección: decir que puede saltar a un estado que no correspondía (00, salteando amarillo) o caer en 11; y que las dos luces aparecen solo si cada LED cuelga directo de un bit sin decodificar (ahí 11 prende dos). Citar la parte deducida como propia, no como «mit-fsm».

**H2 (medio): el botón rebota.** «El botón que no respeta el reloj», `t-sincronizador` y `p-semaforo`. Sincronizar no quita el rebote mecánico: un apretón puede contarse varias veces. Corrección: mencionar el antirrebote (*debounce*) además del sincronizador.

**H3 (medio): `e-orden-fsm` admite otro orden.** La tabla de estado puede completarse con nombres simbólicos **antes** de asignar códigos (así lo hace MIT §6.1 y la primera tabla de UF p. 2). Corrección: escribir el paso 4 como «tabla con los códigos».

**H4 (medio): el simulador SR contradice el texto.** El texto dice que con S=R=1 las dos salidas quedan en 0; según el contrato §9.6, el simulador muestra «no válido» y **mantiene** Q (o sea, q-negada opuesta). La consigna pregunta justo por ese caso. Corrección: aclarar que el simulador no dibuja las salidas reales en ese estado.

**H5 (medio): cita que no respalda** (fila 4). Citar kuphaldt-latch «The D latch». También en este punto, `p-semaforo` pide tres LED sin mencionar sus resistencias: agregarlas.

**H6 (menor):** respaldo flojo de 3638. El plan la asigna; el director decide si queda así.

## Cierre de ronda 2
Revisado `git show f05cfd0`. SimLogica: **pendiente de ver en pantalla**.

| Hallazgo | Estado | Nota |
|---|---|---|
| H1 dos luces | Cerrado | Rehíce la deducción nueva: desde 01, con D1 y D0 viendo T distinto, sale 00 o 11; en 11 la tabla prende solo la roja y vuelve a 00. El atajo de colgar verde de Q0 y amarillo de Q1 sí prende dos en 11. Está rotulada como propia |
| H2 rebote | Cerrado | El antirrebote (monoestable) está en kuphaldt cap. 10 y «un solo pulso por apretón» en el ejemplo del cap. 11 |
| H3 orden | Cerrado | «con esos códigos» fija el orden |
| H4 SR | Cerrado | Coincide con el ajuste 5 del contrato (Q=0, /Q=0, «no válido») |
| H5 cita y resistencias | Cerrado | |
| H6 materia 3638 | Cerrado | Por decisión del director saqué el bloque `materias` del frontmatter. 3638 sigue en `microcontroladores-y-buses`. Ojo: el esquema de este worktree todavía exige `min(1)`; el de `main` (sin commitear) admite la lista vacía |

Observación, no abierta: la tarjeta `t-sincronizador` cita mit-fsm, que respalda el sincronizador; el antirrebote lo respalda el tema.

Estado del tema: APROBADO · 0 abiertos
