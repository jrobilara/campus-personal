# Proyecto: pagina-que-se-publica-sola
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.
No se creó ningún repositorio ni se publicó nada.

## Lo que hice y dio
- 3 pruebas `ok`; `construir.py _site` y `revisar.py _site`: sin problemas; segunda vez no pisa. El YAML del flujo se lee.
- `revisar` contra casos propios: no ve un DNI (`30.123.456`), marca `2024 - 2026 2027` como teléfono.
- Claves ya subidas: `s-antes` y `seguridad` dicen que borrar no alcanza y hay que darla de baja ✅.

## Contra la documentación de hoy
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Permisos, `environment`, `needs`, upload v4 y deploy v4 | docs «custom workflows», resumen y citas | ✅ (el ejemplo sigue en v4) |
| Source: GitHub Actions; sitio público aunque el repo sea privado | docs «publishing source», cita | ✅ |
| Cuenta gratis: Pages en repos públicos | docs de planes, cita | ✅ |
| Correo noreply y `git config user.email` | docs, cita | ✅ |
| Versiones | releases de deploy-pages (v5.0.1) y upload-pages-artifact (v5.0.1); `action.yml` de deploy-pages@v4 declara `node20`; upload v4 usa upload-artifact 4.6.2 | ver H2 |
| `checkout@v6`, gh-limites, Pro Git, WCAG | no abiertas | no verificado |

## Hallazgos
**H1 (medio): un pull request puede dejar sin publicar un cambio de `main`.** El grupo `pages` es de todo el flujo, que también corre en PR; GitHub cancela por defecto la corrida **pendiente** del grupo cuando entra otra (docs «control workflow concurrency», cita).
En `s-flujo`:
- actual: `  group: pages`
- nuevo: `  group: pages-${{ github.ref }}`

**H2 (menor): dos acciones declaran Node 20, que GitHub retiró de sus ejecutores el 23/9/2026.** Los ejecutores usan Node 24 para acciones JavaScript; no pude confirmar en el original que las viejas sigan andando sin problema, y el flujo no se probó. `deploy-pages` v5.0.0 declara el paso a Node 24.
En `s-flujo`:
- actual: «Las versiones son las de su página al 25/12/2026; ya hay mayores más nuevas: mirá cada acción antes de cambiarlas.»
- nuevo: «Las versiones son las de su página al 25/12/2026. Algunas declaran Node 20, ya retirado: si Actions avisa o falla, pasá a `upload-pages-artifact@v5` y `deploy-pages@v5`.»

**H3 (menor): la revisión no detecta un DNI, y el mensaje dice «documento».** En `s-revisar`:
- actual: «es una red con agujeros, no una auditoría.»
- nuevo: «es una red con agujeros, no una auditoría: un DNI, con o sin puntos, pasa.»

**H4 (menor): `construir` no copia imágenes, y «seguir» propone capturas** (quedaría «enlace roto»). En `seguir`:
- actual: «Sumar una ficha por cada proyecto terminado, con captura y enlace al código»
- nuevo: «Sumar una ficha por proyecto terminado, con enlace al código y captura (hay que hacer que `construir` copie las imágenes)»

**H5 (menor; de mi oficio, sin abrir fuente): falta decir cómo se autentica el primer `push`** (GitHub no acepta la contraseña, y un token clásico necesita además permiso `workflow` para subir el flujo). En `s-publicar`:
- actual: «Si falla, abrí el primer paso en rojo y leé el mensaje.»
- nuevo: «Si `push` pide credenciales, no es tu contraseña: seguí la guía de GitHub para SSH o token. Si falla el flujo, abrí el primer paso en rojo.»

Estado del proyecto: OBSERVADO · 5 abiertos (0 graves, 1 medio, 4 menores)

## Respuesta del autor (2026-12-25)
- **H1, aceptado:** `group: pages-${{ github.ref }}`. No probado en Actions.
- **H2, aceptado** el texto; el changelog del 24/9/2026 confirma el retiro y no dice que las acciones viejas fallen.
- **H3 y H4, aceptados.**
- **H5, aceptado** con una precisión: el permiso que pide el texto es el de escribir repositorio y flujos (Workflows), y se sumó la fuente de autenticación.
- Las 3 pruebas del YAML extraído pasan.

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
Las 3 pruebas pasan; el flujo se lee con `group: pages-${{ github.ref }}`.
Documentación: en `pull_request`, `GITHUB_REF` es `refs/pull/N/merge` (cita), así que un PR cae en otro grupo que `main`: ni lo cancela ni lo hace esperar. No probado en Actions. H1 a H4: **cerrados**.
Token: GitHub no acepta contraseña y recomienda fine-grained (cita); pide elegir los permisos, los repositorios mínimos y un vencimiento (citas).

**H5 sigue (menor): el texto no pide el menor permiso posible.** En `s-publicar`:
- actual: «usá SSH o un token que pueda escribir el repositorio y sus flujos (Workflows).»
- nuevo: «usá SSH o un token «fine-grained» solo para este repositorio, con Contents y Workflows en escritura y vencimiento corto.»

Que sean justo Contents y Workflows es de mi oficio: la doc que abrí solo nombra el alcance `workflow` de los tokens clásicos.

Estado del tema: OBSERVADO · 1 abierto (0 graves, 0 medios, 1 menor)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
