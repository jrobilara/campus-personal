# Verificación: Los parlantes zumban, pero solo con la notebook enchufada

- **Problema:** `el-zumbido-en-los-parlantes`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | El zumbido aparece cuando la corriente del bucle pasa por la masa de la señal | Rane 110, Ground Loops | pasaje leído en el original |
| 2 | No balanceados (RCA, plug 1/4) son más propensos | Rane 110 | pasaje leído en el original; ver H1 |
| 3 | El transformador de aislación corta el camino | Rane 110 | pasaje leído en el original |
| 4 | Las puestas a tierra de fábrica se dejan intactas | Rane 110, aviso inicial | pasaje leído en el original |
| 5 | Reparaciones: electricista matriculado | ENRE | pasaje leído en el original |

## Hallazgos abiertos

**H1 (menor): el diagnóstico puede dar un falso positivo al soltar el cable.** Salida 1. De oficio: un cable de audio desconectado de la notebook y todavía enchufado a parlantes activos suele zumbar solo (la punta queda al aire), más si se la toca. El lector puede concluir que el problema son los parlantes. Corrección, agregar al `detalle`: "Con la punta suelta puede zumbar distinto: no la toques y no lo cuentes como el mismo ruido."

**H2 (menor): la fuente dice menos sobre equipos hogareños.** `datos[1]`. El mismo pasaje de Rane agrega que en sistemas hogareños todo no balanceado esas corrientes no llegan a molestar, y que el problema fuerte es mezclar balanceado con no balanceado. Así recortado, el dato señala al bucle más de lo que la fuente autoriza, y el cargador (salida 5) pesa más de lo que parece. Corrección: agregar "El mismo documento aclara que en equipos hogareños, todos no balanceados, no siempre llega a oírse: hay que probar, no darlo por hecho."


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades). Volví al pasaje de Rane (ya leído).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 punta suelta | resuelto | La salida 1 avisa que puede zumbar distinto y que no se toque. |
| H2 aclaración de Rane | **reabierto como H3** | La aclaración está, pero no dice lo que dice Rane. |

**H3 (menor): la aclaración le atribuye a Rane algo que no dice.** `datos[1]`. Rane dice que en sistemas hogareños todo no balanceados esas corrientes **nunca** llegan a molestar, no que "no siempre" se oigan, y no dice "hay que probar". La redacción que propuse en H2 tenía el mismo defecto. Corrección: `datos[1]` termina en "…que las balanceadas. El mismo documento agrega que, en sistemas hogareños todo no balanceados y con cables cortos, esas corrientes no llegan a molestar." y se suma un dato sin fuente: "Tu escritorio puede no ser ese caso: el zumbido aparece al enchufar el cargador, así que hay que probar."

**H3, comprobado sobre `8c409db`:** resuelto. Releí los seis `datos`: los cuatro que citan a Rane coinciden con su texto y el nuevo, sin fuente, sale del caso.

Estado: APROBADO · 0 abiertos
