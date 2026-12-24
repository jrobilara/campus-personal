# Proyecto: estacion-meteorologica
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| BME280 1,71–3,6 V, ±3 %HR | original | ✅ |
| Fuente externa ≥0,5 A | original WROOM-32E | ✅ |
| 0,4 V (24 AWG) y ≈1 V (28 AWG) en 5 m | script (0,0842 y 0,213 Ω/m, de tabla de memoria) | ✅ la cuenta; ver H5 |
| 0,2794 mm por vuelco; USD 14,95; SEN-28867 | cita (SparkFun) | ✅ |
| Alimentación del DevKitC excluyente | cita (Espressif) | ✅ |
| 0,3 V con el contacto cerrado | script | ✅ |
| Sensor 1,25–2 m; obstáculos ≥2× su altura sobre la boca | original OMM, texto y anexo | ✅ en la versión preliminar 2018; ver H9 |
| ERC, DRC, Gerber | cita (KiCad 9) | ✅ |
| MQTT publica/suscribe | cita (resumen del estándar) | ✅ |
| 4320 líneas, 216 huecos | script | ✅ |
| Código de lluvia | compilado con g++ con sustitutos; no en ESP32 | ✅ compila; patas = texto |
| Costo USD 50–100 | solo el pluviómetro | sin verificar el resto |

**Protección del pluviómetro (duda del autor):** 1 kΩ + 100 nF del lado de GPIO27 alcanza para descargas al tocar y ruido del cable (cuenta propia, sin ensayo); no es protección contra rayos.

## Hallazgos
**H1 (grave): `s-fabricar` conecta el cargador con el electrolítico ya soldado y recién después mide la polaridad.** Con los dos hilos cruzados, 470 µF quedan al revés sobre una fuente de 1 A: se calienta y puede abrirse. Cambiar «conectá el cargador y medí 5 V con la polaridad correcta» por «mirá que la franja del capacitor vaya a GND; antes de meter el cable en la bornera, medí en sus dos puntas, sin que se toquen, cuál es +5 V; desconectá el cargador, atornillá, y con anteojos puestos volvé a enchufar y medí 5 V en la placa».

**H2 (medio): el esquema no tiene dónde conectar los sensores,** y el 100 nF «junto al BME280» queda sin lugar porque el módulo va afuera de la placa. En `s-esquema` cambiar «100 nF junto al BME280» por «una bornera o tira de 4 para el BME280 (3V3, GND, SDA, SCL) con 100 nF al lado, y una bornera de 2 para el pluviómetro».

**H3 (medio): con Mosquitto 2 el ESP32 no puede conectarse sin configurar el broker.** En `s-enviar` agregar: «En mosquitto.conf: `listener 1883`, `allow_anonymous false`, `password_file` con la ruta; el usuario se crea con `mosquitto_passwd -c claves estacion`; arrancalo con `mosquitto -c mosquitto.conf`. La clave viaja sin cifrar: no la repitas.»

**H4 (medio): «sus dos hilos útiles» obliga a adivinar.** Poner «los dos hilos centrales de su ficha RJ11 (así lo dice SparkFun; confirmalo en continuidad volcando el balancín)».

**H5 (menor): la meta de 4,75 V no sale de la cuenta.** Con 5,0 V y 0,42 V de caída el pico da 4,58 V, y el multímetro no lo ve. Cambiar «apuntá a 4,75 V o más» por «en promedio apuntá a 4,75 V o más; en los picos va a bajar unas décimas más, por eso el capacitor y el cable grueso».

**H6 (menor):** «sección 24 AWG o mayor» se lee como número mayor (más fino). Poner «24 AWG o más grueso (número 24 o menor)».

**H7 (menor):** `leerLluviaMm()` pone el contador en cero antes de publicar; si falla el envío, esa lluvia se pierde. En `s-lluvia`: «Si no pudiste publicar, sumá esos milímetros al próximo envío.»

**H8 (menor, oficio):** en `seguridad` sumar «Con tormenta eléctrica, desenchufá el cargador: el cable de afuera puede traer una sobretensión».

**H9 (menor):** hay edición 2024 publicada de la guía OMM (lo vi en el buscador, páginas de community.wmo.int; no la abrí). Citarla o dejar en `edicion` «versión preliminar 2018; hay una edición 2024 posterior».

**H10 (menor, oficio):** PubSubClient habla MQTT 3.1.1 y la cita es la 5.0. Agregar en `ubicacion` «(concepto; la librería usa 3.1.1)».

Estado al cierre de ronda 1: OBSERVADO (1 grave, 3 medios, 6 menores abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1 a H10: **cerrados** (`s-fabricar` mide la polaridad antes; borneras; `mosquitto.conf`; hilos centrales del RJ11; textos menores). El bloque de lluvia coincide con lo compilado; el comando de `mosquitto_sub` pasa `bash -n`, sin ejecutarse. El esquema, vuelto a armar, ya cierra.

**H11 (medio, nuevo): la polaridad se comprueba en `s-fabricar` pero no en los otros dos momentos en que se conecta el cable cortado.** En `s-consumo` (antes de la placa, contra el DevKitC) y en `s-montar` (hay que soltarlo de la bornera para pasarlo por la caja), dos hilos cruzados queman la placa o invierten el 470 µF. En `s-consumo`, antes de «Medí los 5 V en el extremo lejano», agregar: «Antes de unir el cable cortado a la placa, enchufá el cargador y medí cuál de sus puntas es +5 V (sin que se toquen); desenchufá y recién ahí conectá.» Al final de `s-montar`: «Al volver a atornillar el cable, repetí la medición de polaridad antes de conectarlo a la bornera.»

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 0 menores abiertos)

## Cierre final (2026-12-24, director)
H11: aplicado con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
