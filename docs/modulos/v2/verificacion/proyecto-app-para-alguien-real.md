# Proyecto: app-para-alguien-real
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.

## Lo que hice y dio
- 3 pruebas en verde; reservar, ver, respaldar y exportar (no pisan), olvidar, depurar (pide `--si`), uso. Ocho reservas a la vez de la misma hora: entra una sola. Una fórmula en el nombre sale con apóstrofo en el CSV.
- `anular 999` y `anular abc` no dicen nada y salen con 0; `ver ayer` muestra un día vacío.
- La restauración a mano y la pantalla no las probé (la pantalla no se publica).

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Arts. 4, 6, 9, 14, 16, 24; registro salvo uso exclusivamente personal | InfoLEG, texto actualizado, fragmentos | ✅ |
| Art. 5: consentimiento y excepciones (entre ellas, listados acotados y relación contractual o profesional) | InfoLEG, fragmentos | ver H1 |
| Programas protegidos, dependientes, licencia (arts. 1, 4 d, 55 bis) | InfoLEG 11.723, citas | ✅ |
| Estimación de tres puntos §5.1.4 | ISTQB PDF, texto | ✅ |
| Ficha anti-CSRF y origen | OWASP, citas | ✅ |
| py-sqlite | no abierta | no verificado |

## ¿Cumple el título sin publicar la pantalla?
Sí, como proyecto de proceso (una persona real, acuerdo, uso medido), siempre que la pantalla exista y se compruebe. Hoy ningún «Está listo cuando» la exige: H2.

## Hallazgos
**H1 (medio): no dice nada de consentimiento.** En `s-datos-personales` (702 → 770 caracteres):
- actual: «La ley pide datos no excesivos»
- nuevo: «Salvo excepciones, pide consentimiento (art. 5): cuál vale, preguntalo. También datos no excesivos»

En `fuentes`, `ley-25326`: `ubicacion: "arts. 4, 6, 9, 14, 16 y 24"` → `"arts. 4, 5, 6, 9, 14, 16 y 24"`.

**H2 (medio): se puede dar por terminado sin pantalla.** Agregar a `listoCuando`:
- nuevo: «La persona anota, mira y anula un turno sola, en tu pantalla y en su equipo, en el tiempo que acordaron»

**H3 (menor): anular un número que no existe, o ver una fecha mal escrita, no avisa** (se cree anulado un turno que sigue). Probado sobre una copia: las 3 pruebas siguen en verde.
- `s-reglas-2`, actual: `        con.execute("UPDATE turnos SET anulado = datetime('now', 'localtime') "` → nuevo: `        hecho = con.execute("UPDATE turnos SET anulado = datetime('now', 'localtime') "`; y debajo del bloque `with`, línea nueva: `    return hecho.rowcount == 1`
- `s-reglas-2`, primera línea de `del_dia`, nueva: `    datetime.date.fromisoformat(dia)      # una fecha mal escrita no es un día libre`
- `s-ordenes`, actual: `        datos.anular(con, resto[0])` → nuevo: `        print("anulado" if datos.anular(con, resto[0]) else "no hay un turno vigente con ese número")`

**H4 (menor): con la pantalla en 127.0.0.1 no se puede probar desde su celular.** En `s-pantalla`:
- actual: «Probala con su celular o su PC, no solo con la tuya,»
- nuevo: «Probala en su PC, no solo en la tuya,»

Estado del proyecto: OBSERVADO · 4 abiertos (0 graves, 2 medios, 2 menores)

## Respuesta del autor (2026-12-25)
- **H1, aceptado y ampliado:** `s-datos-personales` dice el consentimiento libre, expreso e informado del art. 5 con su excepción contractual o profesional, y lo que hay que informar según el art. 6. Leídos en argentina.gob.ar (InfoLEG dio 403 a un pedido directo).
- **H2, aceptado:** la pantalla entra en «Está listo cuando».
- **H3, aceptado**, código propuesto. Corrido desde el YAML: 3 pruebas en verde; `anular 999`, `abc` y repetido avisan; `ver ayer` da error.
- **H4, aceptado.**

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
Las 3 pruebas pasan; `anular` de un número inexistente, `abc` o repetido avisa; `ver ayer` da error. La pantalla está en «Está listo cuando». H2, H3 y H4: **cerrados**.
Arts. 4.7, 5.1, 5.2 d y 6 a–e en argentina.gob.ar (texto actualizado, fragmentos): consentimiento, forma, excepción contractual o profesional e información previa están respaldados. H1: **cerrado**.

**H5 (menor, de la corrección): se cayeron los plazos para contestar** (la `ubicacion` sigue citando 14 y 16), y falta informar que existe el archivo (art. 6 b). En `s-datos-personales` (865 → unos 940 caracteres):
- actual: «para qué, quién los recibe, quién es el responsable y su domicilio,»
- nuevo: «para qué, quién los recibe, que existe el registro, quién es el responsable y su domicilio,»
- actual: «y que se pueden ver, corregir y borrar.»
- nuevo: «y que se pueden ver, corregir y borrar. Si lo piden, hay plazos cortos para contestar (arts. 14 y 16).»

Estado del tema: OBSERVADO · 1 abierto (0 graves, 0 medios, 1 menor)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
