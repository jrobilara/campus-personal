# Revisión · herramienta de análisis (tramo 4, commit 5f08eb8)

Revisor que no escribió el código. No se corrigió nada. Contra: `../diseno/CONTRATO-HERRAMIENTA.md`, criterios 7 y 8 del `SPEC.md` y la sección 6 del prototipo.

## Grave

### G1 · Una columna con un nombre que no conoce se descarta sin avisar, y se mezclan mediciones distintas
**Reproducir:** cargar
```
Fecha;Medición;Valor
2026-01-01;heladera;4
2026-01-01;cocina;24
```
Carga «2 datos» en una sola serie «sin unidad»: heladera y cocina promediadas juntas, sin «Qué mirar» ni aviso. Igual con `Fecha;Sensor;Valor;Unidad`. Con `Año;Valor` se pierden los años y el gráfico rotula «dato 1, dato 2…».
**Causa:** `leerArchivo` pone `''` a la columna desconocida y la saltea (solo da error si es la última).
**Corrección:** aceptar como `que` los nombres obvios (medicion, medida, magnitud, sensor) y como `nombre` (año, factura, fecha de lectura); y toda columna desconocida con datos, esté donde esté, da error nombrándola («no sé qué es la columna «Sensor»»). Con prueba.

## Medios

### M1 · Con fechas desparejas el gráfico miente la escala del tiempo (ya sabido)
**Reproducir:** mediciones del 01 al 07/01/2026 (valores 10 a 16) y una el 20/07/2026 (17). Los 8 puntos quedan a 74 px uno de otro y se ve una recta pareja; la fecha final ni siquiera se rotula. La pendiente usa las fechas, así que dibujo y texto dicen cosas distintas.
**Corrección:** en mediciones con `conFechas`, `x` proporcional a `t` (fechas repetidas, mismo x); el espaciado parejo queda para barras y datos sin fecha.

### M2 · Si las fechas no sirven para ordenar, usa el orden del archivo sin decirlo y puede invertir la tendencia
**Reproducir:** (a) sin encabezado, de la más nueva a la más vieja: `12/01/26;120`, `11/01/26;110`, … `01/01/26;10` → «La serie baja unos 10 de un dato al siguiente», cuando sube. El año de dos cifras (o `05-03-2026`) se toma como nombre. (b) `fecha;valor` con 12 filas en orden descendente y una última `;5` → la única fila sin fecha apaga el orden por fecha: otra vez «baja».
**Corrección:** si algunas filas tienen fecha y otras no, o los nombres parecen fechas que no se leen, agregar un aviso («No ordené por fecha: la línea N no tiene una que entienda. Uso el orden del archivo») o rechazar con la línea.

### M3 · Cuatro roturas pasan las 77 + 11 pruebas en verde
En una copia temporal, una mutación por vez:

| Mutación | Resultado |
|---|---|
| carga parcial con líneas malas | la atrapan (2 unitarias, 1 e2e) |
| sin corrección por empates en Mann-Kendall | la atrapan (3 unitarias) |
| **CSV bajado sin el escudo contra fórmulas** | pasa todo |
| **barras de consumo sin arrancar en cero** | pasa todo |
| **umbral «por día / por mes» cambiado** (60 → 6 días) | pasa todo |
| **raros sin la marca ⚠** (solo color) | pasa todo |

**Corrección:** afirmar el texto exacto de `aCsv` para `=`, `+`, `-`, `@` (la ida y vuelta no lo ve); en e2e, la marca «0» del eje y el `⚠` dentro del SVG; una unitaria con lapsos de 59, 60 y 1.100 días.

## Menores

### m1 · Encabezados razonables que se rechazan con un mensaje que no orienta
`Mes;Consumo (kWh);Días del período` (el mismo rótulo del formulario) → «Línea 2: tiene 3 columnas y esperaba 2». También `Días facturados`, una columna final «Observaciones» con algo escrito, y un archivo de una columna `valor` con `1,5` (toma la coma como separador). **Corrección:** sumar `dias del periodo` / `dias facturados` a `COLUMNAS`; el error de columnas nombra la que no entendió; con encabezado de una sola columna, no usar la coma como separador.

### m2 · Sin encabezado, las columnas vacías que deja una planilla rompen el formato de 4 columnas
`05/03/2026;Tensión;4,9;V;;` → «tiene 6 columnas y sin encabezado no sé cuál es cada una». Solo se recortan cuando sobran después de 2. **Corrección:** quitar las celdas vacías del final hasta 4.

### m3 · Frases mal armadas
«consumos de 1 facturas» (borrar 11 filas del ejemplo); «sube unos 1 kWh»; «en 1 días» en la lista; sin unidad, «75, 52 arriba del valor del medio» se lee como 75,52. **Corrección:** singulares; «unos 1» → «cerca de 1»; separar con «:» o «;» en vez de coma.

### m4 · Con nombres largos parecidos, todas las etiquetas del eje dicen lo mismo
1.000 filas «medición número N» → «medición …» repetido siete veces. **Corrección:** recortar el comienzo común o dejar el final («…ro 338»).

### m5 · Sin fechas ni días, cada consumo cuenta como un mes
`mes;consumo` con 30 lecturas semanales: se calculan 913 días y desaparece «Cuánto es por el clima: hay menos de dos años». **Corrección:** sin fechas ni días, mostrar siempre esa advertencia.

### m6 · «°C» y «ºC» quedan como dos series distintas
El campus las toma como la misma (`src/lib/cuaderno.ts`, `normalizarUnidad`); `series()` solo unifica `µ`. **Corrección:** la misma normalización (`º` y `˚` → `°`, espacios).

## Lo que aguantó
- **Cuentas:** 600 series al azar (1 a 30 datos, empates, fechas repetidas y desparejas, negativos) recalculadas en Python: mediana, promedio, desvío, umbral MAD, marcas de raros, S y Z de Mann-Kendall y Theil-Sen, sin diferencias.
- **Archivos:** windows-1252 con `;`, CSV de LibreOffice, BOM, CR, CRLF, tabulación, coma, `1.234` con su botón, comillas; la línea del error sale bien al principio, medio y final, con líneas vacías. Un archivo inválido no cambia lo cargado. UTF-16 se rechaza (como «binario»).
- **Tiempos:** 20.000 filas en 0,6 s; 20.000 mediciones distintas en 0,8 s.
- **Seguridad:** HTML en nombre, campo, unidad y nombre del archivo se ve como texto; el CSV bajado escapa las fórmulas; `fetch` cortado por la CSP; ningún pedido de red.
- **Pantalla:** sin desborde a 320, 360, 550 (equivale a zoom 200 %) y 1100 px, claro y oscuro; teclado con foco visible; roles y nombres correctos; texto con contraste de 5 a 1 o más.

Resultado de la primera vuelta: 10 hallazgos abiertos.

## Segunda vuelta (commit 04581a9)

| Hallazgo | Resultado |
|---|---|
| G1 columna descartada | cerrado: `Medición` y `Sensor` separan series, `Año` queda como nombre, lo que sobra se rechaza nombrándolo (ver R1) |
| M1 eje a escala | cerrado: también con fechas repetidas y con un solo día |
| M2 orden sin avisar | cerrado: `dd/mm/aa` ordena; si falta una fecha, avisa (ver R3) |
| M3 pruebas | cerrado: las cuatro mutaciones hacen fallar (CSV y umbral, 1 unitaria; eje y ⚠, 1 e2e) |
| m1 a m6 | cerrados |

Además: 106/106 y 14/14; 3.000 idas y vueltas de `aCsv` sin diferencias (incluidos negativos, 1e-7 y comillas); ejes redondos bien con negativos y valores chicos; 360 y 1100 px, claro y oscuro, sin desborde; ningún pedido de red ni error de consola.

Quedan tres.

### R1 (medio) · Una columna de texto cualquiera pasa a ser «la medición» y parte los datos de a uno
**Reproducir:** `fecha;hora;valor` con 12 filas → «medición: «hora»», 12 series de 1 dato, «Hay un solo dato». Igual con una columna `Fecha y hora`, o `mes;consumo;Comentario` con algo en cada fila (cada factura queda sola). Se dice en el mensaje de carga, pero no se puede analizar nada y no hay cómo deshacerlo sin editar el archivo.
**Corrección:** tomar como medición una columna desconocida solo si sus valores se repiten (menos valores distintos que filas) y no se llama hora, comentario, nota u observaciones; si no, el mismo error de columna que ya existe.

### R2 (medio) · De 100 para arriba se pierden decimales: el eje repite el mismo número
**Reproducir:** `fecha;que;valor;unidad` con `1000,01`, `1000,02`, `1000,03` Hz → las cinco marcas del eje dicen «1.000» (con 230,01 a 230,04: cuatro veces «230»). Con 100,25, 100,26 y 100,27: mínimo, mediana y máximo dicen «100,3» y el promedio «100,26».
**Causa:** `n()` deja un solo decimal desde 100.
**Corrección:** en las marcas, los decimales que pida el paso del eje; en mediana, mínimo, máximo y cada valor, los que traen los datos (`hasta(v, decimales)`).

### R3 (menor) · «La fila N» sin fecha no es la línea del archivo
**Reproducir:** `fecha;que;valor` con `…;a;1`, `…;b;1`, `;a;2` → «la fila 2 («dato 2»)», y es la línea 4: cuenta dentro de la medición elegida y sin el encabezado.
**Corrección:** guardar la línea en cada fila y decir «la línea N», como los errores.

Resultado de la segunda vuelta: 3 hallazgos abiertos.

## Tercera vuelta (commit ae003a5)

R1, R2 y R3 cerrados: `hora` y `Comentario` se rechazan nombrando la columna y `Ambiente` con valores repetidos separa bien; con 1000,01 Hz o 230,01 el eje, el mínimo, la mediana y el máximo conservan los decimales; el aviso dice «la línea 4».

Fecha con hora, lo que aguantó: orden, escala del tiempo, cruce de medianoche y de año, `24:00`, `23:60` y segundo 60 rechazados con su línea, zona mezclada rechazada con su línea; 200 series al azar contra Python (tendencia, pendiente, unidad de tiempo y número escrito) sin diferencias. El CSV de `2026-01-05 14:03,23.45,22.94` sin encabezado no se carga y dice «Línea N: tiene 3 columnas y sin encabezado no sé cuál es cada una», sin interpretarlo mal (probado con ese formato; el archivo del otro proyecto no está en esta máquina). 128/128 y 15/15, sin red, sin errores ni desborde a 360 y 1100 px.

Quedan tres.

### T1 (medio) · Datos con fecha y sin hora de dos días seguidos dan una pendiente «por hora»
**Reproducir:** el CSV del cuaderno con 4 mediciones de 20 a 23 °C el `2026-01-05` y 4 de 24 a 27 el `2026-01-06` → «La serie sube unos 0,17 °C por hora». No hay ninguna hora en los datos.
**Causa:** el corte es `lapso < 2` días, traigan hora o no.
**Corrección:** «por hora» solo si las fechas traen hora; si no, «por día». Con prueba de ese caso.

### T2 (medio) · Sin encabezado, todas las etiquetas del eje dicen «2026-12-3…»
**Reproducir:** `2026-12-31 18:00;20`, una línea por hora durante 30 horas, sin encabezado → la fecha cae en la columna del nombre, se muestra cruda y recortada: «2026-12-3…», «2027-01-0…» seis veces. No se ve ninguna hora. Con encabezado `fecha;valor` sale bien. Lo mismo en la lista de raros y la conclusión, que muestran el texto crudo (`2026-01-05T08:00:30Z`).
**Corrección:** si el nombre es una fecha, etiquetarlo con `fechaCorta`, igual que la columna `fecha`.

### T3 (menor) · Con hora y más de un año, las etiquetas no dicen el año
**Reproducir:** `fecha;valor` con una medición cada 120 días a las 18:00, 30 filas → «31/12 18:00, 20/12 18:00, 12/08 18:00, 03/04 18:00…» abarcando diez años.
**Corrección:** si hay más de un año y el lapso pasa de unos días, `dd/mm/aa` sin hora en el eje.

Resultado de la tercera vuelta: 3 hallazgos abiertos.

## Cuarta vuelta (commit c8fb683)

T1, T2 y T3 cerrados con los mismos pasos: dos días sin hora dan «por día»; sin encabezado la fecha se reconoce como fecha y el eje muestra las horas; al tocar dos años distintos la etiqueta lleva el año. Lo de al lado sigue igual: sin encabezado con fecha sola (también en orden inverso), con nombres comunes, el CSV del cuaderno, la ida y vuelta de lo bajado y las facturas a mano (e2e). 131/131 y 15/15.

Estado: APROBADO · 0 abiertos
