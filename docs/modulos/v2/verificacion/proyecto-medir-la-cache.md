# Proyecto: medir-la-cache
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `570a57d`.
Armado desde una carpeta vacía con los bloques del YAML. gcc 13.3.0, Python 3.12.3, matplotlib 3.11.2, la misma PC que el autor (Ryzen 5 3450U), compartida (carga 3 a 10). No se probó Windows/WSL, otro procesador ni ARM.

## Lo que hice y dio
- `escalera.c` compila sin avisos, tardó 22 s, pico 296 MB. Sin `salida = p` da 0,000, como avisa el texto.
- Gráfico mirado: escalones claros en ~32 KiB, ~512 KiB y ~4 MiB; medianas 1,9 · 5,5 · 9–25 · 113–140 ns. El escalón de L1 se reconoce aun con ruido.
- Matriz: ≈10,4 ms contra 168–191 ms (16–18×); vectorizada ≈5,2 ms. Assembler igual al pegado (`add rax, 4` / `add rax, 16384`).
- Lista: 2,7 · 8,2 · 487 ms (≈180×).
- Las cifras del texto están rotuladas «de la prueba» y «aunque tus nanosegundos sean otros»: no prometen un número.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| CS:APP caps. 6 y 9 | el autor solo leyó el prefacio; no lo intenté abrir | ❌ H1 |
| `lscpu -C`, máquinas virtuales, tamaños sumados | man7, resumen y cita | ✅ (ONE-SIZE/ALL-SIZE salen de la corrida) |
| -O2 de gcc 13.3 vectoriza | doc oficial (lista de flags) y assembler propio | ✅ |
| Ejes logarítmicos con base 2 | matplotlib, cita | ✅ |

## Hallazgos
**H1 (medio): cuatro pasos citan un libro que no se leyó.** Reemplazo con fuentes abiertas que sí leí.

- `s-ciclo`: `fuente: csapp` → `fuente: drepper` (prefetch en recorrido secuencial y no en azar: §3.3.2; línea de 64 bytes: §3.2, texto del PDF).
- `s-leer`: `fuente: csapp` → `fuente: drepper` (§3.3.2: tres niveles escalonados, bordes no netos porque otros usan la caché, costo de fallos de TLB).
- `s-matriz`: `fuente: csapp` → `fuente: dive` (§11.3: filas contra columnas; en su ejemplo, unas cinco veces; cita leída).
- `s-lista-medir`: `fuente: csapp` → `fuente: drepper` (§3.3.2, secuencial contra azar).

En `fuentes`, borrar la entrada `csapp` y poner:
```yaml
  - id: drepper
    tipo: articulo
    autor: Ulrich Drepper
    titulo: "What Every Programmer Should Know About Memory"
    edicion: "versión 1.0, 2007"
    url: https://www.akkadia.org/drepper/cpumemory.pdf
    ubicacion: "§3.2 y §3.3.2"
  - id: dive
    tipo: libro
    autor: Suzanne J. Matthews, Tia Newhall y Kevin C. Webb
    titulo: "Dive into Systems, cap. 11: Storage and the Memory Hierarchy"
    edicion: "versión web"
    url: https://diveintosystems.org/book/C11-MemHierarchy/locality.html
    ubicacion: "§11.1 (L3 compartida entre núcleos) y §11.3 (localidad)"
  - id: ostep-tlb
    tipo: libro
    autor: Remzi H. Arpaci-Dusseau y Andrea C. Arpaci-Dusseau
    titulo: "Operating Systems: Three Easy Pieces, cap. 19: Paging, Faster Translations (TLBs)"
    edicion: "versión 1.10"
    url: https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf
    ubicacion: "cap. 19"
```
Pasajes: Drepper y OSTEP, texto del PDF; Dive, cita por WebFetch. La «versión 1.10» de OSTEP es la que ya usa `vida-en-paralelo`; no la comprobé en este PDF. Actualizar la fila 1 de `FUENTES-proyectos-informatica.md`.

**H2 (medio): el tercer «Está listo cuando» no se puede cumplir como está escrito.** La matriz suma 4096² elementos (50 331 645) y la lista 2²² (12 582 907): filas, columnas y lista nunca dan «la misma suma». En `listoCuando`:
- actual: «Las tres versiones (filas, columnas y lista) dan la misma suma y el programa no corta con error»
- nuevo: «matriz y lista terminan sin el aviso «las sumas no coinciden»: en cada programa las dos formas de recorrer dan lo mismo»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 0 menores abiertos)

## Cierre de ronda 2
Sobre `bec87cf` (2026-12-25). Armado de nuevo desde una carpeta vacía (carga ≈11): `escalera` compila sin avisos y genera el gráfico (no volví a mirarlo); matriz 13 y 185 ms; lista 4, 11 y 528 ms.
Fuentes: Drepper §3.2 (líneas de 64 bytes) y §3.3.2 (secuencial contra azar, prefetch, escalones de bordes no netos, TLB), texto del PDF ✅ · Dive §11.1 («share data between cores in a larger level three (L3) cache») y §11.3.1 (unas cinco veces, por el orden por filas), cita ✅ · OSTEP cap. 19 (la TLB es una caché de traducciones), texto del PDF, `Version 1.10` ✅. `python3` coherente.
H1 y H2: **cerrados**.

Estado del proyecto: APROBADO · 0 abiertos
