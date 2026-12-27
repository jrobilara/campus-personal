# Verificación: Hablar con luz

- **Tema:** `proyectos/hablar-con-luz`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** PDF guardados por WebFetch y pasados a texto (TEPT5700, TLCR5800, ATmega328P, RP2040, nota 84154, GL55); dibujo de la p. 4 del TEPT5700 mirado como imagen; referencias de `analogRead` y `micros` leídas como texto. Programa seguido línea por línea; el choque de nombres, reproducido con `g++` en una copia mínima (no compilé para ninguna placa, no hay hardware). Sin build del sitio. Ninguna fuente del proyecto es de OpenStax.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | TEPT5700: pata larga E, corta C | tept5700 | dibujo p. 4 | ✅ | dibujo original mirado: está bien |
| 2 | TEPT5700: 6 V máximo | tept5700 | Absolute maximum | ⚠️ H9 | leído: VCEO 6 V, VECO 1,5 V, 20 mA |
| 3 | LED 2,1 / 2,7 V, 50 mA, 5 V inversa, ±4° | tlcr5800 | p. 1-2 | ✅ | leído; 9,4 y 4,2 mA dan |
| 4 | ATmega 40 mA; Pico 50 mA entre todos | atmega328p, rp2040 | §28.1; IIOVDD_MAX | ⚠️ H7 | pasajes leídos; ningún paso cita las fuentes |
| 5 | Lectura ~100 µs en Uno | arduino-analog | Description | ⚠️ H5 | leído |
| 6 | `micros()` | arduino-micros | Description | ✅ | leído; 4 µs de resolución |
| 7 | 20 y 1600 bit/s | vishay-als, gl55 | — | ✅ | criterio propio, defendible como prudencia |
| 8 | "La cifra está medida a 10 lux" | gl55 | p. 2 | ❌ H4 | leído |
| 9 | Programa: arranque, 8 datos, parada, umbral, lectura al 75 % | — | — | ⚠️ H1, H5 | en Uno la lógica cierra; las restas de `micros()` aguantan el desborde; emisor y receptor en la misma placa no necesitan sincronía |
| 10 | Precios | Adafruit (sin fuente en la ficha) | — | ⚠️ H6 | Pico 4 USD y productos 2831 y 161 a 0,95 USD, vistos en resumen de WebFetch; el resto, no verificado |
| 11 | Saturación, distancias | cuenta propia | — | ⚠️ H2 | |
| 12 | Seguridad, "está listo cuando", horas | — | — | ✅ | comprobables; horas no verificables |

No verificado: que el programa ande en una placa; la velocidad real de cada sensor; la corriente máxima por pin del ESP32 (sin fuente; a 4 mA no veo riesgo, de oficio).

## Hallazgos de la primera vuelta (estado al pie, en "Segunda vuelta")

**H1 (grave): el programa no compila en ESP32.** El núcleo de Espressif ya declara `static const uint8_t TX = 1;` y `RX = 3;` (`variants/esp32/pins_arduino.h`), y el paso `s-programa` declara `const int TX = 8, RX = A0;`: error "conflicting declaration", también después de cambiar a 25 y 34. Corrección: renombrar a `const int PIN_TX = 8, PIN_RX = A0;  // ESP32: 25 y 34` y usar `PIN_TX` en `mandarBit`, `nivel`, `setup` (`pinMode`, `digitalWrite`) y `PIN_RX` en `mandarBit` y `nivel`; en `s-programa-2`, "En ESP32 cambiá PIN_TX a 25 y PIN_RX a 34".

**H2 (medio): la señal de saturación que da el paso no aparece.** `s-distancia` dice que saturado "se clava en 1023 o 4095". El fototransistor saturado se queda un poco por debajo de la alimentación (la hoja da VCEsat 0,1 V típico): en un Uno leería unos 1000, en una Pico unos 3950. Y con 10 kΩ a 5 cm es probable que sature (estimación mía: entre 500 y 2600 lux en el eje según el lote del LED, contra ~670 lux que ya darían 5 V), lo que además alarga la bajada muy por encima de 310 µs (de oficio). Corrección: "Si 'prendido' queda casi en el máximo (más de 950 en 1023, más de 3700 en 4095), está saturado: cambiá los 10 kΩ por 1 kΩ. Mirá también 'apagado': al lado de una ventana puede saturar solo".

**H3 (medio): "pin 8" en la Pico.** `s-armar` dice "pin 8 (ESP32: GPIO25)". En la Pico el programa usa **GP8**, que es la pata física 11; la pata física 8 es GND (de oficio, confirmar con el pinout). Corrección: "pin 8 (Pico: GP8, pata física 11; ESP32: GPIO25)".

**H4 (medio): el manual de la LDR no dice que los tiempos sean a 10 lux.** En la p. 2, los 10 lux son la condición de la **resistencia con luz**; para el tiempo de respuesta no se da condición. Corrección en `s-ldr`: "El manual no dice con cuánta luz midió los 20 y 30 ms, así que con la tuya puede dar distinto".

**H5 (medio): el programa estorba desde 0,4 ms, no 0,3.** Se lee en 0,75·tb y la lectura tarda ~100 µs: se pasa del bit cuando tb/4 < 100 µs, o sea tb < 400 µs. La vuelta de 300 µs dura en realidad unos 337 µs, y `s-concluir` convertiría mal a bit/s. Corrección: "por debajo de 0,4 ms el programa mismo ya estorba: en un Uno, la vuelta de 300 µs dura en realidad unos 340".

**H6 (medio): el precio citado es de otra pieza, con las patas al revés.** El de 0,95 USD de Adafruit (producto 2831) no dice ser un TEPT5700, y sus instrucciones mandan la pata **larga** a la alimentación: lo contrario del TEPT5700. Quien compre ese y siga `s-armar` lo conecta al revés. Corrección: en la nota del material, "El 'Photo Transistor Light Sensor' de Adafruit (2831) es otra pieza: la pata larga va a la alimentación"; en `costo.nota`, "el TEPT5700 se compra en casas de componentes; el precio es estimado".

**H7 (menor): `atmega328p` y `rp2040` no los cita ningún paso**, y cada paso admite una sola fuente. Corrección: partir `s-calcular` y dejar en un paso nuevo, con `fuente: atmega328p`, el máximo por pin; poner `fuente: rp2040` en el paso que hable del límite de la Pico (o quitar esas dos fuentes y esas cifras).

**H8 (menor): "Emisor" quiere decir dos cosas en `s-armar`.** "Emisor: pin 8..." es el circuito del LED y "Emisor a A0" es la pata E. Corrección: "Circuito que manda:" y "Pata E (emisor) a A0".

**H9 (menor): conectado al revés supera el máximo.** Entre emisor y colector aguanta 1,5 V (VECO). Agregar: "si lo ponés al revés queda por encima de su máximo de 1,5 V: revisá antes de enchufar".

**H10 (menor): dos cosas que el programa no hace.** `s-ambiente` pide "dejá el LED apagado e imprimí muchas lecturas" sin dar el código: agregar "reemplazá el contenido de `loop()` por `Serial.println(analogRead(PIN_RX));`". Y `nivel()` toma una sola lectura para el umbral, que bajo una lámpara a 100 Hz cae en cualquier punto del parpadeo: promediar lecturas durante 20 ms.

## Segunda vuelta (commit `6781739`)

Leído el diff completo. El programa lo extraje del YAML y lo compilé y corrí con `g++` contra un Arduino simulado mío, en tres variantes (Uno, ESP32 con `TX`, `RX`, `A0` y `T0` declarados, y Pico), con lecturas de 112, 60 y 5 µs y receptor de primer orden. No es una placa ni el compilador de cada núcleo. Diagrama de la Pico mirado como imagen; página 2831 de Adafruit leída como texto.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 ESP32 | ✅ cerrado | Con `PIN_TX`/`PIN_RX` compila sin avisos en las tres variantes. Con un receptor de 310 µs devuelve "HOLA LUZ" en las 7 duraciones; con uno de 20/30 ms, en 100, 50 y 20 ms y falla desde 5 ms |
| H2 saturación | ✅ cerrado | Umbrales 950/1023 y 3700/4095. La Pico lee por defecto en escala 0 a 1023 (10 bits), así que le toca el primero; mi "3950 en la Pico" de la primera vuelta estaba mal |
| H3 pin 8 de la Pico | ✅ cerrado | Diagrama oficial: GP8 = 11, GND = 8, GP26 = 31, 3V3(OUT) = 36 |
| H4 10 lux | ✅ cerrado | El texto dice que el manual no lo informa |
| H5 0,4 ms | ✅ cerrado | A 500 µs en Uno: lee a los 375 y termina cerca de 490. Velocidades: 100, 50, 20, 5, 2 ms, 620 y 500 µs = 10, 20, 50, 200, 500, 1613 y 2000 bit/s |
| H6 Adafruit 2831 | ✅ cerrado | La página manda la pata larga a 3 a 15 V, como dice la nota; el precio del TEPT5700 figura como estimado |
| H7 fuentes sin citar | ✅ cerrado | Pasos `s-limite-avr` y `s-limite-pico`; las 12 fichas de paso dentro de los topes y ninguna fuente sin paso |
| H8 "Emisor" | ✅ cerrado | "Circuito que manda" y "Pata E (emisor)" |
| H9 al revés | ✅ cerrado | Aviso en `s-armar` |
| H10 ruido y umbral | ✅ cerrado | Umbral promediado 20 ms (corrido en la simulación); línea para `loop()` dada |

Pasos y fuente nuevos (`s-limite-avr`, `s-limite-pico`, `s-patas`, `pico-patas`, aviso de la pieza): dicen lo que dicen sus fuentes. Ninguna fuente es de OpenStax. No encontré hallazgos nuevos.

Sin comprobar: nada corrido en placa; cuánto tarda `analogRead` en ESP32 y Pico (no tengo cifra del núcleo; el RP2040 convierte en 2 µs y a 500 µs quedan 125 µs de margen); la saturación a 5 cm sigue siendo una estimación.

Estado del tema: APROBADO · 0 abiertos
