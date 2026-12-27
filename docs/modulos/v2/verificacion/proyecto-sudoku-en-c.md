# Verificación: Un programa en C que resuelve sudokus

- **Proyecto:** `proyectos/sudoku-en-c`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Armé `sudoku.c`, `probar.sh`, `plantar.py` y los tableros extrayendo los bloques de los pasos, en orden. Compilé con gcc 13.3 (`-Wall -Wextra`, con y sin ASan y UBSan) y corrí las tres versiones. Conté soluciones con un script propio. Seguí `s-guardar` a `s-depurar` en repos de juguete, una vez por cada uno de los cuatro errores de `plantar.py`. No probé Windows con WSL ni medí las horas declaradas.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | El programa se arma desde los pasos, sin avisos | pasos | | ✅ | |
| 2 | Las nueve cifras de llamadas; bruta 11 s; 0,010 contra 0,004 s | ejecución | | ✅ idénticas | bruta 12,5 s y 0,012 contra 0,004 s en esta PC |
| 3 | Tableros de 4, 6, 8, 56, 57 y 56 vacías | script | | ✅ | todos con solución única |
| 4 | Línea corta, repetidos, sin solución | ejecución | | ✅ sin avisos de memoria | archivo vacío: H5 |
| 5 | Varias soluciones | ejecución | | ⚠️ H3 | |
| 6 | Fuga: 1296 bytes en `realloc` desde `cargar` | gcc-san | | ✅ idéntico | |
| 7 | `realloc` fallido no toca el bloque | man-malloc | descripción | ✅ | pasaje leído en el original |
| 8 | `git init`, tag, `plantar.py`, `bisect start HEAD sano`, 3 pruebas, `reset` | git-bisect | Bisect run | ✅ | los cuatro errores hacen fallar `probar.sh` y bisect señala el commit correcto |
| 9 | Ensayo con `gdb`: `c` = 2, `bc` = 2 | ejecución | | ✅ | con la línea 31 en mi archivo, como avisa el texto; ⚠️ H2 |
| 10 | Ubicaciones de Erickson | erickson | §2.1, §2.3, §2.4 | ⚠️ H4 | pasajes leídos |
| 11 | Usa los cinco temas de programación | lectura | | ✅ | casos borde e invariante, recursión, punteros y `realloc`, fuerza bruta y poda, bisect y gdb |
| 12 | Seguridad, costo, "está listo cuando" | lectura | | ✅ comprobable | las horas no las medí |

## Hallazgos

**H1 (medio): `s-bruta` nombra algo que no existe.** "Agregá la primera mitad de `p3`": no hay ningún `p3` en el proyecto. Corrección: "Agregá la primera versión: llenar todo y revisar al final."

**H2 (medio): `s-depurar` manda a cortar "dentro de `entra`" y uno de los cuatro errores no está ahí.** Si `plantar.py` quitó `t->celda[mejor] = 0;`, el error está en `elegir`: `poda` pasa la prueba y solo falla `elegir` ("sin solución"). Corrección: "Escribí una hipótesis y fijate primero qué modo falla. Si fallan `poda` y `elegir`, mirá lo que comparten (`entra`); si falla solo `elegir`, mirá `elegir`. Poné un punto de parada ahí (con condición si hace falta) y mirá las variables."

**H3 (medio): con más de una solución no se avisa, y las versiones pueden dar tableros distintos.** Con un tablero de 62 vacías (dos o más soluciones) `poda` y `elegir` imprimieron soluciones distintas, las dos válidas. Quien use tableros propios verá fallar "las tres dan la misma solución" y `probar.sh` con el programa sano. Los casos borde de `s-a-mano` no lo nombran. Corrección: en "Casos borde" sumar "un tablero con más de una solución"; en `s-medir`, al final: "El programa da la primera solución que encuentra. Si un tablero tiene varias, `poda` y `elegir` pueden mostrar distintas y las dos estar bien: para comparar (y para `probar.sh`) usá tableros de solución única, como estos."

**H4 (menor): `fuente: erickson` en pasos que no salen de ahí.** `s-elegir` (elegir la casilla con menos candidatos) no está en §2.1 a §2.4, y los números de `s-medir` son de la ejecución. Corrección: sacar `fuente` de `s-medir`; en `s-elegir`, sacarla o aclarar "elegir la casilla es un agregado propio".

**H5 (menor): faltan dos cosas para probar los casos borde.** Con un archivo vacío el programa sale con 1 sin decir nada, y no hay ejemplo de tablero sin solución. Corrección: en `cargar`, antes de `*cuantos = n;`: `if (n == 0) fprintf(stderr, "%s no tiene tableros\n", ruta);`. En `s-fuga`: "Para 'sin solución', en un tablero todo de puntos poné `12345678.` como primera fila y un `9` al final de la segunda; probalo con `elegir`, no con `bruta`."

## Segunda vuelta (2026-12-27): control de `e9da49f`

Leí el diff y releí los pasos. Volví a armar el código desde el YAML, compilé con `-Wall -Wextra` con y sin sanitizers y corrí chicos, sudokus, vacío, solo líneas en blanco, archivo inexistente, línea corta, repetidos, sin solución, varias soluciones y la fuga. Repetí `s-guardar` a `s-depurar` en repos nuevos con cada uno de los cuatro errores.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 `p3` | ✅ cerrado | Texto nuevo |
| H2 "dentro de `entra`" | ✅ cerrado | Los tres errores de `entra` hacen fallar los dos modos; el de `elegir`, solo ese |
| H3 varias soluciones | ✅ cerrado | Caso borde y aviso en `s-medir` |
| H4 Erickson de más | ✅ cerrado | Queda en `s-poda`, que §2.3 y §2.4 respaldan; la fuente se sigue usando |
| H5 vacío y sin solución | ✅ cerrado | "no tiene tableros"; el tablero descrito da "sin solución" con `elegir` y con `poda` |

Las llamadas coinciden con la tabla, no hubo avisos de compilación ni de memoria, `git status` queda sin cambios seguidos antes del bisect, que señala el commit correcto en 3 pruebas en los cuatro casos. El paso de git no trae ningún comando que pierda cambios sin guardar.

Estado del tema: APROBADO · 0 abiertos
