# Herramientas

Cosas para usar en tu compu, fuera del campus: no forman parte del sitio ni se publican.

## `analizar/`: analizar mis datos

Mira consumos de facturas o mediciones: gráfico, resumen, valores raros, tendencia y qué no se puede concluir. Tiene además una cuenta de panel y batería para equipos chicos de 12 V o USB.

**Cómo se abre:** doble clic en `herramientas/analizar/index.html`. No se instala nada y no hace falta internet.

**Qué archivo acepta** (texto separado por `;`, tabulación o coma; hasta 2 MB y 20.000 filas):

| Formato | Para qué |
|---|---|
| `fecha;que;valor;unidad` | lo que baja el cuaderno del campus |
| `nombre;valor` | un dato por línea |
| `nombre;dias;valor` (con ese encabezado) | consumos, para compararlos por día |

El encabezado es opcional en los dos primeros. Las fechas van como `2026-03-05`, `05/03/2026` o `05/03/26`, con la hora si querés (`2026-03-05 14:30` o `2026-03-05T14:30:00`); el encabezado puede ser `fecha`, `fecha y hora` o `fecha_hora`. Una zona horaria (`Z`, `-03:00`) se ignora si es la misma en todo el archivo. Si alguna fila no tiene fecha, se usa el orden del archivo y se avisa. Si una línea está mal, no se carga nada y se dice cuál. Lo mismo con una columna que no se entiende: ninguna se descarta sin decirlo, y al cargar se muestra qué se tomó de cada una. Una columna con otro nombre se toma como la medición solo si sus valores se repiten (y no es una hora ni un comentario).

**Tus datos no salen de la compu:** la página tiene prohibido usar la red y no guarda nada. Al cerrarla, lo cargado se pierde; con «Bajar lo cargado» queda en un CSV que se puede volver a abrir. Si guardás tus archivos en el repo, ponelos en `herramientas/datos/`: git no los sube (tampoco ningún `.csv` dentro de `herramientas/`).
