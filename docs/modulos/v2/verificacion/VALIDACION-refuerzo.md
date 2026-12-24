# Validación final del refuerzo v2 (24 temas)

- **Fecha:** 2026-12-24
- **Validador:** agente distinto de autores y verificadores
- **Alcance:** `git diff 3fd6e9d..710c3fa -- src/content/temas`
- **Veredicto:** **APROBADO CON ARREGLOS** (lista cerrada de 5, al final)

Ninguna clave está mal y ningún número falló. Dos `ordenar` todavía admiten un segundo orden, y la URL del curso del MIT, que sostiene los cuatro temas de probabilidad, da 404.

## Qué miré y cómo

**Muestra (8 temas).** Obligatorios: `backups-rpo-rto`, `monolito-y-microservicios`, `regresion-y-causalidad`, `bayes-falsos-positivos`. Por riesgo: `linux-procesos-systemd-logs` (comandos en producción), `itil-incidente-problema-cambio` (orden de respuesta), `senales-frecuencia-ruido` (cuentas; única área que faltaba), `tcl-e-intervalos` (el que más hallazgos tuvo en la ronda 1). De los 8 leí el Profundizar entero, el cuerpo de v1 y los enunciados y respuestas de los ejercicios de v1.

**Respuestas.** Un script separó lo agregado y mostró enunciados con opciones y pasos mezclados, sin clave; resolví y después comparé. Dos límites: las claves de `backups-rpo-rto` las había visto en el diff, y los `emparejar` los revisé con los pares ya armados. El mismo recorrido hice con los otros 16 temas, más rápido. Resultado: 0 claves discutidas.

**Cuentas, con Python.** Beta(4, 18): media 0,1818 e intervalo 5,4 % a 36,3 %; Simpson 289/350 = 82,6 % y 273/350 = 78 %, y la tabla de las mesas; 0,99² = 98,01 %; DFT 7,8125 Hz y posición 56,32; 115 GB; error estándar y 9 veces los datos. En los otros 16: Kruskal, Gauss-Jordan, Benjamini-Hochberg, promedios de SQL, Little, 0,9ⁿ (28 y 29), burn rate, SRM (p ≈ 2 × 10⁻⁶), Taylor, exponencial. Todas coinciden.

**`ordenar`.** Hay 16 en los 24 temas: probé los 82 intercambios de pasos vecinos, a mano salvo Gauss-Jordan y Kruskal (script). En Gauss-Jordan tres intercambios llegan al mismo resultado, pero el criterio del enunciado los descarta. Quedan dos problemas: H1 y H2.

**v1 intacto.** Comparé el frontmatter y `practica.yaml` campo por campo contra `3fd6e9d`: solo cambian 6 `ubicacion` (conservan el texto anterior y agregan al final) y la `url` de `pg-funciones`. En el cuerpo no hay líneas borradas. Sin ids repetidos ni citas a fuentes inexistentes.

**Citas contra el original** (descarga directa y búsqueda del pasaje, no obra completa):

| Tema | Pasajes confirmados | No verificado |
|---|---|---|
| backups | NIST 800-34 §5.1.2; PostgreSQL 18 §25.3.3 y §26.2.2; Acronis (5 días, 7 semanas, sin vencimiento) | CISA: 403 |
| monolito | Conway (conclusión); Azure Strangler Fig (Solution, cuándo no usarlo, vuelta atrás); AWS (dependencias duras); Azure microservicios (datos propios) | — |
| regresión | Hernán §6.1 a §6.3 (encendedor, plaquetas, haplotipo, colisionadora); Levin (datos y el 0,84 mal dividido); NIST §4.4.4 y §4.4.4.1 | Charig: PubMed pide cookies |
| bayes | MIT Reading 15 §3.2 y §5.1; Reading 16b §2; Reading 22 §3; Reading 3 §7.1; NIST (media de la Beta); Health Knowledge (VPP) | — |
| linux | signal(7); bash(1) EXIT STATUS; wait(2) NOTES; cgroup v2; systemd.resource-control(5) y systemd.unit(5) en el man local | freedesktop.org: 503 (web) |
| itil | CMS RCA, paso 5; CMS Fishbone (Overview y Directions); Cook, puntos 3 y 7; Atlassian (error conocido) | — |
| señales | Smith cap. 8 (N/2 + 1 y eje de frecuencias), cap. 9 (ventanas) y cap. 3 (cuantización); Bhandari (saturación) | — |
| tcl | MIT Class 24 §6, §6.2, §8, §9 y §11; Reading 6b §2 y §4.1; Bühlmann §2.3 | Efron: el sitio bloqueó la descarga |

No insistí con los sitios que bloquearon. Los informes previos declaran haber leído CISA en una copia de ic3.gov y Charig por la API de PubMed; no lo repetí.

**De los 16 restantes** leí el Profundizar, los enunciados y las claves, y pedí el código HTTP de las URLs nuevas. No contrasté sus citas. El DOI de Benjamini-Hochberg da 403.

## Hallazgos

**H1 (medio). `e-orden-restaurar-base` admite dos órdenes.** `servidores/backups-rpo-rto/practica.yaml`. Los pasos 2 y 3 se pueden invertir: el enunciado habla de *un* respaldo completo, así que restaurarlo primero y decidir después hasta qué incremental llegar es válido. La explicación ("de eso depende qué archivos usás") no alcanza, porque el completo es el mismo. Además falta el reporte, que la lección del caso del mismo tema pone entre aislar y guardar evidencia.

**H2 (medio). `e-orden-diagnostico-caido` admite dos órdenes.** `servidores/linux-procesos-systemd-logs/practica.yaml`. Los pasos 5 y 6 se pueden invertir: el propio tema dice que, pasado el intervalo, la unidad se puede arrancar a mano, y systemd.unit(5) lo confirma. Con 10 s de ventana, después de corregir la causa el `start` anda sin `reset-failed`. El verificador lo vio y lo descartó por inútil, pero quien lo ordene así tiene respaldo en la lección y se le marca mal.

**H3 (medio). La URL del MIT 18.05 da 404.** Fuente `mit1805`, campo `url`, en los 4 temas de `probabilidad-estadistica`. Viene de v1, pero el refuerzo le cuelga la mayoría de sus citas y ningún informe lo avisó. La página que hoy lista las lecturas responde 200 y tiene los PDF citados. Es un cambio en v1 fuera de lo permitido: necesita el OK del director.

**H4 (menor). La fachada no manda "todo".** `arquitecturas/monolito-y-microservicios/tema.mdx`. El Profundizar dice "al principio le manda todo al monolito" y cita Azure, que dice "most requests". También choca con `q-fachada-al-principio`, cuya respuesta es "casi todo".

**H5 (menor, consejo operativo). Falta `MemoryHigh=`.** `servidores/linux-procesos-systemd-logs/tema.mdx`. Para poner topes se ofrece solo `MemoryMax=`, el que termina en OOM killer. El manual citado recomienda `MemoryHigh=` como control principal y `MemoryMax=` como última defensa.

**Consejos que hagan daño:** fuera de H5, no encontré ninguno. Aislar y guardar evidencia va antes de restaurar, se restaura en entorno limpio y borrar el código viejo es el último paso, con el límite de la vuelta atrás explicado.

## Lista cerrada de arreglos

1. **H1**, `enunciado`. Reemplazar "Primero se frena el daño y se guarda la evidencia: hasta entonces no se hace nada con los respaldos." por:
   > El incidente ya está reportado. Primero se frena el daño y se guarda la evidencia: hasta entonces no se hace nada con los respaldos. Antes de restaurar nada se decide a qué punto volver.
2. **H2**, `enunciado`. Reemplazar la última oración por:
   > No corrijas sin la causa confirmada ni limpies el contador antes de corregirla, y limpialo antes de volver a arrancar.
3. **H3**, `url` de `mit1805` en los 4 temas (con OK del director):
   > `https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/`
4. **H4**. Reemplazar "al principio le manda todo al monolito y, a medida que" por:
   > al principio le manda casi todo al monolito y, a medida que
5. **H5**. Agregar después de "puede hacer que el OOM killer actúe apenas se aplica.":
   > El manual recomienda usar `MemoryHigh=`, que frena a la unidad sin matarla, como control principal, y dejar `MemoryMax=` como última barrera`<Cita f="systemd-resource" loc="MemoryMax=" />`.

   (La `Cita` va sin las comillas de código.)

Con los cinco aplicados no hace falta otra ronda completa: alcanza con releer esos textos y pedir la URL nueva.

## Cierre (2026-12-24, director)
Aplicados los 5 arreglos con la redacción propuesta (H3 con OK del director: el enlace de v1 estaba caído).

Estado: APROBADO · 0 abiertos
