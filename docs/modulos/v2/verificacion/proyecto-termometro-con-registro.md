# Proyecto: termometro-con-registro
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| 1,65 V a 25 °C, 2,5 V a 0 °C, 0,87 V a 50 °C, <0,3 mW | script (B=3950) | ✅ |
| DS18B20 ±0,5 °C, 3,0–5,5 V, 4,7 kΩ, 750 ms | original | ✅ |
| Ecuación con B (fuente HMC) | original, «Thermistors» | ✅ **sí la respalda**: da 1/T = A1 + B1·ln(R/Rref) + C1·ln² + D1·ln³, con A1 = 1/Tref, y dice que los términos altos a veces se omiten; queda B1 = 1/B. Ver H6 |
| `read_u16` 0–65535 en 0–3,3 V; ds18x20; WLAN | cita | ✅ |
| `umqtt.simple`: connect/publish | WebFetch (resumen; solo la clase de excepción, literal) | ✅ firmas; ver H3 |
| Mosquitto 2.0 exige elegir autenticación; password_file | cita | ✅ |
| Pico W 1,8–5,5 V | original | ✅ |
| ≈2900 líneas, ≈100 KB | script | ✅ |
| Programa y script de huecos | `main.py` corrido en la PC con módulos falsos; `huecos.py` con datos sintéticos. No en una Pico | ✅ camino normal; ver H3 y H4 |
| Costo USD 15–35 | no abrí tiendas | sin verificar; creíble |

**Lo armo de verdad:** GP26/AGND/GP15 coinciden con el código. USB, 3V3. Faltan dos datos para no adivinar (H1, H2).

## Hallazgos
**H1 (medio): no dice las patas del DS18B20 y sí que al revés se calienta.** En `s-divisor` cambiar «revisá su patillaje» por «en el encapsulado suelto (TO-92), con la cara plana hacia vos y las patas hacia abajo: GND, dato, VDD (confirmalo en la hoja). En la versión sumergible los colores cambian según el vendedor: miralos en su ficha. Si se calienta no lo toques: desenchufá primero.»

**H2 (medio): `s-calibrar` pide leer el digital antes de que exista código que lo lea.** Agregar al paso: «En el REPL: `import onewire, ds18x20, time; from machine import Pin; ds = ds18x20.DS18X20(onewire.OneWire(Pin(15))); ds.convert_temp(); time.sleep_ms(750); print(ds.read_temp(ds.scan()[0]))`. Para el NTC usá la cuenta del paso anterior.»

**H3 (medio): una clave mal escrita o un rechazo del broker detiene el registro.** `connect()` levanta `MQTTException`, que no es `OSError`: el programa termina (reproducido). En la parte 2 cambiar `except OSError:` del bloque de publicar por `except Exception:`.

**H4 (menor):** con el NTC desconectado `crudo()` divide por cero y el programa muere (reproducido). En `crudo()`, después de calcular `x`: `if not 0.001 < x < 0.999: return float("nan")`, y sumar en `s-huecos` que un `nan` es un mal contacto.

**H5 (menor):** las filas de las pruebas quedan en `datos.csv` y el script las cuenta como hueco. En `s-graficar`, al empezar: «Borrá las pruebas: `mpremote rm :datos.csv`».

**H6 (menor):** la cita no nombra «B». En `ubicacion` de `hmc-temp` poner «Thermistors (Steinhart-Hart; con solo el término B1 queda la forma con B = 1/B1) y Calibration».

**H7 (menor, oficio, sin verificar):** si Mosquitto se instaló como servicio ya ocupa el puerto 1883 y `mosquitto -c` falla. En `s-broker`: «Si dice que el puerto está en uso, detené antes el servicio de Mosquitto.»

Estado al cierre de ronda 1: OBSERVADO (0 graves, 3 medios, 4 menores abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1 a H7: **cerrados**. Patas del DS18B20 correctas. Las tres partes, juntas y en orden, forman `main.py` completo (la 1 define `conectar`, la 2 `crudo` y la hora, la 3 el bucle); corrido en la PC con módulos falsos: normal, clave rechazada (sigue y avisa) y NTC desconectado (anota `nan`). `huecos.py` corrido con un `nan`. La línea del REPL solo pasó chequeo de sintaxis. El circuito no cambió.

**H8 (menor, nuevo): la lista de lo no probado está incompleta.** En `FUENTES-proyectos-electronica.md`, «Código: qué se probó», cambiar «El REPL de s-calibrar (termómetro), mosquitto.conf y el comando de mosquitto_sub no se ejecutaron.» por «El REPL de s-calibrar (termómetro), los comandos de mpremote (mip install, run, rm, cp), mosquitto_passwd, mosquitto -c, mosquitto.conf y el comando de mosquitto_sub no se ejecutaron.»

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 1 menor abierto)

## Cierre final (2026-12-24, director)
H8: aplicado con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos

## Ampliación tramo 3: paso `s-raros` (`c69724f`, 2026-12-27)

Verificador distinto del autor. Extraje `raros.py` y `huecos.py` del YAML y los corrí sobre `datos.csv` inventados con el formato de `s-programa-3` (48 h, DS18B20 en pasos de 0,0625 °C, un salto de 1 minuto y 45 minutos corridos). No se probó con la placa. NIST §1.3.5.17 leído en el original. Contra `origin/main`, el único id nuevo es `s-raros`.

| Qué | Resultado |
|---|---|
| El script lee el archivo que produce el proyecto | ✅ |
| "Seguir": salto en las dos listas, corrimiento solo en la del digital | ✅ |
| El tema `detectar-lo-raro` se usa de verdad | ✅ |
| Qué marca con ruido normal | ❌ M1 |

**M1 (medio): marca ruido de 0,1 °C como raro y "Está listo cuando" obliga a explicarlo.** La MAD de estos datos es de 0,02 a 0,03 °C, así que el corte de 3,5 cae cerca de 0,1 °C, muy por debajo del ±0,5 °C propio del DS18B20. En mi corrida con un salto y un corrimiento plantados, "salto" dio 8 tramos (uno real) y en otra, con menos oscilación diaria, 21; varios duran 2 a 10 minutos. Con un sensor muy quieto da además "MAD 0, no sirve" y no revisa nada. Corrección (probada: deja solo lo plantado, y 0 tramos sin fallas): cambiar el `if mad == 0` y su `return` por `corte = max(3.5 * mad / 0.6745, 0.5)`, y la condición por `if abs(x - m) > corte:`. En el texto: "Marca con z modificado mayor que 3,5 y además a más de 0,5 °C, el error propio del DS18B20: diferencias menores no se pueden explicar con estos sensores".

Estado del tema: CON HALLAZGOS · 1 abiertos

### Segunda vuelta (2026-12-27): `9567735`

**M1 cerrado.** Rearmé `raros.py` desde el YAML y lo corrí sobre los mismos casos: con el salto y los 45 minutos corridos marca solo eso; sin fallas, 0 tramos; con el sensor muy quieto ya no sale por "MAD 0". El texto del paso, "Está listo cuando" y "Seguir" coinciden con lo que hace. Sin errores nuevos. Sigue sin probarse con la placa.

Estado del tema: APROBADO · 0 abiertos
