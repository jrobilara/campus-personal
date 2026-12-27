# Verificación: La aspiradora robot se queda siempre en la misma alfombra

- **Problema:** `el-robot-que-se-traba`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Sensores de desnivel leen oscuro como vacío; error 6 | iRobot 8960 | pasaje leído en el original |
| 2 | También sensores sucios o superficie despareja | iRobot 8960 | pasaje leído en el original |
| 3 | Paño seco y pared virtual | iRobot 8960 | pasaje leído en el original |

## Hallazgos abiertos

**H1 (medio): `senales-y-sistemas` no explica nada de esto.** `temas`. Ese tema es convolución y sistemas lineales. Lo que pasa en la alfombra es un sensor óptico que no recibe reflejo. Corrección: reemplazarlo por `electronica/luz-para-medir-y-comunicar` (receptores y medición con luz), dejando `senales-control/robotica`.

**H2 (menor): la hoja suelta se la lleva el robot.** Salida 1. De oficio: una hoja apoyada encima la arrastran los cepillos. Corrección: "una hoja clara pegada con cinta en los bordes".

**H3 (menor): la fuente vale para algunas series.** `datos[0]`. La página es de las Roomba series 500 a 900 y e. Corrección: "Según iRobot, en las Roomba de las series 500 a 900 y e, los sensores de desnivel…"


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 tema | resuelto | `luz-para-medir-y-comunicar` en lugar de `senales-y-sistemas`. |
| H2 hoja suelta | resuelto | Va pegada con cinta. |
| H3 series | resuelto | El dato nombra las series 500 a 900 y e. |

Estado: APROBADO · 0 abiertos
