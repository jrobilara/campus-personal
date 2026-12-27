# Fuentes · tramo 3 · escritor 4

Abiertas el 2026-12-27. Los PDF se leyeron con `pdftotext` sobre la copia que guardó WebFetch.

## tecnicas-de-algoritmos

| id | Qué se leyó | Qué respalda |
|---|---|---|
| mit-opt (académica) | 6.0002 clase 2, diapositivas 3 a 29 | pros y contras del voraz, fuerza bruta, árbol de decisiones, memo, subestructura óptima y subproblemas repetidos |
| erickson-rec (libro) | §1.4 y §1.6 | ordenar por mezcla, los tres pasos de dividir y vencer |
| erickson-bt (libro) | §2.1, §2.3 y §2.4 | n reinas, suma de subconjuntos, patrón de vuelta atrás |
| erickson-pd (libro) | §3.4 y §3.5 | recursión sin repetición, pasos, el voraz casi nunca sirve |
| erickson-voraz (libro) | §4.1 a §4.3 | argumento de intercambio, agenda por fin más temprano |

## encontrar-el-error

| id | Qué se leyó | Qué respalda |
|---|---|---|
| mit-debug (académica) | 6.005 Reading 11, por WebFetch | reproducir, achicar, hipótesis, bisección, compilador al final, prueba de regresión |
| mit-concur (académica) | 6.005 Reading 19, por WebFetch | heisenbugs |
| py-errores, py-pdb, py-logging | documentación 3.12, por WebFetch | traza, comandos de pdb, niveles |
| gdb, gcc-san, git-bisect | documentación oficial, por WebFetch | bt y cuadro 0, sanitizers, bisect run y códigos de salida |

## proyecto sudoku-en-c

erickson-bt, gcc-san, git-bisect, gdb, mit-debug y man-malloc (malloc(3): si realloc falla, el bloque original no se toca).

## Números y código

Todo se corrió con Python 3.12.3, gcc 13.3, gdb 15.1 y git 2.43. El código del proyecto se volvió a extraer del YAML, se compiló sin avisos y se corrió entero, incluido el bisect. Los cuatro errores de `plantar.py` hacen fallar `probar.sh`. Inventados e ilustrativos: el caso de la mochila, los objetos, las ventas del local. Tableros generados con script propio (semilla fija, solución única).
