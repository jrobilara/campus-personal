# Validación final de seguridad: los 6 proyectos de electrónica

- **Fecha:** 2026-12-24
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 64a533d
- **Pregunta:** qué se puede quemar, reventar, cortar o romper si una persona sola lo arma al pie de la letra, incluso con un descuido común.
- **Nadie armó ningún circuito, tampoco en esta validación:** es lectura, hojas de fabricante y cuentas.

| Proyecto | Veredicto | Graves | Medios | Menores |
|---|---|---|---|---|
| estacion-meteorologica | APROBADO CON ARREGLOS | 1 | 4 | 2 |
| probador-de-componentes | APROBADO CON ARREGLOS | 0 | 2 | 1 |
| linterna-con-atenuador | APROBADO CON ARREGLOS | 0 | 1 | 3 |
| analizador-de-sonido | APROBADO CON ARREGLOS | 0 | 1 | 1 |
| semaforo-con-peaton | APROBADO CON ARREGLOS | 0 | 1 | 0 |
| termometro-con-registro | APROBADO CON ARREGLOS | 0 | 2 | 0 |

Ninguno pide tocar 220 V ni litio, ni pasa de 12 V.

## Qué comprobé

- **TN0702N3 en TO-92: el texto está bien.** Con la cara plana al frente y las patas abajo, de izquierda a derecha: S, G, D. Sale de cruzar la tabla 3-1 de Microchip DS20005941A (1 fuente, 2 compuerta, 3 drenador) con el dibujo de Supertex DSFP-TN0702, pág. 5, vistas de frente y de abajo, mirado como imagen. La R_DS(on) (5 Ω a 2 V, 2,5 Ω a 3 V) también coincide.
- **DevKitC:** tablas J2 y J3 y «Power Supply Options» de la guía de Espressif.
- **ATmega328P §28.1:** 40 mA por pata, 6,0 V, e inyección de ±1 mA con VCC = 5 V.
- **MCP6002:** ±2 mA en las entradas, 7 V de máximo. **VLHW5100:** 30 mA y 100 mW. **Pico W:** §3.5 y el esquema de alimentación.
- Todas las hojas se abrieron; ningún sitio bloqueó el acceso.

### Cuentas rehechas

| Proyecto | Cuenta | Resultado |
|---|---|---|
| Linterna | LED con 100 Ω y 4,8 V | 12 a 20 mA; con pilas de 1,65 V, 21,5 mA y 60 mW: bajo 30 mA y 100 mW |
| Linterna | LED rojo con 180 Ω | 16,7 a 17,5 mA |
| Linterna | MOSFET con 45 mA | 5 mW a 3 V, 10 mW a 2 V, contra 1 W |
| Probador | Descarga y patrón en corto | 20,4 mA y 5 mA, contra 40 mA |
| Probador | 1000 µF a 25 V, 5 s por 1 kΩ | queda en 0,17 V; pico de 0,6 W, breve |
| Probador | Si se aprieta con 25 V cargados | unos 88 mA por la pata 7: la quema. En la entrada del operacional, 1,9 mA, justo bajo 2 mA |
| Estación | Caída en 5 m, a 0,5 A (Ω/m de tabla, de memoria) | 0,42 V (24 AWG) y 1,06 V (28 AWG) |
| Estación | Pluviómetro cerrado | 0,30 V y 0,3 mA |
| Semáforo | Dos LED | menos de 18 mA; 27 mW por resistencia |
| Analizador | Micrófono a 0,5 mA | 2,15 V; polaridad de los cuatro electrolíticos, correcta |
| Termómetro | NTC a 25 °C | 0,27 mW |

## Arreglos

Van en los YAML de `src/content/proyectos/`. Cada «Actual» aparece una sola vez en su archivo, y los textos nuevos respetan los topes de largo del esquema (comprobado por script en una copia en memoria, sin build).

## estacion-meteorologica

La polaridad del cargador está cubierta en los tres momentos en que se conecta. Lo que falta es el DevKitC, que también se puede poner al revés.

### E1 · GRAVE, quema la placa · `s-placa y s-fabricar`
El DevKitC entra girado en sus dos tiras de 19, y nada lo avisa. Según las tablas J2 y J3 de Espressif, girado media vuelta la pata 5V (J2-19) cae donde va GND (J3-1) y al revés: alimentación invertida justa. Además, después de «soldá el resto» no se vuelve a buscar cortos: un puente entre 5V y 3V3 quema el módulo y el BME280.

- **Actual:** «Corré el Design Rules Check y recién después»
- **Nuevo:** «Dibujá en la serigrafía de qué lado va el USB del DevKitC y cuál es su pata 5V. Corré el Design Rules Check y recién después»

- **Actual:** «Desconectá, soldá el resto, enchufá el DevKitC y medí 3V3.»
- **Nuevo:** «Desenchufá el cargador y soldá el resto. Antes de poner el DevKitC, repetí la continuidad: sin corto entre 5V y GND, entre 3V3 y GND ni entre 5V y 3V3. Fijate que su pata 5V caiga en el 5V de la placa: girado media vuelta, 5V y GND quedan cruzados y se quema. Ponelo, enchufá el cargador, medí 3V3 y recién después, desenchufado, conectá los sensores.»

### E2 · MEDIO, puede dañar la placa o la fuente · `s-consumo`
Es la primera vez que se alimenta por la pata 5V, y es cuando más probable es tener también el USB en la PC. El aviso de no juntar las dos alimentaciones aparece recién en `s-fabricar`. Tampoco dice que el cable se corta desenchufado ni qué hacer con los hilos de datos.

- **Actual:** «Antes de unir el cable cortado a la placa, enchufá el cargador y medí cuál de sus puntas es +5 V (sin que se toquen); desenchufá y recién ahí conectá.»
- **Nuevo:** «Cortá y pelá el cable desenchufado; si es USB, aislá por separado los hilos de datos. Antes de unirlo a la placa, enchufá el cargador y medí cuál de sus puntas es +5 V (sin que se toquen). Desenchufá y recién ahí conectá: +5 V a la pata 5V, el otro a GND, y el USB de la PC desconectado. Las dos alimentaciones juntas pueden dañar la placa o la fuente.»

### E3 · MEDIO, corto con el multímetro · `s-consumo`
El título manda medir consumo y el texto nunca dice cómo. Quien lo intente pone el medidor en mA, y en ese modo tocar 5 V y GND es un corto; con picos de 500 mA, además, se quema el fusible de un rango de 200 mA. Lo que hace falta medir es tensión.

- **Actual:** «titulo: Medí consumo y caída en el cable»
- **Nuevo:** «titulo: Medí la tensión que llega por el cable»

- **Actual:** «Medí los 5 V en el extremo lejano con el wifi trabajando:»
- **Nuevo:** «Con el multímetro en volts de continua (nunca en mA), medí los 5 V en el extremo lejano con el wifi trabajando:»

### E4 · MEDIO, riesgo de 220 V · `s-montar`
El cable tiene que pasar de adentro a afuera y el texto no dice por dónde: lo natural es agujerear la pared, que puede tener 220 V adentro. Al medir la polaridad de nuevo tampoco dice desenchufar antes de atornillar. Los avisos de altura y de tormenta están solo en la lista general.

- **Actual:** «Al volver a atornillar el cable, repetí la medición de polaridad antes de conectarlo a la bornera.»
- **Nuevo:** «Pasá el cable por una ventana o una abertura que ya exista: no agujerees paredes, que pueden tener cables de 220 V. Al volver a atornillarlo, repetí la medición de polaridad, desenchufá el cargador y recién ahí conectalo a la bornera. Trabajá parado en el piso y nunca con tormenta cerca.»

### E5 · MEDIO, la meta empuja contra el aviso · `s-comparar, listoCuando y seguridad`
Pide desenchufar con tormenta, pero cada hora desenchufada cuenta como hueco y el margen total es de 36 horas en el mes. Además, hay que hacerlo antes: con la tormenta encima no conviene tocar un cable que va afuera.

- **Actual:** «Contá huecos sobre las 4320 líneas que da un mes a una cada 10 minutos.»
- **Nuevo:** «Contá huecos sobre las 4320 líneas que da un mes a una cada 10 minutos. Anotá cuándo la desenchufaste por tormenta: esas horas no cuentan como huecos.»

- **Actual:** «(menos de 216 de 4320 líneas)»
- **Nuevo:** «(menos de 216 de 4320 líneas), sin contar las horas desenchufada por tormenta»

- **Actual:** «Con tormenta eléctrica, desenchufá el cargador: el cable de afuera puede traer una sobretensión»
- **Nuevo:** «Antes de que llegue una tormenta eléctrica, desenchufá el cargador: el cable de afuera puede traer una sobretensión. Con la tormenta encima, no toques ese cable»

### E6 · MENOR · `s-fabricar`
Los cuidados de soldadura están solo en la lista general, y en ningún lado dice soldar sin alimentación.

- **Actual:** «Soldá primero bornera, capacitor y puntos de prueba,»
- **Nuevo:** «Siempre con la placa sin alimentar, anteojos puestos, lugar ventilado y el soldador en su soporte, soldá primero bornera, capacitor y puntos de prueba,»

### E7 · MENOR, red · `s-enviar`
`listener 1883` sin dirección escucha en todas las redes de la PC, y la clave va sin cifrar. En casa y con clave está bien; en una notebook que sale de casa, no.

- **Actual:** «La clave viaja sin cifrar: no la repitas. En otra terminal,»
- **Nuevo:** «La clave viaja sin cifrar: no la repitas, y si es una notebook detené Mosquitto antes de usarla en otra red. En otra terminal,»

## probador-de-componentes

El pulsador de descarga cumple su función en el rango declarado. Depende de estar bien cableado y de que la pieza esté dentro de ese rango, y son las dos cosas que el texto no hace comprobar.

### P1 · MEDIO, puede quemar el Arduino · `s-circuito`
Toda la protección depende de que el pulsador esté bien cableado. Con los dos extremos cambiados, el probador igual parece andar (mide sin apretar), pero la pieza cargada va directo al nodo: a 25 V son unos 88 mA por la pata 7, contra 40 mA de máximo. Falta comprobarlo antes de enchufar.

- **Actual:** «Buscá las tres patas del pulsador con el multímetro en continuidad.»
- **Nuevo:** «Buscá las tres patas del pulsador con el multímetro en continuidad. Antes de enchufar el USB, comprobalo sin ninguna pieza: sin apretar, 1 kΩ entre las dos puntas y nada de continuidad entre la punta + y el nodo; apretado, continuidad entre la punta + y el nodo. Si da al revés, cambiá de lugar los dos extremos del pulsador.»

### P2 · MEDIO, puede lastimar o quemar · `materiales y s-comparar`
«Descargalo con 1 kΩ» no dice cómo, cuánto tiempo ni cómo saber que alcanzó, y en la lista no hay ninguna resistencia de 1 kΩ libre: las dos están puestas. El límite de 25 V no dice qué hacer con lo que queda afuera; una resistencia de 1/2 W sobre un capacitor de fuente a 320 V recibiría unos 100 W. Tampoco hay piso: el probador aplica hasta 5 V, demasiado para un electrolítico de 4 V.

- **Actual:** «{ nombre: "Resistencia de 1 kΩ, 1/2 W (descarga por el pulsador)" }»
- **Nuevo:** «{ nombre: "Resistencias de 1 kΩ, 1/2 W (descarga: una en el pulsador, otra suelta)", cantidad: "2" }»

- **Actual:** «y capacitores de 0,1 a 1000 µF, de hasta 25 V. Antes de conectar cada capacitor, descargalo con 1 kΩ.»
- **Nuevo:** «y capacitores de 0,1 a 1000 µF (los electrolíticos, de 6,3 a 25 V). Uno más grande, de más tensión o salido de un equipo de 220 V no se toca ni se conecta. Antes de conectar cada capacitor, apoyale 5 segundos la resistencia suelta de 1 kΩ entre las patas y comprobá con el multímetro en volts que quede en menos de 0,5 V.»

### P3 · MENOR, quema la pantalla · `s-pantalla`
Hay módulos OLED con GND y VCC en distinto orden (criterio de oficio): copiar el orden de una foto los conecta al revés.

- **Actual:** «SDA a A4, SCL a A5, VCC a 5V y GND.»
- **Nuevo:** «Con el USB desconectado: SDA a A4, SCL a A5, VCC a 5V y GND. Guiate por lo que dice impreso tu módulo: en algunos GND y VCC están cambiados de lugar, y al revés se quema.»

## linterna-con-atenuador

La medición en mA está bien: el orden de los seis pasos evita el corto y 45 mA entran en el rango de 200 mA.

### L1 · MEDIO, quema el 555 · `s-frecuencia`
`s-oscilador` y `s-mosfet` hacen sacar las pilas, y el 555 se prende por primera vez en `s-frecuencia`, sin que nadie pida revisar la polaridad. El aviso está solo en la lista general.

- **Actual:** «La carga y la descarga pasan cada una por un diodo,»
- **Nuevo:** «Antes de poner las pilas, revisá que el cable rojo vaya al riel de las patas 8 y 4 y el negro al de la pata 1: al revés, el 555 se daña y calienta. Si algo calienta, apagá con la llave y no lo toques. La carga y la descarga pasan cada una por un diodo,»

### L2 · MENOR · `s-probar-led`
Es el primer paso con los LED prendidos a pleno y ahí falta el aviso de no mirarlos. Tampoco dice armar sin pilas.

- **Actual:** «En la protoboard: positivo de las pilas,»
- **Nuevo:** «No mires los LED de frente. Con las pilas sacadas, armá en la protoboard: positivo de las pilas,»

- **Actual:** «Armá las tres ramas en paralelo. Medí»
- **Nuevo:** «Repetilo para las tres ramas, en paralelo. Poné las pilas, medí»

### L3 · MENOR, funcionamiento · `s-mosfet`
Los cátodos quedaron en el riel negativo desde `s-probar-led`. Si no se sueltan, el MOSFET queda puenteado: no se quema nada, pero la perilla no hace nada.

- **Actual:** «Uní los tres cátodos de los LED y llevalos al drenador (D);»
- **Nuevo:** «Soltá del riel negativo los tres cátodos de los LED, unilos y llevalos al drenador (D);»

### L4 · MENOR, corto de pilas · `s-caja`
Meter el armado en la caja con las pilas puestas es el momento típico del corto entre patas.

- **Actual:** «Sujetá el portapilas y la perilla,»
- **Nuevo:** «Con las pilas sacadas, sujetá el portapilas y la perilla,»

## analizador-de-sonido

### A1 · MEDIO, quema la entrada de la Pico · `s-rango`
El texto dice que la salida no puede dañar nada, y eso vale solo si el operacional está a 3,3 V. En la Pico, VBUS (5 V) está en la misma punta de la placa que 3V3(OUT): equivocarse de pata es fácil, y a 5 V un sonido fuerte puede llevar la salida por encima de lo que GP26 tolera. Falta medirlo antes de conectar.

- **Actual:** «El conversor de la Pico va en GP26.»
- **Nuevo:** «Antes de llevar nada a GP26, medí entre las patas 8 y 4 del operacional: tienen que dar 3,3 V. Si dan 5 V, está conectado a VBUS: desenchufá y pasalo a 3V3(OUT). El conversor de la Pico va en GP26; conectalo con el USB desconectado.»

### A2 · MENOR, oído · `s-alias`
Pide un tono agudo de 7560 Hz y el aviso de volumen está solo en la lista general y en `s-la`.

- **Actual:** «tocá 7560 Hz: aparece»
- **Nuevo:** «tocá 7560 Hz a volumen moderado, sin acercar el oído al parlante: aparece»

## semaforo-con-peaton

### S1 · MEDIO, quema una pata · `s-armar`
El programa de prueba lo escribe el lector, y lo natural es recorrer de la 2 a la 7. La 7 tiene el pulsador directo a GND, sin resistencia: como salida en alto, al apretarlo es un corto y pasa los 40 mA de máximo.

- **Actual:** «Cargá un programa que prenda de a una pata y comprobá que cada número enciende el LED que esperás.»
- **Nuevo:** «Cargá un programa que prenda de a una las patas 2 a 6 y comprobá que cada número enciende el LED que esperás. La 7 nunca va como salida: si está en alto y apretás el botón, queda en corto con GND y se puede quemar.»

## termometro-con-registro

### T1 · MEDIO, corto en un equipo · `s-graficar`
El resumen propone medir un rack y ningún paso dice cómo: una protoboard con patas peladas sobre chapa, o cerca de una zapatilla, puede hacer un corto. Son 48 horas sin nadie mirando, y no tapar el cargador se dice solo en la lista general.

- **Actual:** «Con el cargador comercial, a la sombra y lejos del micro y de la estufa.»
- **Nuevo:** «Usá el cargador comercial, ventilado y sin tapar, con todo a la sombra y lejos del microondas y de la estufa. Si medís un rack, dejá la placa afuera, sobre algo aislante: sin tocar chapa, lejos de las zapatillas y nunca dentro de un equipo.»

### T2 · MEDIO, pilas que pierden o revientan · `seguir`
En la Pico W el USB alimenta VSYS por un diodo (hoja de Pico W, «Powering»): con las pilas directo en VSYS y el USB puesto quedan unos 4,7 V contra unos 3,6 V de tres AA usadas, y las alcalinas reciben carga. La hoja pide otro diodo para sumar una segunda fuente.

- **Actual:** «así que 3 AA sí y 4 alcalinas nuevas (6,4 V) no»
- **Nuevo:** «así que 3 AA sí y 4 alcalinas nuevas (6,4 V) no. Nunca con las pilas y el USB a la vez: el USB las cargaría y pueden reventar»

## Avisos y honestidad del texto

- Ningún proyecto da a entender que el circuito se armó. Tampoco avisan que nadie lo armó: sugiero, fuera de la lista, decirlo una vez en la pantalla de proyectos de hardware.
- Lo que más se repite es el aviso puesto solo en la lista general: E4, E6, L1, L2, A2 y T1 lo llevan al paso donde aparece el riesgo.

## Lo que no comprobé

- La hoja del DS18B20 y la del TLC555: para sus patas me apoyo en el contraste.
- El código en una placa, ni precios.
- Que los módulos y clones que se compren coincidan con las hojas; por eso E1 y P3 piden mirar la pieza.

**Cierre:** aplicados los 19 con esta redacción, los seis quedan aprobados sin otra vuelta. Si se cambia el texto de E1 a E5, P1, P2, L1, A1, S1, T1 o T2, que lo mire otro agente.

Estado: APROBADOS CON ARREGLOS · 19 abiertos (1 grave, 11 medios, 7 menores)

## Cierre (2026-12-24, director)

Los 19 arreglos quedaron aplicados con el texto exacto (por script, cada uno encontrado una sola vez). El aviso de que nadie armó los circuitos se agregó en la ficha de los proyectos de hardware.

Estado: APROBADOS · 0 abiertos
