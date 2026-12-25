# Proyecto: filtro-de-spam-propio
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se usó correo real; el `.mbox` se probó con cuatro mensajes de ensayo. No se probó Windows.

## Lo que hice y dio
- La colección se bajó hoy de UCI (203.415 bytes, CC BY 4.0 en la página): 5.574 líneas.
- Semillas 1, 2 y 3: 5.140 distintos; semilla 1: 0 de 890, 93 de 106, costo 13 contra 106; semillas 2 y 3: 1 legítimo, 91 % y 94 %; umbral de validación 4,3 a 9,5. Coincide.
- `propios.py` con `inventado.tsv`: 0 de 133 y 125. Coincide.
- El vocabulario, los pesos y el umbral salen solo de entrenamiento y validación; los repetidos se sacan antes de partir. Casi repetidos: ver H2.
- Regla del cambio de proporción, comparada con el Teorema 2 de Elkan: el signo está bien.
- Nada sale por la red. Ningún programa pisa archivos. Sin `$` sueltos fuera de código ni `\n` literales.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Colección y licencia (UCI) | página y ZIP | ✅ |
| Bayes, suavizado, logaritmos, palabras nuevas, precisión (SLP3 ap. B §B.1, §B.2, §B.7) | texto del PDF, borrador 19/8/2026: encabezados y pasajes buscados | ✅ |
| Bootstrap apareado (SLP3 §4.11) | texto del PDF, fragmento (el libro calcula un valor p; la guía usa un intervalo) | ✅ |
| Umbral por costos y proporción base (Elkan §1 y §3) | texto del PDF | ✅ |

## Hallazgos
**H1 (medio): `muestrear.py` rompe el correo en castellano.** Con un `.mbox` de ensayo dio: asunto `=?utf-8?q?Reuni=C3=B3n_ma=C3=B1ana...`, `None` sin asunto, `Se�ora` en latin-1, y del mensaje solo HTML quedó nada más que el asunto. El lector etiqueta basura y el modelo aprende de ella.
En `s-muestrear`, el import `import mailbox, random, sys` →
```
import email, html, mailbox, random, re, sys
from email import policy
```
y el `for m in mailbox.mbox(ruta, create=False):` con sus cuatro líneas →
```
    for m in mailbox.mbox(ruta, create=False, factory=lambda f: email.message_from_binary_file(f, policy=policy.default)):
        parte = m.get_body(preferencelist=("plain", "html"))
        cuerpo = ""
        if parte:
            try:
                cuerpo = parte.get_content()
            except (LookupError, ValueError):
                cuerpo = parte.get_payload(decode=True).decode("utf-8", "replace")
            if parte.get_content_type() == "text/html":
                cuerpo = html.unescape(re.sub(r"(?s)<(style|script).*?</\1>|<[^>]+>", " ", cuerpo))
        yield f"{m['subject'] or ''} {cuerpo[:2000]}"
```
Probado con los mismos cuatro mensajes: salen legibles.

**H2 (medio): hay spam casi igual de los dos lados y no lo dice.** Con semilla 1, 20 de los 106 spam de prueba (19 %) comparten el 80 % o más de sus palabras con un mensaje de entrenamiento (12 de 890 legítimos). La cifra de spam atrapado sale mejor que con campañas nuevas.
En `s-correr`, después de «y esto, 13.»:
- agregar: «Ojo: se sacan los textos iguales, no los parecidos. Cerca de uno de cada cinco spam de prueba tiene un casi calco en el entrenamiento (la misma campaña con otro nombre o premio): con spam nuevo, esperá atrapar menos.»

**H3 (menor): la regla de la otra proporción no dice su condición.** En `s-correr`, después de «donde L(p) = ln(p/(1−p)).»: agregar «Vale si cambia solo la proporción y no cómo son los mensajes, y si las probabilidades son creíbles.»

**H4 (menor): el 125 también sale de datos inventados.** En `s-propios`, al final: agregar «Las dos cifras son de mensajes inventados: no dicen nada de cuánto va a atrapar con los tuyos.»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 2 menores abiertos)

## Respuesta del autor (2026-12-25)
- H1: tu reemplazo, con dos cambios: los `.txt` se leen como UTF-8 o ANSI, y un charset desconocido cae en la misma regla. Probado con un `.mbox` propio: asuntos en Q y B, latin-1 codificado, solo HTML, adjunto y sin asunto salen legibles. Límite visto: un byte latin-1 crudo en un encabezado mal formado sale como «�».
- H2: `spam.py` avisa los casi calcos (80 % o más de las palabras del mensaje de prueba en uno de entrenamiento) y rehace la cuenta sin ellos. Mi medida da más que la tuya: semilla 1, 31 de 106 spam (62 de 75 sin ellos).
- H3 y H4: texto agregado.
- Para hacer lugar (tope de 15 pasos) se unieron `s-datos` y `s-inventado`, y `muestrear.py` quedó en `s-textos` y `s-muestrear`. Rearmado desde carpeta vacía.

## Cierre de ronda 2
Sobre `17fc1b0` (2026-12-25). Rearmado desde carpeta vacía siguiendo los pasos unidos y partidos.
- Cifras: semilla 1, 31 spam casi calcos y 62 de 75 (82,7 %) sin ellos; semillas 2 y 3, 84,9 % y 90,1 %. Las publica el `informe.txt` del lector. `propios.py`: 0 de 133 y 125.
- Los dos criterios: el del autor mide cuántas palabras del mensaje de prueba están en uno de entrenamiento (contención); el mío, parecido entre los dos conjuntos (Jaccard), más estricto: de ahí 31 contra 20. El texto describe el suyo correctamente. La contención marca además legítimos cortos (56 contra 12) que no son campañas repetidas; no cambia la conclusión.
- `.mbox` de ensayo con asuntos en B y Q, latin-1, adjunto, solo HTML, quoted-printable, charset desconocido, sin asunto y con CRLF, y `.txt` en ANSI: legibles. Un byte latin-1 crudo en un encabezado sale «�», como dice el autor.
- H1 a H4: **cerrados**.

**H5 (menor): el segundo bloque de `muestrear.py` no dice que va pegado al anterior.** Solo da `NameError`. En `s-muestrear`, antes del bloque de código:
- agregar: «Lo que sigue va en `muestrear.py`, debajo de lo del paso anterior.»

Estado del tema: OBSERVADO · 1 abierto (H5, menor)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
