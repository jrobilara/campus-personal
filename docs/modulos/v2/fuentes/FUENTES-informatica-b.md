# FUENTES — Informática (letra b: temas 4-6)
- Escritor: v2-informatica-b · Fecha: 2026-12-24
- Código ejecutado en una carpeta temporal: gcc 13.3.0, Python 3.12.3, objdump, Ubuntu 24.04, x86-64, AMD Ryzen 5 3450U (4 núcleos, 8 hilos).

## cpu-y-assembler
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Buscar, decodificar, ejecutar, escribir; PC, registros, ALU | Intuición, t-contador-programa, e-ciclo-instruccion, q-pc | dive-arq | §5.6 | Página leída |
| 2 | ISA como contrato | Formal | mit-isa | §9.2, ISA | Leída |
| 3 | Una ISA admite varias microarquitecturas; microprograma, CPI, x86 con algo de microcódigo | Formal, Profundizar, t-isa-vs-micro | mit-microcodigo | diap. 2, 3, 5, 27, 28 | PDF (pdftotext) |
| 4 | cmp, test, banderas, saltos | Intuición, t-cmp-flags, e-parejas-asm | dive-asm | §7.4 (preliminaries) | Leída |
| 5 | call/ret, argumento en rdi, retorno en rax | Formal, t-call-ret, q-call | dive-asm | §7.5 | Leída |
| 6 | t = I × CPI × T | Formal, e-tiempo-cpu | mit-pipeline | §15.1, Single-Cycle Beta Performance | Leída |
| 7 | GHz no compara arquitecturas distintas | Formal, q-ghz | dive-arq | §5.6.1 | Leída |
| 8 | Segmentar mejora caudal, no latencia | Formal, t-pipeline-latencia, e-pipeline-vf | mit-pipeline | Pipelined Implementation | Leída |
| 9 | Hazards de datos y control, forwarding, predicción | Formal, t-salto-mal-predicho | dive-arq | §5.8 | Leída |
| 10 | Superescalar, dependencias; núcleo vs hilo de hardware | Formal, q-dependencia, q-smt | dive-arq | §5.9 | Leída |
| 11 | Sondeo, interrupciones, DMA | Formal, t-dma, q-interrupcion | ostep-io | §36.3-36.5 | PDF |
| 12 | GCC no reasocia sumas flotantes por defecto | Formal | gcc-opt | -fassociative-math | Leída |

### Mediciones y números propios
- Caso: 3 corridas, una cadena 0,97 / 1,13 / 1,07 s; cuatro cadenas 0,27 / 0,27 / 0,26 s. gcc -O1, taskset -c 2, arreglo global de 4096 double, 100.000 repeticiones.
- La explicación (dependencias) es inferencia: perf no está permitido en esta máquina, no se contaron ciclos.
- 4007 instrucciones: contadas con la bandera de paso a paso (trap flag) sobre suma_hasta compilada con -O1.
- Ejercicio de CPI: números ilustrativos.

### Pedidos al director
- El prerrequisito electronica/logica-secuencial vive en otra rama: el build estricto de esta lo marcará (I4) hasta mergear electrónica.

## memoria-y-cache
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Latencias aproximadas, estación de 2020 | Intuición | dive-mem | C11/devices.html, tablas 1 y 2 | Leída |
| 2 | Localidad; C guarda por filas | Intuición, t-localidad-espacial, q-temporal, q-orden-matriz | dive-mem | C11/locality.html | Leída |
| 3 | Índice, etiqueta, desplazamiento, asociatividad, clases de fallo, write-back | Formal, Profundizar, t-conflicto, e-fallos-cache | dive-mem | C11/caching.html §11.4.1-11.4.3 | Leída |
| 4 | Tiempo medio de acceso | Formal, e-amat | mit-cache | §14.2 | Leída |
| 5 | Páginas, marcos, tabla, VPN y desplazamiento | Formal, e-desplazamiento, q-marco | ostep-paginas | cap. 18 | PDF |
| 6 | TLB y localidad; reintento tras fallo de TLB | Formal, t-tlb, e-traduccion | ostep-tlb | cap. 19, algoritmo de control | PDF |
| 7 | Menor y mayor | Formal, t-menor-mayor, q-mayor | man-getrusage | ru_minflt, ru_majflt | Leída |
| 8 | Fallo de página y swap | Formal | ostep-swap | §21.1, §21.3 | PDF |
| 9 | FIFO, LRU, óptimo, Belady, propiedad de pila, thrashing | Formal, práctica | ostep-reemplazo | §22.2-22.5, recuadro Belady, §22.11 | PDF |
| 10 | MemAvailable | Formal, t-available | man-meminfo | MemAvailable | Leída |
| 11 | si y so de vmstat | Formal | man-vmstat | campos de swap | Leída |

### Mediciones y números propios
- Matriz 8192 x 8192 int, gcc -O1, taskset -c 2: filas 0,04/0,04/0,05 s; columnas 1,75/1,72/1,80 s. La parte de TLB es inferencia (declarada en el texto).
- Fallos de página: mmap de 100 MiB con MADV_NOHUGEPAGE; 25600 menores, 0 mayores. No se provocó un fallo mayor.
- `free -h`: salida de esta máquina.
- Simulador: números calculados importando memoria/calculo.ts.
- AMAT: 1 ns, 5 %, 100 ns son ilustrativos.

## planificacion-y-concurrencia
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Proceso | Intuición | ostep-procesos | cap. 4 | PDF (pdftotext) |
| 2 | Hilos, sección crítica, carrera, exclusión mutua | Intuición, Formal, práctica | ostep-hilos | cap. 26 | PDF |
| 3 | Cambio de contexto | Formal | ostep-cambio | §6.3 | PDF |
| 4 | Retorno, respuesta, FCFS, SJF, SRTF, RR y quantum | Formal, práctica | ostep-plan | cap. 7, §7.6 | PDF |
| 5 | Políticas de tiempo real, SCHED_DEADLINE | Formal | man-sched | SCHED_FIFO, SCHED_RR, SCHED_DEADLINE | Leída |
| 6 | R = corriendo o listo | Intuición | man-ps | Process State Codes | man local |
| 7 | Concurrencia vs paralelismo | Formal, t-concurrencia | oracle-hilos | glosario | Leída |
| 8 | Carrera de datos en C es indefinida | Formal | c11 | §5.1.2.4 p25 | PDF |
| 9 | i = i+1 no es atómico; GIL | Formal | python-faq | thread safety | Leída |
| 10 | Semáforo; variable de condición con while | Formal, práctica | ostep-semaforos, ostep-condicion | §31.1-31.4; §30.2 | PDF |
| 11 | Cuatro condiciones de deadlock y cómo romperlas | Formal, práctica | ostep-bugs | §32.3 | PDF |
| 12 | Amdahl | Formal, práctica | dive-amdahl | performance_basics.html | Leída |
| 13 | Memoria compartida vs mensajes | Profundizar | mit-concurrencia | §19.1 | Leída |

### Mediciones y números propios
- Carrera en C: con 8 CPU 1003277 / 1094175 / 1035375; en un núcleo 1383801 / 1000000 / 1588613; con mutex 2000000. ThreadSanitizer (con setarch -R) la marca.
- Stock en Python: forzado vendidos=2 stock=-1; sin forzar 0 de 10000.
- Hilos vs procesos (5 corridas, carga ~7 en la máquina): serie 3,02-5,31; hilos 5,06-8,12; procesos 1,11-2,37 s.
- Simulador: valores calculados importando memoria/calculo.ts. Caso de cajeros y ráfagas: ilustrativos.
- Candidata 3660: omitida (CONTRATO §4.1 lista 3649 y 3658).
- No se usaron Downey, Silberschatz ni el artículo de Amdahl (no abiertos).
