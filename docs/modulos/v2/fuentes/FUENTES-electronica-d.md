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

### Fuentes
- atmega328p: Atmel, hoja de datos 7810D (01/2015), versión automotriz. Acceso libre.
- um10204: NXP, Rev. 7.0 (2021). Acceso libre.
- berkeley-es: S. A. Seshia, EECS 149/249A, Fall 2015 (`academica: true`, curso universitario). Acceso libre.

### Números inventados / sin fuente
- Caso de la pantalla OLED, los 4800 bytes del ejercicio y el caso de guardia: ilustrativos.
- Divisor 1 kΩ/2 kΩ → 3,33 V: cálculo propio (Ohm). La tabla comparativa de buses es resumen de criterio (usos típicos).

## Pedidos al director
- El libro de Lee y Seshia (PDF del autor) supera el tope de tamaño de WebFetch: no se citó; se usó el curso de Berkeley de los mismos autores.
