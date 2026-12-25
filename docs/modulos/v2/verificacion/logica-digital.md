# Verificación F4: Lógica digital: de Boole a la compuerta

- **Tema:** `electronica/logica-digital`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (rondas 1 y 2; 1 menor abierto)

**Método.** Bajé con `curl` el HTML original de las 5 fuentes (ibiblio cap. 3, 8 y 9; MIT 6.004 c2s1 y c4s1) y leí el texto, sin resúmenes. Recalculé ejercicios, trivia y números con Python (alarma, suma de productos y NAND en las 8 filas; cuatro esquinas del mapa; márgenes, retardos, sumador). Contrasté las props con `props.ts` y `CONTRATO-V2.md` §9.6. El simulador todavía es un `EnConstruccion`: su comportamiento real queda sin verificar.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | XOR contra OR | kuphaldt-compuertas | Exclusive-OR gate | ✅ | |
| 2 | Entrada CMOS al aire; pull-up y pull-down | kuphaldt-compuertas | CMOS gate circuitry | ✅ | |
| 3 | V_IL, V_IH, zona prohibida, márgenes, inmunidad = el menor | mit-abstraccion | §2.1 | ⚠️ | El dato está; el título «Noise and Noise Margins» no figura (la diapositiva es «Noise Margins»). H5 |
| 4 | Tabla TTL 0,5/0,8/2,0/2,7 y CMOS 0,05/1,5/3,5/4,95; márgenes | kuphaldt-compuertas | Logic signal voltage levels | ✅ | Coincide cifra por cifra. Ver H4 |
| 5 | TTL a CMOS de 5 V cae en zona incierta | kuphaldt-compuertas | ídem | ✅ | Ver H1 por lo que falta |
| 6 | De Morgan y suma de productos | mit-combinacional | §4.1 | ✅ | |
| 7 | Orden Gray en el mapa | kuphaldt-karnaugh | «Karnaugh maps, truth tables…» | ⚠️ | Está en «Logic simplification with Karnaugh maps», la sección siguiente. H5 |
| 8 | Reglas de agrupamiento, hasta ~4 variables | mit-combinacional | Karnaugh maps | ✅ | |
| 9 | NAND universal | mit-combinacional | Universal Building Blocks | ✅ | |
| 10 | La NOR también es universal | mit-combinacional | NAND universality | ❌ | MIT solo lo dice de la NAND; sí está en kuphaldt-compuertas, «Gate universality». H6 |
| 11 | Semisumador, sumador completo, plano más rápido y más difícil | kuphaldt-combinacional | cap. 9 | ✅ | «ocupa mucho más» no está en la fuente (menor, H7) |
| 12 | Mux 2^k, decodificador 2^n | mit / kuphaldt | cap. 4 y 9 | ✅ | |
| 13 | t_PD = camino más largo | mit-abstraccion | §2.1 | ✅ | No hay sección titulada «Composition Rules» (H5) |
| 14 | Glitches | mit-combinacional | Logic Simplification | ✅ | |
| 15 | Ejercicios (0,7 V; 10 ns; 3,3 V; B'D') y 6 trivias | — | — | ✅ | Recalculados; no encontré una opción incorrecta defendible; parejas y orden únicos |
| 16 | Materia 3631 | plan | solo por nombre | ✅ | |

**Estado del tema: OBSERVADO** (7 abiertos).

## Hallazgos abiertos
**H1 (grave): unir placas de 5 V y 3,3 V puede quemar la de 3,3 V y no se avisa.** `tema.mdx`, «Qué es un 0 y qué es un 1». Manda mirar «estas cuatro cifras» antes de unir dos placas. Ninguna es la tensión máxima que aguanta la entrada: una salida de 5 V sobre una entrada de 3,3 V pasa las cuatro cuentas (5 > V_IH) y puede dañar el pin. Corrección: agregar que además hay que mirar el máximo absoluto de la entrada (en muchos chips VCC + 0,5 V; en ATmega328P, §28.1) y adaptar el nivel con divisor o conversor si se pasa.

**H2 (medio): LED sin resistencia.** `practica.yaml`, `p-alarma-nand`: «con un LED en lugar de sirena». El tema no tiene prerrequisitos y nunca menciona la resistencia en serie. Corrección: «con un LED y su resistencia en serie (por ejemplo 330 Ω)».

**H3 (medio): «a pilas».** Mismo problema: 4 pilas AA nuevas dan unos 6,4 V, fuera del rango de un 74HC (6 V máx. de trabajo) y de TTL (5 ± 0,25 V). Corrección: decir 5 V de USB, o nombrar la familia (CD4000) si se usan pilas.

**H4 (menor): salidas CMOS sin carga.** La fuente aclara que 0,05 V y 4,95 V valen solo con carga mínima. Además, las familias HCT aceptan niveles TTL, así que «una compuerta de 5 V que pide 3,5 V» no vale para todas.

**H5 (menor): ubicaciones.** «Noise and Noise Margins», «Composition Rules» y la sección de Karnaugh de la fila 7.

**H6 (medio): la cita no respalda la NOR.** Agregar la cita a kuphaldt-compuertas «Gate universality».

**H7 (menor):** «ocupa mucho más» (Profundizar) no sale de la fuente citada.

## Cierre de ronda 2
Revisado `git show f05cfd0` contra los originales. SimLogica: **pendiente de ver en pantalla**.

| Hallazgo | Estado | Nota |
|---|---|---|
| H1 máximo de entrada | Cerrado | El párrafo nuevo y §28.1 (VCC + 0,5 V) coinciden |
| H2 resistencia del LED | Cerrado | 330 Ω |
| H3 pilas | Cerrado | 5 V de USB |
| H4 salidas sin carga, otras familias | Cerrado | |
| H5 ubicaciones | Cerrado | «Noise Margins», «composition rules», «Logic simplification with Karnaugh maps», «Logic Simplification» |
| H6 NOR universal | Retirado | **Me equivoqué:** c4s1, «Universal Building Blocks», dice que las NOR de 2 entradas también son universales. Mi búsqueda no llegó a esa línea. La cita doble queda bien |
| H7 «ocupa mucho más» | **Abierto (menor)** | No se cambió. kuphaldt cap. 9 dice que la suma de productos plana es rápida y lleva tiempo desarrollarla, nada sobre tamaño. Corrección: borrar «y ocupa mucho más» |


## Cierre de H7 (2026-12-24, director)
Se borró «y ocupa mucho más», la corrección exacta que pidió el verificador en la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
