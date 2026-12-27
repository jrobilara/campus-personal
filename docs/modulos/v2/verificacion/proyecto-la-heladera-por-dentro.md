# Verificación: proyecto «La heladera por dentro»

- **Proyecto:** `proyectos/la-heladera-por-dentro`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Extraje el código del YAML y corrí `inventar.py` + `analizar.py`. Corrí `medir.py` en la PC con `machine`, `onewire`, `ds18x20` y el reloj simulados. Probé `analizar.py` con dos series propias: aperturas con aire que sube 4 °C y se recupera en unos 2 minutos, y el mismo ciclo corrido 1,5 y 2 °C. Leí los pasajes de la hoja del DS18B20 (y miré el dibujo de patas), ANMAT, y la guía; a MicroPython, mpremote, CDC y ENRE les pedí cita literal. No hay hardware: nada se probó armado.

| # | Afirmación | Resultado | Nota |
|---|---|---|---|
| 1 | Salida de los datos inventados | ✅ ejecutado: idéntica | |
| 2 | `medir.py`: `scan`, `convert_temp`, 750 ms, `read_temp`, línea cada 10 s | ✅ contra la referencia rp2; corre con dobles | no probado en la placa |
| 3 | `mpremote run` muestra la salida hasta que termina | ✅ documentación | |
| 4 | Patas GND, dato, VDD de frente; 3,0 a 5,5 V; 4,7 kΩ | ✅ hoja leída y dibujo mirado | |
| 5 | 2 horas sobre 4 °C, un grado menos que ANMAT | ✅ ANMAT dice más de 5 °C por 2 horas o más; igual regla que `heladera-sin-luz` | |
| 6 | Sin prolongadores ni zapatillas; desenchufar de la ficha; manos secas | ✅ ENRE (argentina.gob.ar) | |
| 7 | Burletes | ✅ guía, pasaje leído | |
| 8 | Nada se abre; cable plano por el burlete; placa afuera; 3,3 V | ✅ lectura de los pasos | H3 |
| 9 | USD 30 a 60 | ❌ | H5 |

## Hallazgos de la primera vuelta

**H1 (grave): la alarma de 4 °C puede callarse con la comida tibia.** `mas_largo_arriba` mide el tramo **seguido** y se reinicia cada vez que el aire baja un instante, algo que pasa en cada ciclo del compresor. Con mi serie corrida 2 °C, la temperatura media fue 4,03 °C, el 75 % del tiempo estuvo sobre 4 °C y el «seguido más largo» dio 22,2 min: la regla de las 2 horas no salta nunca. Además, un punto del estante del medio no dice nada de la puerta. «Es una alarma prudente» invita a concluir que todo está bien. **Corrección:** en `s-codigo-3` imprimir también `media = sum(t for _, t in filas) / len(filas)` y la fracción del registro sobre 4 °C; en `s-codigo-2` cambiar la frase por «Que no salte no prueba que la comida esté bien: es un solo punto y mide aire»; en `s-registrar`: «Si la media pasa de 4 °C, o está sobre 4 °C más de la mitad del tiempo, bajá el termostato a más frío, no des por buena la comida delicada ante cualquier duda y hacé revisar la heladera.» Rehacer la salida publicada.

**H2 (grave): el costo por apertura da números sin sentido con un aire que se recupera rápido.** Con aperturas iguales, el programa dio 0,0; 0,0; 1,5; 0,0; 9,7; 0,0 min extra según el momento del ciclo (y 0,0 y 1,8 en otra corrida). El salto y la bajada de la puerta crean un pico o un valle falsos que parten el ciclo; y una apertura con el compresor parado acorta la pausa, cosa que no se cuenta. `inventar.py` no lo muestra porque su aire no se recupera. Es simulación mía, no una medición. **Corrección:** quitar los Wh por apertura de `s-codigo-3`; comparar en cambio los Wh del medidor entre 24 horas con muchas aperturas y 24 tranquilas (y el tiempo de recuperación del aire, rotulado como tal). Ajustar `resumen`, `listoCuando`, `s-aperturas` y la salida publicada. Si se quiere mantener el cálculo, hay que validarlo antes con datos que incluyan la recuperación.

**H3 (medio): así como está, el sensor no se conecta ni llega.** Los materiales no dicen largo: un jumper común de 10 a 30 cm no va de un estante del medio hasta afuera. Y las hembras Dupont miden 2,54 mm de paso contra 1,27 mm entre patas del TO-92 (oficio): tres en cinta no entran sin abrir las patas, y quedan flojas y con riesgo de tocarse. **Corrección:** en materiales, «cinta plana de 3 hilos de al menos 1 m (o jumpers encadenados)»; en `s-armar`, «abrí con cuidado las patas para que las hembras no se toquen, o soldá los tres hilos; tapá cada pata por separado y medí que no haya corto entre VDD y GND antes de enchufar». Sumar: notebook o cable USB largo, la placa apoyada fuera del recorrido de la puerta y la PC sin suspensión durante las 3 horas.

**H4 (medio): «de pico a valle anda, de valle a pico está parado» no vale en todas las heladeras (oficio).** En las no-frost con un solo compresor y compuerta, o con inverter, el aire del estante no sigue al compresor, y el deshielo mete picos. **Corrección** en `s-codigo-1`: «Vale para una heladera de frío directo y velocidad fija. Si es no-frost o inverter, estos minutos son ciclos de temperatura, no del compresor: compará con los W del medidor.»

**H5 (medio): el costo dice «relevado» y no lo está.** La nota dice que el medidor (USD 25-45) se relevó para otro proyecto; el de origen (`radiografia-electrica-de-tu-casa`) dice «según un buscador, sin abrir las publicaciones» y su verificador lo dejó sin verificar. Placa, sensor y cables no tienen precio. **Corrección:** «Estimado, sin relevar: medidor USD 25-45 (buscador, sin abrir publicaciones), más placa, sensor y cables».

**H6 (menor): un error de lectura corta el registro.** `ds.read_temp` puede fallar por un contacto flojo y el script muere a las horas. **Corrección:** envolver la lectura en `try/except Exception:` y `continue` tras la pausa.

**No comprobado.** El armado, el paso por el burlete, `medir.py` en la placa y la conducta de una heladera real.


## Segunda vuelta (2026-12-27, sobre `d1e4188` y `951eddc`)

La tabla y el texto de arriba describen la versión anterior; el estado de cada hallazgo es el de acá.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 alarma de 4 °C | cerrado | mi serie corrida 2 °C ahora da aviso (media 4,50; 72 %); queda N1 sobre el umbral |
| H2 Wh por apertura | cerrado | ya no se calculan; queda N2 sobre la recuperación |
| H3 cable y patas | cerrado | pasos y materiales: 1 m, patas abiertas, tester, sin soldar |
| H4 no-frost e inverter | cerrado | no quedan ciclos del compresor |
| H5 costo | cerrado | diff de la nota |
| H6 lectura fallida | cerrado | `medir.py` con dobles y una excepción en la segunda lectura: saltea la línea y sigue |
| Salida publicada | coincide | `inventar.py` (lento, rápido, corrido) y `analizar.py` extraídos del YAML: idéntica |
| Límites del esquema | dentro | 14 pasos, detalle máximo 1153 caracteres, resumen 188 |

## Hallazgos de la segunda vuelta

**N1 (medio): todavía hay un registro tibio sin aviso, y el paso de registro no coincide del todo con `heladera-sin-luz`.** Mi serie corrida 1,5 °C da media 4,00 y 48 % sobre 4 °C (unas 2,4 horas sumadas en 5) y no imprime aviso; el umbral de «media > 4 o más de la mitad» lo propuse yo y quedó flojo. **Corrección:** `if m > 4 or fr > 0.5 or fr * (filas[-1][0] - filas[0][0]) >= 7200:` (lo probé: avisa en esa serie y la salida publicada no cambia). Y en `s-registrar`, reemplazar «no des por buena la comida delicada ante cualquier duda» por «si aparece el aviso, aplicá la regla de la comida: ante la duda, se tira», y decir ahí que las 2 horas pueden ser sumadas.

**N2 (menor): la recuperación depende de dónde estaba el ciclo.** Con aperturas iguales en mis series dio entre 4,2 y 4,7 min casi siempre, y 9,7 o 16,8 cuando la puerta se abrió con la heladera calentándose. **Corrección** en `s-aperturas`: «El tiempo cambia según si el compresor estaba andando: anotalo mirando el medidor y no compares dos aperturas sueltas.»

**N3 (menor): el medidor es optativo en el paso y obligatorio para terminar.** `s-medidor` permite saltarlo, pero `listoCuando` exige comparar los Wh. **Corrección:** «Si pudiste poner el medidor, comparaste los Wh…».

**N4 (menor): jumpers encadenados en el burlete (oficio).** Las uniones son gruesas y se pueden soltar. **Corrección** en `s-burlete`: «Que en el burlete quede solo cable, ninguna unión; las uniones, afuera y sujetas con cinta.»

**N5 (menor): el tester entró a materiales y el costo no lo dice.** **Corrección:** terminar `costo.nota` con «; sin multímetro».

**Lo seguí como si lo armara, sin hardware:** reglas, armado, `medir.py`, análisis, datos inventados, burlete, medidor, registro, aperturas y cierre. Las comparaciones de 24 h repetidas llevan varios días de espera.


## Vuelta de cierre (2026-12-27, sobre `90cac59`)

| Hallazgo de la segunda vuelta | Estado | Cómo lo comprobé |
|---|---|---|
| N1 umbral y `s-registrar` | cerrado | mi serie de media 4,00 y 48 % ahora avisa; la normal (2,50 y 0 %) no; lento, rápido y corrido, extraídos del YAML, dan la salida publicada; `s-registrar` y el código dicen la misma regla |
| N2 recuperación según el ciclo | cerrado | diff de `s-aperturas` |
| N3 medidor optativo | cerrado | diff de materiales, pasos, resumen y `listoCuando` |
| N4 uniones | cerrado | diff de `s-burlete` |
| N5 multímetro | cerrado | diff de la nota |

No abrí hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
