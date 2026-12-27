# Verificación: Treinta mil fotos repartidas en tres discos

- **Problema:** `treinta-mil-fotos`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas de `filecmp` y `sha256sum` y leí los pasajes. CISA devolvió 403 a curl: la leí con WebFetch pidiendo cita literal. Rehíce 120 GB y los pares, y probé en una carpeta temporal `cp` y `mv` con dos `IMG_0001.jpg` de contenido distinto. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | 3-2-1 y probar la restauración | CISA | pasaje leído en el original (WebFetch) | "3 copies… 2 different types… 1 copy stored off-site" |
| 2 | `shallow` por omisión no lee el contenido si coinciden los datos de `stat` | Python | pasaje leído en el original | Bien |
| 3 | `sha256sum --check` verifica contra una lista | man7 | pasaje leído en el original | Bien |
| 4 | 120 GB y casi 450 millones de pares | cuenta | rehecha | 449.985.000 |
| 5 | Juntar por año y mes con nombres repetidos | prueba propia | probado | `cp` y `mv` pisan sin avisar; queda un archivo de dos |

## Hallazgos abiertos

**H1 (grave): juntar por año y mes pisa fotos distintas con el mismo nombre.** `salidas[2]` (y la carpeta de `salidas[3]`). El caso dice que `IMG_0001` se repite entre cámaras. Una sola copia por huella en carpetas por año y mes pone dos fotos distintas con el mismo nombre en la misma carpeta, y la segunda reemplaza a la primera sin aviso ni error (probado con `cp` y con `mv`). El lector cree tener el archivo completo y después puede descartar los discos. Corrección, `salidas[2].detalle`: "Armás una carpeta por año y mes en un disco nuevo, con una sola copia de cada huella. Como hay nombres repetidos con fotos distintas, cada archivo se guarda con un pedazo de su huella en el nombre y el programa se niega a pisar uno que ya existe. Al final contás: tantos archivos como huellas distintas. Los discos viejos quedan como están." En `salidas[3].detalle`: "…movés las repetidas a una carpeta de cuarentena sin pisar nombres (conservando la carpeta de origen)…"

**H2 (medio): verificar el rescate obliga a releer el disco que falla.** `salidas[0].detalle`. Para comprobar contra el original hay que calcular las huellas leyendo otra vez el disco enfermo, contra `seguridad[2]` (usarlo lo menos posible). Corrección: "Copiás una sola vez, primero lo irreemplazable, anotando los errores de lectura. Las huellas las calculás sobre la copia, abrís algunas fotos y comparás cantidad de archivos; no releés el disco enfermo solo para verificar." De oficio: si golpetea o se desconecta y lo que tiene no está en otro lado, conviene no insistir ni siquiera para copiar; ajustar `seguridad[2]` y `seguridad[0]` (que hoy pide huellas verificadas antes de mover nada) en el mismo sentido.

**H3 (menor): la pista 3 cuenta la solución.** "¿Se puede calcular algo una vez por archivo y agrupar?" es la salida 2 y la idea de fondo. Corrección: "Comparar todas contra todas es mucho trabajo. ¿Qué parte de ese trabajo estás repitiendo?"

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. Repetí la prueba en una carpeta temporal con un programa propio: dos `IMG_0001.jpg` distintos y copias idénticas.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 nombres repetidos | resuelto | Con huella en el nombre y sin pisar quedan los dos distintos, las copias idénticas se archivan una vez y los archivos archivados coinciden con las huellas. La cuarentena por carpeta de origen no pisa nada. |
| H2 releer el disco enfermo | resuelto | Huellas sobre la copia, aviso de que no se compara contra el original y `seguridad[0]` y `[2]` alineadas. |
| H3 pista 3 | resuelto | Ya no nombra la solución. |

Estado: APROBADO · 0 abiertos
