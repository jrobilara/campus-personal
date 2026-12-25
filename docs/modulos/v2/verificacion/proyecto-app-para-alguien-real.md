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
