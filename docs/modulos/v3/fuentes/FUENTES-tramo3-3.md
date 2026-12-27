# Fuentes · tramo 3, escritor 3 (del problema al programa, recursividad, punteros y memoria en C)

Abiertas y leídas el 2026-12-27.

| # | Dato | Dónde se usa | Fuente | Ubicación | Estado |
|---|---|---|---|---|---|
| 1 | Condicionales, while, for, acumulador | del problema | mit-control (6.0001, clase 2) | diapositivas de control de flujo | Leído (PDF) |
| 2 | Descomposición y abstracción con funciones | del problema | mit-funciones (6.0001, clase 4) | diapositivas 4-10 | Leído (PDF) |
| 3 | Casos de borde, caja negra y de vidrio | del problema | mit-pruebas (6.0001, clase 7) | diapositivas 7-11 | Leído (PDF) |
| 4 | Definición de invariante y cuatro pasos (inicio, conservación, salida, terminación) | del problema | cornell-invariantes (CS 2112) | página de la clase | Leído |
| 5 | 0,1 no es exacto, 0.1+0.1+0.1 != 0.3, módulo decimal | del problema | python-flotante | tutorial 3.12, cap. 15 | Leído |
| 6 | divmod y round | del problema | python-funciones | Built-in Functions 3.12 | Leído |
| 7 | Caso base, ámbitos por llamada, inducción, Fibonacci, iterativo y recursivo | recursividad | mit-recursion (6.0001, clase 6) | diapositivas 6-17 y 32-33 | Leído (PDF) |
| 8 | "Hada de la recursión", reducción, sin cadenas infinitas, Hanoi | recursividad | erickson | cap. 1 | Leído (PDF) |
| 9 | Marcos de pila | recursividad y punteros | dive-pila | §2.1 | Leído |
| 10 | getrecursionlimit y setrecursionlimit | recursividad | python-sys | sys 3.12 | Leído |
| 11 | scandir, is_dir y follow_symlinks, walk y el aviso de recursión infinita | recursividad | python-os | os 3.12 | Leído |
| 12 | functools.cache | recursividad | python-functools | functools 3.12 | Leído |
| 13 | RLIMIT_STACK y SIGSEGV | recursividad | man-rlimit | getrlimit(2) | Leído |
| 14 | Máximo 40 enlaces por ruta, ELOOP | recursividad | man-rutas | path_resolution(7) | Leído |
| 15 | Puntero, & y *, NULL, parámetros por puntero | punteros | dive-punteros | §2.2 | Leído |
| 16 | malloc, free, heap, NULL | punteros | dive-dinamica | Dynamic Memory | Leído |
| 17 | Arreglo como parámetro: viaja la dirección base | punteros | dive-arreglos | Arrays in C | Leído |
| 18 | Carácter nulo, strlen, destino suficiente | punteros | dive-cadenas | Strings | Leído |
| 19 | struct, ->, structs autorreferenciales | punteros | dive-struct | C Structs | Leído |
| 20 | a[i] = *(a+i) | punteros | cpp-indice | subscript | Leído |
| 21 | Aritmética de punteros definida dentro del arreglo | punteros | cpp-aritmetica | pointer arithmetic | Leído |
| 22 | Comportamiento indefinido y ejemplo de optimización | punteros | cpp-indefinido | behavior | Leído |
| 23 | free(NULL) y doble free | punteros | cpp-free | free | Leído |
| 24 | No usar memoria liberada; liberar lo que se reserva | punteros | cert-mem30 y cert-mem31 | reglas MEM30-C y MEM31-C | Leído |
| 25 | -Wall, -Wextra, -Wreturn-local-addr | punteros | gcc-avisos | GCC 13.3 | Leído (-Wsizeof-array-argument solo comprobado al compilar) |
| 26 | -fsanitize=address y undefined | punteros | gcc-sanitizers | GCC 13.3 | Leído |

## Ejecutado (GCC 13.3.0, Python 3.12.3, x86-64)
- Todos los programas de los temas se compilaron y corrieron; las salidas mostradas son las que dieron. Los `assert` del reparto y 10 000 repartos al azar pasaron.
- Los de errores de memoria, con y sin `-fsanitize=address,undefined`. El desborde de pila, con `ulimit -s 8192` y `timeout`.
- El recorrido de carpetas, sobre un árbol de prueba creado y borrado en el scratchpad; la cuenta de 123 llamadas con el enlace depende del orden de las entradas.

## Números inventados
Los montos de la juntada (30 000, 12 500, 0, 4 000) y los archivos de la carpeta de prueba.

## No abrieron
wiki.sei.cmu.edu redirige: se usó cmu-sei.github.io, al que manda.
