# Proyecto: linterna-con-atenuador
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| TLC555C 2–15 V (I: 3–15), absoluto 18 V, salida 15 mA / 150 mA | original, §5.1 y §5.3 | ✅ |
| Astable clásico §6.3.2; la variante con diodos es propia | original, §6.3.2 | ✅ la hoja no la trae y el texto lo dice |
| Frecuencia ≈1000 Hz a 4,5 V, k≈1, baja con pilas gastadas y sigue ≫200 Hz; 1 a 99 % | script (umbrales 1/3 y 2/3, Vf 0,45–0,6 V) | ✅ 1000 Hz; 838 Hz a 3,0 V; no simulado en SPICE |
| Pico de compuerta ≤5 mA con 1 kΩ; salida total < 15 mA | script | ✅ 4,8 mA (≈7,4 mA sumando la red de tiempo) |
| VLHW5100: 2,8–3,6 V a 20 mA, 30 mA máx., ±10° | original, tablas | ✅ |
| 12–20 mA, 16 mA con 3,2 V, 40 mW | script | ✅ |
| NiMH (3,6 V): los blancos casi no prenden | script | ✅ 0–8 mA |
| IRLML6344: 37 mΩ máx. a 2,5 V, 30 V, ±12 V, 0,08 mW | **Infineon no entregó el archivo (HTTP 202 vacío)**; no lo esquivé. Leí la hoja IR «IRLML6344TRPbF» del 19-12-2014 alojada por un distribuidor (store.comet.bg) | ✅ contra esa copia |
| 1N4148: VF ≤1 V a 10 mA | original | ✅ |
| 50 h con 2000 mAh y 40 mA, como techo | script | ✅ |
| Costo USD 8–15 (2026-12) | no abrí tiendas | sin verificar; creíble |

**Lo armo de verdad:** el circuito se arma desde el texto (555, los dos diodos, cursor, MOSFET, tres ramas). La lista alcanza. Con 3 AA nunca supera 6 V ni el máximo del 555.

## Hallazgos
**H1 (medio): con un solo multímetro, `s-medir` no se puede hacer como está y la maniobra natural es un corto.** Pide medir corriente en serie y, «con el medidor puesto», también tensiones: al pasar la punta a V el circuito queda abierto, y si la punta roja queda en el borne de mA las puntas en paralelo son un corto. Cambiar la segunda oración por: «Con la perilla al máximo anotá la corriente. Después sacá las pilas, volvé a unir el positivo directo, pasá la punta roja al borne de volts (en el borne de mA, tocar dos puntos con las puntas es un corto), poné las pilas y medí la tensión que llega al circuito y la de cada LED.»

**H2 (medio): LED rojos con 100 Ω y alcalinas quedan en el máximo o lo pasan.** (4,8 − 1,8) / 100 = 30 mA; con pilas de 1,65 V, 31,5 mA; máximo 30 mA (tomando la clase del VLHW para un rojo genérico; mirar su hoja). En `s-calcular` cambiar «o LED rojos o ámbar y rehacé la cuenta» por «o LED rojos o ámbar, pero entonces cambiá las tres resistencias (con alcalinas, 180 Ω: unos 17 mA; con 100 Ω llegarían a 30 mA, el máximo) y rehacé la cuenta.»

**H3 (medio): falta la polaridad donde hace falta.** En `s-oscilador`, después de «10 µF en los rieles» agregar: «(es electrolítico: la franja, que marca el negativo, va al riel negativo)». Y antes de «Es una variante propia»: «En el 1N4148 la franja marca el cátodo. En el TLC555, la pata 1 es la del punto, a la izquierda de la muesca, y se cuenta en sentido antihorario.» (Marcas de encapsulado: oficio.)

**H4 (menor): MOSFET con patas, sí conviene ofrecerlo.** Microchip/Supertex TN0702N3-G, TO-92, se pincha directo: R_DS(on) máx. 5 Ω a V_GS 2 V y 2,5 Ω a 3 V, V_GS(th) máx. 1,0 V, 20 V, 530 mA, compuerta ±20 V (leído en la hoja DSFP-TN0702, copia de farnell.com; precio y stock sin verificar). Con 45 mA pierde ≤0,23 V en el peor caso. La nota actual lo excluye porque no está garantizado a 2,5 V. Cambiar la nota del material por: «O un MOSFET N TO-92 como el TN0702N3 (sin plaquita), o cualquiera cuya hoja garantice R_DS(on) a 3 V o menos. El 2N7000 común no: no lo garantiza a esa tensión.» (lo del 2N7000: oficio, sin verificar). En TO-92 el orden de patas se mira en la hoja.

**H5 (menor): «ahí manda el propio 555».** Al mínimo los LED siguen al 1 % (≈0,45 mA) y el 555 toma unas décimas de mA. Cambiar por: «ahí pesan parecido el 555 y el 1 % que les queda a los LED: para que no gaste nada, apagá con la llave.»

Estado al cierre de ronda 1: OBSERVADO (0 graves, 3 medios, 2 menores abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1 a H5: **cerrados** (procedimiento de medición en orden y sin corto; 180 Ω con rojos, 16,7 mA; polaridades; TN0702N3; texto del mínimo).

**Circuito vuelto a armar con el TN0702N3.** Puerta = salida del 555 × 100/101: unos 3 V con pilas gastadas. Leí la hoja citada (Supertex, 2008) y la vigente de Microchip (DS20005941A, 2020): en las dos la tabla da V_GS(th) máx. 1,0 V y R_DS(on) máx. 5 Ω a 2 V, 2,5 Ω a 3 V, 1,3 Ω a 5 V. La de 2020 dice «1,6 V» solo en la portada, contra su propia tabla: aun con 1,6 V, la R_DS(on) a 2 V y 3 V sigue garantizada, así que el proyecto anda en el peor caso. Con 45 mA: 0,11 V (0,23 V a 2 V), ≤10 mW contra 1 W; 20 V y ±20 V sobran. Con pilas a 3 V lo que no prende son los LED blancos, y el texto lo dice. Lista de materiales completa.

**H6 (medio, nuevo): el orden de las patas obliga a interpretar un dibujo en perspectiva** (la figura «Pin Configurations» rotula SOURCE, DRAIN y GATE de un modo que se lee fácil como S-D-G). El real es S-G-D: tabla 3-1 de DS20005941A (1 fuente, 2 compuerta, 3 drenador) y dibujo «Front View» 1-2-3 de la hoja citada. En `s-mosfet` cambiar «El orden de las patas se mira en la figura «Pin Configurations» de su hoja, no lo adivines.» por «Con la cara plana hacia vos y las patas hacia abajo, de izquierda a derecha: fuente (S), compuerta (G), drenador (D). Vale para el TN0702N3; en otro MOSFET mirá su hoja.» Conviene sumar la hoja de Microchip a la fuente (`https://ww1.microchip.com/downloads/en/DeviceDoc/TN0702-N-Channel-Enhancement-Mode-Vertical-DMOS-FET-Data-Sheet-20005941A.pdf`).

**H7 (menor, nuevo): los seis pasos de `s-medir` salen en un solo párrafo** (`lib/texto-corto.ts` no hace listas y junta las líneas). Dejar una línea en blanco entre 1, 2, 3, 4, 5 y 6.

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 1 menor abiertos)

## Cierre final (2026-12-24, director)
H6 y H7: aplicado con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
