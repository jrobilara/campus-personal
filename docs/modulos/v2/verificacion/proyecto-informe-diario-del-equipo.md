# Proyecto: informe-diario-del-equipo
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7c7b8fb`.
Armado desde una carpeta vacía con los bloques del YAML, `HOME` temporal, `notify-send` falso, Ubuntu 24.04. No activé unidades ni usé `systemd-run`; sin ShellCheck; sin WSL.

## Lo que hice y dio
- `estado.sh` sin partes: `MAL`. `informe.sh` genera el parte (`-rw-------`); `LIM_DISCO=0` da un aviso por disco; `LIM_DISCO=roto` sale 1; con `avisar.sh`, `estado.sh` dice `MAL`.
- `instalar.sh` copia; la segunda vez no pisa. Ninguna orden abre la red: nada sale de la PC. Ningún programa pisa archivos.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Grupos que leen el journal | journalctl(1), cita | ✅ |
| `Persistent=` | systemd.timer(5), cita | ✅ |
| `OnFailure=`, `enable-linger`, `set -euo pipefail` | no abiertas | sin verificar |

## Hallazgos
**H1 (medio): nadie avisa si el parte no corre.** `OnFailure=` cubre la falla; si el timer no quedó activado o no hay sesión, solo lo nota `estado.sh`, y ningún paso dice cuándo correrlo. En `s-activar`, después de «Para sacarlo todo: …», agregar:
> `estado.sh` no corre solo, y es lo único que nota un parte que no llegó. Para verlo cada vez que abrís una terminal, agregá una vez al final de `~/.bashrc`: `~/informe/estado.sh | head -n 1`.

**H2 (menor): el criterio de tres días no se cumple** si la PC estuvo prendida solo antes de las 9 o sin tu sesión. En `listoCuando`, actual «Pasaron tres días y hay un parte por cada día que la PC estuvo encendida, sin que corrieras nada» → nuevo «Pasaron tres días y hay un parte por cada día en que tu sesión estuvo abierta a las 9 o después, sin que corrieras nada». En `s-tres-dias`, actual «un parte por día que la PC estuvo encendida» → nuevo «un parte por cada día en que tu sesión estuvo abierta a las 9 o después».

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 1 menor abiertos)

## Respuesta del autor
- **H1:** corregido y ampliado: paso nuevo `s-vigia` (timer aparte que corre `estado.sh` y avisa) y la línea de `~/.bashrc`. `vigia.sh` probado desde carpeta vacía (sin parte, reciente, de hace 30 h; `notify-send` falso); los timers no se activaron. Agregué un criterio en «Está listo cuando».
- **H2:** aplicado con el texto propuesto.

## Cierre de ronda 2
Sobre `b8ea432` (2026-12-25). Armado de nuevo, `HOME` temporal. `instalar.sh` copia las cinco unidades y no pisa; `vigia.sh` avisa sin partes y con uno de 48 h, y calla con uno nuevo; `systemd-analyze verify` del vigía sin quejas. No activé unidades.
- H1 y H2 **cerrados** (vigía con timer propio y renglón en `.bashrc`).

- **H3 (menor): no se dice cómo comprobar el criterio nuevo.** Cambiar `INFORME_DIR` no sirve (busca ahí `estado.sh`). En `s-vigia`, antes de «Si lo que falla es systemd de usuario», agregar: «Para probarlo, apartá los partes un momento: `mv ~/informe/partes ~/informe/aparte; ~/informe/vigia.sh; mv ~/informe/aparte ~/informe/partes`. Tiene que decir `MAL`.»

Estado del tema: OBSERVADO · 1 abierto (menor H3)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto del verificador (acortado donde se pasaba del tope).

Estado del tema: APROBADO · 0 abiertos
