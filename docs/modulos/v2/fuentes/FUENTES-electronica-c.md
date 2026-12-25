# FUENTES: Electrónica, escritor c
- Fecha: 2026-12-24 · Todas las páginas se abrieron con WebFetch ese día (lectura por resumen de la herramienta: el verificador abre y compara).

## logica-digital
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | XOR da 1 si las entradas difieren | Intuición; t-xor-vs-or | kuphaldt-compuertas | cap. 3, Multiple-input gates | Leída |
| 2 | CMOS: no dejar entradas flotando, toman valores espurios | Ojo; t-entrada-flotante | kuphaldt-compuertas | cap. 3, CMOS gate circuitry | Leída |
| 3 | V_IL/V_IH, zona prohibida, márgenes e inmunidad = menor margen | Formal; t-zona-prohibida; q-margen-manda | mit-abstraccion | §2.1 | Leída |
| 4 | Niveles TTL y CMOS a 5 V y márgenes | Tabla; e-margen-alto-ttl; e-nivel-33-a-5 | kuphaldt-compuertas | Logic signal voltage levels | Leída; restas recalculadas |
| 5 | De Morgan | Formal; t-de-morgan-and; q-de-morgan-or | mit-combinacional | De Morgan's Law | Leída |
| 6 | Suma de productos | Formal | mit-combinacional | Sum-of-products | Leída |
| 7 | Gray, grupos potencia de 2, bordes, cambian y se van; práctico hasta 4 variables | Formal; q-tamano-grupo; e-karnaugh-grupos | mit-combinacional / kuphaldt-karnaugh | K-maps / cap. 8 | Leídas |
| 8 | NAND y NOR universales | Formal; t-nand-universal | mit-combinacional | NAND universality | Leída |
| 9 | Semisumador, sumador completo, plano más rápido pero más difícil | Formal; Profundizar | kuphaldt-combinacional | cap. 9 | Leída |
| 10 | Mux 2^k; decodificador 2^n | Formal; q-mux-selectoras; t-decodificador | mit-combinacional / kuphaldt-combinacional | Multiplexers / Decoder | Leídas |
| 11 | t_PD = camino más largo | Formal; e-retardo-camino | mit-abstraccion | Composition Rules | Leída |
| 12 | Glitches | Formal; q-glitch | mit-combinacional | Logic simplification and glitches | Leída |

### Inventados (ilustrativos)
- Alarma del caso; retardos 2, 4 y 4 ns; 8 ns por sumador completo (32 ns y 256 ns).

### No usadas
- Harris y Harris, Horowitz y Hill: sin acceso. 3621 (candidata) omitida: unlam-planes no nombra álgebra de Boole ni circuitos en Matemática Discreta.

## logica-secuencial
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Secuencial depende de la historia | Intuición; t-secuencial-vs-combinacional | kuphaldt-contadores | cap. 11, FSM | Leída |
| 2 | Latch por nivel, flip-flop por flanco | Ojo; t-latch-vs-flipflop | kuphaldt-latch | cap. 10 | Leída |
| 3 | SR con NOR: S=R=1 no válido y carrera | Formal; t-sr-invalido | kuphaldt-latch | S-R latch | Leída |
| 4 | D latch, maestro-esclavo, setup y hold | Formal; t-setup-hold; q-d-sin-flanco | mit-secuencial | §5.1 | Leída |
| 5 | T mínimo y ejemplo 3+5+2 = 10 ns; hold no depende del período | Formula; e-frecuencia-maxima; q-bajar-reloj | mit-secuencial | §5.1, restricciones | Leída (la fórmula del hold no tiene T: q-bajar-reloj sale de ahí) |
| 6 | Contadores, divisor, ripple vs sincrónico, procedimiento de diseño | Formal; e-divisor-15; e-orden-fsm; q-ripple | kuphaldt-contadores | cap. 11 | Leída |
| 7 | Definición de FSM, Moore/Mealy, bits de estado, códigos sin usar al inicial | Formal; t-moore-mealy; t-bits-estado | mit-fsm | §6.1 | Leída |
| 8 | Mealy responde antes, asincrónica con la entrada, menos estados | Formal; e-mealy-moore | uf-moore-mealy | pp. 6-8 | PDF leído con pdftotext |
| 9 | Metaestabilidad, sincronizador, probabilidad exponencial | Formal; q-metaestabilidad; t-sincronizador | mit-fsm | §6.1 | Leída |

### Inventados y propios
- Semáforo del caso y su tabla; 4, 13 y 3 ns; reloj de 32 768 Hz.
- Profundizar (estados 11/00 por señal sin sincronizar): deducción propia a partir de 7 y 9.
- Código Python ejecutado; la salida es la que dio.

### No usadas
- Ginosar, "Metastability and Synchronizers" (IEEE D&T 2011): la copia de Technion no respondió. Harris y Harris, Horowitz: sin acceso.

## adc-dac-y-pwm
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | 10 bits, SAR, sample and hold, ±2 LSB de exactitud, hasta 15 kSPS | Formal; t-mas-bits; e-exactitud | atmega328p | §23.1-23.2 | PDF con pdftotext |
| 2 | ADC = Vin·1024/Vref; 0x3FF = Vref − 1 LSB | Formula; t-lsb; e-codigo-10-bits; e-lsb-12-bits | atmega328p | §23.7 | Ídem |
| 3 | Error de cuantización ±0,5 LSB | Formal | atmega328p | §23.6.3 | Ídem |
| 4 | 13 ciclos; reloj 50-200 kHz | Formal | atmega328p | §23.4 | Ídem |
| 5 | Referencia interna 1,0 a 1,2 V (Vcc 5 V) | Formal | atmega328p | tabla de características (Vint) | grep en el PDF |
| 6 | PWM rápido = fclk/(N·256) | Formal | atmega328p | §14.7.3 | Ídem |
| 7 | Convención 2^n − 1; SAR de MSB a LSB; escalera R/2R | Formal; t-sar; e-orden-sar; q-sar-comparaciones | kuphaldt-conversion | cap. 13 | Leída |
| 8 | Alias y teorema de muestreo | Formal; q-antialias | smith-dsp | cap. 3 (3/1 a 3/4) | Leídas 3/1, 3/3 y 3/4; el teorema está en 3/2, ya registrado en el tema de señales |
| 9 | Ruido hace que promediar resuelva más fino que 1 LSB | Formal; t-promediar | smith-dsp | cap. 3, p. web ch3/1 | Leída |
| 10 | PWM + filtro como DAC; fclk = fPWM·2^n; corte del filtro | Formal; t-duty, t-pwm-bits, t-pwm-dac; q-pwm-reloj | ti-pwm-dac | §1, §2.2, §2.5 | PDF con pdftotext |

### Propios e inventados
- Sensor de 10 mV/°C y placa del caso (ilustrativos). Cuentas recalculadas con Python (22,95 y 23,44 °C; 4,883 mV; 9615 lecturas/s; 976,6 Hz).
- Rizado ΔV ≈ V·D(1−D)/(f·RC): aproximación deducida por mí; comprobada contra la solución exacta exponencial en Python (12,80 mV en las dos). El "5RC" es regla del tema de RC; la cita a ti-pwm-dac §2.5 respalda el filtro, no el número.
- El simulador `adc` reconstruye desde el borde inferior (error 0 a 1 LSB): el texto lo aclara.

### No usadas
- Kester, *Data Conversion Handbook* y MT-001 de Analog Devices: el sitio no respondió. Horowitz: sin acceso. RP2040: no hizo falta.

## Pedidos al director
- `minutos` de los tres temas es estimado (20, 20 y 25).
- `adc-dac-y-pwm` depende de `capacitores-rc-y-rl`, de otro escritor.

## Correcciones de la ronda 1 (2026-12-24)
| Tema | Afirmación nueva o cambiada | Fuente | Ubicación | Cómo |
|---|---|---|---|---|
| logica-digital | Máximo de un pin: VCC + 0,5 V | atmega328p | §28.1 | PDF con pdftotext |
| logica-digital | Salidas CMOS valen con carga mínima | kuphaldt-compuertas | Logic signal voltage levels | HTML original |
| logica-digital | NOR universal (MIT sí lo dice: "2-INPUT NOR gates are also universal") | mit-combinacional y kuphaldt-compuertas | Universal Building Blocks / Gate universality | HTML original |
| logica-secuencial | R complemento de S en el latch D | kuphaldt-latch | The D latch | HTML original |
| logica-secuencial | Antirrebote con monoestable | kuphaldt-latch | Monostable multivibrators | HTML original |
| logica-secuencial | Salto a 00 o 11 | deducción propia sobre la tabla | — | a mano |
| adc-dac-y-pwm | 40 mA por pin; entrada entre −0,5 V y VCC + 0,5 V | atmega328p | §28.1 | PDF |
| adc-dac-y-pwm | Exactitud 2,2 típ. / 3,5 máx. LSB | atmega328p | §28.9, tabla 28-8 | PDF; 17 mV es extrapolación a 5 V |
| adc-dac-y-pwm | Primera transición ideal a 0,5 LSB | atmega328p | §23.6.3 | PDF |

Reemplaza a las filas 1 y 3 anteriores de ADC en lo que difieran. El 5RC ya no cita a TI.
