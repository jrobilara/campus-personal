# Verificación: Se tiran litros hasta que sale agua caliente

- **Problema:** `el-agua-caliente-que-tarda`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Duchador con sensor que corta al llegar el agua caliente | DOE, Water Heating | pasaje leído en el original |
| 2 | Bombas de circulación, aireadores y bajo caudal | DOE | pasaje leído en el original |
| 3 | Legionella crece entre 20 y 50 °C | OMS Legionellosis | pasaje leído en el original |
| 4 | Más de 50 °C en el agua; salida a 60 °C o más (o biocida) | OMS Legionellosis, Response | pasaje leído en el original |
| 5 | Agua de canilla muy caliente quema; chicos en riesgo | OMS Burns | pasaje leído en el original |

## Hallazgos abiertos

**H1 (medio): el duchador con corte puede largar agua muy caliente al reabrir.** Salida 4. Con el termotanque a 60 °C o más, si se abrió mucho la caliente para acortar la espera, al accionar la llave del duchador sale ya sin el colchón de agua fría. La fuente dice que corta cuando está caliente y que se reabre al entrar. Corrección, agregar a `seguridad`: "Si usás un duchador que corta solo, dejá la mezcla hecha y dirigí el chorro lejos del cuerpo al reabrirlo, hasta probarlo."

**H2 (medio): no dice cómo saber si sale a 60 °C.** `seguridad[0]`. De oficio: muchos termotanques no tienen el termostato en grados, así que el lector no puede cumplir ni darse cuenta de que está por debajo. Corrección: agregar "Muchos termostatos no marcan grados: medilo con un termómetro de cocina en la canilla más cercana al termotanque, después de dejar correr, sin poner la mano debajo." Y en `seguridad[1]`: "abrí primero la fría y después sumá la caliente".

**H3 (menor): la última pista cuenta las tres salidas.** `pistas[3]` enumera acortar, gastar menos y aprovechar, que es la `ideaDeFondo` completa. Corrección: "De todo lo que pasa desde que abrís la canilla hasta que te bañás, ¿qué parte podés cambiar sin tocar la pared?"


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 duchador con corte | resuelto | `seguridad` suma dejar la mezcla hecha y reabrir con el chorro lejos del cuerpo. |
| H2 medir los 60 °C | resuelto | Termómetro de cocina en la canilla más cercana, con la fría cerrada, después de dejar correr y sin la mano debajo; para bañar, fría primero. Medir en la canilla queda del lado seguro: si ahí da 60, del equipo sale a 60 o más. |
| H3 última pista | resuelto | Ya no enumera las salidas. |

Estado: APROBADO · 0 abiertos
