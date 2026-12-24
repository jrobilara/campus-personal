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
