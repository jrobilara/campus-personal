# Validación final del área Informática

- **Fecha:** 2026-12-24
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 857cff2
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: I1 a I12; 0 graves, 7 medios, 5 menores)

El cuerpo de los temas está sano: no encontré ningún dato falso, número mal, orden alternativo ni trivia con dos respuestas. Lo que se escapó está casi todo en las **prácticas para hacer en casa**: siete fallan o no muestran lo que prometen si se siguen al pie de la letra.

## Qué miré de verdad

- **Los 9 temas enteros**, con ejercicios, tarjetas, problemas y trivia, y los 9 informes del contraste.
- **A fondo, 4:** `planificacion-y-concurrencia` (resultados que cambian en cada corrida y prácticas que pueden no mostrar nada), `cpu-y-assembler` (depende de la máquina y del compilador), `automatas-y-gramaticas` y `compiladores` (los dos salieron RECHAZADOS en la ronda 1 y se reescribieron).
- **Código:** corrí todos los fragmentos ejecutables de esos 4 y casi todos los de los otros 5 (gcc 13.3.0, Python 3.12.3, SQLite, Perl; Node 25.9, no el 24 que cita el tema). Las salidas coinciden. No repetí los tiempos de los casos de complejidad y estructuras, ni el programa de `mmap`, ni la comparación de hilos contra procesos, ni el contador de Java, ni las dos sintaxis de `objdump`, ni el conteo de 4007 instrucciones (ese lo rehice a mano).
- **Prácticas:** armé y corrí las que podían fallar en otra máquina. Lo que no corrí está al final.

### Citas contrastadas

"Original" es el PDF pasado a texto con el pasaje leído. "Fragmento" es la cita que devuelve WebFetch, que recorta: vale menos.

| Tema | Pasajes confirmados |
|---|---|
| planificación | Original: OSTEP §32.3 (las cuatro condiciones y `trylock`), §30.2 (siempre `while`), cap. 31 (valor inicial 1), §7.6 (respuesta). Fragmento: FAQ de Python (`i = i+1` no es atómico, GIL) |
| cpu | Original: OSTEP cap. 36 (sondeo con dispositivos rápidos, DMA e interrupción final). Fragmento: Dive §5.6 (etapas, GHz), §5.9.1 y §5.9.2; MIT 6.004 §15.1 (tres factores, latencia y caudal); GCC `-fassociative-math` (apagada por defecto) |
| autómatas | Original: UIUC, teorema 16 (jerarquía estricta y sus ejemplos). Fragmento: `re` (`$`, `\d`, posesivos desde 3.11, `fullmatch`), `html.parser`, MDN `lastIndex` |
| compiladores | Original: Cornell lec. 18 (análisis semántico, tres direcciones). Fragmento: Nystrom §6.1 a §6.3 y A Map of the Territory; Cornell LR (precedencia, LALR); GCC `-O0` |
| memoria (extra) | Fragmento: getrusage (fallos menores y mayores) |

Ninguna cita dice algo distinto de lo que afirma el tema.

### `ordenar`, trivia y simuladores

- **`ordenar`:** son 8 (paradigmas no tiene). Probé cada intercambio de pasos vecinos: ninguno es defendible.
- **Trivia:** las 49 preguntas, buscando una segunda respuesta. Ninguna. En los ejercicios aparecieron dos flancos menores (I10 e I11).
- **Simuladores:** leí las consignas contra los componentes y corrí sus cálculos: caché 64, 256, 256 y 16 fallos; FIFO 9 y 10, LRU 10 y 8; esperas 5,67, 5, 2,67 y 4,67; −106 y 27; 16777216; 10 contra 1000 y 9 contra 500; hash 6 y 1; árbol 3. Todas se pueden contestar. `SimTablaSQL` y `SimGrafo`, solo leídos en parte. No los vi en pantalla.

### Contradicciones entre temas

Ninguna. Crucé complejidad con estructuras (costos, amortizado, búsqueda binaria), numeración con CPU (ancho fijo, acarreo, desborde con signo), memoria con concurrencia, autómatas con compiladores (capas, recursión a izquierda, léxico) y con lo publicado: circuit breaker de resiliencia, estados de proceso y `free` de servidores, sumador, contador y máquinas de estado de lógica.

Una nota fuera de la lista, porque es del componente: `SimMemoria` dice que un fallo de página es «ir a buscarla al disco», y el tema explica que el menor no toca el disco. Vale para el modelo del simulador, pero convendría decirlo ahí.

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/informatica/`.

### I1 · MEDIO · `planificacion-y-concurrencia/practica.yaml`, `p-ver-carrera`
No dice `volatile`. Sin eso, con `-O1` GCC lee el contador una vez, cuenta en un registro y guarda al final: me dio 1000000 exacto en 12 de 12 corridas, y con `taskset` a veces 2000000, como si no hubiera carrera. No es lo que muestra el tema. Con `volatile` el número cambia y el sanitizador avisa igual.

- **Actual:** «Escribí en C el contador con dos hilos, compilalo con `gcc -O1 -pthread`»
- **Nuevo:** «Escribí en C el contador con dos hilos, declaralo `volatile` como en el tema (si no, el compilador puede juntar todas las sumas en una y esconder la carrera), compilalo con `gcc -O1 -pthread`»

### I2 · MEDIO · `planificacion-y-concurrencia/practica.yaml`, `p-deadlock`
Pide provocar el interbloqueo y no dice cómo. Sin pausa entre los dos cerrojos se trabó 0 veces de 2000; con 0,1 s, 5 de 5.

- **Actual:** «y provocá el interbloqueo (usá `acquire(timeout=1)` para no quedar colgado).»
- **Nuevo:** «y provocá el interbloqueo con dos transferencias cruzadas y un `time.sleep(0.1)` entre un cerrojo y el otro (sin la pausa casi nunca aparece, aunque el error está igual). Usá `acquire(timeout=1)` en el segundo para no quedar colgado.»

### I3 · MEDIO · `memoria-y-cache/practica.yaml`, `p-medir-matriz`
Con la matriz como variable local, 8192 × 8192 enteros son 256 MiB en una pila que en Linux suele ser de 8 MiB: violación de segmento al arrancar. Con `static` anda (0,05 contra 1,6 a 1,9 s).

- **Actual:** «Reproducí el caso de la matriz en tu máquina con `gcc -O1`,»
- **Nuevo:** «Reproducí el caso de la matriz en tu máquina con `gcc -O1`, declarándola `static` o global (como variable local no entra en la pila y el programa se cae),»

### I4 · MEDIO · `sistemas-de-numeracion/practica.yaml`, `p-medir-deriva`
Quien use `sum()` en Python 3.12 obtiene 100000.0 justo y concluye que no hay deriva. Con un bucle da 100000.00000133288.

- **Actual:** «Sumá 0.1 un millón de veces con un flotante y con Decimal creado desde texto.»
- **Nuevo:** «Sumá 0.1 un millón de veces en un bucle, con un flotante y con Decimal creado desde texto. No uses sum(), que desde Python 3.12 compensa el error y lo esconde.»

### I5 · MEDIO · `estructuras-de-datos/practica.yaml`, `p-abb-altura`
La inserción recursiva, que es la natural, corta con `RecursionError` cerca del número 998: el límite de 1000 que explica el propio tema.

- **Actual:** «Implementá un árbol binario de búsqueda sin balancear e insertá 1000 números ordenados y después mezclados.»
- **Nuevo:** «Implementá un árbol binario de búsqueda sin balancear, con un bucle para insertar y otro para buscar (con 1000 números en orden, la versión recursiva choca con el límite de Python). Insertá 1000 números ordenados y, en otro árbol, los mismos mezclados. Para la altura, guardá el nivel de cada nodo al insertarlo.»

### I6 · MEDIO · `paradigmas-de-programacion/tema.mdx`, versión SQL
La consulta usa la tabla `pedido`, que nunca se crea: tal cual da `no such table: pedido`, y `p-mayorista` pide modificar los cuatro programas. Con estas líneas da 12000, 0, 7500 y 4000.

- **Actual:** «CREATE TABLE regla(tipo TEXT, desde INTEGER, porcentaje INTEGER);»
- **Nuevo:** «CREATE TABLE pedido(id INTEGER PRIMARY KEY, cliente TEXT, tipo TEXT, monto INTEGER);
INSERT INTO pedido VALUES (1, 'Ana', 'socio', 120000), (2, 'Beto', 'comun', 80000),
                          (3, 'Caro', 'comun', 150000), (4, 'Dani', 'socio', 40000);
CREATE TABLE regla(tipo TEXT, desde INTEGER, porcentaje INTEGER);»

### I7 · MEDIO · `cpu-y-assembler/practica.yaml`, `p-interrupciones`
Linux deja la copia en memoria y la baja después: copiando 200 MB, el contador del disco sumó 0 al terminar `cp` y 18 recién con `sync`.

- **Actual:** «copiá un archivo grande y volvé a mirar.»
- **Nuevo:** «copiá un archivo grande, corré `sync` (sin eso la copia puede quedar un rato en RAM y el disco no se entera) y volvé a mirar.»

### I8 · MENOR · `memoria-y-cache/practica.yaml`, `p-fallos-proceso`
`ps` solo ve procesos vivos: no sirve para un programa que ya terminó. Además `/usr/bin/time` es un paquete aparte y puede faltar (de oficio), y conviene decir que 0 fallos mayores es un resultado normal.

- **Actual:** «Con `/usr/bin/time -v`, o `ps -o min_flt,maj_flt`, mirá los fallos de página menores y mayores de un programa tuyo en la primera y la segunda corrida.»
- **Nuevo:** «Con `/usr/bin/time -v` (en Debian y Ubuntu, paquete `time`), o con `ps -o min_flt,maj_flt -p PID` mientras corre, mirá los fallos de página menores y mayores de un programa tuyo en la primera y la segunda corrida. Si los mayores dan 0, explicá por qué.»

### I9 · MENOR · `complejidad-algoritmica/tema.mdx`, `minutos`
La guía de estilo de v1 fija la cuenta: palabras / 200, más 2 por simulador y 1 por ejercicio, redondeado a 5. Da 18, y el tema dice 35. Los seis temas escritos después la respetan o se pasan en 5 minutos.

- **Actual:** «minutos: 35»
- **Nuevo:** «minutos: 20»

### I10 · MENOR · `estructuras-de-datos/practica.yaml`, `e-hash-siempre`
Hay tablas hash con búsqueda constante en el peor caso (de oficio: *cuckoo hashing*, hash perfecto), así que alguien que sabe podría discutir el «falso». Se cierra nombrando la variante del tema.

- **Actual:** «Buscar en una tabla hash cuesta Θ(1) en el peor caso, pase lo que pase con las claves.»
- **Nuevo:** «Buscar en una tabla hash con encadenamiento cuesta Θ(1) en el peor caso, pase lo que pase con las claves.»

### I11 · MENOR · `planificacion-y-concurrencia/practica.yaml`, `e-romper-deadlock`
La clave es la de OSTEP §32.3 y el juego completo tiene una sola solución, pero «soltar lo tomado» suena también a romper la retención, y la explicación no lo aclara.

- **Actual:** «Alcanza con romper una. Más hilos no quita ninguna de las cuatro.»
- **Nuevo:** «Alcanza con romper una. Pedir todo junto evita retener uno mientras esperás otro; soltar lo que ya tenías cuando el otro está ocupado hace de expropiación, porque lo devolvés antes de terminar. Más hilos no quita ninguna de las cuatro.»

### I12 · MENOR · `minutos` de otros dos temas
Misma cuenta que I9: estructuras da 16,6 y numeración 15,5.

`estructuras-de-datos/tema.mdx`

- **Actual:** «minutos: 35»
- **Nuevo:** «minutos: 15»

`sistemas-de-numeracion/tema.mdx`

- **Actual:** «minutos: 30»
- **Nuevo:** «minutos: 15»

## Lo que no comprobé

- Los fragmentos de Prolog: no hay intérprete. Los seguí a mano y dan lo que dice el texto.
- Nada en ARM, macOS, Windows ni con clang. Los temas dicen con qué compilador y arquitectura se midió.
- Las prácticas que solo leí: `p-semaforo`, `p-reemplazo`, `p-voraz-contraejemplo`, `p-rapido-ordenado`, `p-afn-afd`, `p-pila-parentesis`, `p-mirar-bytes`, `p-medir-lista-set` y las que piden código propio del lector.
- Las citas de complejidad, estructuras, numeración y paradigmas, y las de MIT 18.404J: me apoyo en el contraste.
- Materias y texto copiado.

## Sobre los verificadores

El contraste fue bueno: ninguna cita ni salida de la muestra se cayó. Lo que se les pasó es hacer cada práctica como la haría el lector, sin completar de memoria lo que el enunciado no dice. En `p-ver-carrera` el informe habla de un contador «armado por mí según la descripción» del tema, no del enunciado.

**Cierre:** aplicados I1 a I12 con esta redacción, el área queda aprobada sin otra vuelta. Si se cambia el texto de I1 a I7, que lo mire otro agente.

Estado del área: APROBADA CON ARREGLOS · 12 abiertos (0 graves, 7 medios, 5 menores)

## Cierre (2026-12-24, director)

I1 a I12 aplicados con el texto exacto (13 reemplazos por script). La nota de `SimMemoria` ahora aclara que el fallo menor no va al disco.

Estado: APROBADA · 0 abiertos
