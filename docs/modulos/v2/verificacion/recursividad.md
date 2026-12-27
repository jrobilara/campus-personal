# Verificación: Recursividad: resolver algo con una versión más chica

- **Tema:** `informatica/recursividad`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Todo el código de la página corrido tal cual (Python 3.12.3; GCC 13.3.0 con `-Wall -Wextra`, `-O0` con y sin `-fsanitize=address`, y `-O1`/`-O2`), pila de 8 MiB. Carpeta de prueba armada con los cuatro tamaños y el enlace `atajo`. MIT 6.0001 clase 6 y Erickson cap. 1 como PDF a texto; docs de Python 3.12 (sys, os, functools) y man-pages leídas como texto. Componente `SimAlgoritmo` leído. Sin build.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Salidas de `factorial`, `pesar` recursiva (4 renglones) e iterativa (6600) | ejecución | ✅ | idénticas, también con el enlace puesto |
| 2 | `OSError Too many levels of symbolic links despues de 123 llamadas` | ejecución, man-rutas | ✅ | reproducido; depende del orden, y el texto lo dice; límite de 40 literal |
| 3 | Límite 1000, `contar(900)`, `RecursionError` | ejecución, python-sys | ✅ | la doc 3.12 dice que un límite demasiado alto puede tirar el proceso |
| 4 | C: imprime 100 y cae; ASan dice `stack-overflow`; con otras opciones cambia | ejecución | ✅ | con `-O1` y `-O2` no cae |
| 5 | Fibonacci: 15, 177, 21891, 2692537 llamadas; 31 con `cache` | cuenta | ✅ | |
| 6 | Caso base, inducción, ámbitos propios | mit-recursion, erickson | ✅ | leído en el original |
| 7 | `is_dir` sigue enlaces; `os.walk` no recuerda lo visitado | python-os | ✅ | "does not keep track of the directories it visited already" |
| 8 | `SIGSEGV` al pasar `RLIMIT_STACK` | man-rlimit | ✅ | literal |
| 9 | Ejercicios, trivia y tarjetas | varias | ✅ | orden único; `e-llamadas-fib` 25, `e-hanoi` 63; opciones incorrectas sin defensa |
| 10 | Problema `p-potencia` con n = 1000 | ejecución | ❌ H1 | |
| 11 | Simuladores: pila 4, 3, 2, 1 y mezcla | código | ✅ | |

## Hallazgos

**H1 (medio): el problema `p-potencia` se rompe con el número que pide.** La versión que resta 1 con n = 1000 necesita 1001 niveles y lanza `RecursionError` con el límite de 1000 que muestra el tema (reproducido). El enunciado promete contar llamadas en las dos versiones. Corrección: cambiar "con n = 1000" por "con n = 500" (o agregar al final: "Después probá n = 1000 y explicá por qué una de las dos falla").

## Segunda vuelta (cambio incluido en `4cfa3b7`)

La tabla y el hallazgo de arriba son los de la primera vuelta. Releídos el tema y la práctica enteros; todo el código de la página corrido otra vez, con las mismas salidas (123 llamadas y caída del programa en C incluidas).

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 `p-potencia` | ✅ cerrado | Con n = 500: 501 llamadas restando 1 y 10 partiendo a la mitad. Con n = 1000: la primera lanza `RecursionError` y la segunda hace 11 llamadas |

Sin errores nuevos.

Estado del tema: APROBADO · 0 abiertos
