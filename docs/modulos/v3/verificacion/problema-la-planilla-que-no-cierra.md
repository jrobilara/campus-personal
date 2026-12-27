# Verificación: Dos planillas que no cierran y mil renglones

- **Problema:** `la-planilla-que-no-cierra`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl Panko (PDF), el tutorial de Python y la página de Microsoft; busqué y leí los pasajes. Con un script rehíce la divisibilidad por 9 (todos los pares de dos dígitos, 4578/4758) y probé un JOIN en SQLite con datos inventados. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Revisando solo se encuentra cerca de la mitad | Panko | pasaje leído en el original | "subjects working alone only catch about half" |
| 2 | 0,1 no es exacto en binario; módulo decimal para contabilidad | Python | pasaje leído en el original | Los "enteros en centavos" no figuran |
| 3 | Quitar duplicados borra para siempre; copiar antes | Microsoft | pasaje leído en el original | "permanently deleted" |
| 4 | Invertir dígitos vecinos da múltiplo de 9 | cuenta | rehecha | 4758 − 4578 = 180 |
| 5 | 90 con signo al revés da 180 | cuenta | rehecha | 2 × 90 |
| 6 | Un JOIN lista lo que está en una sola | SQLite | probado | El JOIN común lo omite |

## Hallazgos abiertos

**H1 (medio): un JOIN común pierde justo lo que se busca.** `salidas[1].detalle`. `JOIN` devuelve solo los recibos presentes en las dos: probé con un recibo de 180 cargado en una sola y desaparece del resultado. Con BUSCARV pasa algo parecido al revés: trae solo la primera coincidencia y esconde el repetido. Corrección: "En una copia, primero contás cuántas veces aparece cada recibo en cada planilla y después las cruzás por recibo en los dos sentidos (búsqueda desde una y desde la otra, o un FULL OUTER JOIN; un JOIN común deja afuera lo que está en una sola). Listás lo que falta, lo repetido y lo que difiere en importe." Además, `fuente: ms-duplicados` en esta salida solo respalda el trabajar sobre copia: conviene sacarla de ahí y dejarla en `datos[2]`.

**H2 (menor): "enteros en centavos" se atribuye a una página que no lo dice.** `datos[1]`. Corrección: "…no se representan de forma exacta; para contabilidad, la documentación de Python recomienda aritmética decimal."

**H3 (menor): falta el cero de más, que también da 180.** `salidas[2].detalle`. Un 20 cargado como 200 difiere en 180 (de oficio que es un error de carga común; la cuenta es directa). Corrección: agregar "un cero de más o de menos (20 cargado como 200)" a la lista de cosas que se buscan.

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. No reabrí fuentes.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 JOIN común | resuelto | Cuenta repetidos y cruza en los dos sentidos; se sacó la cita de Microsoft de esa salida. |
| H2 enteros en centavos | resuelto | Atribuye solo aritmética decimal. |
| H3 cero de más | resuelto | Agregado; 200 − 20 = 180 y ahora son cuatro búsquedas. |

Estado: APROBADO · 0 abiertos
