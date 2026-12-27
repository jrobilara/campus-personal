# Verificación: Tocan el timbre y en casa nadie lo oye

- **Problema:** `el-timbre-que-no-se-oye`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** NIDCD con WebFetch y cita literal ("fragmento buscado"); pinout de Arduino con `pdftotext` ("original"). No hay cuentas. Busqué el máximo por pin del ESP32 en la página de GPIO de Espressif y no lo dice: no comprobado.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Avisadores que detectan el timbre: luz, vibración, receptores | nidcd | alerting devices | OK | fragmento buscado |
| 2 | 20 mA por pin; motor o tira piden transistor o módulo | arduino-pinout | leyenda | OK | original; lo de motor y tira es oficio |
| 3 | Timbre inalámbrico sin tocar el cableado | nidcd | salida 2 | **H4** | la cita solo cubre receptores repartidos |
| 4 | Armarlo con la placa | arduino-pinout | salida 4 | **H1, H2, H3** | oficio |
| 5 | No abrir el timbre: puede haber 220 V | sin fuente | seguridad | OK | oficio, prudente |

Las salidas son distintas (no depender, inalámbrico comprado, luz o vibración, armado) aunque la 2 y la 3 se parecen. La idea de fondo se usa en el otro caso.

## Hallazgos abiertos

**H1 (medio): el motorcito va sin diodo y el LED sin resistencia.** Salida 4, `datos[1]` y `seguridad`. Un motor necesita diodo además de transistor (el problema de las plantas lo exige con Fiore p. 109) y un LED directo al pin puede pasar los 20 mA. Corrección, nuevo renglón de `seguridad`: "El LED va siempre con su resistencia. El vibrador nunca directo al pin: módulo, o transistor con un diodo en paralelo con el motor, con la raya hacia el positivo."

**H2 (medio): el cable a la puerta puede quemar la placa.** Salida 4 y `seguridad[1]` ("5 o 12 V"). Los pines de un ESP32 trabajan a 3,3 V y no aguantan 5 ni 12 V; además, un cable largo sin resistencia de pull-up o pull-down da avisos falsos (oficio). Corrección: "El pulsador solo une el pin con masa (usando la resistencia de pull-up). A un pin nunca le llegan 12 V, y en un ESP32 tampoco 5 V."

**H3 (menor): con la placa no queda claro cómo se lleva el vibrador encima.** Salidas 3 y 4. Un motorcito cableado por USB no va en el bolsillo. Corrección: en la salida 4, "LED o vibrador en un lugar fijo, o un aviso al celular".

**H4 (menor): la fuente no respalda la salida del timbre inalámbrico.** Salida 2: NIDCD habla de receptores que avisan en cualquier cuarto, no de un botón a pilas ni de la instalación. Corrección: quitar `fuente` (la sigue usando la salida 3 y `datos[0]`).

**H5 (menor): la pista 3 casi dice la idea de fondo.** "La señal puede moverse hasta ahí". Corrección: cortar en "¿Dónde está cada quien cuando no oye?".


## Segunda vuelta

Revisado el commit `aa060c5` (2026-12-27). Releí el problema entero.

- **H1: resuelto.** LED con resistencia (Fiore p. 107, original) y vibrador con módulo o transistor y diodo, igual que en las plantas.
- **H2: resuelto.** El pulsador solo une el pin con masa. Datasheet del ESP32, tabla 5-3 (original): VIH máximo VDD + 0,3 V.
- **H3: resuelto.** "en un lugar fijo".
- **H4: resuelto.** Sin `fuente` en la salida 2.
- **H5: resuelto.** Pista 3 cortada.

### Hallazgos nuevos

**H6 (menor): no todos los pines del ESP32 traen pull-up.** `datos[2]`: "Traen resistencias pull-up internas". El mismo datasheet (original, 2.3.1) dice de los pines de solo entrada: "output is not supported due to lack of pull-up/pull-down resistors". Con el pulsador en uno de esos, el pin queda flotando y avisa solo. Corrección: "Casi todos traen resistencia pull-up interna; los de solo entrada (34 a 39) no." (Los números 34 a 39 son de oficio.)

## Tercera vuelta

Revisado el commit `3ad52b4` (2026-12-27).

- **H6: resuelto.** El datasheet (original) dice "GPIO pins 34-39 are input-only" y que no tienen pull-up ni pull-down internos: los números ya no son de oficio.

### Hallazgos nuevos

**H7 (menor): la ubicación de `esp32` no cubre el dato nuevo.** Dice "tabla 5-3 (VIH y pull-up interna)", y lo de los pines 34 a 39 está en las notas de la tabla IO_MUX y en la sección 2.3.1. Corrección: "tabla 5-3 (VIH y pull-up interna); §2.3.1 y notas de IO_MUX (pines de solo entrada)".

## Cierre

Revisado el commit `d7d60a9` (2026-12-27).

- **H7: resuelto.** La ubicación de `esp32` suma §2.3.1 y las notas de IO_MUX.

Estado: APROBADO · 0 abiertos
