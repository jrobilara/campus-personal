# FUENTES: electrónica (c) · semiconductores, amplificadores, potencia, FPGA

- Fecha de lectura: 2026-12-25. Es un mapa: **abrí la sección antes de citarla**. «Leída» = se vio el pasaje (`pdftotext` o texto de la página, con búsqueda dentro). Copias en `/home/juan/.cache/campus-borradores/fuentes-senales/<carpeta>/t.txt`.
- 6.012 = MIT OCW 6.012 *Microelectronic Devices and Circuits*, primavera 2009: https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-spring-2009/pages/lecture-notes/
- Fiore = James M. Fiore, *Semiconductor Devices: Theory and Application*, 2.ª ed., v2.0.10 (2026), libre: https://www2.mvcc.edu/users/faculty/jfiore/books/SemiconductorDevices.pdf

## fisica-de-semiconductores

| id · carpeta | Fuente · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| mit012-port · d02, d03 | 6.012 | L2 (enlaces, huecos, generación, n·p = nᵢ², dopaje), L3 (arrastre, difusión, movilidad) | nᵢ ≈ 1·10¹⁰ cm⁻³ a 300 K y muy creciente con T; densidad del Si 5·10²² cm⁻³; movilidad ≈1400 (e⁻) y menor para huecos, baja con T y con el dopaje | leída |
| mit012-junt · d04, d06, d07 | 6.012 | L4 (equilibrio, «regla de los 60 mV», neutralidad), L6 (juntura), L7 (MOS: deserción, umbral, inversión) | Arrastre = difusión; potencial interno; el campo de la compuerta forma el canal | leída |
| os-bandas · os95, os96, os97 | OpenStax, *University Physics* vol. 3 · https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids (y 9-6-semiconductors-and-doping, 9-7-semiconductor-devices) | 9.5-9.7 | Bandas en conductor, aislante y semiconductor; huecos; donores y aceptores (queda un ion fijo); diodo y zona de deserción | leída |
| pve · pvni, pvled | PVEducation · https://www.pveducation.org/pvcdrom/pn-junctions/intrinsic-carrier-concentration (y band-gap, absorption-of-light) | | nᵢ depende de T y del salto; el hueco como burbuja | leída |
| ross-gap · m315 | C. A. Ross, MIT OCW 3.15, 2006 · https://ocw.mit.edu/courses/3-15-electrical-optical-magnetic-materials-and-devices-fall-2006/110ed969f7442b8ed4f4ff7a8e3d9026_lecture9.pdf | directo/indirecto | En salto indirecto hace falta fonón además del fotón | leída |
| fonstad-led · m772 | C. G. Fonstad, MIT OCW 6.772, 2003 · https://ocw.mit.edu/courses/6-772-compound-semiconductor-devices-spring-2003/b269f8ff713e1d735dd800caef32c97d_Lecture18v2.pdf | LED, coeficiente B | B de 10⁻¹¹ a 10⁻⁹ cm³/s (directo) vs 10⁻¹⁵ a 10⁻¹³ (indirecto) | leída |
| ti-diodoT · sboa277 | TI SBOA277A, rev. 2019 · https://www.ti.com/lit/pdf/sboa277 | intro y §diodo | La tensión directa cae ≈2 mV/°C | leída |

**Casos reales:** dopaje del caso (cuenta abajo); LED azul, Nobel 2014, https://www.nobelprize.org/prizes/physics/2014/popular-information/ (leída: GaN); diodo como termómetro (ti-diodoT).
**Valores (cuenta propia, μ de L3):** 1 en 10⁷ → N_D = 5·10¹⁵ cm⁻³; σ intrínseca ≈ 3·10⁻⁶ S/cm; dopado (μ≈1200) ≈ 0,96 S/cm: **≈3·10⁵ veces**. El caso del plan está bien.
**Error común:** «dopar carga el material»: neutralidad en 6.012 L4 y os-bandas.
**Sin respaldo o a corregir:**
- **«El silicio conduce peor con calor» no es simplemente falso.** Intrínseco conduce más (nᵢ sube); **dopado** a temperatura ambiente la movilidad baja (6.012 L3) y la resistencia puede subir. Reescribir el error con esa distinción.
- «El potencial interno no se mide con multímetro»: sin fuente.
- Van Zeghbroeck (Colorado): el host no resolvió. Streetman: sin acceso.

## amplificar-con-transistores

| id · carpeta | Fuente · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| fiore-bjt · fiore | Fiore | cap. 4-5 (recta de carga, polarización), cap. 7 (§7.2-7.4) | Punto Q; r'e = 26 mV/I_C (inversa de gₘ); degeneración («swamping»): menos ganancia y distorsión, más Z de entrada; seguidor; multietapa | leída |
| fiore-clases · fiore | Fiore | cap. 8, 9, 14 | A con acople RC ≤25 %; B ≤78,5 %; distorsión de cruce y clase AB; espejo de corriente; D tiende a 100 % ideal | leída |
| mit012-amp · d19, d20, d21 | 6.012 | L19 (fuente común, −gm(ro∥RD∥RL)), L20 (seguidor, compuerta común), L21 (respuesta en frecuencia) | La carga baja la ganancia; etapas y frecuencia | leída |
| mit012-bjt · d09, d17, d18 | 6.012 | L9 (saturación en MOSFET), L17-18 (BJT, regiones y modelo) | «Saturación» del MOSFET es la zona de amplificar; en BJT, lo contrario | leída |
| onsemi-3904 · n3904 | onsemi, hoja 2N3903/2N3904 (la marca como obsoleta) · https://www.onsemi.com/pdf/datasheet/2n3903-d.pdf | ON Characteristics | h_FE del 2N3904: 100 a 300 a 10 mA; mín. 70 a 1 mA | leída |
| ti-386 · lm386 | TI, LM386, SNAS545D, rev. 2023 · https://www.ti.com/lit/ds/symlink/lm386.pdf | features y ganancia | Amplificador integrado para parlante: ganancia 20, ajustable a 200; cargas de 4 a 32 Ω | leída |

**Casos reales:** LM386 en parlantes chicos (ti-386); realimentación negativa de H. Black, 1927, en telefonía (Åström y Murray §1.4, https://www.cds.caltech.edu/~murray/books/AM08/pdf/am08-complete_22Feb09.pdf); clase D (TI SLAA701, https://www.ti.com/lit/pdf/slaa701, abierta).
**Valores:** gₘ = I_C/V_T ≈ 38,7 mS a 1 mA (V_T = 25,85 mV; Fiore redondea 26 mV); 25 %, 78,5 %.
**Error común:** «polarizar con la β típica»: onsemi-3904 + Fiore cap. 5.
**Sin respaldo o a corregir:**
- **El caso** («un transistor y dos resistencias y suena» con un parlante suelto) es dudoso y puede ser malo: sin capacitor de acople pasa continua por el parlante y una etapa así casi no maneja 8 Ω. Reescribir (carga con capacitor, o el LM386) y probar las cuentas.
- −gₘ·R_C vale sin degeneración, sin carga y despreciando r_o: decirlo.
- «Amplificar crea energía»: lo cubre el balance de potencia de Fiore cap. 8, sin frase literal. Sedra y Horowitz: sin acceso.

## electronica-de-potencia

| id · carpeta | Fuente · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| mit334 · pch5 | D. Perreault, MIT OCW 6.334, 2007 · https://ocw.mit.edu/courses/6-334-power-electronics-spring-2007/pages/lecture-notes/ | cap. 5 | Análisis por promedios; reductor y elevador; rizado vs frecuencia; conducción discontinua (§5.2) | leída (los cap. 6, 8 y 9 son imágenes: no leídos) |
| ti-buck · slva057 | TI SLVA057, *Understanding Buck Power Stages* · https://www.ti.com/lit/pdf/slva057 | §2.1-2.3 | V_o = D·V_i en conducción continua; inductancia crítica; aparece discontinua por debajo de la corriente crítica; pérdidas | leída |
| ti-buckcalc · slva477 | TI SLVA477C, rev. 2026 · https://www.ti.com/lit/pdf/slva477 | pasos 1-3 | D = Vo/(Vi·η); ΔIL = (Vi−Vo)·D/(f·L); rizado 20-40 % de Io; corriente de pico en llave | leída |
| ti-boost · slva372 | TI SLVA372D, rev. 2022 · https://www.ti.com/lit/pdf/slva372 | ec. (1) y (14) | D = 1 − Vi·η/Vo | leída |
| ti-inversor · inv | TI SLAA602A, rev. 2017 · https://www.ti.com/lit/pdf/slaa602 | intro, puente H, banda muerta | Cuadrada, modificada y senoidal pura (SPWM); banda muerta para no cortocircuitar la rama | leída |
| ns-layout · an1149 | TI SNVA021C (AN-1149), rev. 2013 · https://www.ti.com/lit/pdf/snva021 | lazos de corriente | Lazos chicos en los dos estados; EMI | leída |
| ti-7805 · lm7805 | TI LM340/LM7805, SNOSBT0L, rev. 2016 · https://www.ti.com/lit/ds/symlink/lm7800.pdf | §6.4 | R_θJA TO-220: 23,9 °C/W; máx. 150 °C; hasta 1,5 A | leída |

**Casos reales:** 12→5 V lineal vs conmutado (ti-7805 + ti-buckcalc); inversor de 800 VA con SPWM (ti-inversor); concurso Little Box (Google/IEEE), solo vi https://en.wikipedia.org/wiki/Little_Box_Challenge: buscar fuente primaria.
**Valores (cuentas propias):** lineal a 1 A: 7 W perdidos de 12 (correcto el plan); 7 W × 23,9 °C/W = 167 °C de salto: **sin disipador se protege por temperatura**. Reductor con η 90 %: ≈0,56 W; D ≈ 0,46. THD de onda cuadrada 48,3 %.
**Error común:** usar V_o = D·V_i sin mirar el modo: ti-buck §2.2.
**Sin respaldo o a corregir:**
- Al caso le falta el **capacitor** de salida («bobina, llave y diodo» solos no dan 5 V estables).
- Pérdidas de conmutación vs frecuencia: no leí una fórmula. SLVA057 solo desprecia las del diodo. Falta fuente para elegir frecuencia.
- «Un elevador no multiplica potencia»: sale de la conservación (η) de slva372. Erickson (diapositivas en Colorado: host no resolvió) y Mohan: no leídos.

## logica-programable

| id · carpeta | Fuente · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| mit111-fpga · l12v | MIT OCW 6.111, 2006 · https://ocw.mit.edu/courses/6-111-introductory-digital-systems-laboratory-spring-2006/pages/lecture-notes/ | L12 | LUT como tabla de verdad, acarreo dedicado, memorias y multiplicadores embebidos, síntesis y camino crítico, ASIC vs FPGA | leída |
| mit111-veri · l5v, l6v | ídem | L5 (bloqueante/no bloqueante, latch sin querer), L6 (FSM, metaestabilidad, sincronizadores) | Lo mismo que el tema enseña de Verilog | leída |
| mit111-arit · l8v | ídem | L8/9 | Retardo del acarreo en serie lineal con los bits; sumadores rápidos (salto y anticipación de acarreo) | leída |
| cummings · cumm | C. E. Cummings, *Nonblocking Assignments in Verilog Synthesis, Coding Styles That Kill!*, SNUG 2000 (copia en curso del MIT) · https://rfsoc.mit.edu/6S965/_static/F24/lectures/CummingsSNUG2000SJ_NBA.pdf | pautas 1-8 | Secuencial: `<=`; combinacional: `=`; no mezclar; una variable en un solo `always` | leída |
| ice40 · ice40 | Lattice, *iCE40 LP/HX Family Data Sheet*, FPGA-DS-02029-4.3, feb. 2025 · https://www.latticesemi.com/view_document?document_id=49312 | tablas 2.1 y 4.21 | 384 a 7.680 celdas (LUT4 + FF); en HX, contador de 16 bits 255 MHz y de 64 bits 105 MHz | leída |
| yosys · yosys, nextpnr | Yosys 0.72-dev, *Synthesis starter*, https://yosyshq.readthedocs.io/projects/yosys/en/latest/getting_started/example_synth.html · nextpnr README, https://raw.githubusercontent.com/YosysHQ/nextpnr/master/README.md | `synth_ice40`; lugar y ruteo | Flujo libre: síntesis, luego ubicación y ruteo guiados por tiempo (URL «latest»: fijar versión) | leída |
| fpga4fun-rebote · deb | fpga4fun, *Debouncer 2* · https://www.fpga4fun.com/Debouncer2.html | solución | Sincronizar el botón y filtrar rebotes con contador | leída (no académica) |

**Casos reales:** Microsoft Catapult: FPGA en 1.632 servidores para Bing, +95 % de rendimiento de ranking, https://www.microsoft.com/en-us/research/publication/a-reconfigurable-fabric-for-accelerating-large-scale-datacenter-services/ (leído el resumen); el flujo libre Yosys + nextpnr.
**Valores:** tabla 4.21 (ojo: notas de la tabla, herramienta iCECube2).
**Error común:** leer el código como secuencia / mezclar asignaciones: cummings y mit111-veri.
**Sin respaldo o a corregir:**
- **La iCE40 LP/HX no tiene multiplicadores** en su tabla de recursos: «adentro hay multiplicadores» vale para muchas FPGA, no para esa.
- **Sin fuente todavía:** segmentación (pipeline), banco de pruebas y comparación con GPU. Buscarlas antes de escribir esas partes.
- Harris y Harris: sin acceso libre.
