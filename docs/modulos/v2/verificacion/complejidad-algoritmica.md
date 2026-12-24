# Verificación: Complejidad

- **Tema:** `informatica/complejidad-algoritmica`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Ejecuté el fragmento publicado y medí con scripts propios (el del reporte no está publicado). Conté llamadas, redimensionamientos y elementos copiados. Corrí `algoritmo/calculo.ts` con los datos de las consignas. Resolví ejercicios y trivia antes de mirar la clave. PDF leídos con `pdftotext`, por tramos y búsquedas (no enteros).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Se cuentan operaciones según n | mit-intro | clase 1 | ✅ | fragmento buscado |
| 2 | Definición de O; Ω; Θ; "al menos O(n²)" es un error | mcs | 13.7.9, 13.7.13, 13.7.15 | ✅ | pasaje en el original |
| 3 | Constantes: con n chico puede ganar el de orden peor | mcs | §13.7 | ✅ | pasaje sobre constantes leído; "n chico" es de oficio |
| 4 | Amortizado: secuencia, sin azar; arreglo dinámico Θ(1) | mit-intro | clase 2 | ✅ | pasaje en el original |
| 5 | Último pivote: peor O(n²) | erickson-rec | §1.5 | ✅ | pasaje en el original; "datos ordenados" comprobado con script |
| 6 | Promedio de quicksort | erickson-rec | §1.5 | ⚠️ | H3 |
| 7 | Binaria exige orden; mezcla T(n)=2T(n/2)+Θ(n); inserción Θ(n²) | mit-intro | clase 3 | ✅ | pasaje en el original |
| 8 | Ω(n log n) en peor caso comparando | mit-intro | clase 5 | ✅ | pasaje en el original |
| 9 | Ordenar sin comparar exige claves acotadas | mit-intro | clase 5 | ✅ | pasaje en el original (acceso directo) |
| 10 | Fila "probar todos los subconjuntos Θ(2^n)" | mit-intro | clases 1 a 3 | no verificado | no la encontré; de oficio, enumerarlos cuesta al menos 2^n |
| 11 | Dividir y conquistar | erickson-rec | §1.6 | ✅ | pasaje en el original |
| 12 | Voraz exige demostración; ejercicio del vuelto | erickson-voraz | cap. 4 | ✅ | fragmentos buscados |
| 13 | PD: recursión sin repetición | erickson-pd | §3.4 | ✅ | pasaje en el original |
| 14 | P, NP, NP-hard, NP-completo, N de nondeterministic | erickson-np | §12 | ✅ | pasaje en el original |
| 15 | `print(voraz…, minimo…)` = [4, 1, 1] [3, 3] | ejecución | | ✅ | |
| 16 | 28 cambios en 1000 append; 2 692 537 llamadas; binaria 20 sobre 10^6 | ejecución | | ✅ | |
| 17 | Costo de `minimo` | ejecución | | ❌ | H1 |
| 18 | Tiempos del reporte | ejecución | | ✅ rotulados | en mi corrida dieron 0,02 / 0,09 / 0,38 / 1,39 s: misma forma. "De esta máquina" y "(estimación)" están dichos |
| 19 | Materias 3662 (Complejidad computacional) y 3640 (solo por nombre) | unlam-planes, PLAN | | ✅ | |

Ejercicios y trivia: resueltos, coinciden (18; 20; orden de crecimiento; 4 pares; 3 monedas; falso; 12 s, Ω, Θ(n log n), secuencia, verificar). Probé los intercambios vecinos de `e-ordenar-crecimiento`: ninguno vale. Simuladores: n²/2ⁿ en n=20 y n=50 (2,5 µs contra 13 días); binaria 10 contra lineal 1000; Rápido 28 comparaciones con ordenados contra 12 de Mezcla. Las consignas se pueden contestar.

## Hallazgos abiertos

**H1 (grave): "copiar las listas suma un poco más" es falso.** `tema.mdx`, párrafo de `minimo`. Cada candidato copia una lista de largo proporcional al monto, así que las copias dominan: el total es Θ(m²), no Θ(m·k). Medido con monedas 1, 3 y 4: para m = 400, 800 y 1600 se hacen 1195, 2395 y 4795 candidatos, pero se copian 60 998, 241 998 y 963 998 elementos (×4 al duplicar m).
Reemplazar "Cuesta $\Theta(m \cdot k)$ cuentas de candidatos, con $k$ monedas (copiar las listas suma un poco más)." por: "Prueba $\Theta(m \cdot k)$ candidatos, con $k$ monedas. Ojo: además cada candidato copia una lista que crece con el monto, así que con monedas fijas el tiempo total crece como $m^2$. Guardando en la tabla solo la última moneda usada se evita la copia y queda $\Theta(m \cdot k)$."

**H2 (menor): la regla de duplicar omite n log n.** Quien mida un ordenamiento verá algo apenas mayor que 2.
"Si el tiempo se multiplica por ~2, pinta lineal" → "Si el tiempo se multiplica por ~2 (o apenas más, como en $n \log n$), pinta lineal o casi".

**H3 (medio): "solo si" dice más que la fuente.** Las permutaciones equiprobables son la suposición habitual del análisis, no una condición necesaria. Erickson agrega que con pivote al azar el costo es O(n log n) con alta probabilidad para toda entrada.
Texto: "Su promedio es $O(n \log n)$ si suponés que todas las permutaciones de la entrada son igual de probables, algo que los datos reales no tienen por qué cumplir. Eligiendo el pivote al azar, la suposición deja de hacer falta: el azar lo pone el algoritmo<Cita f="erickson-rec" loc="§1.5, Analysis" />."

**Estado del tema: OBSERVADO · 3 abiertos**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
