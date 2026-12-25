# Proyecto: el-arbol-que-adivina
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `2043e0e`.
Armado desde una carpeta vacía con los bloques del YAML (Python 3.12.3, Linux). No se probó Windows.

## Lo que hice y dio
- Los 10 programas se arman con «guardá» y «sumá» y corren. `bajar.py`: 15241 bytes y no pisa; `jugar.py` corta si las fichas cambiaron.
- Coinciden: 342 filas (256/86), 0,953 de `regla.py`, Gini 0,6363/0,4290/0,0421, ganancia 0,3479 (rehecha), 0,969, la tabla de hondo 1 a 6, 0,949 y 0,965, las cuatro filas de `final.py` (29 s), 10/10 y 100 rondas entre 8 y 10.
- Otras 20 particiones (validación / prueba media): árbol de 2 0,950/0,948, de 3 0,953/0,955, de 4 0,962/0,959; bosque 0,969 / 0,966. Semillas 1 a 8 del bosque en la partición 1: siempre 0,965.

## Fuentes
| Afirmación | Cómo la leí | Resultado |
|---|---|---|
| 344 pingüinos, CC0 | palmer, cita por WebFetch | ✅ |
| Gini, árbol mínimo NP-difícil, voraz | cornell17, cita por WebFetch | ✅ |
| Sorteo con reposición, k = 2 variables, voto | cornell18, pasaje por WebFetch (usa árboles sin podar y promedio) | ✅ (ver H1 por la profundidad) |
| §1.10.5 `max_depth` contra sobreajuste | skl 1.7, cita por WebFetch | ✅ |

## Hallazgos
**H1 (medio): el bosque se compara contra un árbol de otra profundidad.** `bosque.py` usa árboles de hondo 4 y los enfrenta a un árbol de 3 (0,949 contra 0,965). Un árbol solo de 4 da 0,965: empate. La ventaja publicada («unos 4 pingüinos») sale de la profundidad, no del bosque. En `s-bosque`:
- actual: `print(f"un árbol de 3, validación: {validacion_cruzada(un_arbol(3), entreno):.3f}")`
- nuevo: `print(f"un árbol de 4, validación: {validacion_cruzada(un_arbol(4), entreno):.3f}")`
- actual: «Dio 0,949 contra 0,965: gana unos 4 pingüinos de 256 y ya no se puede imprimir.»
- nuevo: «Los árboles del bosque llegan a 4 de hondo, así que se comparan con un árbol solo de 4: en esta partición empatan, 0,965 y 0,965. Con 20 particiones el bosque dio 0,969 de media en validación contra 0,962, unos 2 pingüinos de 256, y ya no se puede imprimir.»

Sin más hallazgos: seguridad, datos, horas (2 a 4, plausibles, sin cronometrar) y «listo cuando» comprobable.

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 0 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado.** `bosque.py` compara contra un árbol de 4 (en la partición 1: 0,965 y 0,965) y `final.py` suma la fila «árbol de 4» (0,959 de media en prueba). El texto dice el empate y, con 20 particiones en validación, 0,969 contra 0,962 (lo repetí en una corrida aparte: árbol de 2, 0,950; de 4, 0,962; bosque, 0,969). Vuelto a extraer del YAML y corrido desde una carpeta vacía.

## Cierre de ronda 2
Sobre `c966695` (cambio en `6815320`). Extraídos de nuevo `bosque.py` y `final.py` a una carpeta limpia y corridos: árbol de 4 y bosque 0,965 en la partición 1; `final.py` da las cinco filas publicadas (árbol de 4: 0,959, de 0,942 a 0,977). El «0,969 contra 0,962» con 20 particiones es el que medí en la ronda 1 (validación). Los tres temas no cambiaron.
H1: **cerrado** (comparación a la misma profundidad y empate dicho).

Estado del tema: APROBADO · 0 abiertos
