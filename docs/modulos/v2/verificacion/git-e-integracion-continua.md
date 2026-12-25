# Verificación F4: Git e integración continua

- **Tema:** `software-gestion/git-e-integracion-continua`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 5 medios, 5 menores)

**Método.** Git 2.43.0. Los bloques `bash` del tema, en orden, en una carpeta temporal: salidas como se dicen. En otros repositorios de prueba (nombre y correo por orden): `restore`, `restore --staged`, `commit --amend`, rescate por reflog, `reset --soft`, `revert`, push rechazado y `pull --rebase` contra un remoto local, p-conflicto-rebase. **No corrí `reset --hard` ni ningún push forzado** (control de esta PC): se revisaron contra Pro Git §7.7 y `man git-push`. No toqué la configuración global. El flujo no se ejecutó en GitHub.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | Commit: árbol, autor, padre, mensaje | progit-objetos | §10.2 | ✅ | fragmento citado por WebFetch y corrida |
| 2 | Rama: puntero movible | progit-ramas | §3.1 | ✅ | fragmento citado por WebFetch |
| 3 | Conflicto, marcas, fast-forward, dos padres | progit-ramas | §3.2 | ✅ | fragmento citado por WebFetch y corrida |
| 4 | No rebasar lo compartido | progit-ramas | §3.6 | ✅ | fragmento citado por WebFetch |
| 5 | `merge --abort` puede no reconstruir | git-merge | --abort | ✅ (orden del aviso: H4) | man 2.43.0 |
| 6 | Rebase crea commits nuevos; lados invertidos | git-rebase | ours/theirs | ✅ | man y corrida (rojo bajo HEAD) |
| 7 | Fila restore: se pierde | progit-deshacer | §2.4 | ✅ (H4) | fragmento citado por WebFetch y corrida |
| 8 | Fila restore --staged: «Nada» | — | tabla | ⚠️ H3 | corrida propia |
| 9 | Fila amend: el commit queda suelto | progit-deshacer | §2.4 | ✅ | fragmento citado por WebFetch y corrida |
| 10 | Fila reset --soft | progit-deshacer | §7.7 | ✅ | fragmento citado por WebFetch y corrida |
| 11 | Fila revert | git-revert | Description | ✅ | man y corrida |
| 12 | `reset --hard` pisa archivos sin vuelta | progit-deshacer | §7.7 | ✅ | fragmento citado por WebFetch; NO corrido |
| 13 | Reflog y rescate | progit-deshacer | §10.7 | ✅ | fragmento citado por WebFetch y corrida |
| 14 | 30 días para lo inalcanzable | git-gc | gc.reflogExpireUnreachable | ✅ | man 2.43.0 |
| 15 | Forzar borra ajenos; `--force-with-lease` y fetch de fondo | git-push | --force-with-lease | ✅ (H10) | man 2.43.0; NO corrido |
| 16 | Clave: revocar primero; quedan copias; borrar no alcanza | github-secretos | página | ✅ | fragmento citado por WebFetch y corrida de `git show` |
| 17 | Integrar a diario, build con pruebas, arreglar primero, rápido | fowler-ci | artículo (18/1/2024) | ✅ | fragmento citado por WebFetch |
| 18 | Cambios chicos se revisan mejor | swe-revision | cap. 9 | ✅ | fragmento citado por WebFetch |
| 19 | `checkout@v6` existe, es node24 y la doc lo muestra | github-python | ejemplo | ✅ (el README ya muestra v7) | fragmento citado por WebFetch y action.yml |
| 20 | `setup-python@v5` existe y la doc lo muestra | github-python | ejemplo | ⚠️ H1 | fragmento citado por WebFetch, action.yml y aviso de GitHub sobre Node 20 |
| 21 | Permisos del flujo | — | YAML | ⚠️ H2 | YAML parseado |
| 22 | «la orden de la última línea sí, en local» | — | Formal | ⚠️ H6 | acá `python` no existe |
| 23 | Entrega contra despliegue continuo | fowler-cd | artículo | ✅ | fragmento citado por WebFetch |
| 24 | SemVer | semver | resumen | ✅ | fragmento citado por WebFetch |
| 25 | Mantenimiento | toronto | Types of Maintenance | ⚠️ H9 | pasaje leído en el original (PDF, pdftotext) |
| 26 | DORA: cuatro más retrabajo; no usar de objetivo | dora | página (5/1/2026) | ✅ | fragmento citado por WebFetch |
| 27 | SimGrafo: app pide numpy y requests; openssl puede ir antes que zlib | código | grafo | ✅ | código leído |
| 28 | e-orden-conflicto: cambié cada par vecino | — | practica.yaml | ✅ un solo orden | 2-3 «ese contenido»; 3-4 lo fija el enunciado; 1-2 y 4-5 imposibles |
| 29 | e-parejas-deshacer, e-tasa-fallos (15), e-borrar-clave, 6 trivias | varias | practica.yaml | ✅ | resueltos |
| 30 | p-conflicto-rebase | git-rebase | ours/theirs | ⚠️ H7 | corrida propia |
| 31 | p-ci-propio | github-python | ejemplo | ⚠️ H5 | leído; no ejecutado en GitHub |

## No comprobado

- `git reset --hard` y los push forzados: no corridos.
- El flujo de GitHub Actions y `p-ci-propio` en GitHub: no ejecutados.

## Hallazgos abiertos

### H1 (medio): `setup-python@v5` corre sobre Node 20, ya retirado

**Dónde:** `tema.mdx`, flujo. Su `action.yml` dice `node20`; GitHub anunció el retiro de Node 20 de los runners para el 23/9/2026. La página de la guía todavía muestra v5, pero el README de la acción muestra v7. v6 ya es Node 24.

Actual:

````text
      - uses: actions/setup-python@v5
````

Nuevo:

````text
      - uses: actions/setup-python@v6
````

### H2 (medio): el flujo no limita permisos

**Dónde:** `tema.mdx`, flujo. Los README de `checkout` y `setup-python` recomiendan `contents: read`.

Actual:

````text
on: [push, pull_request]
jobs:
````

Nuevo:

````text
on: [push, pull_request]
permissions:
  contents: read
jobs:
````

### H3 (medio): `restore --staged` sí puede perder algo

**Dónde:** `tema.mdx`, tabla. Si editaste después de `git add`, la versión preparada se descarta (comprobado en repositorio de prueba).

Actual:

````text
| Sacar del área de preparación (*staging*) | `git restore --staged archivo` | igual | Nada; el archivo queda editado |
````

Nuevo:

````text
| Sacar del área de preparación (*staging*) | `git restore --staged archivo` | igual | El archivo en disco no cambia. Si lo editaste después de prepararlo, la versión preparada se descarta |
````

### H4 (medio): el aviso llega después de la orden

**Dónde:** `tema.mdx`, «Deshacer» y `merge --abort`. Para quien copia, el aviso tiene que ir antes.

Actual:

````text
### Deshacer: primero preguntá si ya lo compartiste

...

Si querés abandonar en medio del conflicto, `git merge --abort`; con cambios sin commitear antes de unir, puede no poder reconstruirlos<Cita f="git-merge" />.
````

Nuevo:

````text
### Deshacer: primero preguntá si ya lo compartiste

Antes de copiar nada: `git restore archivo` borra para siempre los cambios sin preparar de ese archivo. Mirá `git diff` primero.

(tabla sin cambios)

...

Antes de unir, commiteá: si había cambios sin commitear, abandonar puede no reconstruirlos. Para abandonar en medio del conflicto está `git merge --abort`<Cita f="git-merge" />.
````

### H5 (medio): con solo «las pruebas» el flujo falla por importación

**Dónde:** `practica.yaml`, `p-ci-propio`. Falta el archivo de la función y la ruta del flujo.

Actual:

````text
subí las pruebas del tema anterior y el archivo pruebas.yml.
````

Nuevo:

````text
subí descuentos.py (ya corregido, con >=), test_descuentos.py y el flujo en .github/workflows/pruebas.yml.
````

### H6 (menor): la orden probada en local fue `python3`

**Dónde:** `tema.mdx`, bajo el flujo. En esta PC `python` no existe; FUENTES anota `python3`.

Actual:

````text
No lo ejecuté en GitHub; la orden de la última línea sí, en local.
````

Nuevo:

````text
No lo ejecuté en GitHub; en local probé las pruebas con `python3 -m unittest -v`.
````

### H7 (menor): falta decir la rama inicial y que la identidad es local

**Dónde:** `practica.yaml`, `p-conflicto-rebase`. Sin `-b main`, Git 2.43 puede crear `master`; «nombre inventado» puesto con `--global` pisaría el del lector.

Actual:

````text
creá un repositorio con nombre y correo inventados y commiteá color.txt con azul.
````

Nuevo:

````text
creá un repositorio con git init -b main, poné nombre y correo inventados solo en él (git config, sin --global) y commiteá color.txt con azul.
````

### H8 (menor): tres secciones de Pro Git con un solo enlace (§2.4)

**Dónde:** `tema.mdx`, fuente `progit-deshacer`. Las ubicaciones son correctas, pero el enlace no lleva a §7.7 ni a §10.7.

Actual:

````text
    ubicacion: "§2.4, §7.7 y §10.7"
````

Nuevo:

````text
    ubicacion: "§2.4; §7.7 en /book/en/v2/Git-Tools-Reset-Demystified; §10.7 en /book/en/v2/Git-Internals-Maintenance-and-Data-Recovery"
````

### H9 (menor): la fuente da cuatro tipos de mantenimiento

**Dónde:** `tema.mdx`, Versiones. Falta el preventivo.

Actual:

````text
El mantenimiento puede ser **correctivo** (fallas), **adaptativo** (cambió el entorno) o **perfectivo** (mejoras)
````

Nuevo:

````text
El mantenimiento puede ser **correctivo** (fallas), **adaptativo** (cambió el entorno), **perfectivo** (mejoras) o **preventivo** (evitar problemas futuros)
````

### H10 (menor): no dice si lo pisado por un envío forzado vuelve

**Dónde:** `tema.mdx`, tras la tabla. 

Actual:

````text
Forzar un envío puede borrar commits ajenos.
````

Nuevo:

````text
Forzar un envío puede borrar del remoto commits ajenos; se recuperan solo si alguien conserva una copia.
````

**Estado del tema: OBSERVADO** (10 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff c4f5b9d..fd255ba`)

**Actions.** Páginas de versiones (WebFetch): `checkout` v7.0.1 marcada «Latest» y `setup-python` v7.0.0 y v7.1.0, ninguna como pre-release. `action.yml` de las dos v7: `node24`. `python-version` sigue siendo entrada; lo que v7 quita (`pip-install`) no se usa. El YAML parsea con `permissions: contents: read`. La guía de GitHub sigue en v6/v5 y el tema dice que las versiones salen de los README. No se ejecutó en GitHub.

**Avisos.** Tabla (la pérdida va antes de la orden), `git diff` antes de `restore`, `merge --abort`, rebase, `reset --hard`, envío forzado y el aborto de p-conflicto-rebase: antes de la orden. En `pull --rebase` va pegado a la orden y no hay pérdida definitiva. `merge --abort` descarta la resolución a mano: comprobado en repositorio de prueba.

**p-ci-propio**, solo con el enunciado y un remoto local: 3 en verde, commit de los tres archivos, con `>` un clon limpio falla `10000 != 9000`, `git revert` lo arregla. Preventivo: coincide con la diapositiva de Toronto. Pro Git: tres fuentes, cada cita con su sección. YAML: nada cortado. `reset --hard` y push forzado siguen sin correr.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (db5338a) | `setup-python@v7` y `checkout@v7` |
| H2 | CERRADO (db5338a) | `permissions` |
| H3 | CERRADO (db5338a) | la fila dice qué se descarta |
| H4 | CERRADO (db5338a) | avisos antes |
| H5 | CERRADO (db5338a) | enunciado completo |
| H6 | CERRADO (db5338a) | dice `python3 -m unittest -v` |
| H7 | CERRADO (db5338a) | `git init -b main`, sin `--global` |
| H8 | CERRADO (db5338a) | `progit-reset` y `progit-datos` |
| H9 | CERRADO (fd255ba) | preventivo |
| H10 | CERRADO (db5338a) | «vuelven solo si alguien conserva una copia» |

Hallazgos nuevos: ninguno.

**Estado del tema: APROBADO · 0 abiertos**

## Cierre final (2026-12-25, director)
El build estricto pide un simulador en la intuición (I8): el que ya estaba en la parte formal pasó ahí, con la explicación de *pipeline* delante. El simulador y su consigna no cambiaron.

Estado del tema: APROBADO · 0 abiertos
