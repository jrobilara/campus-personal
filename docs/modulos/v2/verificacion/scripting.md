# Verificación F4: Scripting: automatizar sin romper todo

- **Tema:** `servidores/scripting` (commit `280e7fd`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bloques extraídos del tema y corridos desde carpeta vacía (bash 5.2.21), con `TMPDIR` propio. `man bash`, `flock` y `systemd.timer` locales; ShellCheck SC2115, Ansible, PowerShell, MIT y crontab(5) bajados. `practica.yaml` pasado por `src/lib/texto-corto.ts` con KaTeX. Sin ShellCheck instalado: **no se pasó**. Sin builds. No activé temporizadores.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué hice |
|---|---|---|---|---|
| 1 | Separación de palabras, `pipefail`, `-u`, `${DIR:?}` | man bash | ✅ | ejecutado |
| 2 | `limites.sh`: salida y código 1; recetas grep, awk, sed | ejecución | ✅ | idénticas |
| 3 | Excepciones de `set -e` | man bash, `set -e` | ❌ | probadas una por una; ver M1 |
| 4 | `archivar.sh`: simulacro, marca, vacía, ruta vacía, `/`, espacios, guion inicial, salto de línea, dos a la vez, `.gz` distinto, TERM y KILL | ejecución | ✅ | códigos 0, 3, 2, 4, 5, 137, 143; no borró fuera de la carpeta de práctica. Ver m3 |
| 5 | SC2115 | página | ✅ | fragmento buscado |
| 6 | Ansible, PowerShell, `Persistent=`, cron `/bin/sh`, `flock -n`, código 0 | fuentes citadas | ✅ | fragmento buscado |
| 7 | Unidades de systemd | `systemd-analyze --user verify` | ✅ | solo avisó que el script no está en `~/bin` |
| 8 | Consigna del simulador (quinta muerte en 10 s) | `systemd.ts` | ✅ | leído en el código, no en pantalla |
| 9 | Práctica para casa | ejecución | ❌ | las órdenes andan, pero la página las muestra rotas: ver G1 |
| 10 | Ejercicios y trivia | — | ⚠️ | ver M2; trivia sin segunda respuesta defendible |

Materia 3654 (scripting en Bash, Awk, PowerShell): ✅.

## Hallazgos abiertos

**G1 (grave): KaTeX se come las órdenes de dos problemas.** En "texto corto" `$…$` es fórmula. Con el render del repo, `p-sc-practicar-archivar` queda `Z=[fórmula: (bash preparar.sh). Después, en orden: ./archivar.sh "]Z/logs"` y `p-sc-cortar` igual. No se pueden seguir. Con `` ` `` queda protegido.
- `p-sc-practicar-archivar`, enunciado nuevo:

```text
En una carpeta vacía tuya, guardá `archivar.sh` y `preparar.sh` del desplegable y corré `chmod +x archivar.sh`. Creá la zona con `Z=$(bash preparar.sh)`. Después, en orden: `./archivar.sh "$Z/logs"` (simulacro), `ls -A "$Z/logs"` (nada cambió), `./archivar.sh --aplicar "$Z/logs"`, otra vez la misma orden, `./archivar.sh --aplicar "$Z/vacia"` y `./archivar.sh --aplicar "$Z"`. Anotá qué hizo cada una y su código con `echo $?`.
```

- `p-sc-cortar`, enunciado nuevo (además, repetir con TERM pide una zona nueva: la anterior ya quedó archivada):

```text
Con los mismos scripts, creá otra zona con `Z=$(bash preparar.sh)` y corré `PAUSA=5 ./archivar.sh --aplicar "$Z/logs" & sleep 7; kill -KILL $!`; luego `ls -A "$Z/logs"`. Buscá el archivo `.parcial` y comprobá que hay un log ya comprimido y otro intacto. Volvé a correr `./archivar.sh --aplicar "$Z/logs"` y verificá con `gzip -t "$Z"/logs/*.gz` que todo quedó entero. Repetí en una zona nueva con `kill -TERM` y explicá la diferencia.
```

**M1 (medio): en `&&` y `||` el último comando sí corta.** `bash -c 'set -e; true && false; echo no'` termina con 1 sin imprimir.
- `e-sc-vf-e`, actual: `Hay excepciones: condiciones de if y while, listas con && y ||, comandos de una tubería que no son el último (sin pipefail) y negaciones con !.`
- Nuevo: `` Hay excepciones: las condiciones de `if`, `elif`, `while` y `until`; en una lista con `&&` u `||`, todos los comandos menos el que va después del último operador; en una tubería, los que no son el último (salvo que `pipefail` haga fallar el conjunto); y un resultado negado con `!`. ``

**M2 (medio): `e-sc-orden-archivar` admite otro orden.** Marca → temporal → candado → renombrar → borrar cumple el enunciado (el temporal es único por `mktemp`).
- Actual: `Ordená los pasos para archivar un log sin escribir en una carpeta que no corresponde y sin quedarte nunca sin una copia completa.`
- Nuevo: `Ordená los pasos para archivar un log sin escribir en una carpeta que no corresponde, sin que dos corridas trabajen a la vez sobre los mismos archivos y sin quedarte nunca sin una copia completa con su nombre definitivo.`

**M3 (medio): el texto no dice que PowerShell y Ansible van sin código probado.**
- Agregar al final de "Cuándo un script": `De PowerShell y de Ansible no hay código en este tema: acá no se probó ninguno; lo que se dice sale de su documentación.`

**m1 (menor): `p-sc-limites`, el arreglo del caso 5 no se ve** porque el script muere antes, en el 2.
- Nuevo enunciado: `` Guardá el primer bloque de código del tema como `limites.sh` y corré `bash limites.sh`. Primero separá en el caso 2 la declaración de la asignación, corré y explicá por qué ahora se corta ahí. Después comentá la línea que llama a `con_local`, reemplazá `((i++))` por `i=$((i+1))`, corré de nuevo y comprobá que llega a "no se llega acá". `` (probado).

**m2 (menor): temporizador de usuario sin avisarlo.** (De oficio.) Agregar tras `archivar.timer`: `` Son unidades de usuario (van en `~/.config/systemd/user/`); en un servidor sin sesión abierta hace falta además `loginctl enable-linger`. ``

**m3 (menor): `.candado` se abre truncando.** Si es un enlace puesto por otro, vacía el archivo de destino (probado dentro de la carpeta temporal). En `archivar.sh`: `exec 9>"$dir/.candado"` → `exec 9>>"$dir/.candado"` (probado: el destino queda intacto).

Estado del tema: OBSERVADO · 7 abiertos

## Cierre de ronda 2
Revisado `68926ff`. G1, M1 a M3 y m1 a m3 cerrados.

- Todos los textos con `$` de `practica.yaml` pasados por `texto-corto.ts`: ninguno se vuelve fórmula y las órdenes se leen como se escriben.
- `p-sc-practicar-archivar`, `p-sc-cortar` (KILL y TERM) y `p-sc-limites` corridos al pie de la letra con los bloques nuevos: hacen lo que dicen.
- `archivar.sh` con `9>>`: dos a la vez (la segunda sale con 4), cortado, repetido (0 archivados) y `.candado` enlazado (destino intacto).
- `ordenar`, pares vecinos con el enunciado nuevo: candado antes de la marca escribe en carpeta sin verificar; temporal antes del candado deja dos corridas sobre el mismo log; renombrar antes del temporal es imposible; borrar antes de renombrar deja sin copia con nombre definitivo. Un solo orden.
- `man-loginctl`: `enable-linger` leído en la URL citada y en la página local.

Estado del tema: APROBADO · 0 abiertos
