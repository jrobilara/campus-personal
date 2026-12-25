# Proyecto: radiografia-electrica-de-tu-casa
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. No se midió nada con un medidor real: es lectura, cuentas por script y armado mental. «Original» = archivo bajado y leído como texto.

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| Heladera con freezer 90 Wh por hora; 2,16 kWh/día; ≈65 kWh/mes | original, tabla del ENRE (200 W, 90 Wh); script | ✅ |
| Conexión directa, sin prolongadores ni zapatillas; manos y piso secos | original, página de consejos (fragmentos) | ✅ |
| Prueba mensual del diferencial | original, guía SRT 900 (fragmento) | ✅ |
| ±1 % o ±0,2 W; no mide bajo 0,2 W; no encadenar medidores | original, PM 231, Technical data | ✅ (versión británica, 13 A; el texto lo dice) |
| kWh con E = P·t | original, OpenStax §9.5 (fragmento sobre el kWh de la factura) | ✅ |
| 2.000 W = 9,1 A; 2.450 W = 11,1 A; 1 W = 0,72 kWh/mes | script | ✅ |
| Dólar BNA venta 1.655 del 24/12/2026 | bna.com.ar, abierto hoy | ✅ |
| Precios ARS 47.200 y 68.569 del medidor | no abrí las publicaciones; el autor tampoco (uno se vio solo en un título) | sin verificar |
| Consistencia con `instalacion-y-protecciones` y `trifasica-y-factor-de-potencia` | fragmentos de ambos temas | sin contradicciones; ver H1 |

**Lo armo de verdad:** no hace falta multímetro; no se abre nada ni se toca 220 V; el aviso del diferencial y el límite del medidor están en su paso. Ver H2.

## Hallazgos
**H1 (medio): «En un hogar monofásico se paga la energía activa» generaliza y la fuente del paso no lo dice.** La tabla del ENRE no habla de factor de potencia; el tema de trifásica lo afirma para el área de EDENOR y EDESUR. En `s-medir` cambiar esa oración por: «En una casa monofásica del área de EDENOR y EDESUR no hay recargo por factor de potencia y lo que se cobra es la energía activa, en kWh (si vivís en otro lado, miralo en tu cuadro tarifario): no la confundas con los VA.»

**H2 (medio): dos cosas que la persona va a intentar y el texto no cubre.** (a) La heladera suele tener el enchufe detrás del mueble, y `s-inventario` pide no moverla. (b) El lavarropas figura para medir, pero tiene motor y, a veces, resistencia: la regla de `s-preparar` no dice qué hacer. Agregar al final de `s-preparar`: «El lavarropas y el microondas: mirá la chapa y medilos solo si declaran menos de 2.200 W. Si para llegar a un enchufe hay que arrastrar un mueble pesado, sacar un panel o desarmar algo, ese aparato no se mide: va calculado con la chapa.»

**H3 (menor): precios que parecen relevados.** En `costo.nota`: «Medidor enchufable: entre ARS 47.200 y 68.600 según resultados de un buscador, sin abrir las publicaciones (orientativo), al dólar BNA venta 1.655 del 24/12/2026».

**H4 (menor):** en `s-espera`, «enchufá una zapatilla con varias» → «enchufá en el medidor (no entre el medidor y la pared) una zapatilla con varias».

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 2 menores abiertos)

## Cierre de ronda 2
Sobre `d79c7f2` (2026-12-24). Leído el diff; no se midió nada.

H1 a H4: **cerrados** (recargo acotado a EDENOR y EDESUR; lavarropas, microondas y enchufe inaccesible en `s-preparar`; precios como orientativos; zapatilla en el medidor). El costo cierra con la lista (el único gasto es el medidor) y los avisos están en su paso. El tema agregado `electronica/ohm-y-kirchhoff` existe en la rama.

Estado del proyecto: APROBADO · 0 abiertos
