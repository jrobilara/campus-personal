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
