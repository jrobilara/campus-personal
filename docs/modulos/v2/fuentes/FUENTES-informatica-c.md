# FUENTES — Informática (letra c: temas 7-9)
- Escritor: v2-informatica-c · Fecha: 2026-12-24
- Código ejecutado en una carpeta temporal: Python 3.12.3 (sqlite3 con SQLite 3.45.1), gcc 13.3.0, OpenJDK 17.0.21, Node 24, Ubuntu 24.04, x86-64.

## paradigmas-de-programacion
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Paradigma: principios coherentes; los problemas piden conceptos distintos | Intuición, t-paradigma-que-es | vanroy | §1 | PDF (pdftotext) |
| 2 | En SQL se describe el resultado | Intuición, t-declarativo | python-funcional | Introducción (declarative) | Leída |
| 3 | Argumento contra goto | Formal, t-goto | dijkstra | EWD215 | Transcripción leída. La página de ACM devolvió 403 y no se insistió |
| 4 | goto para limpieza en el kernel | Formal | kernel-estilo | §7 | Leída; el patrón de `copia.c` se compiló |
| 5 | Polimorfismo; herencia con cuidado; composición | Formal, t-polimorfismo, q-poo | vanroy | §5.2, §5.3 | PDF |
| 6 | "Es un", composición, contador que cuenta doble | Formal, Profundizar, t-composicion, e-herencia | nyu-oop | favor composition; InstrumentedHashSet | Leída; reproducido con código propio en Java |
| 7 | Funciones puras, multiparadigma, map perezoso | Formal, t-funcion-pura, q-map-perezoso | python-funcional | HOWTO | Leída y ejecutada |
| 8 | map, filter, reduce | Formal, q-reduce | mit-mfr | Reading 25 | Leída |
| 9 | Alias y mutación | Formal, t-alias, e-alias | mit-mutabilidad | Reading 9 | Leída y ejecutada |
| 10 | Anotaciones no verificadas | Formal, t-anotaciones, q-anotacion | python-typing | nota inicial | Leída y ejecutada |
| 11 | Estado concentrado en un lugar chico | Formal | vanroy | §4.4 | PDF |
| 12 | Búsqueda de arriba abajo y backtracking | Formal, q-backtracking | lpn | §2.2 | Leída |
| 13 | Corte | Profundizar, q-corte | swi-corte | !/0 | Leída |

### Sin ejecutar y propio
- Prolog (dos fragmentos): no había intérprete; el texto lo dice.
- La tabla "Cómo elegir", los datos de clientes y los porcentajes son propios o inventados.

## automatas-y-gramaticas
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Alfabeto, palabra, lenguaje, AFD | Intuición, t-memoria-afd, q-memoria | mit-toc | clase 1 | PDF (pdftotext) |
| 2 | AFN, equivalencia por conjuntos, regex → AFN | Formal, t-afn-afd, q-subconjuntos, e-estados-cuarto, p-afn-afd | mit-toc | clase 2 | PDF |
| 3 | AFD → regex, lema de bombeo, 0ⁿ1ⁿ | Formal, t-bombeo, t-cero-n-uno-n, e-orden-bombeo | mit-toc | clase 3 | PDF |
| 4 | Gramáticas, ambigüedad, autómata de pila | Formal, t-ambigua, t-pila, q-pila-pda, e-gramatica-ambigua | mit-toc | clases 3 y 4 | PDF |
| 5 | ww no es libre de contexto; máquina de Turing | Formal | mit-toc | clase 5 | PDF |
| 6 | HTML anidado no es regular | Formal | mit-regex | Reading 17 | Leída |
| 7 | Jerarquía de Chomsky, máquina de cada tipo | Formal, e-regular-o-no | uiuc-chomsky | §1 a §3, tabla final | PDF |
| 8 | Backreference, fullmatch, $, \d, codiciosos, posesivos | Formal, t-backreference, t-fullmatch, q-dolar | python-re | sintaxis y funciones | Leída y ejecutada |
| 9 | lastIndex con g | Formal, q-lastindex | mdn-test | página | Leída y ejecutada en Node 24.22.3 |
| 10 | Patrones recursivos | Formal | perlre | (?PARNO) | Leída y ejecutada en Perl 5.38.2 |
| 11 | ReDoS | Ojo, t-redos | owasp-redos | página | Leída; tiempos medidos |
| 12 | Problema de la detención | Formal, q-detencion | sep-turing | Halting problem | Leída |

### Comprobado con script
- AFD de decimales contra la regex: las 55.987 palabras de hasta 6 símbolos de {0, 7, ., x, d, a}.
- "k-ésimo desde el final" (k = 1..6): construcción por conjuntos, minimización y comparación hasta largo 10.
- `([01]*)\1` = ww hasta largo 12.
- Gramáticas: las 2.441.405 cadenas de hasta 9 símbolos; mismo lenguaje (257 cadenas), máximo 1 árbol con capas, 14 con la ambigua. Es una comprobación acotada, no una demostración.
- Tiempo del ReDoS con fullmatch, 5 corridas: ~0,2 s con 22 a, ~1 s con 24, ~4,3 s con 26 (antes, con la máquina cargada, 4,6 s con 24).
- Las diapositivas de MIT se bajaron con curl a una carpeta temporal del scratchpad.

## compiladores
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Compilador e intérprete; CPython compila a bytecode | Intuición, e-python-compila | ci | A Map of the Territory | Leída |
| 2 | Fases; pasada única; optimización; JIT | Intuición, Formal, t-jit, q-jit, e-orden-fases | ci | ídem | Leída |
| 3 | Lexema, token, Lex/Flex | Formal, t-token-lexema, q-lexema | ci | Scanning | Leída |
| 4 | Precedencia por capas, descenso recursivo, recursión a izquierda, modo pánico (§6.3) | Formal, t-recursion-izquierda, e-asociatividad, p-potencia | ci | Parsing Expressions | Leída y ejecutada |
| 5 | Shift, reduce, conflictos, precedencia, LALR | Formal, t-shift-reduce, q-lr | cornell-lr | página | Leída; la traza se comprobó con script |
| 6 | Semántico, tabla de símbolos, tipos | Formal, t-semantico, q-tipos | cornell-ir | Summary: Semantic Analysis | PDF (pdftotext) |
| 7 | Código de tres direcciones | Formal, t-tres-direcciones, e-temporales | cornell-ir | Low-Level IR | PDF |
| 8 | -O0 y -O2 | Formal, t-o0, p-leer-asm | gcc-opt | -O0, -O2 | Leída; assembler generado acá |
| 9 | Bytecode es detalle de CPython | Formal | python-dis | introducción | Leída y ejecutada |

### Comprobado y propio
- Mensajes de gcc 13.3.0 con LC_ALL=C y de Python 3.12.3: copiados de la corrida.
- La calculadora es código propio; el léxico y el parser publicados se ejecutaron extrayéndolos del MDX. La función de tres direcciones no se publica.
- El caso del plan se confirmó con gcc 13.3.0, pero depende del código: el tema muestra también un caso donde marca la misma línea.
- Manual de Bison: gnu.org no respondió (timeout); no se cita.

## Pedidos al director
- El simulador de estructura (árbol binario de búsqueda) no sirve como árbol sintáctico: compiladores usa solo SimGrafo.
- Autómatas: un modo de SimMaquinaEstados que consuma una cadena sigue faltando.
- Autómatas no lleva prerrequisito; el plan suma matematica-fisica/logica-e-induccion cuando se publique el tramo 3.

## Sumadas en el cierre (2026-12-24)
Autómatas: `python-htmlparser`, `vnu` y `owasp-xss`, abiertas por el verificador en la ronda 2.
