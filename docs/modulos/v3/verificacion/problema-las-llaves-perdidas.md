# Verificación: No aparecen las llaves y tenés que salir

- **Problema:** `las-llaves-perdidas`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl el PDF de Stone y otros (arXiv 1405.4720) y leí el texto de la introducción, las secciones 2 y 3 (parte) y busqué la 4.1. Rehíce la actualización con un script. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Mapa de probabilidades actualizado con lo no encontrado y la capacidad de detección | Stone y otros | pasaje leído en el original | Resumen y sección 2 (función de detección b_j) |
| 2 | Buscar sin encontrar baja la probabilidad sin llevarla a cero | Stone y otros, ec. 4.1 | fragmento buscado | Peso nuevo proporcional a w·(1−pd) |
| 3 | 0,5/0,3/0,2 con detección 0,6 da 0,29/0,43/0,29 | cuenta | rehecha con script | 0,2857 / 0,4286 / 0,2857 |

## Hallazgos abiertos

**H1 (menor): la mirada fue solo a la mesa y la cuenta la aplica a toda la entrada.** `caso` dice que miraste la mesa, pero la entrada incluye cajón y bolsos, que no miraste; `datos[2]` no aclara a qué se aplica el 6 de cada 10. Corrección de `datos[2]`, última oración: "Cuando estaban en la entrada, una mirada por arriba como la de hoy las habría visto seis de cada diez veces."

**H2 (menor): "la ropa es rápida de revisar" no está en el caso.** `salidas[0].detalle` usa un costo de revisión que ningún dato da, y `pistas[0]` pregunta por ese costo. Corrección: agregar a `datos[2]` "Revisar la ropa a fondo lleva unos 5 minutos; la entrada, con cajón y bolsos, 15; rehacer el camino de afuera, 20."

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. Rehíce la prioridad por minuto con los tiempos nuevos.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 mirada solo sobre la entrada | resuelto | `datos[2]` lo aclara: vale cuando estaban en la entrada. |
| H2 tiempo de revisar | resuelto | 5, 15 y 20 minutos en el caso. Con 0,43, 0,29 y 0,29, la ropa rinde más por minuto, y los 40 minutos no entran en la media hora, coherente con el problema. |

Estado: APROBADO · 0 abiertos
