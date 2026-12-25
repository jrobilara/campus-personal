# Verificación: Estructuras de datos

- **Tema:** `informatica/estructuras-de-datos`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1; solo menores)

**Método.** Ejecuté los bloques de Python y compilé el programa en C con `-Wall -fsanitize=address`. Repetí mediciones con scripts. Corrí `algoritmo/calculo.ts` con las secuencias de las consignas. Resolví ejercicios y trivia antes de mirar la clave. "Cita" = fragmento literal pedido a WebFetch; "original" = pasaje leído con `pdftotext`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Interfaz contra representación; costos de arreglo, lista y dinámico | mit-datos | clase 2 | ✅ | original |
| 2 | Colisiones, encadenamiento, direccionamiento abierto, universal, 1+α, O(1) esperado amortizado, peor Θ(n) | mit-datos | clase 4 | ✅ | original |
| 3 | AVL, rotaciones, otros esquemas | mit-datos | clase 7 | ✅ | original (inicio y búsqueda) |
| 4 | Montículo en arreglo, 2i+1 y 2i+2, O(log n) | mit-datos | clase 8 | ✅ | original; la inserción al final es amortizada (H2) |
| 5 | Árbol binario de búsqueda, O(n) sin balancear | ods | §6.2, Teorema 6.1 | ✅ | original |
| 6 | Pila con list; cola con deque; pop(0) corre todo | python-tutorial | cap. 5 | ✅ | cita |
| 7 | Marco por llamada | dive-memoria | Scope and Memory | ✅ | cita |
| 8 | Límite de recursión | python-sys | | ✅ | cita |
| 9 | heap[0] es el mínimo | python-heapq | invariante | ✅ | cita |
| 10 | Salidas: `10 20 30`, 5050, límite 1000, RecursionError, orden del heapq | ejecución | | ✅ | AddressSanitizer sin errores |
| 11 | Alturas 1000 y 22; lista contra set; pop(0) contra popleft | ejecución | | ✅ | 1000 ordenados → 1000; 1000 mezclas dieron de 18 a 30. Aquí 8,8 s / 0,008 s y 1,25 s / 0,006 s: otros valores, misma diferencia |
| 12 | 16 bytes por nodo; a[1] a 4 bytes | ejecución | | ✅ | `sizeof` da 16 y la distancia entre direcciones, 4 |
| 13 | Materia 3640 (solo por nombre) | PLAN, PROGRAMAS-FALTANTES | | ✅ | |

Ejercicios y trivia: resueltos, coinciden (0,75; 9; orden de inserción; 5 pares; deque; falso; set, 3, 100, raíz, colisión). En `e-orden-insertar-heap`, ningún intercambio de pasos vecinos queda defendible. Simuladores: buscar 42 cuesta 6 pasos con 7 cubetas y 1 con 11; árbol en orden altura 7 y 7 pasos, con la otra secuencia altura 3 y 3 pasos; en 500, buscar 600 mira 500 (lineal) o 9 (binaria).

## Hallazgos abiertos

**H1 (menor): la analogía llama "pila" a la lista.** En este tema "pila" es otra estructura (LIFO).
"los libros están en una pila en orden de llegada" → "los libros están amontonados en orden de llegada"; "La lista es la pila; el conjunto es el estante." → "La lista es el montón; el conjunto es el estante."

**H2 (menor): tabla "Cómo elegir", fila Montículo.** La nota dice peor caso, pero sobre un arreglo dinámico meter es $O(\log n)$ amortizado.
"meter y sacar $O(\log n)$" → "meter y sacar $O(\log n)$ (amortizado si el arreglo tiene que crecer)".

**Estado del tema: OBSERVADO · 2 abiertos**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
