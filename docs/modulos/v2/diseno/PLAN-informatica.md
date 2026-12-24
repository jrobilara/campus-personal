# Plan · Informática (9 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** El que ya programa y quiere saber por qué algo es lento, por qué 0,1 + 0,2 no da 0,3 y qué hace la máquina con su código. Ejemplos en Python, C o seudocódigo corto; todo fragmento se ejecuta antes de publicarlo.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `sistemas-de-numeracion` | Sistemas de numeración: enteros, flotantes y texto | 3638, 3625* |
| 2 | `complejidad-algoritmica` | Complejidad: cuánto cuesta un algoritmo | 3662, 3640* |
| 3 | `estructuras-de-datos` | Estructuras de datos: elegir el cajón correcto | 3640* |
| 4 | `cpu-y-assembler` | Cómo ejecuta la CPU: ciclo, registros y assembler | 3638 |
| 5 | `memoria-y-cache` | Memoria: caché, jerarquía y memoria virtual | 3638, 3649 |
| 6 | `planificacion-y-concurrencia` | Planificación y concurrencia: repartir la CPU sin chocarse | 3649, 3658 |
| 7 | `paradigmas-de-programacion` | Paradigmas: estructurado, objetos, funcional y lógico | 3646*, 3629* |
| 8 | `automatas-y-gramaticas` | Autómatas, expresiones regulares y gramáticas | 3621, 3657* |
| 9 | `compiladores` | Compiladores: del texto al programa | 3663* |

`*` = programa sin leer: va solo por nombre.

## 1. Sistemas de numeración: enteros, flotantes y texto

`informatica/sistemas-de-numeracion` · orden 1 · nivel `basico`

- **Caso real:** En la consola escribís `0.1 + 0.2` y responde `0.30000000000000004`. En la planilla de sueldos, ese centavo aparece en el total.
- **No puede faltar:** bases 2, 10 y 16 y cómo pasar entre ellas; complemento a dos y rango −2ⁿ⁻¹ a 2ⁿ⁻¹−1; desborde (overflow) y qué hace cada lenguaje; punto fijo; IEEE 754: signo, exponente, mantisa, casos especiales; por qué 0,1 no es exacto en binario; plata con enteros o decimales; BCD, paridad; ASCII, Unicode y UTF-8; orden de bytes (endianness).
- **Errores típicos:** "el flotante está roto"; comparar flotantes con igualdad; confundir código de carácter con su codificación; decir que todo desborde de enteros da la vuelta (en C, con signo, es comportamiento indefinido).
- **Materias:** 3638 Arquitectura de Computadoras.
- **Solo por nombre (programa sin leer):** 3625 Sistemas de Numeración. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimBits `entero` y `flotante`.
- **Fuentes candidatas:**
  - Goldberg, "What Every Computer Scientist Should Know About Floating-Point Arithmetic", *ACM Computing Surveys* 23(1), 1991, DOI 10.1145/103162.103163
  - Bryant y O'Hallaron, *Computer Systems: A Programmer's Perspective*, cap. 2
  - RFC 3629 (UTF-8)
  - documentación de Python, "Floating-Point Arithmetic: Issues and Limitations"
- **Ojo:** El simulador muestra `binary32` y la consola del caso usa `binary64`: aclararlo, porque el error de 0,1 no es el mismo número.

## 2. Complejidad: cuánto cuesta un algoritmo

`informatica/complejidad-algoritmica` · orden 2 · nivel `intermedio`

- **Caso real:** El reporte tardaba 2 segundos con mil clientes. Con diez mil tarda más de tres minutos. Los datos crecieron 10 veces y la espera, 100.
- **No puede faltar:** contar operaciones; O, Ω y Θ con definición; peor caso, promedio y amortizado; órdenes típicos con ejemplos; duplicar la entrada para estimar el orden; búsqueda binaria y ordenamiento por comparación con su cota n log n; dividir y conquistar; voraz contra programación dinámica con un caso donde el voraz falla (vuelto con monedas 1, 3, 4); P, NP y NP-completo sin mística.
- **Errores típicos:** leer O como tiempo exacto; "O(1) siempre es más rápido"; "NP es no polinomial"; ignorar constantes con n chico; confundir peor caso con O.
- **Materias:** 3662 Matemática Aplicada.
- **Solo por nombre (programa sin leer):** 3640 Algoritmos y Estructuras de Datos. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimAlgoritmo `crecimiento`, `ordenar` y `buscar`.
- **Fuentes candidatas:**
  - MIT OCW 6.006 *Introduction to Algorithms*, clases 1 a 3
  - Cormen y otros, *Introduction to Algorithms*, 4.ª ed., cap. 2 a 4 y 14
  - Erickson, *Algorithms* (libro libre), programación dinámica y NP

## 3. Estructuras de datos: elegir el cajón correcto

`informatica/estructuras-de-datos` · orden 3 · nivel `intermedio`

- **Caso real:** Buscar si un DNI ya está cargado recorre la lista entera. Cambiás una línea, usás un conjunto en vez de una lista, y pasa de minutos a milésimas.
- **No puede faltar:** tipo abstracto contra implementación; arreglo y lista enlazada; pila y cola; tabla hash: función, colisiones y factor de carga; árbol binario de búsqueda y balanceo; montículo y cola de prioridad; recursividad y pila de llamadas; punteros y representación en memoria; tabla de costos y cómo elegir.
- **Errores típicos:** "la tabla hash es siempre O(1)"; decir que insertar en una lista enlazada es O(1) sin contar llegar al lugar; árbol sin balancear con datos ordenados; olvidar el caso base.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3640 Algoritmos y Estructuras de Datos. No decir qué contenidos pide.
- **Prerrequisitos:** `informatica/complejidad-algoritmica`.
- **Simulador:** SimAlgoritmo `estructura` y `buscar`.
- **Fuentes candidatas:**
  - MIT OCW 6.006, clases de hashing, árboles y montículos
  - Cormen y otros, cap. 6, 10, 11 y 12
  - Sedgewick y Wayne, *Algorithms*, 4.ª ed. (sitio de Princeton)
  - documentación de Python, "TimeComplexity" solo como para ver más

## 4. Cómo ejecuta la CPU: ciclo, registros y assembler

`informatica/cpu-y-assembler` · orden 4 · nivel `intermedio`

- **Caso real:** Dos programas hacen la misma cuenta la misma cantidad de veces. Uno tarda el triple. En el código no se ve; en el assembler, sí.
- **No puede faltar:** ciclo buscar-decodificar-ejecutar; contador de programa, registros y ALU; ISA contra microarquitectura; assembler: mover, sumar, comparar, saltar; llamada a función y pila; tiempo = instrucciones × CPI × período; segmentación (pipeline), dependencias y predicción de saltos; microprograma; E/S por interrupciones y DMA.
- **Errores típicos:** "más GHz es más rápido" entre arquitecturas distintas; creer que segmentar acorta cada instrucción; confundir núcleo con hilo de hardware; pensar que el assembler es uno solo.
- **Materias:** 3638 Arquitectura de Computadoras.
- **Prerrequisitos:** `informatica/sistemas-de-numeracion`, `electronica/logica-secuencial`.
- **Simulador:** SimLogica `contador` (contador de programa) y `sumador` (ALU).
- **Fuentes candidatas:**
  - MIT OCW 6.004, unidades de ISA, procesador y pipeline
  - Patterson y Hennessy, *Computer Organization and Design RISC-V*, cap. 2 y 4
  - especificación oficial de RISC-V (vol. 1)
  - Bryant y O'Hallaron, cap. 3 y 4

## 5. Memoria: caché, jerarquía y memoria virtual

`informatica/memoria-y-cache` · orden 5 · nivel `intermedio`

- **Caso real:** Recorrer una matriz por filas tarda medio segundo. Recorrerla por columnas, varios. Son los mismos números, sumados en otro orden.
- **No puede faltar:** jerarquía y órdenes de magnitud de latencia; localidad temporal y espacial; línea, conjunto y etiqueta; mapeo directo y asociativo; tiempo medio de acceso = acierto + tasa de fallo × penalidad; memoria virtual: página, tabla y TLB; fallo de página menor y mayor; reemplazo FIFO y LRU, anomalía de Belady; thrashing y swap.
- **Errores típicos:** "memoria libre es memoria desaprovechada" o su opuesto, sin mirar `available`; creer que más caché siempre ayuda; confundir fallo de caché con fallo de página; dar latencias de internet sin fecha ni equipo.
- **Materias:** 3638 Arquitectura de Computadoras; 3649 Sistemas Operativos.
- **Prerrequisitos:** `informatica/cpu-y-assembler`.
- **Simulador:** SimMemoria `cache` y `paginas`.
- **Fuentes candidatas:**
  - Arpaci-Dusseau, *Operating Systems: Three Easy Pieces* (libre), cap. 18 a 22
  - Bryant y O'Hallaron, cap. 6 y 9
  - MIT OCW 6.004, unidad de jerarquía de memoria
  - Silberschatz, Galvin y Gagne, *Operating System Concepts*, cap. 9 y 10

## 6. Planificación y concurrencia: repartir la CPU sin chocarse

`informatica/planificacion-y-concurrencia` · orden 6 · nivel `avanzado`

- **Caso real:** Dos cajeros descuentan stock del mismo producto en el mismo instante. Había 1 unidad y se vendieron 2. En las pruebas no pasó nunca.
- **No puede faltar:** proceso e hilo; cambio de contexto; FCFS, SJF, round robin y prioridades; espera, retorno y respuesta; condición de carrera y sección crítica; mutex, semáforo y variable de condición; productor-consumidor; las cuatro condiciones del interbloqueo y cómo romper una; ley de Amdahl; memoria compartida contra paso de mensajes; tiempo real en una idea.
- **Errores típicos:** "si `x += 1` es una línea, es atómica"; arreglar una carrera con `sleep`; confundir concurrencia con paralelismo; creer que más hilos siempre aceleran; usar round robin con quantum minúsculo sin contar el cambio de contexto.
- **Materias:** 3649 Sistemas Operativos; 3658 Programación Concurrente.
- **Candidatas:** 3660 Sistemas Operativos Avanzados. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `informatica/memoria-y-cache`, `servidores/linux-procesos-systemd-logs`.
- **Simulador:** SimMemoria `planificador`; SimMaquinaEstados `proceso-linux`.
- **Fuentes candidatas:**
  - Arpaci-Dusseau, *OSTEP*, cap. 7, 8 y 26 a 32
  - Downey, *The Little Book of Semaphores* (libre)
  - Silberschatz y otros, cap. 5 a 8
  - Amdahl, AFIPS 1967, DOI 10.1145/1465482.1465560

## 7. Paradigmas: estructurado, objetos, funcional y lógico

`informatica/paradigmas-de-programacion` · orden 7 · nivel `intermedio`

- **Caso real:** El mismo cálculo de descuentos, escrito de cuatro maneras. Una tiene 40 líneas y un `if` por cada cliente especial. Otra describe la regla y deja que el lenguaje busque.
- **No puede faltar:** del `goto` a la programación estructurada; estado y efectos; objetos: encapsulamiento, herencia, polimorfismo e interfaces; composición antes que herencia; funcional: función pura, inmutabilidad, map, filter y reduce, tipos; lógico: hechos, reglas, consulta y corte en Prolog; lenguajes multiparadigma; cómo elegir según el problema.
- **Errores típicos:** "orientado a objetos es tener clases"; usar herencia para reutilizar código sin relación "es un"; creer que funcional es usar lambdas; decir que un paradigma es más moderno y por eso mejor.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3646 Paradigmas de Programación; 3629 Programación Estructurada Básica. No decir qué contenidos pide.
- **Prerrequisitos:** `informatica/estructuras-de-datos`.
- **Simulador:** SimAlgoritmo `estructura` (pila de llamadas y árbol) ; SimTablaSQL `group-by` (declarativo: decir qué, no cómo).
- **Fuentes candidatas:**
  - Abelson y Sussman, *Structure and Interpretation of Computer Programs* (libre, MIT)
  - Van Roy, "Programming Paradigms for Dummies" (2009, UCLouvain)
  - Hutton, *Programming in Haskell*, 2.ª ed.
  - Dijkstra, "Go To Statement Considered Harmful", CACM 1968, DOI 10.1145/362929.362947

## 8. Autómatas, expresiones regulares y gramáticas

`informatica/automatas-y-gramaticas` · orden 8 · nivel `intermedio`

- **Caso real:** Alguien intenta validar HTML con una expresión regular. Le agrega excepciones durante tres días. No le falta ingenio: está usando una herramienta que no puede contar.
- **No puede faltar:** alfabeto, palabra y lenguaje; autómata finito determinista y no determinista, y su equivalencia; expresión regular y su autómata; lema de bombeo como argumento, no como receta; gramática libre de contexto, derivación y ambigüedad; autómata de pila; máquina de Turing; jerarquía de Chomsky.
- **Errores típicos:** creer que el no determinista reconoce más lenguajes que el determinista; confundir "regex" de un lenguaje moderno (con referencias hacia atrás) con las regulares; pensar que una gramática ambigua es un lenguaje ambiguo.
- **Materias:** 3621 Matemática Discreta.
- **Solo por nombre (programa sin leer):** 3657 Autómatas y Gramática. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno. Se agrega recién cuando se publique su tramo: `matematica-fisica/logica-e-induccion` (tramo 3).
- **Simulador:** SimMaquinaEstados `circuit-breaker` (una máquina de estados real); SimLogica `contador` (autómata finito en hardware).
- **Fuentes candidatas:**
  - MIT OCW 18.404J *Theory of Computation* (Sipser), clases 1 a 5
  - Sipser, *Introduction to the Theory of Computation*, cap. 1 a 3
  - Hopcroft, Motwani y Ullman, *Introduction to Automata Theory*
- **Ojo:** Pedido al director: un modo de `SimMaquinaEstados` que consuma una cadena sería ideal; mientras tanto, estos dos.

## 9. Compiladores: del texto al programa

`informatica/compiladores` · orden 9 · nivel `avanzado`

- **Caso real:** Te falta un punto y coma en la línea 40 y el error aparece en la 41. El compilador no es torpe: recién ahí se dio cuenta.
- **No puede faltar:** fases: léxico, sintáctico, semántico, código intermedio, optimización y generación; token y lexema; árbol sintáctico; descenso recursivo (LL) y desplazar-reducir (LR), con Flex y Bison; precedencia y asociatividad; tabla de símbolos y tipos; intérprete, compilador y JIT; tercetos o tres direcciones; recuperación de errores.
- **Errores típicos:** meter reglas semánticas en el léxico; escribir una gramática con recursión a izquierda para descenso recursivo; "Python no se compila"; creer que el optimizador cambia el algoritmo por uno mejor.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3663 Lenguajes y Compiladores. No decir qué contenidos pide.
- **Prerrequisitos:** `informatica/automatas-y-gramaticas`, `informatica/estructuras-de-datos`.
- **Simulador:** SimGrafo `dependencias-paquetes` modo `orden-topologico` (orden de compilación) ; SimAlgoritmo `estructura` (árbol).
- **Fuentes candidatas:**
  - Aho, Lam, Sethi y Ullman, *Compilers: Principles, Techniques, and Tools*, 2.ª ed., cap. 1 a 6
  - MIT OCW 6.035 *Computer Language Engineering*
  - Nystrom, *Crafting Interpreters* (libre en la web)
  - manual de GNU Bison
