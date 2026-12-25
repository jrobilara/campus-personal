# Proyecto: asistente-de-tus-apuntes
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `2043e0e`.
Armado desde una carpeta vacía (Python 3.12.3, Linux). **Ollama no se instaló ni se probó con un modelo**: `modelo.py` contra un servidor de mentira en 127.0.0.1:11434, cerrado por su PID. No se probó Windows ni apuntes propios.

## Lo que hice y dio
- Los programas se arman; los métodos de `buscar.py` caen dentro de la clase (bloque con 4 espacios) y la segunda parte de `medir.py` dentro del `for` (8 espacios). `ejemplo.py` no pisa.
- Coinciden: `ajuste` 6/9 con 2 inventos (umbral 0) y 7/9 sin inventos (0,5); `prueba` 6 y 6. De paso, en `prueba` 0,5 baja aciertos de 4 a 3 y citas de 5 a 3.
- La trampa: con el filtro dice que no está; sin las dos líneas, responde la orden. Con `trampa.txt` presente la tabla no cambia.
- Servidor de mentira que contesta siempre «Es 9999» con una cita real: `ajuste` 5/6 aciertos, 7/9 bien (H1). `python3 modelo.py x` sin segundo dato: `IndexError`.

## Fuentes
| Afirmación | Cómo la leí | Resultado |
|---|---|---|
| §11.1 BM25 (k 1,2 a 2, b 0,75), índice invertido; §11.3; §11.4 RAG | jm11, PDF con pdftotext, borrador del 19/8/2026 (fragmentos) | ✅ (el código usa la variante de BM25 con «+1», no la ec. 11.12) |
| Qué es RAG | lewis, resumen por WebFetch | ✅ |
| Inyección indirecta, sin prevención infalible | owasp LLM01, citas por WebFetch | ✅ |
| POST /api/chat, `stream`, `format: json`, `options` | docs.ollama.com/api/chat, WebFetch | ✅ sin probar con Ollama |
| 127.0.0.1:11434 y `OLLAMA_NO_CLOUD=1` | FAQ, texto `faq.md` | ✅ (ver H4) |

## Hallazgos
**H1 (grave): la medición cuenta como acierto lo que está en la cita, aunque la respuesta sea falsa.** `resp` incluye `[cita: "…"]` y `debe_decir` se busca ahí. Un modelo que inventa todo empata con la mejor versión sin modelo. En `s-tabla` (`medir.py`):
- actual:
```python
            clave = "aciertos" if r["debe_decir"].lower() in resp.lower() else "errores"
```
- nuevo (misma sangría):
```python
            dicho = resp.split(" [cita: ")[0].lower()          # lo contestado, sin la cita
            clave = "aciertos" if r["debe_decir"].lower() in dicho else "errores"
```
Probado: el servidor mentiroso pasa a 0/6 y las filas sin modelo no cambian. Además, en `s-citas`:
- actual: «Si la cita no está, se descarta.»
- nuevo: «Si la cita no está, se descarta. Ojo: se comprueba que la frase citada exista, no que la respuesta salga de ella. El modelo puede citar bien y contestar otra cosa: leé las dos.»

**H2 (medio): «listo cuando» premia un empate y puede ser imposible.** Con «igual con menos inventos», callarse más aprueba (en el ejemplo se pierden un acierto y dos citas); y si la primera versión ya es la mejor, no se cumple nunca sin volver a mirar `prueba`.
- actual: «En el grupo prueba, mirado una sola vez, la última versión le gana a la primera: más bien, o igual con menos inventos»
- nuevo: «Miraste prueba una sola vez con la primera versión y la elegida, y anotaste qué ganó y qué perdió (aciertos, citas, inventos, calladas). Menos inventos a cambio de más calladas es un intercambio, no una mejora: decilo así. Si después sumás el modelo, anotá que es una segunda mirada»
En `s-ajustar`:
- actual: «empató 6 a 6, con 0 inventos en vez de 1 y 2 preguntas calladas.»
- nuevo: «empató 6 a 6: 0 inventos en vez de 1, pero 2 preguntas calladas, un acierto menos y dos citas bien menos.»

**H3 (medio): no dice cómo correr `modelo.py` ni cómo bajar un modelo.** Sumar al final de `s-citas`:
- nuevo: «Bajá un modelo con `ollama pull NOMBRE` y mirá el nombre exacto con `ollama ls`. Se usa así: `python3 modelo.py NOMBRE "¿Qué puerto usa HTTPS?"` y después `python3 modelo.py NOMBRE ajuste`. Sin probar con un modelo.»

**H4 (medio): el apagado de la nube no se puede seguir ni comprobar, y de él depende «todo queda en tu PC».** Una variable puesta en la terminal no llega al servicio de Linux. En `s-modelo`:
- actual: «Instalá Ollama, poné `OLLAMA_NO_CLOUD=1`, reinicialo y bajá un modelo local.»
- nuevo: «Instalá Ollama y apagá su nube antes de pasarle apuntes: poné `OLLAMA_NO_CLOUD=1` donde lo lee el programa (en Linux con systemd, `systemctl edit ollama.service`, renglón `Environment="OLLAMA_NO_CLOUD=1"` bajo `[Service]`; en Windows, variable de entorno de tu usuario), reinicialo y comprobá que su registro diga `Ollama cloud disabled: true`. Bajá un modelo local, no uno terminado en `:cloud`.»

**H5 (menor): la trampa queda en los apuntes.** En `s-trampa`, después de «Volvé a ponerlas.» sumar: «Y borrá `apuntes/trampa.txt`.»

**H6 (menor): armado con apuntes propios.** En `s-propias`, sumar: «Los programas de los pasos que siguen van también en esa carpeta.» En `s-tabla`: «Sumá a `medir.py`, dentro del `for`, con la sangría que trae:». En `s-ajustar`, si gana «letras», cambiar también `metodo` en `responder`, no solo `umbral`.

Lo no probado está dicho en el texto (modelo, memoria, embeddings). Horas (35 a 50) sin cronometrar.

Estado del proyecto: OBSERVADO (1 grave, 3 medios, 2 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1 (grave), aceptado y ampliado.** `medir.py` busca `debe_decir` solo en lo contestado (sin la cita) y como palabra entera. Con tres modelos de mentira en 127.0.0.1:11434, sobre `ajuste` / `prueba`: «siempre 9999» con cita real, aciertos 0/6 y 0/6 (citas 6/6 y 4/6); «copia la cita», 5/6 y 1/6; «contesta bien» (solo sabe las de `ajuste`), 6/6 y 0/6. Las filas sin modelo no cambiaron. `s-citas` dice que comprobar la cita no prueba la respuesta.
- **H2, aceptado.** «Listo cuando» pide anotar las cuatro cifras de las dos versiones y decir «mejoró» solo si algo subió sin que otra cosa empeorara. `s-ajustar` dice que el 6 a 6 es un intercambio.
- **H3, aceptado.** Paso nuevo `s-instalar`: instalar, apagar la nube, `ollama pull`, `ollama ls` y cómo usarlo. `modelo.py` quedó sin bloque de línea de comandos (se usa con `python3 -c`), así que no hay `IndexError`; con Ollama apagado sale `URLError`, avisado en el texto.
- **H4, aceptado.** `systemctl edit`, `daemon-reload`, `restart`; variable de usuario en Windows; comprobación en `journalctl` o `server.log` con `Ollama cloud disabled: true`; no usar modelos `:cloud`. Fuente: FAQ y páginas de Linux y Windows. **No probado** (no se instaló Ollama).
- **H5 y H6, aceptados.**
- Cambio de armado: para hacer lugar al paso nuevo, `ejemplo.py` se reemplazó por los tres archivos de datos para guardar a mano (mismo contenido). Extraído del YAML a una carpeta vacía y corrido: las tablas, la trampa y la pregunta de HTTPS dan lo mismo.

## Cierre de ronda 2
Sobre `c966695` (cambios en `57ca755` y `b73440a`). Desde una carpeta vacía: los tres archivos a mano (`apuntes/redes.txt`, `apuntes/servidores.txt`, `preguntas.csv`) y los programas. Tablas iguales a las publicadas. **Ollama sigue sin instalar ni probar**; servidores de mentira en 127.0.0.1, cerrados por su PID.
- H1 **cerrado**: «9999» da 0/6 en `ajuste` y en `prueba`. El que copia la cita da 5/6 y 1/6: es acierto legítimo cuando la frase trae el dato (es lo que hace la versión sin modelo).
- H2 **cerrado**: «listo cuando» se puede cumplir mirando `prueba` una vez y no aprueba un empate con pérdidas.
- H3 y H4 **cerrados**: los dos `python3 -c` corren tal cual (sin servidor, `URLError`). Instalación, `systemctl`, variable en Windows, `server.log`, `journalctl`, `Ollama cloud disabled: true`, `ollama pull` y `ollama ls`: cotejados con `linux.md`, `windows.md`, `faq.md` y `cli.md`.
- H5 y H6 **cerrados**.
- Tema `arquitecturas/apis`: se usa solo en la parte opcional, como cliente de un POST con JSON.

### Abiertos
**H7 (medio): la medición todavía se puede engañar y el remedio del texto no se puede seguir.** Un modelo de mentira que pega todos los fragmentos, o que les antepone «No es», saca 6/6 en `ajuste` y 5/6 en `prueba` (8/9 y 7/9 bien), más que cualquier versión sin modelo. El texto manda «leé el detalle», pero el detalle no muestra los aciertos. En `s-tabla`:
- actual: `if detalle and clave not in ("aciertos", "abstenciones"):`
- nuevo (misma sangría): `if detalle and clave != "abstenciones":`
En `s-ajustar`:
- actual: «`debe_decir` compara palabras: leé el detalle.»
- nuevo: «`debe_decir` solo comprueba que esas palabras estén: una respuesta larga, o una que las niegue, también cuenta. Leé cada acierto en el detalle.»
Probado el cambio de código: lista los aciertos y las cuentas no cambian.

**H8 (menor): al sacar `ejemplo.py` se perdió cómo se corre en Windows.** En `s-ajustar`:
- actual: «`python3 medir.py ajuste detalle`. Con el ejemplo»
- nuevo: «`python3 medir.py ajuste detalle` (en Windows, `py` donde acá dice `python3`). Con el ejemplo»

Estado del tema: OBSERVADO (0 graves, 1 medio, 1 menor abiertos)

## Cierre final (2026-12-25, director)
H7 y H8: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
