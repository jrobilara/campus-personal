# Verificación: Cómo ejecuta la CPU

- **Tema:** `informatica/cpu-y-assembler` (commit dcc4a4e)
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Ejecuté en carpeta temporal (gcc 13.3.0, Python del sistema) la CPU de juguete, las dos sumas con un armado mío, el listado de `suma_hasta` y `doble_suma`, `objdump` en las dos sintaxis y el conteo paso a paso con la bandera de trampa. Resolví ejercicios y trivia antes de mirar la clave. Leí los componentes de SimLogica. "Cita" = fragmento literal pedido a WebFetch; "original" = pasaje leído con `pdftotext`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Buscar, decodificar, ejecutar, escribir; PC | dive-arq | §5.6 | ✅ | cita |
| 2 | Assembler es la forma legible | dive-arq | §5.8 | ✅ | cita |
| 3 | Los GHz no comparan procesadores distintos | dive-arq | §5.6.1 | ✅ | cita |
| 4 | cmp, test, banderas, saltos | dive-asm | §7.4.1 | ✅ | cita |
| 5 | call, ret, rip, rdi, rax | dive-asm | §7.5, 7.5.1 | ✅ | cita |
| 6 | ISA como contrato | mit-isa | "§9.2" | ⚠️ | cita de la diapositiva; ubicación mal (H2) |
| 7 | Una ISA, varias microarquitecturas; microprograma; CPI; x86 con algo de microcódigo | mit-microcodigo | diap. 2, 5, 28 | ✅ | original |
| 8 | t = I × CPI × T; segmentar mejora caudal, no latencia | mit-pipeline | §15.1 | ✅ | cita |
| 9 | Dependencias, forwarding, predicción | dive-arq | §5.8.1, 5.8.2 | ✅ | cita |
| 10 | Superescalar; núcleo contra hilo de hardware | dive-arq | §5.9.1, 5.9.2 | ✅ | cita |
| 11 | Sondeo, interrupciones, DMA | ostep-io | §36.4, 36.5 | ✅ | original |
| 12 | GCC no reasocia por defecto | gcc-opt | -fassociative-math | ✅ | cita; "apagada por defecto" vino resumido |
| 13 | CPU de juguete: `{'r1': 6, 'r2': 4} pc = 6 … = 12` | ejecución | | ✅ | |
| 14 | Listados -O1, bytes de cmp, 4007 instrucciones, 500500 | ejecución | | ✅ | iguales |
| 15 | Unas cuatro veces | ejecución | | ✅ | 0,55 a 0,70 s contra 0,14 s; mismo resultado. La explicación está rotulada como inferencia en el texto |
| 16 | Materia 3638 | unlam-planes | | ✅ | |

Ejercicios y trivia: resueltos, coinciden (3 s; 4007; orden del ciclo; falso; 4 pares; PC, nada sin CPI, dirección de retorno, estado de registros, dependencia, avisar). Ningún intercambio de pasos vecinos de `e-ciclo-instruccion` queda defendible. Simuladores: cinco flancos dan 5; con módulo 6 vuelve a 0 al sexto; 9 + 8 da 1 con acarreo 1.

## Hallazgos abiertos

**H1 (grave): `p-medir-cadenas`, armado como dice, no mide nada.** `practica.yaml`. Con arreglo global, `clock_gettime`, `-O1` y el lazo de 100.000 repeticiones llamando a las funciones publicadas, obtuve 0,001 s para las dos: GCC ve que la función no cambia nada y la saca del lazo. Con `__attribute__((noipa))` en ambas, la diferencia vuelve (1,50 contra 0,29 s).
Enunciado: "Reproducí el caso del principio en tu máquina. Guardá el arreglo como global, poné `__attribute__((noipa))` delante de cada función de suma (sin eso GCC la calcula una sola vez y el lazo de repeticiones da casi 0 s), acumulá e imprimí el total, medí con `clock_gettime`, compilá con `-O1` y corré tres veces cada versión. Probá también con 2 y 8 acumuladores y anotá dónde deja de mejorar."

**H2 (medio): ubicación equivocada de `mit-isa`.** La URL es `c9s1` (9.1, diapositivas anotadas); 9.2 son los videos. En el frontmatter, `ubicacion: "unidad 9, §9.2"` → `"unidad 9, §9.1, diapositiva Instruction Set Architecture (ISA)"`.

**Estado del tema: OBSERVADO · 2 abiertos**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
