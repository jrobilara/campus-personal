# Verificación: Planificación y concurrencia

- **Tema:** `informatica/planificacion-y-concurrencia` (commit 8fad4a9)
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1; solo un menor)

**Método.** Ejecuté el stock con y sin barrera y cerrojo, el productor-consumidor, serie contra hilos contra procesos (5 corridas) y un contador en C armado por mí según la descripción, con y sin mutex, con `taskset` y con ThreadSanitizer. Corrí `memoria/calculo.ts` y leí `proceso-linux.ts`. Resolví ejercicios y trivia antes de mirar la clave. "Cita" = fragmento literal pedido a WebFetch; "original" = pasaje leído con `pdftotext`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Proceso; hilo; memoria compartida; sección crítica; exclusión mutua | ostep-procesos, ostep-hilos | caps. 4 y 26 | ✅ | original, por búsqueda |
| 2 | Mutex: uno lo toma y los demás esperan | ostep-hilos | cap. 26 | ⚠️ | el concepto de exclusión está; el cerrojo se desarrolla en el cap. 28 (H1) |
| 3 | Cambio de contexto | ostep-cambio | §6.3 | ✅ | original |
| 4 | Retorno, respuesta, SJF, SRTF, round-robin | ostep-plan | cap. 7, §7.6 | ✅ | original |
| 5 | Políticas de tiempo real; SCHED_DEADLINE | man-sched | | ✅ | cita |
| 6 | R es corriendo o listo | man-ps | | ✅ | cita |
| 7 | Concurrencia contra paralelismo | oracle-hilos | glosario | ✅ | cita |
| 8 | Carrera de datos en C: indefinida | c11 | §5.1.2.4 p25 | ✅ | original |
| 9 | i = i+1 no es atómico; GIL | python-faq | | ✅ | cita |
| 10 | Semáforo; variable de condición con while | ostep-semaforos, ostep-condicion | §31, §30.2 | ✅ | original, por búsqueda |
| 11 | Cuatro condiciones de deadlock y cómo romperlas | ostep-bugs | §32.3 | ✅ | original; coinciden las cuatro |
| 12 | Amdahl | dive-amdahl | §14.4.1 | ✅ | cita (la fórmula es una imagen) |
| 13 | Memoria compartida contra mensajes | mit-concurrencia | §19.1 | ✅ | cita |
| 14 | Stock forzado 2 y −1; con cerrojo 1 y 0; 0 dobles en 10.000; `[1,2,3,4,5]` | ejecución | | ✅ | |
| 15 | Contador en C; volatile no sincroniza | ejecución | | ✅ | sin cerrojo 1000000 a 1527149; con mutex 2000000; ThreadSanitizer marca la carrera. El texto no presenta volatile como arreglo |
| 16 | Hilos no aceleran; procesos sí | ejecución | | ✅ | en las 5 corridas hilos > serie > procesos, con la máquina cargada |
| 17 | Materias 3649 y 3658 | unlam-planes | | ✅ | |

Ejercicios y trivia: resueltos, coinciden (7,33; 2,5; orden de la sección crítica; 4 pares; falso; memoria compartida, SJF, sigue la carrera, 2, espera circular). En `e-seccion-critica` ningún intercambio vecino queda defendible. Simuladores: FCFS 5,67, SJF 5, SRTF 2,67, RR q=1 4,67 con 10 cambios, q=10 igual a FCFS; respuesta media 5,67 → 1 con q=2. SIGSTOP en D queda pendiente y en S detiene; la consigna se puede contestar.

## Hallazgos abiertos

**H1 (menor): la cita del mutex.** Sumar a las fuentes OSTEP cap. 28, "Locks" (`https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf`, que no abrí: el autor tiene que leerlo antes), o cambiar el texto por: "**Mutex** (cerrojo): la forma habitual de lograr la exclusión mutua: lo toma un hilo y los demás esperan hasta que lo suelta."

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
