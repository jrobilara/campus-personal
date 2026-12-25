# Verificación: Memoria

- **Tema:** `informatica/memoria-y-cache` (commit 18730b4)
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Ejecuté en carpeta temporal la matriz 8192 × 8192 y el programa de `mmap`. Corrí `memoria/calculo.ts` con las configuraciones de las consignas. Resolví ejercicios y trivia antes de mirar la clave. "Cita" = fragmento literal pedido a WebFetch; "original" = pasaje leído con `pdftotext`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Tabla de latencias, estación de 2020 (el texto lo dice) | dive-mem | §11.2, tablas 1 y 2 | ✅ | cita, fila por fila |
| 2 | Localidad temporal y espacial; C por filas | dive-mem | §11.3, 11.3.1 | ✅ | cita |
| 3 | Índice, etiqueta, desplazamiento, asociatividad, clases de fallo, write-back habitual | dive-mem | §11.4.1 a 11.4.3 | ✅ | cita; la ubicación §11.4 es correcta |
| 4 | Tiempo medio de acceso | mit-cache | "§14.2" | ⚠️ | cita; ubicación mal (H1) |
| 5 | Páginas, marcos, tabla, VPN | ostep-paginas | cap. 18 | ✅ | original, por búsqueda |
| 6 | TLB, localidad, reintento con TLB por hardware | ostep-tlb | cap. 19 | ✅ | original |
| 7 | Fallo menor y mayor | man-getrusage | | ✅ | cita |
| 8 | Página ausente; swap | ostep-swap | §21.1, 21.3 | ✅ | original, por búsqueda |
| 9 | FIFO, LRU, óptimo, Belady, propiedad de pila, thrashing | ostep-reemplazo | §22.2 a 22.11 | ✅ | original |
| 10 | MemAvailable; si y so | man-meminfo, man-vmstat | | ✅ | cita |
| 11 | Caso: filas contra columnas, total 67108864 | ejecución | | ✅ | 0,06 a 0,08 s contra 1,53 a 1,69 s |
| 12 | 25600 fallos menores y 0 mayores; segunda vuelta 0 | ejecución | | ✅ | |
| 13 | El salto de 8 páginas y la TLB | cálculo | | ✅ | rotulado como no medido |
| 14 | Materias 3638 (caché) y 3649 (administración de memoria) | unlam-planes | | ✅ | |

Ejercicios y trivia: resueltos, coinciden (6 ns; 837; orden; 3 pares; falso; por filas, temporal, número de página, la menos usada recientemente, swap). En `e-traduccion` el reintento está en el propio paso y ningún intercambio vecino queda defendible. Simulador, con su estado inicial: 64 fallos por filas y 256 por columnas; 32 líneas de 16 B: 256; 16 de 64 B: 16; FIFO 9 → 10, LRU 10 → 8.

## Hallazgos abiertos

**H1 (medio): ubicación equivocada de `mit-cache`.** La URL es `c14s1` (14.1, diapositivas); 14.2 son los videos. `ubicacion: "unidad 14, §14.2"` → `"unidad 14, §14.1, diapositivas Cache Metrics"`, y en el texto `loc="§14.2, AMAT"` → `loc="§14.1, Cache Metrics"`.

**H2 (menor): `p-medir-matriz` no pide usar la suma.** Si `s` no se imprime, GCC descarta el trabajo: me dio 0,09 s por filas y 0,09 por columnas.
"con `gcc -O1`, probando" → "con `gcc -O1`, imprimiendo la suma al final (si no la usás, el compilador puede borrar el lazo) y probando".

**Estado del tema: OBSERVADO · 2 abiertos**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
