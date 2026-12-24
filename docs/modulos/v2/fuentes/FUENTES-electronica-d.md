# FUENTES — Electrónica (escritor d: temas 10 a 13)
- Fecha: 2026-12-24
- Los PDF se abrieron con WebFetch y se leyeron con `pdftotext`.

## microcontroladores-y-buses
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | DDRx, PORTx, PINx; pull-up activable por software | Formal §GPIO | atmega328p | §13.1 y §13.2 | Leí el texto |
| 2 | Pull-up interno 20 a 50 kΩ; tensión de pata -0,5 a VCC+0,5 (salvo RESET); 40 mA por pata máx. absoluto | Formal §GPIO | atmega328p | §28.1 y §28.2 | Tablas leídas |
| 3 | Polling e interrupciones; concurrencia; volatile | Formal, tarjetas, trivia | berkeley-es | diap. 7, 12, 23-28 | Leídas |
| 4 | Watchdog con oscilador propio, 16 ms a 8 s, reset o interrupción | Formal, tarjeta | atmega328p | §10.8 | Leído |
| 5 | Trama UART y LSB primero | Formal, trivia | atmega328p | §19.4 | Leído |
| 6 | Error máximo recomendado ±2 % (8 bits, modo normal) | Formal | atmega328p | Tabla 19-2 | Leída |
| 7 | 16 MHz: 9600 → 0,2 %; 115200 → -3,5 % | Formal, caso | atmega328p | Tabla 19-12 | Leída y recalculada (UBRR 103 y 8) |
| 8 | Open-drain, pull-up, velocidades 100/400 k | Formal, tarjetas | um10204 | §3.1.1 | Leído |
| 9 | Dirección 7 bits + R/W; ACK/NACK; MSB primero | Formal, práctica | um10204 | §3.1.5, 3.1.6, 3.1.10 | Leído |
| 10 | Rp mínima y máxima | Profundizar | um10204 | §7.1 y Tablas 10-11 (VOL 0,4 V a 3 mA; tr 1000/300 ns) | Recalculado: 967 Ω, 11,8 kΩ, 3,5 kΩ (Cb=100 pF, ilustrativo) |
| 11 | SPI full-duplex, cuatro modos CPOL/CPHA | Formal, trivia | atmega328p | §18 y §18.4 | Leído |

## sensores-e-iot
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | MCP9701A: 19,5 mV/°C y ±2 °C de 0 a 70 °C | Formal | hmc-temp | Integrated Silicon Linear Sensors | Leí el PDF |
| 2 | NTC, no lineal, divisor, autocalentamiento | Formal, práctica | hmc-temp | Thermistors | Leído |
| 3 | N parámetros, N puntos de calibración | Formal | hmc-temp | Calibration | Leído |
| 4 | Comodines + y # (# al final, + nivel entero) | Formal, ejercicio | mqtt5 | §4.7.1 | Leído |
| 5 | QoS 0/1/2 y alcance emisor-receptor | Formal, práctica | mqtt5 | §4.3 | Leído |
| 6 | Retained y Will | Formal, práctica | mqtt5 | §3.3.1.3 y §3.1.2.5 | Leído |
| 7 | TLS, puerto 8883 | Formal | mqtt5 | §4.2 | Leído |
| 8 | Alcances y velocidades por radio | tabla, trivia | ding-iot | §II, Tablas II y IV | Leí el preprint de arXiv de la versión de IEEE Access 8 (2020) |
| 9 | Power-down y qué lo despierta | Formal | atmega328p | §9.5 | Leído |
| 10 | Capacidades base de seguridad | Formal, caso | nist8259a | Tabla 1 | Leído |

### Números inventados / cálculos
- Ciclo 80 mA/2 s/600 s y 20 µA, pila de 2500 mAh: ilustrativos; 0,287 mA, 363 días, 31 h (script).
- NTC B = 3950 K: ilustrativo; 3588 Ω y 0,871 V a 50 °C (script).
- Ejercicios de calibración y de corriente media: datos inventados.
- Las consignas de órdenes idempotentes y "no exponer el broker" son buena práctica (criterio propio).

## Fuentes (tema 10; las de 11 están en su frontmatter)
- atmega328p: Atmel, hoja de datos 7810D (01/2015), versión automotriz. Acceso libre.
- um10204: NXP, Rev. 7.0 (2021). Acceso libre.
- berkeley-es: S. A. Seshia, EECS 149/249A, Fall 2015 (`academica: true`, curso universitario). Acceso libre.

### Números inventados / sin fuente
- Caso de la pantalla OLED, los 4800 bytes del ejercicio y el caso de guardia: ilustrativos.
- Divisor 1 kΩ/2 kΩ → 3,33 V: cálculo propio (Ohm). La tabla comparativa de buses es resumen de criterio (usos típicos).

## Pedidos al director
- El libro de Lee y Seshia (PDF del autor) supera el tope de tamaño de WebFetch: no se citó; se usó el curso de Berkeley de los mismos autores.
