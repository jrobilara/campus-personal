# Validación final de la ampliación, tanda A (datos, arquitecturas, servidores, software y gestión)

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 1c63a96
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: A1 a A8; 0 graves, 3 medios, 5 menores)

| Área | Veredicto |
|---|---|
| Análisis de datos (series, modelo relacional, warehouse) | aprobada; un menor de `minutos` |
| Arquitecturas (APIs, datos distribuidos) | aprobada con un medio (A1) |
| Servidores (scripting, virtualización) | aprobada con un medio (A2) y un menor (A4) |
| Software y gestión (seis temas) | aprobada con un medio (A3) y tres menores |

No encontré datos falsos, cuentas mal, órdenes alternativos ni trivia con dos respuestas. Los tres medios son cosas que faltan o se leen mal justo donde equivocarse cuesta: cobrar dos veces, una tarea nocturna que nunca corre y un plazo legal en una frase rota.

## Qué miré de verdad

- **Los 13 temas enteros**, con ejercicios, tarjetas, casos, problemas y trivia. De los informes del contraste leí dos completos: scripting y plata.
- **Lo que puede hacer daño:** las órdenes de Git y `archivar.sh`, **solo leyendo** (ver "Lo que no comprobé"); la migración de la planilla; la clave de idempotencia; las leyes.
- **Corrido acá** (Python 3.12, SQLite, bash): el SQL de modelo relacional y de warehouse, `cobros.py` (demo y los dos problemas con `curl`), `quorum.py`, los bloques de diseño con sus pruebas y `p-rubro-exento`, `p-mutantes`, `p-dos-conexiones`, `p-ver-el-plan`, `p-correlacion-espuria`, `p-origen-movil`, `p-dd-anillo`, el espacio de nombres, las capas de qemu y la paridad. Todo da lo que dice el texto.
- **Rehecho por cuenta propia:** índices estacionales, restos, los ocho primeros rezagos (el 4 es el mayor, 0,55), MAE y MAPE de la tabla de pronósticos.

### Citas contrastadas

Páginas y PDF bajados y pasaje buscado en el texto completo.

| Tema | Pasajes confirmados |
|---|---|
| series | FPP3: ACF con tendencia, castigo del MAPE, índices que suman cero |
| modelo relacional | PostgreSQL 18 §5.5.4 y §5.5.5 (índices); SQLite, aislamiento serializable |
| warehouse | Kimball, semiaditivas y cocientes; MongoDB, embeber o referenciar |
| APIs | borrador Idempotency-Key 09 (21 de noviembre de 2026) §2.3 a §2.4; RFC 9700 §2.1, §2.4 y §4.3.2; OpenAPI 3.2.1 (10 de septiembre de 2026) |
| datos distribuidos | PostgreSQL 17 §26.2.8; Cassandra, lecturas de quórum monótonas; Raft §2 y §8 |
| scripting | ShellCheck SC2115; `loginctl enable-linger` |
| virtualización | AWS, qué se cobra con la máquina detenida; md(4), RAID 6 |
| requisitos | NASA, apéndice C |
| diseño | Parnas, conclusión; Cornell, Observer |
| pruebas | ISTQB, límites de 2 y 3 valores; Inozemtseva y Holmes, correlación baja a moderada |
| Git | git-rebase (lados invertidos, uniones que se descartan), git-merge (`--abort`), git-gc (30 días), DORA, README de `checkout` y `setup-python` (los dos en v7) |
| gestión | MIT, margen; Scrum Guide, un mes y 10 o menos; Kanban Guide de mayo de 2025 |
| plata | Ley 25.326 arts. 5, 14 y 16; 25.506 arts. 2, 5, 7 y 9; 11.723 arts. 4 y 72; Código Penal arts. 153 bis, 157 bis y 183; licencia MIT |

Las leyes se leyeron en los textos actualizados de argentina.gob.ar. Ninguna cita dice algo distinto de lo que afirma el tema.

### Ejercicios

- **Numéricos:** los 22, con la cuenta rehecha. Coinciden, y también los valores de los errores comunes que rehíce.
- **`ordenar`:** los 11. Ningún intercambio de pasos vecinos es defendible con el enunciado como está.
- **Trivia y opción múltiple:** todas, buscando una segunda respuesta. Ninguna.

### Coherencia y enlaces

Sin contradicciones con `resiliencia-y-cap` (métodos idempotentes, clave estable, CAP atómica), `contenedores-docker` (núcleo compartido, capas), `sql-analitico`, `http-y-tls` (401, 403, 404) ni `forensia-digital` (153 bis). El único enlace interno, en diseño, tiene la forma correcta. Los prerrequisitos existen, y toda fuente citada está en la ficha.

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/`.

### A1 · MEDIO · `arquitecturas/apis/tema.mdx`, «Cobrar una sola vez»
Dice que la clave se repite en cada reintento y no que puede vencer. Quien reintente después de ese plazo cobra dos veces creyéndose protegido. El borrador citado lo trata en §2.3.

- **Actual:** «`409` si sigue en curso y `422` si la clave llega con otro contenido<Cita f="idem-draft" loc="§2.6 y §2.7" />.»
- **Nuevo:** «`409` si sigue en curso y `422` si la clave llega con otro contenido<Cita f="idem-draft" loc="§2.6 y §2.7" />. Ojo: el servidor puede borrar las claves viejas, y debería publicar cada cuánto<Cita f="idem-draft" loc="§2.3" />. Pasado ese plazo, la misma clave ya no protege: antes de reintentar, consultá si el cobro existe.»

### A2 · MEDIO · `servidores/scripting/tema.mdx`, «Programarlo»
Da los dos archivos de systemd y no dice cómo activarlos. Siguiéndolo al pie de la letra, la tarea no corre nunca y nada avisa.

- **Actual:** «Son unidades de usuario (van en `~/.config/systemd/user/`); en un servidor sin sesión abierta hace falta además `loginctl enable-linger`»
- **Nuevo:** «Son unidades de usuario (van en `~/.config/systemd/user/`). Guardar los archivos no alcanza: corré `systemctl --user daemon-reload` y `systemctl --user enable --now archivar.timer`, y comprobá la próxima hora con `systemctl --user list-timers`<Cita f="man-systemctl" />. En un servidor sin sesión abierta hace falta además `loginctl enable-linger`»

La cita necesita su fuente:

- **Actual:** «  - id: man-loginctl»
- **Nuevo:** «  - id: man-systemctl
    tipo: doc-oficial
    autor: systemd (Linux man-pages)
    titulo: systemctl(1)
    url: https://man7.org/linux/man-pages/man1/systemctl.1.html
    ubicacion: enable, daemon-reload y list-timers
  - id: man-loginctl»

### A3 · MEDIO · `software-gestion/plata-normas-y-leyes/tema.mdx`, «Datos personales»
Al cerrar H6 la frase quedó rota: «el plazo de la ley es de diez días corridos (…) y rectificación o supresión (cinco días hábiles)». Se puede leer que los diez días valen también para borrar. El art. 16 cuenta cinco días hábiles desde el reclamo.

- **Actual:** «<Cita f="ley-25326" loc="art. 14" /> y rectificación o supresión (cinco días hábiles)<Cita f="ley-25326" loc="art. 16" />.»
- **Nuevo:** «<Cita f="ley-25326" loc="art. 14" />. También puede pedir que corrijas sus datos o, cuando corresponda, que los borres: ahí tenés cinco días hábiles desde que recibís el reclamo<Cita f="ley-25326" loc="art. 16" />.»

### A4 · MENOR · `servidores/scripting/tema.mdx`, límite de `archivar.sh`
Se ensayaron cortes del proceso, no de la luz. El script no espera a que la copia baje al disco antes de borrar el original (de oficio), y «cortar a la mitad» invita a creer que sí lo cubre.

- **Actual:** «porque lo que entre entre la copia y el borrado se pierde.»
- **Nuevo:** «porque lo que entre entre la copia y el borrado se pierde. Tampoco probé un corte de luz: el script no espera a que la copia baje al disco antes de borrar el original.»

### A5 · MENOR · `software-gestion/git-e-integracion-continua/tema.mdx`, `git pull --rebase`
El tema enseña a resolver una unión a mano y después recomienda `git pull --rebase`, que por defecto descarta los commits de unión: el conflicto ya resuelto puede volver a aparecer. No se pierde nada confirmado, pero desconcierta. Está en git-rebase, `--rebase-merges`.

- **Actual:** «(reescribe tus commits locales sin enviar; los viejos quedan en el reflog) y volvé a enviar.»
- **Nuevo:** «(reescribe tus commits locales sin enviar; los viejos quedan en el reflog) y volvé a enviar. Si entre esos commits hay una unión, usá `git pull --no-rebase`: el rebase descarta los commits de unión y puede pedirte otra vez el conflicto que ya resolviste<Cita f="git-rebase" loc="--rebase-merges" />.»

### A6 · MENOR · `analisis-datos/warehouse-y-nosql/tema.mdx`, `minutos`
La guía de estilo de v1 fija la cuenta: palabras / 200, más 2 por simulador y 1 por ejercicio, redondeado a 5. Da 14 sin contar el código y 16 contándolo. Los que se pasan en 5 los dejo, como en Informática.

- **Actual:** «minutos: 25»
- **Nuevo:** «minutos: 15»

### A7 · MENOR · `software-gestion/pruebas-y-calidad/tema.mdx`, `minutos`
Misma cuenta: 11.

- **Actual:** «minutos: 20»
- **Nuevo:** «minutos: 10»

### A8 · MENOR · `software-gestion/git-e-integracion-continua/tema.mdx`, `minutos`
Misma cuenta: 11 a 12.

- **Actual:** «minutos: 20»
- **Nuevo:** «minutos: 10»

## Lo que no comprobé

- **Los bloques de Git, `archivar.sh`, `limites.sh` y sus problemas no los corrí.** El control automático de esta PC frenó la orden que los juntaba, y no la repetí por otro camino. Los revisé leyendo, contra la documentación. La ejecución de scripting que consta es la de su verificador.
- Las líneas nuevas de A2 y A5: salen de las páginas de systemctl(1) y git-rebase, sin probarlas.
- El flujo de GitHub Actions, el tope de memoria con `systemd-run` y las recetas de grep, awk y sed.
- La tabla de 200 series de MAE promedio y la validación del OpenAPI contra su esquema.
- Los simuladores: no los abrí ni rehíce sus números. Me apoyo en el contraste.
- InfoLEG, que ya había respondido 403 al verificador, y el Boletín Oficial, que no se consulta en forma automática. El decreto 1558/2001 tampoco lo volví a abrir.
- Materias y texto copiado.

## Sobre los verificadores

El contraste fue bueno: ninguna cita, cuenta ni salida de la muestra se cayó. Se les pasó lo que el texto **no** dice: qué falta para que la receta funcione (A2) y cuándo deja de proteger (A1). Y A3 nació al pegar una corrección sin releer la oración entera.

**Cierre:** aplicados A1 a A8 con esta redacción, la tanda queda aprobada sin otra vuelta. Si se cambia el texto de A1 a A3, que lo mire otro agente.

Estado: APROBADA CON ARREGLOS · 8 abiertos (0 graves, 3 medios, 5 menores)

## Cierre (2026-12-25, director)

A1 a A8: aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
