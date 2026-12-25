# FUENTES — Proyectos de informática

- Escritor: v2-proyectos-informatica · Fecha: 2026-12-24
- Todo el código publicado se corrió en una PC con Linux (x86-64). Nada se probó en Windows ni en otro procesador.
- Los tiempos, tamaños y cantidades de bytes modificados son de esa PC y esas corridas. Las horas son estimación propia, sin haberlas cronometrado con un lector.

## mensaje-escondido

Probado con Python 3.12.3, Pillow 13.0.0 y cryptography 51.0.1, sobre una imagen sintética de 800×600 (no una foto). El código se volvió a extraer del YAML y se corrió. La clave se pasó por la entrada estándar; el pedido sin eco de `getpass` no se vio en una terminal interactiva.

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | UTF-8 usa de 1 a 4 bytes por carácter | s-bytes | rfc3629 | §3 | WebFetch (resumen de la página); ejemplos corridos |
| 2 | PNG no pierde información | s-foto | png | Abstract e Introduction | WebFetch |
| 3 | JPEG basado en DCT es con pérdida | s-jpeg | jpeg | §4.2 | Texto del PDF (pdftotext) |
| 4 | Calidad de JPEG de 0 a 95, por defecto 75 | s-jpeg (usa 95) | pillow | JPEG, quality | WebFetch |
| 5 | No repetir nonce; InvalidTag si cambian datos o clave; nonce de 96 bits | s-cifrar | aead | AESGCM | WebFetch |
| 6 | n, r, p de scrypt | s-cifrar | kdf | Scrypt | WebFetch; los 128 MiB son 128·r·n, cuenta propia |
| 7 | Activar el entorno en bash y PowerShell | s-entorno | venv | How venvs work | WebFetch |
| 8 | `-Scope Process` afecta solo a esa sesión de PowerShell (una directiva de grupo puede imponerse) | s-entorno | ps-scope | -Scope y Example 6 | WebFetch; no probado en Windows |

- Magnitudes: 2 a 4 h es la estimación del plan, para unas 100 líneas ya escritas en la guía; costo 0 (todo libre).
- Números propios: la carta de 97 bytes es inventada; 145, 180000, 591, 338349 y la máxima 1 y 4 son salida de la corrida.
- Sin fuente: que muchas aplicaciones de mensajería recomprimen las fotos (conocimiento general; el paso propone comprobarlo por el tamaño).

Ronda 1 de correcciones (2026-12-25): se aplicaron los hallazgos de `verificacion/proyecto-*.md`. El código se volvió a extraer de los YAML a carpetas vacías y se corrió todo.

## medir-la-cache

Probado con gcc 13.3.0, Python 3.12.3 y matplotlib 3.11.2, en un Ryzen 5 3450U (L1d 32K, L2 512K, L3 4M), **con la PC compartida** (carga del sistema entre 7 y 26, con 8 hilos). Corrida publicada de `escalera`: 26 s, carga cerca de 10. Matriz y lista: la corrida con carga cerca de 7. El código se volvió a extraer del YAML, compiló sin avisos y se corrió.

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Línea de 64 bytes; prefetch en recorrido secuencial y no al azar; escalones con bordes poco netos; costo de la TLB | s-ciclo, s-leer, s-lista-medir | drepper | §3.2 y §3.3.2 | Texto del PDF (pdftotext) |
| 1b | Recorrer una matriz por filas o por columnas; L3 compartida entre núcleos | s-matriz | dive | §11.3 y §11.1 | WebFetch (citas) |
| 1c | La TLB guarda traducciones de direcciones | s-leer (respaldo) | ostep-tlb | cap. 19 | Texto del PDF (pdftotext) |
| 2 | lscpu informa las cachés; en máquinas virtuales refleja lo que ve el sistema invitado | s-sistema | lscpu | -C, --caches | WebFetch; las columnas ONE-SIZE y ALL-SIZE salen de la corrida |
| 3 | -O2 de gcc 13.3 incluye la vectorización de bucles | s-assembler | gcc | Optimize Options | WebFetch (resumen de la página); comprobado en el assembler generado |
| 4 | Ejes logarítmicos | s-ejes | matplotlib | Axis scales | No releída: el código se corrió y el gráfico se miró |

- Magnitudes: 8 a 12 h es la estimación del plan; costo 0.
- Sin probar: Windows y WSL; otros procesadores (en ARM el assembler es distinto); línea de caché distinta de 64 bytes.
- Los rangos de tamaños de caché "comunes" del paso 1 son orientativos, sin fuente.

## vida-en-paralelo

Probado con OpenJDK 17.0.21 y Python 3.12.3 en un Ryzen 5 3450U (4 núcleos, 8 hilos), **con la PC compartida** (carga cerca de 7 durante la corrida publicada de `Medir`, que tardó 22 s). El código se volvió a extraer del YAML, compiló y corrió (`Pruebas`, `Carrera`, `Ver`). `Medir` publicado es el que dio la salida mostrada.

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Reglas de Life; el planeador tiene ciclo de 4 | s-reglas, s-pruebas | sep | §2.5 | WebFetch; además las pruebas lo comprueban |
| 2 | La acción de la barrera la corre el último en llegar antes de soltar al resto; happens-before | s-franjas | barrera | CyclicBarrier, API 17 | WebFetch |
| 3 | Contador compartido sin protección pierde sumas | s-carrera | ostep-hilos | cap. 26, §26.3 | pdftotext del capítulo (se ubicó la sección y el ejemplo del contador) |
| 4 | Aceleración = tiempo en serie / tiempo en paralelo; ley de Amdahl | s-medir, s-amdahl | dive | §14.4 | WebFetch; la fórmula en la página es una imagen, se usó la forma estándar que ya cita el tema planificacion-y-concurrencia |
| 5 | GIL: un solo hilo ejecuta Python; build free-threaded desde 3.13; `sys._is_gil_enabled()` | s-python | freethreading, threading | howto y "GIL and CPU-bound work" | WebFetch |
| 6 | En 3.14 el build sin GIL tiene soporte oficial y es opcional | s-python | pep779, py314 | PEP 779 | WebFetch (estado y fases); el verificador leyó también What's New |

- Cuentas propias: s = 0,20; 1,66 y 3,29 (Karp-Flatt / Amdahl sobre la salida mostrada).
- Sin probar: Windows, Python sin GIL, instalación del JDK.
- Hipótesis declarada en el texto: que la memoria compartida limita la grilla grande.
- Magnitudes: 10 a 14 h es la estimación del plan; costo 0. Gardner (Scientific American, 1970), candidato del plan, no se citó: no tiene copia abierta autorizada que se haya leído.

## tu-propio-lenguaje

Probado con Python 3.12.3, solo biblioteca estándar. El código se volvió a extraer del YAML: `pruebas.py` OK, `adivina.chispa` ganado con un jugador automático, un programa de 20 líneas, errores y recursión de 1000 niveles. El juego de 20 líneas **no lo escribió otra persona**.

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Lexema, pieza (token) y línea para errores | s-diseno, s-lexico | ci-scan | cap. 4 | WebFetch (resumen de la página) |
| 2 | Una regla por nivel de prioridad; descenso recursivo | s-gramatica, s-sint-* | ci-parse | cap. 6 | WebFetch |
| 3 | Intérprete que recorre el árbol; errores en ejecución | s-evaluar | ci-eval | cap. 7 | WebFetch |
| 4 | `return` con excepción; comprobar la cantidad de argumentos | s-ejecutar, s-funciones | ci-func | cap. 10 | WebFetch |
| 5 | Grupos con nombre y `lastgroup` | s-lexico | re | Writing a Tokenizer | WebFetch |
| 6 | `get_close_matches` | s-valores | difflib | get_close_matches | WebFetch |
| 7 | Un límite de recursión muy alto puede tirar el intérprete | s-arrancar | recursion | sys.setrecursionlimit | WebFetch |
| 8 | `unittest.TestCase` | s-pruebas | unittest | Basic example | WebFetch |

- Magnitudes: 45 a 70 h es la estimación del plan, pensada para escribirlo, no copiarlo; el código publicado ronda las 350 líneas.
- Aho y otros, *Compilers* (candidato del plan), no se citó: no se pudo leer en abierto.
- Sin probar: Windows; Python 3.10 y 3.11 (el mínimo de 3.10 es prudencial); Pyodide (solo en "seguir").

## Pedidos al director

- `mensaje-escondido`: el plan pone además `cultura-general/shannon` y `redes-seguridad/criptografia`, que no existen en esta rama. Se sacaron; agregarlos al integrar.
- `tu-propio-lenguaje`: el plan pone además `software-gestion/pruebas-y-calidad`, que no existe en esta rama. Se sacó; agregarlo al integrar.
