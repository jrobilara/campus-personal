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

## del-esquema-a-la-placa
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Etiquetas y símbolos homónimos conectados; huella; ERC; DRC; Gerber, drill, BOM | Formal, práctica | kicad | tutorial partes 2 y 3 | Leí la página (resumen por sección) |
| 2 | Verificar huella contra hoja de datos | Formal, tarjeta | mit-rec10 | recitación 10 | Leí |
| 3 | R = ρL/A; ρ Cu 1,68e-8 | Formal, ejercicios | openstax-up2 | §9.3 | Leí |
| 4 | 10 mil ≈ 1 A, menos de 10 °C; mínimos del fabricante; desacople cerca; plano de masa | Formal | mit-pcb4 | Lecture 04 | Leí |
| 5 | Pistas cortas en alta corriente, separar secciones, puntos de prueba, 100 nF, lazos | Formal, Profundizar | mit-pcb6 | diapositivas de trazado | pdftotext |
| 6 | Calculador de pistas usa IPC-2221 | Formal | kicad-calc | Track Width | Leí |
| 7 | Brown-out | Formal, tarjeta | atmega328p | §10.5 | Leí |
| 8 | Colofonia y asma; ventilación; plomo mano-boca | Formal, trivia | mit-ehs | §3.1, §3.2 y §3.3 | pdftotext |

### Números / cálculos
- 10 cm × 0,25 mm × 35 µm = 0,192 Ω; 5 cm × 0,5 mm = 48 mΩ (script). 35 µm (1 oz) es el espesor habitual, sin cita.
- Caso, 0,3 Ω / 0,8 A y valores de los simuladores: inventados.

## medir-y-diagnosticar
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Amperímetro en serie, voltímetro en paralelo (~10 MΩ), óhmetro aislado y sin alimentación | Formal, práctica | openstax-up2 | §10.4 | Leí |
| 2 | Cortar alimentación y descargar capacitores; no en paralelo con bornes de A | Formal | fluke | Safety Information y Measuring Current | pdftotext |
| 3 | ±(0,5 % + 2) en 6 V, 0,001 V; 1 año, 18-28 °C | Formal | fluke | Tabla 1 y General Specifications | pdftotext |
| 4 | Analizador lógico cuando no alcanzan los canales | Formal | tek-xyz | Trigger | pdftotext |
| 5 | -3 dB = 70,7 %; regla de 5 veces; punta ×10 carga menos, atenúa 10, se compensa | Formal, práctica | tek-xyz | Probes y Bandwidth | pdftotext |
| 6 | Hipótesis, anotar, bisección | Formal, práctica | sre | cap. 12 | Leí |

### Notas
- El manual de Fluke está alojado por University College London y el primer de Tektronix por University of Wisconsin: son copias; las de los fabricantes no se abrieron.
- La lista de 5 pasos y las fallas típicas (soldadura fría, pila gastada) son oficio; las fuentes respaldan el método general, no el orden exacto. El verificador que mire `e-orden-diagnostico` y `q-medir-primero`.
- 1 MΩ/10 MΩ → 4,76 V; 6 V → 2,86 V; 1 % de 9 V + 0,03 = 0,12 V (calculados). Caso de guardia inventado.

## Fuentes (tema 10; las de 11 están en su frontmatter)
- atmega328p: Atmel, hoja de datos 7810D (01/2015), versión automotriz. Acceso libre.
- um10204: NXP, Rev. 7.0 (2021). Acceso libre.
- berkeley-es: S. A. Seshia, EECS 149/249A, Fall 2015 (`academica: true`, curso universitario). Acceso libre.

### Números inventados / sin fuente
- Caso de la pantalla OLED, los 4800 bytes del ejercicio y el caso de guardia: ilustrativos.
- Divisor 1 kΩ/2 kΩ → 3,33 V: cálculo propio (Ohm). La tabla comparativa de buses es resumen de criterio (usos típicos).

## Pedidos al director
- El libro de Lee y Seshia (PDF del autor) supera el tope de tamaño de WebFetch: no se citó; se usó el curso de Berkeley de los mismos autores.

## Correcciones tras la verificación (2026-12-24)

| Afirmación | Dónde | Fuente | Ubicación | Cómo verifiqué |
|---|---|---|---|---|
| 1 kΩ en serie y 2 kΩ a masa (al revés, 1,67 V) | micro, Formal | cálculo | — | 5×2/3 = 3,33; 5×1/3 = 1,67 |
| VIH = 0,6·VCC | micro, Formal | atmega328p | §28.2 | Leí |
| Comparación con reinicio (CTC) | micro, e-timer | atmega328p | §14.7.2 | Leí |
| Doble velocidad: ±1,5 % con 8 bits (+2,1 % a 115200) | micro, caso | atmega328p | Tablas 19-3 y 19-12 | Leí |
| DISCONNECT borra el Will; corte a 1,5 × keep alive | sensores, Formal | mqtt5 | §3.1.2.5 y §3.1.2.10 | Leí |
| Definiciones de rango, sensibilidad, resolución y exactitud | sensores, Formal y trivia | vim (JCGM 200:2012) | §4.7, §4.12, §4.14, §2.13 | Leí el PDF |
| LoRa 50 kbit/s (Tabla IV); 50 bit/s a 300 kbit/s en el texto | sensores, tabla | ding-iot | Tabla IV y apartado LoRa | Leí |
| Secciones reales de la clase 04 | placa | mit-pcb4 | — | Abrí la página |
| Corrientes grandes en capas externas | placa, Formal | mit-pcb3 | Trace Location | Abrí la página |
| Anteojos, soldador en su soporte, quemaduras | placa, Formal | mit-ehs | §3.3 | Leí |
| Osciloscopio a tierra; pinza a masa conocida | medir, Ojo | tek-xyz | Ground the Oscilloscope; Ground Clip | Leí; el cortocircuito es deducción eléctrica |
| Orden para medir corriente, fusible | medir | fluke | Measuring AC or DC Current | Leí |
| CAT III 600 V | medir | fluke | Safety Information | Leí |

Criterio de oficio, sin cita: 40 mA no es valor de diseño; número de ciclos sin lectura para avisar; corte automático del riego y bomba de baja tensión; rango más alto y borne de 10 A sin fusible; orden del método en placa; aspecto de la soldadura fría.
