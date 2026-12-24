# Plan · Electrónica (13 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** El que quiere armar algo con una protoboard y entender por qué no anda. Todo lo práctico va en baja tensión (≤12 V, USB o pilas). Las anclas verificadas son Física II (3634), Arquitectura de Computadoras (3638) y Sistemas Operativos Avanzados (3660); Fundamentos de Sistemas Embebidos (3631) va solo por nombre.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `ohm-y-kirchhoff` | Magnitudes, Ohm y Kirchhoff | 3634 |
| 2 | `capacitores-rc-y-rl` | Circuitos RC y RL: el tiempo entra en juego | 3634 |
| 3 | `alterna-y-rlc` | Corriente alterna, impedancia y resonancia | 3634 |
| 4 | `diodos-y-fuentes` | Diodos y fuentes de alimentación | — |
| 5 | `transistores-como-llave` | Transistores como llave: BJT y MOSFET | 3631* |
| 6 | `amplificadores-operacionales` | Amplificadores operacionales y realimentación | — |
| 7 | `logica-digital` | Lógica digital: de Boole a la compuerta | 3631* |
| 8 | `logica-secuencial` | Lógica secuencial: circuitos con memoria | 3638 |
| 9 | `adc-dac-y-pwm` | Del mundo real al número y vuelta: ADC, DAC y PWM | 3631* |
| 10 | `microcontroladores-y-buses` | Microcontroladores y buses: GPIO, UART, I2C y SPI | 3660, 3631* |
| 11 | `sensores-e-iot` | Sensores e Internet de las cosas | 3660, 3631* |
| 12 | `del-esquema-a-la-placa` | Del esquema a la placa (PCB) | — |
| 13 | `medir-y-diagnosticar` | Medir y diagnosticar un circuito | — |

`*` = programa sin leer: va solo por nombre.

## 1. Magnitudes, Ohm y Kirchhoff

`electronica/ohm-y-kirchhoff` · orden 1 · nivel `basico`

- **Caso real:** Conectás un LED directo a una fuente de 5 V: brilla un instante y no prende más. La placa de al lado tiene el mismo LED con una resistencia de 220 Ω y lleva dos años andando.
- **No puede faltar:** tensión, corriente, resistencia y potencia con sus unidades; ley de Ohm y cuándo vale (material óhmico); Kirchhoff de corrientes y de tensiones como conservación de carga y de energía; serie y paralelo; divisor de tensión y qué le pasa cuando se le conecta una carga; resistencia limitadora de un LED; P = VI = I²R y elegir el vatiaje; resistencia interna de una pila.
- **Errores típicos:** "la corriente se gasta por el camino"; usar un divisor como fuente de alimentación; tratar al LED como una resistencia; "la corriente va solo por el camino de menor resistencia".
- **Materias:** 3634 Física II.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimCircuito `led` (abre) y `ohm`; en lo formal, `divisor` y `serie-paralelo`.
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, cap. 9 (corriente y resistencia) y 10 (circuitos de continua)
  - MIT OCW 6.002 *Circuits and Electronics*, primeras clases
  - Fiore, *DC Electrical Circuit Analysis* (libro abierto)
  - Horowitz y Hill, *The Art of Electronics*, 3.ª ed., cap. 1

## 2. Circuitos RC y RL: el tiempo entra en juego

`electronica/capacitores-rc-y-rl` · orden 2 · nivel `intermedio`

- **Caso real:** Apretás un botón una vez y el contador suma cuatro. El botón rebota durante unos milisegundos y el micro los ve todos. Un capacitor y una resistencia lo arreglan, pero ¿de qué valor?
- **No puede faltar:** capacitor (Q = CV) e inductor como elementos que guardan energía; carga y descarga exponencial; constante de tiempo RC y L/R; a 1τ se llega al 63,2 % y a 5τ a más del 99 %; qué magnitud no puede saltar (tensión en C, corriente en L); energía ½CV² y ½LI²; el pico de tensión al cortar una bobina y el diodo que lo absorbe; filtro RC pasabajos con f_c = 1/(2πRC); capacitor de desacople.
- **Errores típicos:** creer que el capacitor se carga a velocidad constante; confundir 1τ con carga completa; "el capacitor bloquea la continua" dicho sin aclarar que es en régimen permanente; olvidarse de la energía de la bobina.
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`.
- **Simulador:** SimTransitorio `rc` y `rl`; `filtro` en lo formal.
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, §10.5 (RC) y §14.4 (RL)
  - MIT OCW 6.002, clases de circuitos de primer orden
  - Horowitz y Hill, cap. 1
- **Ojo:** La cuenta diferencial completa vive en `matematica-fisica/integrales-y-edo`; acá, la solución y su lectura.

## 3. Corriente alterna, impedancia y resonancia

`electronica/alterna-y-rlc` · orden 3 · nivel `intermedio`

- **Caso real:** Girás la perilla de una radio vieja y de todas las emisoras que llegan a la antena queda una sola. No hay programa que elija: hay una bobina y un capacitor.
- **No puede faltar:** senoide, valor pico y eficaz (V_rms = V_p/√2 para una senoide); reactancias X_L = 2πfL y X_C = 1/(2πfC); impedancia y fase con fasores (números complejos solo como herramienta); RLC serie; resonancia f₀ = 1/(2π√(LC)); ancho de banda y factor Q; potencia media y cos φ; respuesta en frecuencia de los filtros.
- **Errores típicos:** sumar tensiones de R, L y C como números comunes (son fasores); usar V_p/√2 con cualquier forma de onda; "en resonancia no hay impedancia" (queda R); creer que un capacitor ideal consume potencia.
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `electronica/capacitores-rc-y-rl`, `matematica-fisica/senales-frecuencia-ruido`.
- **Simulador:** SimAlterna `rlc`; SimTransitorio `filtro`.
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, cap. 15
  - Fiore, *AC Electrical Circuit Analysis* (libro abierto)
  - MIT OCW 6.002, clases de régimen senoidal

## 4. Diodos y fuentes de alimentación

`electronica/diodos-y-fuentes` · orden 4 · nivel `intermedio`

- **Caso real:** El cargador de una impresora entrega 12 V de continua, pero en el enchufe la tensión cambia de signo 100 veces por segundo. Adentro hay algo que solo deja pasar en un sentido.
- **No puede faltar:** juntura PN explicada sin mecánica cuántica; curva I-V y por qué "0,7 V" es una aproximación; LED, Zener y Schottky; rectificador de media onda y puente; frecuencia del rizado con puente = 100 Hz en red de 50 Hz; capacitor de filtro y ΔV ≈ I/(fC); regulador lineal, caída mínima y calor (V_in − V_out)·I; idea de fuente conmutada y por qué calienta menos; protección contra polaridad invertida.
- **Errores típicos:** pensar que el diodo tiene siempre 0,7 V; olvidar que en el puente caen dos diodos; "el regulador lineal baja la tensión sin costo"; usar el capacitor de filtro como si eliminara todo el rizado.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `electronica/capacitores-rc-y-rl`.
- **Simulador:** SimSemiconductor `diodo` y `rectificador`.
- **Fuentes candidatas:**
  - MIT OCW 6.012 *Microelectronic Devices and Circuits* (juntura PN)
  - Fiore, *Semiconductor Devices: Theory and Application* (libro abierto)
  - Horowitz y Hill, cap. 1 y 9
  - hoja de datos de un regulador (TI o ST)
- **Ojo:** Todo ejemplo parte de la salida de una fuente comercial cerrada. Nada de armar ni abrir la parte de 220 V.

## 5. Transistores como llave: BJT y MOSFET

`electronica/transistores-como-llave` · orden 5 · nivel `intermedio`

- **Caso real:** Querés que el micro prenda un motor de 6 V. El pin entrega unos pocos miliamperes y el motor pide medio ampere: conectarlo directo puede matar el pin.
- **No puede faltar:** para qué sirve una llave electrónica; BJT en corte y saturación, con ganancia β y base forzada; MOSFET canal N, V_GS, umbral y R_DS(on); por qué el umbral no es la tensión de trabajo; "logic level"; potencia I²R_DS(on); resistencia de compuerta y de pull-down; diodo de rueda libre con motores y relés; lado bajo contra lado alto; el transistor como ladrillo del CMOS.
- **Errores típicos:** leer V_GS(th) como "tensión para prender del todo"; calcular la base con la β típica en vez de saturar con margen; dejar la compuerta flotando; olvidar el diodo de rueda libre.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3631 Fundamentos de Sistemas Embebidos. No decir qué contenidos pide.
- **Prerrequisitos:** `electronica/diodos-y-fuentes`.
- **Simulador:** SimSemiconductor `mosfet`; SimCircuito `led` como carga.
- **Fuentes candidatas:**
  - Horowitz y Hill, cap. 2 y 3
  - MIT OCW 6.002, clases del MOSFET como llave
  - Fiore, *Semiconductor Devices*
  - hoja de datos de un MOSFET de nivel lógico

## 6. Amplificadores operacionales y realimentación

`electronica/amplificadores-operacionales` · orden 6 · nivel `intermedio`

- **Caso real:** Un sensor de presión entrega 3 mV y el conversor de tu placa distingue escalones de casi 5 mV. La señal está, pero no la podés ver.
- **No puede faltar:** qué hace un operacional; realimentación negativa y las dos reglas ideales (y cuándo valen); inversor (−R_f/R_i), no inversor (1 + R_f/R_g), seguidor, sumador y diferencial; comparador e histéresis; límites reales: rieles, producto ganancia-ancho de banda, slew rate, offset; masa virtual con fuente simple.
- **Errores típicos:** aplicar las reglas ideales sin realimentación negativa o saturado; pedir más tensión que la de alimentación; usar cualquier operacional como comparador rápido; olvidar que con fuente simple no hay tensión negativa.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`, `electronica/capacitores-rc-y-rl`.
- **Simulador:** SimSemiconductor `opamp`.
- **Fuentes candidatas:**
  - Fiore, *Operational Amplifiers and Linear Integrated Circuits* (libro abierto)
  - MIT OCW 6.002, clases de operacionales
  - Horowitz y Hill, cap. 4
  - Mancini (ed.), *Op Amps for Everyone*, Texas Instruments

## 7. Lógica digital: de Boole a la compuerta

`electronica/logica-digital` · orden 7 · nivel `basico`

- **Caso real:** La alarma tiene que sonar si se abre la puerta o la ventana, pero solo cuando está armada. Son tres cables de entrada y uno de salida: ocho casos en total.
- **No puede faltar:** álgebra de Boole y De Morgan; compuertas y tablas de verdad; NAND como compuerta universal; suma de productos; mapa de Karnaugh de 3 y 4 variables; semisumador, sumador completo y acarreo; multiplexor y decodificador; niveles lógicos V_IL, V_IH y márgenes de ruido; retardo de propagación.
- **Errores típicos:** negar mal una conjunción (olvidar De Morgan); agrupar Karnaugh en tamaños que no son potencia de dos o no ver los bordes; creer que "0" es 0 V exactos; confundir OR con XOR.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3631 Fundamentos de Sistemas Embebidos. No decir qué contenidos pide.
- **Candidatas:** 3621 Matemática Discreta. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** ninguno. Se agrega recién cuando se publique su tramo: `informatica/sistemas-de-numeracion` (tramo 2).
- **Simulador:** SimLogica `compuertas` y `sumador`.
- **Fuentes candidatas:**
  - MIT OCW 6.004 *Computation Structures*, unidades de lógica combinacional
  - Harris y Harris, *Digital Design and Computer Architecture*, cap. 1 y 2
  - Horowitz y Hill, cap. 10

## 8. Lógica secuencial: circuitos con memoria

`electronica/logica-secuencial` · orden 8 · nivel `intermedio`

- **Caso real:** Un semáforo no mira solo las entradas: tiene que acordarse de en qué luz estaba. Con compuertas sueltas eso no sale. Hace falta que la salida vuelva a entrar.
- **No puede faltar:** realimentación y latch SR; diferencia entre latch y flip-flop D; reloj y flanco; setup, hold y metaestabilidad; registros, contadores y divisores de frecuencia; máquinas de estado de Moore y de Mealy; pasar de diagrama a tabla y a circuito o a código; por qué el reloj tiene un máximo.
- **Errores típicos:** usar latch y flip-flop como sinónimos; leer una entrada asincrónica sin sincronizarla; olvidar el estado inicial (reset); creer que Moore y Mealy calculan cosas distintas.
- **Materias:** 3638 Arquitectura de Computadoras.
- **Prerrequisitos:** `electronica/logica-digital`.
- **Simulador:** SimLogica `flip-flop` y `contador`.
- **Fuentes candidatas:**
  - MIT OCW 6.004, unidades de lógica secuencial y máquinas de estado
  - Harris y Harris, cap. 3
  - Horowitz y Hill, cap. 10

## 9. Del mundo real al número y vuelta: ADC, DAC y PWM

`electronica/adc-dac-y-pwm` · orden 9 · nivel `intermedio`

- **Caso real:** Tu termómetro casero marca 23,1 °C, después 23,6 y otra vez 23,1, sin nada en el medio. No es el clima: es el tamaño del escalón del conversor.
- **No puede faltar:** cuantización y resolución (V_ref/2ⁿ); error de cuantización ±½ LSB; resolución no es exactitud; frecuencia de muestreo y filtro antialias (remite al tema de señales); tensión de referencia; aproximaciones sucesivas en una idea; promediar para bajar ruido y cuándo sirve; PWM: ciclo útil, valor medio, frecuencia; PWM filtrado como DAC barato.
- **Errores típicos:** "más bits es más exacto"; ignorar la referencia ruidosa; suponer que el PWM entrega una tensión intermedia sin filtro ni inercia; usar 2ⁿ − 1 y 2ⁿ sin decir qué convención.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3631 Fundamentos de Sistemas Embebidos. No decir qué contenidos pide.
- **Prerrequisitos:** `electronica/capacitores-rc-y-rl`, `matematica-fisica/senales-frecuencia-ruido`.
- **Simulador:** SimMuestreo `adc` y `pwm`; `aliasing` si suma.
- **Fuentes candidatas:**
  - Kester (ed.), *The Data Conversion Handbook*, Analog Devices (descarga oficial), cap. 2
  - Horowitz y Hill, cap. 13
  - hoja de datos del ATmega328P o RP2040, sección ADC

## 10. Microcontroladores y buses: GPIO, UART, I2C y SPI

`electronica/microcontroladores-y-buses` · orden 10 · nivel `intermedio`

- **Caso real:** Conectaste una pantallita con cuatro cables y no muestra nada. El código compila. Falta saber quién habla, cuándo y a qué velocidad.
- **No puede faltar:** micro contra microprocesador; GPIO, pull-up, modo open-drain; registros; interrupción contra sondeo (polling); temporizador y watchdog; UART: trama 8N1, baudios y tolerancia; I2C: direcciones, pull-ups, ACK; SPI: reloj, selección de chip, modos; niveles 3,3 V y 5 V y cómo adaptarlos; tabla para elegir bus.
- **Errores típicos:** olvidar la masa común; conectar 5 V a una entrada de 3,3 V que no lo tolera; I2C sin pull-ups; cruzar mal TX y RX; confundir baudios con bytes por segundo (en 8N1 son 10 bits por byte).
- **Materias:** 3660 Sistemas Operativos Avanzados.
- **Solo por nombre (programa sin leer):** 3631 Fundamentos de Sistemas Embebidos. No decir qué contenidos pide.
- **Candidatas:** 3638 Arquitectura de Computadoras. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `electronica/logica-secuencial`, `electronica/transistores-como-llave`.
- **Simulador:** SimBits `trama`; SimLogica `contador` (temporizador).
- **Fuentes candidatas:**
  - NXP UM10204, *I2C-bus specification and user manual*
  - hoja de datos del RP2040 o del ATmega328P
  - Lee y Seshia, *Introduction to Embedded Systems* (PDF libre de los autores), capítulos de E/S
  - Horowitz y Hill, cap. 14 y 15

## 11. Sensores e Internet de las cosas

`electronica/sensores-e-iot` · orden 11 · nivel `intermedio`

- **Caso real:** Son diez macetas y un tanque de agua. Querés que el celular avise antes de que se sequen, que la batería dure meses y que el vecino no pueda apagarte el riego.
- **No puede faltar:** transductor, rango, sensibilidad, exactitud y calibración de dos puntos; termistor en divisor, sensores digitales; muestreo y promedio; arquitectura nodo → red → broker → aplicación; MQTT: tópicos, QoS y retained; Wi-Fi, BLE, Zigbee y LoRa según alcance, consumo y datos; presupuesto de energía con sueño profundo; seguridad mínima: credenciales propias, TLS, actualizaciones.
- **Errores típicos:** comparar sensores solo por resolución; estimar batería con la corriente activa sin contar el ciclo; creer que QoS 2 garantiza que la acción física ocurrió una vez; dejar la clave de fábrica.
- **Materias:** 3660 Sistemas Operativos Avanzados.
- **Solo por nombre (programa sin leer):** 3631 Fundamentos de Sistemas Embebidos. No decir qué contenidos pide.
- **Prerrequisitos:** `electronica/adc-dac-y-pwm`, `electronica/microcontroladores-y-buses`.
- **Simulador:** SimMuestreo `adc`; SimFlujo `cola` (mensajes del broker).
- **Fuentes candidatas:**
  - OASIS, *MQTT Version 5.0*, §4.3 (QoS)
  - NISTIR 8259A, capacidades básicas de seguridad para dispositivos IoT
  - Lee y Seshia, capítulo de sensores y actuadores
  - Fraden, *Handbook of Modern Sensors*

## 12. Del esquema a la placa (PCB)

`electronica/del-esquema-a-la-placa` · orden 12 · nivel `intermedio`

- **Caso real:** En la protoboard anda perfecto. En la placa que mandaste a fabricar, el micro se reinicia cada vez que arranca el motor. El esquema es el mismo.
- **No puede faltar:** leer un esquema: símbolos, redes, masa; de bloques a esquema y a placa; huellas y verificación ERC/DRC; ancho de pista según corriente y calentamiento; capacitores de desacople cerca de cada integrado; camino de retorno y plano de masa; separar potencia de señal; Gerber y lista de materiales; soldar con estaño y ventilación; puntos de prueba.
- **Errores típicos:** creer que toda "masa" está al mismo potencial en todo momento; poner el desacople lejos; elegir una huella sin medir la pieza; dejar la revisión para después de fabricar.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `electronica/diodos-y-fuentes`, `electronica/microcontroladores-y-buses`.
- **Simulador:** SimCircuito `serie-paralelo` (la pista como resistencia); SimTransitorio `rc` (desacople).
- **Fuentes candidatas:**
  - Documentación oficial de KiCad, *Getting Started*
  - Horowitz y Hill, cap. 12
  - IPC-2221 (solo como referencia, citar por un curso que la explique)
  - MIT OCW 6.S08 o curso equivalente con material de PCB

## 13. Medir y diagnosticar un circuito

`electronica/medir-y-diagnosticar` · orden 13 · nivel `intermedio`

- **Caso real:** El circuito no prende. Tenés un multímetro de 15 dólares y ninguna idea. Antes de cambiar piezas al azar, hay cuatro mediciones que descartan casi todo.
- **No puede faltar:** multímetro: tensión en paralelo, corriente en serie, resistencia y continuidad sin alimentación; resistencia interna y efecto de carga (10 MΩ típicos); exactitud ±(% + dígitos); osciloscopio y analizador lógico: qué ve cada uno; ancho de banda y punta ×10; método: mirar, alimentación, masa, reloj, señal, y dividir por la mitad; anotar; fallas típicas (soldadura fría, polaridad, falso contacto).
- **Errores típicos:** medir corriente en paralelo con la fuente (cortocircuito por el amperímetro); medir resistencia con el circuito alimentado; dejar la punta en el borne de 10 A; confundir dígitos con exactitud.
- **Materias:** `materias: []`.
- **Candidatas:** 3628 Física I. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`, `electronica/diodos-y-fuentes`, `soporte/troubleshooting-metodico`.
- **Simulador:** SimCircuito `divisor` (efecto de carga) ; SimGrafo `cadena-red` modo `buscar-falla` (la bisección, aclarando la analogía).
- **Fuentes candidatas:**
  - Horowitz y Hill, apéndice de osciloscopios y cap. 1
  - Tektronix, *XYZs of Oscilloscopes* (guía del fabricante)
  - BIPM/JCGM 100, *GUM* (incertidumbre)
  - OpenStax *University Physics* vol. 2, §10.4 (instrumentos de medición)
- **Ojo:** Caso de guardia recomendado. Solo circuitos a pilas o USB: decirlo en un `<Ojo>`.
