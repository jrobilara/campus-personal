# Verificación: La factura de luz subió y en tu casa nadie cambió nada

- **Problema:** `la-factura-que-subio`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Decreto 943/2025 y resoluciones de la Secretaría de Energía con WebFetch y cita literal ("fragmento buscado"). La guía de la factura y la guía de ahorro del ENRE las leí con `pdftotext` ("original"). Busqué cambios posteriores al decreto. Cuentas con script: 90 Wh = 0,09 kWh; 1500 Wh = 1,5 kWh.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Lectura anterior y actual; la diferencia es el consumo | sse-factura | energía | OK | original. La guía nombra la tarifa residencial T1R; la frase sirve para una casa |
| 2 | Comparar kWh con el medidor y reclamar | enre-reclamo | comparación | OK, ver H4 | fragmento buscado; el procedimiento es de EDENOR y EDESUR |
| 3 | Bloques 300 y 150 kWh | decreto-943 | art. 4 | **H1, H3** | el texto del art. 4 coincide, pero fue reemplazado mes a mes |
| 4 | Bonificación extraordinaria "que se fue reduciendo mes a mes" | decreto-943 | art. 8 | **H2** | fragmento buscado |
| 5 | Termotanque 1,5 kWh/h, heladera con freezer 0,09 | enre-consumo | tabla | OK, ver H5 | fragmento buscado |
| 6 | Burletes, calor, espacio, cargadores y espera | enre-ahorro | pp. 13 y siguientes | OK | original |

Las salidas son distintas y ninguna pista cuenta una entera. La idea de fondo se usa en el otro caso.

## Hallazgos abiertos

**H1 (grave): el bloque de septiembre a noviembre de 2026 no fue de 150 kWh.** `datos[2]`. El decreto dice 150, pero la Res. 221/2026 lo cambió a 200 kWh para septiembre, la Res. 272/2026 para octubre ("DOSCIENTOS KILOVATIOS HORA (200 kWh) mensuales, con independencia de la zona bioambiental") y la Res. 304/2026 para noviembre (zona "Resto"). Son justo las facturas que alguien compararía hoy.
- https://www.argentina.gob.ar/normativa/nacional/norma-429512/texto
- https://www.boletinoficial.gob.ar/detalleAviso/primera/348360/20261001
- https://www.argentina.gob.ar/normativa/nacional/norma-431806/texto

Corrección: la de H3.

**H2 (grave): la bonificación extraordinaria no bajó mes a mes.** `datos[3]`. Según los considerandos de la Res. 327/2026: electricidad 11,97 % en junio, 16,59 % en julio y agosto, y 25 % de septiembre a diciembre. Subió. Quien lea el dato va a creer que ese recorte explica el aumento. https://www.boletinoficial.gob.ar/detalleAviso/primera/351037/20261130. Corrección: la de H3.

**H3 (medio): el dato envejece en enero y simplifica las zonas.** El art. 8 del decreto limita la extraordinaria a 2026 ("durante el año 2026"), así que las facturas de consumos de 2027 salen sin ella salvo norma nueva. No encontré ninguna norma nacional para enero de 2027 (buscado, no prueba que no exista). La Res. 300/2026 fijó además 370 kWh de diciembre a febrero en zonas cálidas y 500 kWh de noviembre a abril en muy cálidas. Corrección, sin números que venzan, en reemplazo de `datos[2]` y `datos[3]`:
- "Con subsidio nacional, el descuento vale solo hasta un tope de kWh por mes, que cambia según el mes y la zona; lo que pasa del tope se cobra sin descuento. El tope y el porcentaje se modifican por resolución: mirá cuáles te aplicaron en cada factura." (fuente `decreto-943`, arts. 4, 6 y 8)
- "Durante 2026 hubo además un descuento extraordinario que la norma previó solo para ese año y cuyo porcentaje varió. Si comparás una factura de 2026 con una de 2027, fijate si sigue." (fuente `decreto-943`, art. 8)

**H4 (menor): falta cómo leer el resultado.** Salida 2. Conviene agregar: "El medidor tiene que marcar igual o más que la lectura actual de la factura. Fijate si la factura dice que la lectura fue estimada. Mientras reclamás, preguntá cuánto pagar para que no te corten." La página del ENRE prevé pagar un monto equivalente al último consumo sin objeciones cuando el caso llega al ente.

**H5 (menor): "potencia por horas de uso" infla heladera y termotanque.** Salida 3. Los dos cortan con termostato. Con la tabla, heladera con freezer: 200 W de potencia pero 90 Wh por hora. Corrección: "potencia por las horas que de verdad funciona; para heladera usá la columna de consumo por hora".

**H6 (menor): falta comparar con la misma época del año anterior.** Salida 1. Dos facturas seguidas pueden diferir solo por estación. Agregar "y la del mismo período del año pasado".


## Segunda vuelta

Revisado el commit `aa060c5` (2026-12-27). Releí el problema entero.

- **H1: resuelto.** Ya no hay bloques en kWh.
- **H2: resuelto.** "cuyo porcentaje varió".
- **H3: resuelto.** Sin cifras que venzan; "previó solo para ese año" coincide con el art. 8.
- **H4: resuelto.** Lectura igual o mayor, lectura estimada y cuánto pagar.
- **H5: resuelto.** Horas reales de funcionamiento y columna de consumo por hora.
- **H6: resuelto.** Suma el mismo período del año pasado.

### Hallazgos nuevos

**H7 (menor): la ubicación de la fuente no cubre "se modifican por resolución".** Esa facultad está en el art. 12 a del decreto (fragmento buscado: "Revisar periódicamente los volúmenes de consumo máximo a subsidiar"), y `decreto-943` dice "arts. 4, 6 y 8". Corrección: "arts. 4, 6, 8 y 12".

## Tercera vuelta

Revisado el commit `3ad52b4` (2026-12-27).

- **H7: resuelto.** La ubicación dice "arts. 4, 6, 8 y 12". El cambio no toca ningún texto del problema.

Estado: APROBADO · 0 abiertos
