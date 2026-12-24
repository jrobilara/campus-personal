# Validación final del área Electrónica

- **Fecha:** 2026-12-24
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 3560148
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: V1 a V7)

## Qué miré de verdad

- **A fondo, tema y práctica enteros:** los 4 obligatorios (`microcontroladores-y-buses`, `sensores-e-iot`, `del-esquema-a-la-placa`, `medir-y-diagnosticar`) y 3 elegidos por riesgo: `transistores-como-llave` y `diodos-y-fuentes` (se arman y pueden quemar algo) y `adc-dac-y-pwm` (se conecta a un micro).
- **Solo lectura, buscando errores y contradicciones, sin abrir sus fuentes:** los otros 6. Leí el cuerpo y la práctica; no miré el frontmatter ni las citas de la práctica. De ahí sale V3.
- **Citas:** los PDF que dejó WebFetch, pasados a texto, con el pasaje buscado y leído. Las páginas web, por la cita literal que devuelve WebFetch (es un modelo que recorta: vale menos que leer el original).
- **Números:** script propio en Python, 7 temas de la muestra. No encontré ninguno mal.
- **Informes de los verificadores:** leí enteros los de `medir-y-diagnosticar` y `sensores-e-iot`, y casi todo el de `del-esquema-a-la-placa`. Los otros 10 no.

### Citas contrastadas

| Tema | Pasajes confirmados |
|---|---|
| microcontroladores | ATmega §28.1 (40 mA, VCC + 0,5 V), §28.2 (0,6·VCC, 20 a 50 kΩ), tablas 19-2 y 19-3 (±2,0 % y ±1,5 % con 8 bits) y 19-12 (−3,5 %, 2,1 %, 0,2 %); UM10204 §3.1.5 y §3.1.6 (MSB primero, NACK); Berkeley, diapositivas 7, 12 y 23 |
| sensores | HMC (19,5 mV/°C, ±2 °C, divisor, autocalentamiento, N parámetros); Ding, tablas II y IV; VIM §2.13, §4.12 y §4.14; ATmega §9.5; MQTT §3.1.2.4, §3.1.2.5, §3.1.2.10, §3.1.2.11.2 y §3.1.3.2.2 |
| placa | MIT clase 04 (10 mil hasta 1 A, 10 °C, desacople, plano), clase 03 (capas externas), clase 06 (100 nF, puntos de prueba, lazos), recitación 10; KiCad (ERC, DRC, Gerber, etiquetas); IPC-2221; EHS-0167 §3.1 y §3.3 |
| medir | Fluke (orden para medir corriente, fusible, nunca en paralelo, 0,5 % + 2, 1 año, 18 a 28 °C, CAT); Tektronix (tierra, pinza a masa, 70,7 %, regla de 5); OpenStax §10.4; SRE cap. 12 |
| transistores | IRLZ44N (22, 25 y 35 mΩ; umbral a 250 µA); P2N2222A (1,0 V a 500 mA; patas 1-2-3 = C-B-E); DRV8833 §8.2.1; SLUA618A §3.5; Fiore §4.7 |
| diodos | LM340 (54 °C/W, 150 °C, 23,9 °C/W, 7,5 V, 2 V de caída, 0,22 y 0,1 µF); 1N5819 (0,600 V); HSE (50 V); Chemi-Con (polaridad y válvula); Fiore (Schottky, 0,2 a 0,3 V) |
| adc | ATmega §23.4 (13 ciclos, 50 a 200 kHz), §23.6.3 (0,5 LSB), tabla 28-8 (2,2 y 3,5 LSB a 4 V), 1,0 a 1,2 V; SLAA116A §2.2 (2,048 MHz); Smith cap. 3; Kuphaldt cap. 13 |

Ninguna cita dice algo distinto de lo que afirma el tema.

### Lo que no pude o no quise dar por visto

- MQTT §4.2, §4.3 y §4.7.1 (puerto 8883, QoS, comodines): WebFetch no llegó a esa parte. El contenido coincide con lo que sé del estándar, pero no leí el pasaje.
- Los simuladores: `SimCircuito`, `SimSemiconductor`, `SimMuestreo`, `SimLogica`, `SimBits`, `SimTransitorio` y `SimAlterna` **no existen en esta rama**. Leí solo el cálculo del MOSFET y del diodo en `app/d`: da 0, 359 y 10 mW, y 0,603 V con 13,3 mA, como dice el texto. Falta ver las consignas en pantalla cuando se junten las ramas.
- No revisé materias ni busqué texto copiado.

## Hallazgos y corrección exacta

### V1 (GRAVE, quema el micro) · `transistores-como-llave`, `del-esquema-a-la-placa`, `microcontroladores-y-buses`
Los casos ponen un micro de 5 V con cuatro pilas o una fuente de 6 V y nunca dicen que el micro no puede ir directo ahí. El ATmega328P trabaja de 2,7 a 5,5 V (§28.2) y su máximo absoluto es 6,0 V (§28.1). Cuatro alcalinas nuevas dan unos 6,4 V (criterio de oficio: 1,6 V cada una). Un 7805 tampoco sirve: el tema de diodos dice que pide 7,5 V.
1. `microcontroladores-y-buses/tema.mdx`, al final del párrafo «Los límites no son sugerencias», agregar: «La alimentación también tiene tope: trabaja de 2,7 a 5,5 V<Cita f="atmega328p" loc="§28.2" /> y a los 6,0 V llega al máximo absoluto<Cita f="atmega328p" loc="§28.1" />. Cuatro pilas AA nuevas en serie pueden dar unos 6,4 V: nunca directo al micro, siempre con un regulador de baja caída en el medio.»
2. `transistores-como-llave/practica.yaml`, caso `c-motor-resetea`, nodo `alimentacion`: cambiar «El micro y el motor comparten las mismas cuatro pilas.» por «El motor va directo a las cuatro pilas y el micro cuelga de las mismas pilas a través de un regulador de 5 V de baja caída (directo no puede ir, porque nuevas pasan los 6 V).»
3. `del-esquema-a-la-placa/tema.mdx`, caso real: cambiar «enchufás la fuente de 6 V y el LED de estado parpadea» por «enchufás la fuente de 6 V (directa al motor; el micro recibe 5 V de un regulador de baja caída) y el LED de estado parpadea».
4. `del-esquema-a-la-placa/practica.yaml`, caso `c-placa-reinicia`, `contexto`: agregar «El micro se alimenta con un regulador de baja caída, no directo de las pilas.»

### V2 (MEDIO) · `sensores-e-iot`, la frase de Will Delay que sumó el director
Es correcta pero incompleta, y seguirla tal cual falla. Si no se configura el vencimiento de sesión (*Session Expiry Interval*), vale 0: la sesión termina al cortarse la conexión (§3.1.2.11.2) y el Will sale enseguida aunque haya plazo. Además, hay que volver a la **misma** sesión: con *Clean Start* en 1 se descarta la anterior (§3.1.2.4).
1. `tema.mdx`: después de «no publica nada si el nodo vuelve antes<Cita … loc="§3.1.3.2.2" />.» agregar: «Para que sirva hay que configurar también el vencimiento de la sesión (*Session Expiry Interval*) con un tiempo mayor que ese plazo: si falta, vale 0, la sesión termina al cortarse la conexión y el Will sale en el acto<Cita f="mqtt5" loc="§3.1.2.11.2" />. Y el nodo tiene que reconectarse a la misma sesión, sin *Clean Start*<Cita f="mqtt5" loc="§3.1.2.4" />.»
2. `practica.yaml`, `t-will`: cambiar «salvo que le configures un plazo de espera (MQTT 5)» por «salvo que configures un plazo de espera y una sesión que dure más que ese plazo (MQTT 5)».
3. Frontmatter de `mqtt5`: sumar §3.1.2.4, §3.1.2.10, §3.1.2.11.2 y §4.2 a `ubicacion`.

### V3 (MEDIO, seguridad) · `alterna-y-rlc`, «La sorpresa de la tensión multiplicada»
Muestra 100 V sobre la bobina y el capacitor con una fuente de 10 V, dice «Si lo armás…» y solo avisa por el capacitor y el calor. `diodos-y-fuentes` dice que más de unos 50 V de alterna lastiman. Cambiar «Y usá mucha menos tensión de fuente: con 1 A, la resistencia de 10 Ω disipa 10 W.» por «Y no lo armes con 10 V: esos 100 V pueden darte una descarga peligrosa aunque la fuente sea chica, y con 1 A la resistencia de 10 Ω disipa 10 W. Con 1 V de fuente ves lo mismo: 10 V en cada uno y 0,1 W.»

### V4 (MEDIO, daño) · `adc-dac-y-pwm`, referencia interna de 1,1 V
Invita a usarla sin avisar lo que advierte la hoja (§23.5.2): con una tensión externa en AREF, las otras referencias quedan en cortocircuito con ella. Antes de «Ganás resolución y necesitás **calibrar**», agregar: «Antes de elegirla, fijate que no haya ninguna tensión conectada a la pata AREF: quedaría en cortocircuito con la referencia interna<Cita f="atmega328p" loc="§23.5.2" />.»

### V5 (MEDIO) · `sensores-e-iot`, problema `p-calibrar-termistor`
Manda a medir en agua sin aislar las patas. La propia fuente avisa que el agua conduce y altera la medición si los terminales no están aislados (HMC, Calibration). Tampoco dice qué esperar del tercer punto. Nuevo enunciado: «Armá un divisor con un termistor de patas aisladas (termocontraíble o una bolsita bien cerrada, porque el agua conduce y falsea la lectura), a 5 V o menos. Tomá lecturas en agua con hielo y en agua tibia medida con un termómetro, ajustá la recta y comprobá un tercer punto intermedio. Anotá cuánto se aparta y explicá por qué: el termistor no es lineal.»

### V6 (MENOR) · `medir-y-diagnosticar`, tarjeta `t-ancho-banda`
La regla usa la **componente** de mayor frecuencia (Tektronix, Bandwidth). Una cuadrada de 10 MHz tiene componentes muy por encima, y 50 MHz se queda corto. En el frente, cambiar «una señal de 10 MHz» por «una senoide de 10 MHz»; al dorso agregar «Una cuadrada pide más, porque tiene componentes más rápidas.» En `tema.mdx`, cambiar «5 veces la mayor frecuencia de la señal» por «5 veces la componente de mayor frecuencia de la señal (en una cuadrada, bastante más que su frecuencia)».

### V7 (MENOR, seguridad) · `del-esquema-a-la-placa`, «Fabricar y soldar»
Falta lo primero: soldar con la placa sin alimentación. Antes de «Al soldar, el humo sube directo a tu cara.» agregar: «Antes de soldar, desconectá la placa: sacá las pilas o el USB. (Criterio de oficio.)»

## Ejercicios, trivias y coherencia

- Resolví los ejercicios y trivias de los 7 temas: no encontré otra respuesta defendible ni otro orden razonable. En los otros 6 los leí, y tampoco.
- Entre temas la única contradicción es la de V1. Los 3,5 V de lógica digital y los 3,0 V del ATmega son familias distintas, y los dos temas lo dicen.
- Para quien llega sin saber, las explicaciones se siguen. La más densa es la de Will, y V2 la completa.

## Sobre los verificadores

El trabajo es bueno: ninguna cita de la muestra se cayó. Lo que se les pasó son cosas que aparecen al **armar** el circuito o al cruzar un caso con otro tema (V1, V3, V4, V5). Conviene pedirlo expresamente en el encargo de las áreas que siguen.

**Cierre:** aplicados V1 a V7 tal como están escritos, el área queda aprobada y no vuelve a contraste. Si se cambia la redacción de V1 a V4, que la mire otro agente.

Estado del área: APROBADA CON ARREGLOS · 7 abiertos (1 grave, 4 medios, 2 menores)

## Cierre (2026-12-24, director)
Aplicados V1 a V7 con la redacción propuesta, sin cambios.

Estado del área: APROBADA · 0 abiertos (pendiente: ver los simuladores en pantalla)
