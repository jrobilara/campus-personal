# FUENTES — Informática (letra a: temas 1-3)
- Escritor: v2-informatica-a · Fecha: 2026-12-24
- Código ejecutado en una carpeta temporal: Python 3.12.3, gcc 13.3.0 (Ubuntu 24.04), x86-64.

## sistemas-de-numeracion
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Hexadecimal: 4 bits por dígito; valor posicional | Intuición, Formal, t-hex-cuatro-bits, q-hex-ff | dive | §4.1, §4.2 | Página leída con WebFetch |
| 2 | Complemento a dos, peso negativo, negar = invertir y sumar 1, rango | Formal, t-negar-complemento, t-rango-8-bits, e-byte-con-signo, e-negar-en-bits, q-rango-16 | dive | §4.3 | Ídem |
| 3 | Desborde y regla de signos; analogía del cuentakilómetros | Intuición, Formal | dive | §4.5 | Ídem |
| 4 | int de Python sin límite de precisión; to_bytes; encode | Formal | python-tipos | Numeric Types, int.to_bytes, str.encode | Leída |
| 5 | Sin signo: módulo; con signo fuera de rango: indefinido; conversión a tipo con signo: definida por implementación | Formal, t-c-signo-ub, e-desborde-en-c | n1570 | §6.2.5 p9, §6.5 p5, §6.3.1.3 p3 | Texto del PDF (pdftotext) |
| 6 | 0.1 periódico en base 2; 3602879701896397/2^55; isclose, sum, fsum, decimal | Caso, Formal, t-decimal-desde-texto, e-comparar-flotantes, q-suma-flotante | python-flotante | cap. 15 y §15.1 | Leída; salidas propias |
| 7 | IEEE 754: campos, sesgo, casos especiales, NaN, redondeo | Formal, Profundizar, t-nan-igualdad | goldberg | Rounding Error; IEEE Standard; Special Quantities | Leídos los primeros 100 000 caracteres |
| 8 | Punto fijo | Formal | dive | §4.8 | Leída |
| 9 | numeric para montos | Formal | postgres | §8.1.2, §8.1.3 | Leída |
| 10 | BCD y paridad (detecta cantidad impar) | Formal, t-paridad-limite, q-bcd | kfupm-codigos | lección 1.7 | PDF leído |
| 11 | UTF-8 de 1 a 4 bytes, compatible con ASCII | Formal, t-codigo-vs-utf8, e-bytes-utf8, q-utf8-bytes | rfc3629 | §1, §3 | Leída |
| 12 | Little y big endian; orden de red | Formal, t-endianness, q-little | dive | §4.7 | Leída |

### Números inventados (ilustrativos)
- "Mil conceptos de $0,10". El total 99.9999999999986 es el medido.
- Demás valores: salen de ejecutar el código.

### No usadas
- Bryant y O'Hallaron (sin acceso): reemplazado por Dive into Systems.
- Tras la verificación: se quitó la materia 3638 (unlam-planes no nombra representación de números ni de texto).

## complejidad-algoritmica
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Contar operaciones en función de n; tabla de órdenes | Intuición, Formal | mit-intro | clase 1 | PDF leído (pdftotext) |
| 2 | O, Ω (g = O(f)), Θ; constantes | Formal, Ojo, t-o-cota-superior, t-theta, e-lineal-siempre, q-omega | mcs | §13.7.2, 13.7.3, 13.7.5, Def. 13.7.9 | PDF leído |
| 3 | Arreglo dinámico: Θ(1) amortizado; definición de amortizado | Formal, Profundizar, t-amortizado, q-amortizado-no-azar | mit-intro | clase 2 | PDF leído |
| 4 | Binaria sobre arreglo ordenado; inserción y mezcla | Formal, práctica | mit-intro | clases 3 y 4 | PDF leído |
| 5 | Cota Ω(n log n) por comparación; conteo y radix | Formal, t-cota-ordenar | mit-intro | clase 5 | PDF leído |
| 6 | Quicksort: peor O(n²); promedio bajo permutaciones equiprobables | Formal, t-peor-rapido | erickson-rec | §1.5, Analysis | PDF leído |
| 7 | Dividir y conquistar | Formal | erickson-rec | §1.6 | Encabezado y texto del PDF |
| 8 | Voraz exige demostración; monedas donde falla | Formal, e-vuelto-voraz | erickson-voraz | cap. 4, texto de ejercicios | PDF leído; el contraejemplo 1-3-4 lo calculé y ejecuté |
| 9 | Programación dinámica: recursión sin repetición | Formal, t-dp-idea | erickson-pd | §3.4 | PDF leído |
| 10 | P, NP, NP-hard, NP-completo; NP = nondeterministic polynomial | Formal, t-np-letra, q-np-verificar | erickson-np | §12.1 a §12.3 y nota sobre máquinas no deterministas | PDF leído |

### Medidos o inventados
- Tabla de tiempos del reporte y 0,006 s con diccionario: medidos (Python 3.12.3). El escenario del reporte es inventado. "Más de diez minutos" con 100000 es extrapolación cuadrática (5,3 s × 156 ≈ 14 min).
- 28 cambios de tamaño en mil append y 2 692 537 llamadas de Fibonacci(30): medidos.

### No usadas
- Cormen (sin acceso): reemplazado por MIT 6.006, Erickson y Lehman-Leighton-Meyer.

## estructuras-de-datos
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Interfaz contra implementación; arreglo, lista enlazada, arreglo dinámico y sus costos | Intuición, Formal, tarjetas | mit-datos | clase 2 | PDF leído |
| 2 | Hash: colisiones, encadenamiento, direccionamiento abierto, factor de carga, universal, O(1) esperado amortizado | Ojo, Formal, Profundizar, t-factor-carga, e-factor-carga, q-colision | mit-datos | clase 4 | PDF leído |
| 3 | AVL y rotaciones | Formal | mit-datos | clase 7 | PDF leído |
| 4 | Montículo en arreglo, índices 2i+1 y 2i+2, O(log n) | Formal, t-hijos-heap, e-hijo-heap, e-orden-insertar-heap | mit-datos | clase 8 | PDF leído |
| 5 | Árbol binario de búsqueda: operaciones por camino, O(n) sin balancear | Formal, t-abb-ordenado, q-altura-ordenado | ods | §6.2 y Teorema 6.1 | PDF leído |
| 6 | Pila, cola con deque, pop(0) lento, sets | Formal, e-cola-con-lista, q-lifo | python-tutorial | cap. 5 | Leída |
| 7 | Marco de pila por llamada | Formal, t-caso-base | dive-memoria | Scope and Memory | Leída |
| 8 | Límite de recursión | Formal | python-sys | getrecursionlimit, setrecursionlimit | Leída |
| 9 | heap[0] es el mínimo | Formal, q-minimo-heap | python-heapq | Heap invariant | Leída |

### Medidos o inventados
- El importador de DNIs es un escenario inventado; 11,8 s y 0,0098 s, pop(0) 2,76 s contra popleft 0,016 s, alturas 1000 y 22, 16 bytes de struct nodo: medidos (Python 3.12.3, gcc 13.3.0, x86-64). El programa de la lista enlazada publicado se compiló y ejecutó tal cual con AddressSanitizer.
- "TimeComplexity" de la wiki de Python no se usó.
