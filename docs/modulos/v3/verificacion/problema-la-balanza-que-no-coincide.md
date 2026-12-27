# Verificación: Cada balanza te da un peso distinto

- **Problema:** `la-balanza-que-no-coincide`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl TN 1297 (apéndice D) y la página de MedlinePlus; leí D.1.1 y el control de peso entero. Rehíce las diferencias entre lecturas (1,2 y 1,7 kg). Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Repetibilidad y reproducibilidad | TN 1297 D.1.1.2 y D.1.1.3 | pasaje leído en el original | Condiciones iguales o cambiadas |
| 2 | Error sistemático y corrección incompleta | TN 1297 D.1.1.6 a D.1.1.8 | pasaje leído en el original | "the compensation cannot be complete" |
| 3 | A la mañana, misma balanza, después del baño, antes de comer | MedlinePlus | pasaje leído en el original | Agrega ropa parecida |
| 4 | Más de 1 a 1,5 kg en un día o 2 kg en una semana: avisar | MedlinePlus | pasaje leído en el original | Umbrales bien, atados a insuficiencia cardíaca |

## Hallazgos abiertos

**H1 (medio): promediar la semana tapa la suba que hay que avisar.** `salidas[1]`. La seguridad cita que 1 a 1,5 kg en un día se avisa, y esta salida dice que un salto aislado deja de parecer noticia y compara promedios semanales. Quien tiene esa indicación y elige la salida puede pasar por alto justo ese salto. Corrección, `cuesta`: "Hace falta un mes de paciencia y anotar. No sirve si te pidieron controlar el peso por salud: ahí se mira cada día y un salto de un día se avisa sin esperar el promedio."

**H2 (menor): falta la ropa en la indicación.** `datos[2]`. La fuente pide además ropa parecida, que es una de las variables del caso. Corrección: "…en la misma balanza, con ropa parecida, después de ir al baño y antes de comer."

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. No reabrí fuentes.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 promedio semanal y aviso diario | resuelto | `cuesta` dice que no sirve para un control por salud y que el salto de un día se avisa; el umbral sigue en `seguridad[1]`. |
| H2 ropa parecida | resuelto | Agregada a `datos[2]`. |

Estado: APROBADO · 0 abiertos
