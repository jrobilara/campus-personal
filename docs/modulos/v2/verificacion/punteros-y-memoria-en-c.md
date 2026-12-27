# Verificación: Punteros y memoria en C

- **Tema:** `informatica/punteros-y-memoria-en-c`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Los programas de la página compilados y corridos tal cual con GCC 13.3.0 (`-Wall -Wextra`, con y sin `-g -fsanitize=address,undefined`); los cuatro errores de la tabla reproducidos en programas propios. Dive into Systems, cppreference, SEI CERT (MEM30-C, MEM31-C) y manual de GCC 13.3 leídos en línea (cita literal por WebFetch o texto de la página). Componente `SimAlgoritmo` leído. Sin build.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | El saludo anda sin avisos y escribe un byte de más; informe de ASan (línea 11, 10 bytes en 9) | ejecución | ✅ | idéntico |
| 2 | `duplicar_mal` / `duplicar`, `sizeof` 40 y 8, lista de invitados | ejecución | ✅ | salidas idénticas; `-Wsizeof-array-argument` aparece; la lista pasa limpia el sanitizer |
| 3 | Dirección de una local: aviso y caída | ejecución, gcc-avisos | ✅ | no promete resultado |
| 4 | Tabla de errores y qué pasó sin sanitizer (0, basura, aborta, termina normal) | ejecución | ✅ | reproducido; el texto aclara que nada está garantizado |
| 5 | UB "no restrictions"; el compilador no está obligado a avisar; bucle que puede compilarse como constante | cpp-indefinido | ✅ | literal |
| 6 | `a[i]` es `*(a+i)`; aritmética dentro del arreglo o uno después | cpp-indice, cpp-aritmetica | ✅ | literal |
| 7 | `free(NULL)` no hace nada; liberar dos veces es UB | cpp-free | ✅ | literal |
| 8 | No acceder a memoria liberada; guardar `sig` antes de liberar | cert-mem30 | ✅ | trae el mismo ejemplo de lista |
| 9 | Toda reserva se libera | cert-mem31 | ✅ | la excepción (memoria que vive hasta que termina el programa) no cambia el consejo |
| 10 | Punteros, pasar la dirección, NULL, pila, montón, `malloc`, arreglos, cadenas, `struct` | dive-* | ✅ | §2.2 no usa la frase "por valor"; respalda la parte de pasar la dirección, donde está la cita |
| 11 | Sanitizers y avisos | gcc-sanitizers, gcc-avisos | ✅ | |
| 12 | `e-traza-punteros` 41, `e-bytes-cadena` 8, emparejar, ordenar, V/F y trivia | cuenta, ejecución | ✅ | orden único; opciones incorrectas sin defensa |
| 13 | Simulador pila: buscar 3, sacar, buscar | código | ✅ | |

Sin hallazgos.

Estado del tema: APROBADO · 0 abiertos
