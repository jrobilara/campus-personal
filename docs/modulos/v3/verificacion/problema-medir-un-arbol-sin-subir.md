# Verificación: ¿Ese árbol llega a la medianera si se cae?

- **Problema:** `medir-un-arbol-sin-subir`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Palo igual a la distancia ojo-mano, vertical: distancia a la base = altura | USU Extension | pasaje leído en el original |
| 2 | Señales para llamar a un arborista | UNL G2111 | pasaje leído en el original |
| 3 | Blancos habituales | UNL G2111 | pasaje leído en el original |
| 4 | No podar árboles cerca de líneas | ENRE | pasaje leído en el original |
| 5 | Proporción de sombras | cuenta | geometría correcta |
| 6 | Margen 7 a 11 m sobre 9 m | cuenta | rehecho con script: 5 cm de error en un palo de 60 cm son 8 % (±0,75 m); ±2 m es holgado y razonable |

## Hallazgos abiertos

**H1 (medio): el margen solo dice qué hacer cerca de 9 m.** Salida 3. Con una estimación de menos de 7 m el lector concluye que no hay riesgo, pero una inclinación hacia la pared, una rama larga o la copa pueden alcanzar, y el método no lo ve. Corrección, cerrar el `detalle` con: "Por encima de 11, contá que llega. Por debajo de 7, el tronco probablemente no, pero mirá ramas, copa e inclinación: no quiere decir que no haya riesgo."

**H2 (menor): faltan condiciones del método.** Salida 1. La fuente pide el brazo estirado del todo, mirar la base lo más horizontal posible y mover los ojos, no la cabeza; el `detalle` no lo dice y con el codo doblado el número sale mal. Corrección: "Con el brazo estirado del todo y el palo vertical, te alejás hasta que… moviendo los ojos, no la cabeza."

**H3 (menor): hay un tema que encaja mejor.** `temas`. La idea de fondo es comparar contra el margen de error, y `mecanica` solo lo roza. Corrección: sumar `analisis-datos/medir-bien` (dejando `mecanica`, que cumple la regla del área), si está visible al integrar.


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 margen | resuelto | Dice qué hacer por encima de 11, entre 7 y 11 y por debajo de 7, sin prometer que no hay riesgo. |
| H2 condiciones del método | resuelto | Brazo estirado, palo vertical, ojos y no cabeza, mirada a la base casi horizontal; coincide con USU. |
| H3 tema | resuelto | Suma `analisis-datos/medir-bien`, ya commiteado (`22a5874`). |

Estado: APROBADO · 0 abiertos
