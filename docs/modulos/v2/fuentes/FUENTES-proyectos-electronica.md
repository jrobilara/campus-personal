# FUENTES — Proyectos de electrónica
- Escritor: v2-proyectos-electronica · Fecha: 2026-12-24
- Ningún circuito se armó físicamente. Los cálculos son propios (script).

## linterna-con-atenuador
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | TLC555C de 2 a 15 V (I: 3 a 15); absoluto 18 V; salida entrega hasta 15 mA y absorbe 150 | materiales, s-mosfet | tlc555 | §5.1, §5.3 | Texto del PDF (pdftotext) |
| 2 | Astable clásico con RA/RB; la variante cargada desde la salida con diodos es derivación propia | s-oscilador | tlc555 | §6.3.2 | Texto del PDF (pdftotext); la variante NO está en la hoja |
| 3 | VF 2,8 a 3,6 V a 20 mA; IF máx. 30 mA; 100 mW; haz ±10° | s-calcular, s-caja | vlhw5100 | Parts table y tablas | Texto del PDF (pdftotext) |
| 4 | RDS(on) máx. 37 mΩ a 2,5 V; 30 V; compuerta ±12 V | s-mosfet | irlml6344 | Electrical characteristics | Texto del PDF (pdftotext) |
| 5 | IF(AV) 150 mA; VF ≤1 V a 10 mA | s-frecuencia | 1n4148 | Tablas | Texto del PDF (pdftotext) |

## semaforo-con-peaton
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | 40 mA máximo absoluto por pata; 6,0 V máximo de VCC | s-corriente, seguridad | atmega328p | §28.1 | Ubicación tomada de los temas de la rama, que la citan; no reabierta |
| 2 | Con millis() el programa no se frena y sigue leyendo entradas | s-programa-1 | blink-millis | página completa | WebFetch (resumen de la página) |
| 3 | Rebote medido: máximo 6,2 ms en los interruptores normales; 30 ms es margen propio | s-programa-2 | ganssle | Bounce Stats | Texto del PDF (pdftotext) |
| 4 | Moore/Mealy y estados | s-estados | mit-fsm | FSM abstraction | WebFetch (resumen de la página) |

## termometro-con-registro
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | ±0,5 °C de -10 a 85; VDD 3,0 a 5,5 V; pull-up 4,7 k; conversión 750 ms a 12 bits | s-divisor, s-calibrar | ds18b20 | Features y características | Texto del PDF (pdftotext) (versión preliminar de Dallas) |
| 2 | Termistor, autocalentamiento, calibrar en N puntos | s-grados | hmc-temp | Thermistors y Calibration | Texto del PDF (pdftotext); la forma con B es la ecuación estándar, no la cité de ahí |
| 3 | read_u16 0-65535 sobre 0-3,3 V; ds18x20; WLAN | s-programa-1 | micropython | ADC, OneWire, WLAN | WebFetch (resumen de la página) |
| 4 | Firmas de MQTTClient y publish | s-programa-2 | umqtt | simple.py | WebFetch (resumen de la página) |
| 5 | Desde 2.0 hay que declarar autenticación; password_file | s-broker | mosquitto | toda la página | WebFetch (resumen de la página) |
| 6 | Alimentación de entrada 1,8 a 5,5 V | s-graficar, seguir | picow | product brief | Texto del PDF (pdftotext) |

## probador-de-componentes
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | 40 mA absoluto por pata; ADC de 10 bits | s-circuito | atmega328p | cap. 23 y §28.1 | Ubicación tomada de los temas de la rama; no reabierta |
| 2 | 1,8 a 6,0 V (absoluto 7,0); ±2 mA en entradas; offset ±4,5 mV; operacional sin usar | s-seguidor | mcp6002 | Ratings, DC specs, §4.5 | Texto del PDF (pdftotext) |
| 3 | A un tau la carga está en 63,2 % | s-programa-2 | openstax-rc | §10.5 | WebFetch (resumen de la página) |

## analizador-de-sonido
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | -44 dB (6,3 mV/Pa); 3 V típicos, -3 dB de 3 a 2 V; 0,5 mA; 2,2 k | s-microfono, s-amplificar | cma4544 | Specifications | Texto del PDF (pdftotext) |
| 2 | GBW 1 MHz; rail to rail; 1,8 a 6 V | s-amplificar, s-rango | mcp6002 | Specs | Texto del PDF (pdftotext) |
| 3 | Sallen-Key ganancia 1: fc y Q | s-filtro | sloa024 | §3.2 | Texto del PDF (pdftotext) |
| 4 | Frecuencias sobre fs/2 aparecen como alias | s-alias | dsp3 | cap. 3 | WebFetch (resumen de la página) |
| 5 | El largo del registro fija la resolución; ventanas | s-fft | dsp9 | cap. 9 | WebFetch (resumen de la página) |
| 6 | read_u16 | s-captura | micropython | ADC | WebFetch (resumen de la página) |
