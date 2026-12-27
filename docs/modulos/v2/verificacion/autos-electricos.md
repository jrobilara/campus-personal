# Verificación: Autos eléctricos: batería, motor y carga

- **Tema:** `energia/autos-electricos`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé los originales (PDF de DOE, NREL y Argonne a texto con `pdftotext`; HTML de ADAC, AFDC, MIT y MacKay) y busqué los pasajes. Recalculé con un script propio la tabla de alcance, el pozo a la rueda, el caso, las cargas y los ejercicios. Contrasté la consigna con el código de `SimFuncion`. No abrí la app (sin builds ni Playwright). OpenStax no se leyó: la página se descargó y se borró sin abrirla, por el cambio de encargo.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Arrastre con v² | openstax-arrastre | §6.4 | reemplazar fuente | H3 |
| 2 | Rodadura casi constante; C_dA 0,8; C_rr 0,01 | mackay | pp. 257-258 | ✅ pasaje leído | tablas A.7 y A.8 |
| 3 | Motor ~90 %, nafta ~25 % | mackay | pp. 256-257 | ✅ pasaje leído | |
| 4 | Regenerativo recupera ~la mitad | mackay | p. 256 y notas p. 262 | ✅ pasaje leído | H7 sobre los 600 m |
| 5 | Regenerativo se achica con batería llena o fría | ngp-estacion | §3, §4 | inferencia | la fuente habla de carga DC; H4 |
| 6 | −41 % a −7 °C, naftero −10 %; habitáculo 22 °C | doe-frio | texto de la figura 1 | ✅ pasaje leído | las figuras son imágenes; leí el texto |
| 7 | Hasta 59 % urbano y 39 % ruta a −18 °C; 1,8 a 3,7 kW; −38 % con bomba de calor | doe-frio | figuras 5 y 6 (texto) | ✅ pasaje leído | |
| 8 | 18 de 25 con consumo 50 % o más sobre folleto, 0 °C | adac-invierno | cuerpo | ✅ «Bei 18 der getesteten E-Modelle liegen die Energieverbrauchswerte um 50 Prozent höher» | |
| 9 | 13,4 a 29,7 kWh/100 km con pérdidas de carga | adac-consumo | texto | ✅ «zwischen 13,4 und 29,7 kWh auf 100 Kilometern»; «in den Stromverbräuchen des ADAC Tests enthalten» | |
| 10 | Ioniq 6: 555 km, 77,4 kWh, 86,3 kWh; 15,5 y 13,9 | adac-consumo | tabla 5/23 | ✅ pasaje leído y recalculado | |
| 11 | Pérdidas 5-7 % en pared y 13-24 % en toma | adac-perdidas | Teil I | ✅ «zwischen 5,1 und 7,0 Prozent»; toma 12,7 a 24,2 % | |
| 12 | En AC convierte el auto, en DC el puesto | adac-perdidas | Teil II | ✅ pasaje leído | |
| 13 | ADAC desaconseja la toma común | adac-perdidas | Teil I | ✅ «schon allein aus Sicherheitsgründen nicht zu empfehlen» | |
| 14 | F-150: 10-80 % en 33 min; 80-100 % 1,5 h | ngp-estacion | §3, tabla 1 | ✅ 15:09, 32:48, 2:07:09 | |
| 15 | El BMS baja la potencia por carga y temperatura | ngp-estacion | §3, §4 | ✅ pasaje leído | |
| 16 | 16 vehículos, más de la mitad del tiempo bajo 50 kW | ngp-perfiles | resumen ejecutivo | ✅ con reparo | H8; tabla 5 no revisada |
| 17 | 7,2 kW doméstico y DC hasta 500 kW | afdc | Charging Equipment | ✅ pasaje leído | |
| 18 | Turbina 40 %, ciclo combinado 58 % | mit-ciclo | node67 | ✅ valores; ubicación mal | H5; marca académica cierta |
| 19 | Tabla de alcance (5 filas) | propia | script | ✅ 438, 258, 257, 762, 410 km | H11 |
| 20 | 10-80 %: 21 h y 6,1 h | propia | script | ✅ 20,99 y 6,10 h | |
| 21 | Pozo a la rueda: 17, 18,9, 47, 33, 52, 61 kWh; 23-46 % | propia | script | ❌ comparación asimétrica | H1; las filas sueltas dan bien |
| 22 | «La fila de 90 km/h templado» | propia | tabla | ❌ no existe | H2 |
| 23 | Ejercicios, `emparejar`, trivia y sus incorrectas | script y lectura | | ✅ ninguna incorrecta defendible | citas: H6 |
| 24 | Consigna de `SimFuncion` (x² de 2 a 3: 4 a 9) | código | `funciones.ts` | ✅ se puede contestar | |
| 25 | `p-tu-viaje`, `p-ficha-medida` | adac-consumo | | ✅ realizables | las diferencias de ADAC también incluyen tolerancias y temperatura |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (grave): el pozo a la rueda compara cadenas de distinto largo.** Al naftero se le suma extraer y refinar (0,85) y al eléctrico a gas no se le suma extraer y transportar el gas: la cadena termina en la puerta de la central. El «entre un 23 y un 46 % menos» queda inflado. Con el mismo trato: contra el tanque, sin origen en ninguno, da 9 a 37 %; con gas en origen al 0,90 (supuesto) contra nafta al 0,85 da 14 a 41 %. Corrección: agregar a la tabla «Gas en el yacimiento (extracción y transporte 0,90, supuesto) | 52 kWh con turbina sola, 36 kWh con ciclo combinado», y cambiar la frase por: «con gas en el origen el eléctrico gasta menos combustible, entre un 14 y un 41 % menos según la central (contando en los dos casos lo que cuesta llevar el combustible hasta donde se usa)». Revisar también la tarjeta `t-pozo-rueda`.

**H2 (medio): cita una fila que no existe.** «13 kWh cada 100 km (la fila de 90 km/h templado, sin calefacción)»: la tabla tiene 80, 120, 110 y 30. Además 13 kWh es lo de las ruedas (12,97), no lo que sale de la batería (15,3 sin consumos). Corrección: «Tomemos lo mismo en las ruedas, 13 kWh cada 100 km: es lo que pide la fórmula a 90 km/h con clima templado (en la batería serían unos 15, por el rendimiento de 0,85)».

**H3 (medio): reemplazar la fuente `openstax-arrastre`** (tema: ficha y `<Cita>`; práctica: `t-arrastre-cuadrado`, `e-velocidad-aire`, `q-arrastre`). Propuesta, abierta y leída: MIT OCW 8.01SC (otoño 2016), capítulo 8 «Applications of Newton's Second Law», **§8.6 Drag Forces in Fluids**, ecuación 8.6.1, `https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter8.pdf`. Respalda: para objetos rápidos en aire la fuerza es aproximadamente proporcional al cuadrado de la velocidad, F = ½ C_D A ρ v². Ficha: `id: mit-arrastre`, `tipo: curso-abierto`, `academica: true`; en `q-arrastre`, `ubicacion: §8.6`.

**H4 (medio): regenerativo con batería llena o fría, hoy es inferencia sobre una fuente de carga rápida.** Hay fuente directa, abierta y leída: manual del propietario Hyundai (NX4 híbrido enchufable, 2026), «Regenerative braking system limitations», `https://ownersmanual.hyundai.com/full_webhelp/NX4PHEV/2026/en_US/topic_zg4_xft_t5b.html`: el uso puede limitarse según la carga de la batería y su temperatura, avisa «Battery fully charged» y el freno hidráulico sigue funcionando (es un enchufable, no un eléctrico puro: decirlo). Redacción: «Además, los fabricantes avisan que con la batería llena, muy fría o muy caliente el frenado regenerativo puede limitarse, y frenás con los frenos comunes». Sacar «(esto último es la lectura habitual de ese límite)».

**H5 (medio): ubicación errada en `mit-ciclo`.** La página node67 es **§8.7** «Combined Cycles», no §8.5; «(8.5)» es el número de la ecuación. Corrección: `ubicacion: "§8.7, ecuación 8.5 (node67)"` y `loc="§8.7"`.

**H6 (medio): `mackay` citado donde lo leído no respalda.** `e-parejas-unidades` (tasa C), `q-tasa-c` y `t-kw-kwh` remiten a MacKay, con ficha «apéndice A y cap. 20»: en el apéndice A (pp. 254-262) y las dos páginas del cap. 20 que abrí no está la tasa C ni la distinción kW/kWh (no leí el libro entero). Corrección: citar `mit-evt` (MIT Electric Vehicle Team, «A Guide to Understanding Battery Specifications», ya usada en `almacenamiento-de-energia`, «C- and E-rates») en las tres y en `e-parejas-unidades`.

**H7 (menor): «unos 600 m» sin el consumo supuesto.** 0,09 kWh son 660 m a 13,7 kWh/100 km y 390 m a 23,2. Corrección: «entre 400 y 650 m según a qué velocidad sigas (cuenta propia, con los consumos de la tabla)».

**H8 (menor): «más de la mitad».** El resumen dice «over 50%», pero el §4 del mismo informe dice «just under 50%». Corrección: «cerca de la mitad del tiempo».

**H9 (menor): el caso cierra sin hablar de degradación**, que el plan pide. «Sin ninguna falla» puede leerse como que 260 km descarta una batería gastada. Agregar después de esa frase: «Eso si de verdad le quedan 60 kWh: una batería al 85 % de su capacidad daría 15 % menos en todas las filas; por eso se pide el informe de estado».

**H10 (menor): largo.** Recortaría: (a) el párrafo de climatización y bomba de calor a dos frases, sin el rango 1,8-3,7 kW; (b) la oración de ADAC 13,4-29,7, que el ejemplo del Ioniq 6 ya ilustra; (c) la frase de los 16 vehículos (la F-150 ya muestra la curva), que de paso cierra H8.

**H11 (menor): 762 km a 30 km/h** es a velocidad constante, sin una sola frenada ni arranque. Agregar «a velocidad constante, sin semáforos» donde se habla de «ciudad».

## Segunda vuelta (2026-12-27): control de `4ca57de`

Leí el diff completo del tema, la práctica, el proyecto y `FUENTES-tramo2-1.md`, también lo que cambió sin pedido. Sin builds ni app. Las filas de la tabla de arriba describen la primera versión.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 pozo a la rueda | cerrado | Abrí el PDF de NETL (2014): resumen y figura 4-3, «92 percent of the natural gas extracted at the well is delivered to a power plant»; el 8 % es venteo, antorcha y gas quemado en equipos, datos de 2010, EE. UU. Script: 17, 18,9, 47,2, 32,6, 51,3, 35,4, 52, 61,2; 16,1 y 42,2 % menos. Las dos cadenas van del yacimiento o pozo a la rueda. La frase dice «En EE.UU.» y el 0,85 del petróleo dice «supuesto» |
| H2 fila inexistente | cerrado | Texto nuevo; 13/0,85 = 15,3 |
| H3 OpenStax | cerrado | `mit-arrastre`, §8.6, `academica: true`, en ficha, cita, tarjeta, ejercicio y trivia; `grep openstax` en el tema, la práctica y el proyecto: nada |
| H4 regenerativo | cerrado | Cita el manual Hyundai que leí y aclara que es un híbrido enchufable |
| H5 §8.7 | cerrado | Ficha y `loc` |
| H6 MacKay | cerrado | `mit-evt` en `t-kw-kwh`, `e-parejas-unidades`, `q-tasa-c` y el cuerpo; volví a bajar el PDF y leí «C- and E- rates» y «Energy or Nominal Energy» |
| H7 600 m | cerrado | «entre 400 y 650 m»; script: 393 y 665 m |
| H8 «más de la mitad» | cerrado | La frase y la fuente `ngp-perfiles` salieron; ningún `id` quedó sin definir |
| H9 degradación | cerrado | Frase nueva; el alcance es proporcional a los kWh |
| H10 largo | cerrado | Recortado (1 399 palabras con mi conteo) |
| H11 762 km | cerrado | «a velocidad constante y sin semáforos» |

También cambió sin pedido: `minutos` de 20 a 15, analogía y frases más cortas, `q-gas` suma «extracción» a la correcta (revisé las incorrectas: ninguna defendible). Verifiqué que los `id` de fuentes de cuerpo y práctica estén definidos y usados.

## Hallazgos nuevos

**N1 (menor): el recorte dejó sin referencia la frase de la bomba de calor.** «Con bomba de calor, en el caso comparado a −7 °C, la climatización pidió 38 % menos […]. Preguntalo.» No se sabe menos que qué (la comparación del DOE es contra un auto con solo resistencia eléctrica) ni qué preguntar. Corrección: «Calefaccionar con **bomba de calor** (*heat pump*) en vez de solo resistencia ayuda: en el caso comparado a −7 °C, la climatización pidió 38 % menos<Cita …/>. Preguntá si el usado la tiene.»

## Cierre (2026-12-27): `ee2d7f2`

Leí el diff: N1 cerrado, con el texto propuesto. Cuerpo: 1 411 palabras (contando las que tienen letras o números, sin etiquetas ni ficha); partiendo por espacios da 1 522, porque suma las barras de las tablas y signos sueltos. Por debajo de las 1 500 de la guía de estilo.

Estado del tema: APROBADO · 0 abiertos
