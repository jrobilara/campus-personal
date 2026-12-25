# FUENTES: señales y control (a) · señales y sistemas, Fourier y Laplace, filtros, control y PID

- Fecha de lectura: 2026-12-25. Es un mapa para el escritor: **abrí la sección antes de citarla**.
- «Leída» = se abrió esa sección y se vio el pasaje (casi siempre texto completo o `pdftotext`, a veces la página entera y búsqueda dentro). Copias en `/home/juan/.cache/campus-borradores/fuentes-senales/<carpeta>/t.txt`.
- Smith = Steven W. Smith, *The Scientist and Engineer's Guide to Digital Signal Processing*, California Technical Publishing, © 1997-2026, libre. Base: `https://www.dspguide.com/`.

## senales-y-sistemas

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| smith-lineal · sm52 | Smith, cap. 5 · https://www.dspguide.com/ch5/2.htm | Requirements for Linearity | Lineal = homogeneidad + aditividad; invariancia al desplazamiento es aparte. Ejemplo: la potencia en una resistencia no es homogénea | leída |
| smith-conv · sm61, sm72 | Smith, cap. 6 y 7 · https://www.dspguide.com/ch6/1.htm · https://www.dspguide.com/ch7/2.htm | 6/1 delta y respuesta al impulso; 7/2 propiedades | δ[n], h[n]; salida = impulsos escalados y corridos; conmutativa, asociativa (cascada = convolución de las h), distributiva (paralelo) | leída |
| smith-eco · sm71 | Smith · https://www.dspguide.com/ch7/1.htm | Common Impulse Responses | Un eco es h = delta + delta corrida y escalada; delta = identidad; suma acumulada y primera diferencia | leída |
| mit-007-prop · r7l03, r7l05 | A. V. Oppenheim, MIT OCW RES.6-007, 2011 · https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/pages/lecture-notes/ | Lecture 3 (escalón, impulso, propiedades) y Lecture 5 (PDF de cada una) | Causalidad, estabilidad, invariancia, linealidad. En un LTI: estable ⇔ h absolutamente sumable/integrable; causal ⇔ h = 0 para t<0. Cada lectura da las secciones de Oppenheim y Willsky que cubre | leída |
| mit-003-frec · m3l08, m3l09 | MIT OCW 6.003, Fall 2011 · https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/pages/lecture-notes/ | Lecture 8 (convolución), Lecture 9 (respuesta en frecuencia) | Superposición en LTI = convolución; senoide eterna entra, sale senoide de la misma frecuencia (autofunciones) | leída |
| staelin-energia · 661 | D. H. Staelin, MIT OCW 6.661, 2001 · https://ocw.mit.edu/courses/6-661-receivers-antennas-and-signals-spring-2003/c76d2051feba4049b450af7b439794c4_lecture01.pdf | Lecture 1, láminas de clases de señales | Pulsos: energía finita; periódicas: energía finita por período; aleatorias: potencia finita y energía infinita | leída |
| ccrma-medir · imp | E. J. Berdahl y J. O. Smith III, *Transfer Function Measurement Toolbox*, CCRMA Stanford · https://ccrma.stanford.edu/realsimple/imp_meas/imp_meas.pdf | Resumen e introducción | La respuesta al impulso de un sistema lineal se mide con barrido senoidal o códigos Golay; el barrido aguanta una no linealidad débil del que excita | leída (inicio) |

**Casos reales:** 1) eco y reverberación como convolución: smith-eco (más J. O. Smith, *Physical Audio Signal Processing*, «Artificial Reverberation», https://ccrma.stanford.edu/~jos/pasp/Artificial_Reverberation.html, abierta: índice de la sección). 2) Medir un parlante o una sala: ccrma-medir. 3) Canal telefónico que cambia con la temperatura y rompe la invariancia: smith-lineal (mismo texto).
**Valores:** no hay números de norma. Comprobá a mano la convolución del simulador.
**Error común:** «lineal = gráfico recto». smith-lineal da la definición; que y = 2x+1 no cumple homogeneidad ni aditividad es deducción propia (2(2x)+1 ≠ 2(2x+1)).
**Sin respaldo o a corregir:**
- El aplauso no es un impulso ideal: decirlo («aproxima»). Lo de «calcular cualquier canción» vale solo si el cuarto es LTI (no se mueve nada, sin saturar).
- «Aplicar convolución a un sistema que satura» y «confundir h con respuesta al escalón»: se deducen de las fuentes, ninguna los nombra como error.

## fourier-y-laplace

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| osgood · osg | B. Osgood, *Lecture Notes for EE 261, The Fourier Transform and its Applications*, Stanford · https://see.stanford.edu/materials/lsoftaee261/book-fall-07.pdf (31 MB) | §1 (series; 1.18 Gibbs), §2 (transformada), §3 (convolución) | Coeficientes, fenómeno de Gibbs formalizado, paso de serie a transformada. `pdftotext` avisó un error de flujo: revisar la página citada | leída (índice y Gibbs) |
| smith-gibbs · sm114 | Smith · https://www.dspguide.com/ch11/4.htm | Gibbs Effect | El sobrepico ronda el 9 %, no baja al sumar armónicos; se angosta. En el salto converge al punto medio | leída |
| mit-007-laplace · r7l09, r7l20 | Oppenheim, RES.6-007 (URL de arriba) | Lecture 9 (propiedades, convolución ↔ producto, fase) y Lecture 20 (Laplace, región de convergencia, polos y ceros) | Convolución en el tiempo = producto en frecuencia; ROC a la derecha del polo más a la derecha para señales derechas | leída |
| mit-214-polos · fvt2 | MIT 2.14, *Understanding Poles and Zeros* · https://web.mit.edu/2.14/www/Handouts/PoleZero.pdf | §1.3 System Stability | Estable ⇔ todos los polos con parte real negativa; sobre el eje, marginal | leída |
| swarthmore-tvf · fvt | E. Cheever (LPSA, Swarthmore), «Laplace Transform Properties» · https://lpsa.swarthmore.edu/LaplaceXform/FwdLaplace/LaplaceProps.html | Final Value Theorem | El teorema vale solo si el valor final existe (no en exponenciales crecientes ni senoides) | leída |
| astrom-bode · am | K. J. Åström y R. M. Murray, *Feedback Systems*, v2.10b, 2009 (ed. electrónica, Princeton) · https://www.cds.caltech.edu/~murray/books/AM08/pdf/am08-complete_22Feb09.pdf | §8.2 a 8.5 | Función de transferencia, polos y ceros, diagrama de Bode de primer orden | leída |
| abb-ruido · abb | *ABB Review* 2/2008, artículo sobre ruido de transformadores · https://library.e.abb.com/public/6d7d5b901f171797c125746a002c16d6/47-51%202M841_ENG72dpi.pdf | pp. 47-50, «Core noise» | El núcleo vibra por magnetostricción con componentes en múltiplos de 100 Hz (red de 50 Hz) o 120 Hz (60 Hz) | leída |

Otras ya abiertas: Smith cap. 32 «Analysis of Electric Circuits» (https://www.dspguide.com/ch32/3.htm, carpeta sm322) para el RC/RLC; TI SBOA580, «How to Measure THD of an Op-Amp and THD+N», nov. 2023 (https://www.ti.com/lit/pdf/sboa580, sboa) para qué es un armónico y THD+N.

**Casos reales:** 1) zumbido de transformador: abb-ruido. 2) Mareas: NOAA predice sumando 37 constituyentes armónicas (cosenos), https://tidesandcurrents.noaa.gov/about_harmonic_constituents.html (leída, carpeta tide). 3) Audio: distorsión medida con FFT, TI SBOA580 (leída).
**Valores:** sobrepico de Gibbs ≈ 9 % del salto (smith-gibbs). Zumbido 100/200/300 Hz con red de 50 Hz (abb-ruido). Cuenta propia: THD de una cuadrada ideal = √(π²/8 − 1) = 48,3 % (armónicos impares 1/n).
**Error común:** «más armónicos quitan el pico»: lo aclara smith-gibbs.
**Sin respaldo o a corregir:**
- «Lista de tres sospechosos»: mal encaminado. 100, 200 y 300 Hz pueden ser armónicos de **una sola** causa (magnetostricción no lineal). Reescribir como «tres componentes».
- THD: **no apoyarse en la ecuación 1 de SBOA580** tal como sale del PDF (cociente de cuadrados, incluye ruido: es THD+N y puede haber perdido la raíz). Mirarla en el PDF o tomar la definición de otra fuente.
- «Laplace como Fourier con amortiguamiento» está en Lecture 20 en idea; «ignorar condiciones iniciales» sin fuente específica.

## filtros-digitales

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| smith-mm · sm151, sm153, sm154 | Smith, cap. 15 · https://www.dspguide.com/ch15/2.htm (y ch15/3, ch15/4) | Noise Reduction vs. Step Response; Frequency Response; Relatives | Promedio móvil: óptimo contra ruido blanco con el flanco más abrupto; reduce el ruido √N; pésimo separando frecuencias | leída |
| smith-iir · sm191, sm196 | Smith, cap. 19 · https://www.dspguide.com/ch19/2.htm · ch19/5.htm | Single Pole; Using Integers | Exponencial: decaimiento x, constante de tiempo d en muestras (x=0,86 → d=6,63), inestable si x>1; con enteros el redondeo degrada o desestabiliza | leída |
| smith-fir · sm161 | Smith, cap. 16 · https://www.dspguide.com/ch16/1.htm | Windowed-Sinc | Sinc truncada da mal resultado; ventana (Blackman) lo arregla | leída |
| scipy-firwin · firwin | SciPy 1.18.0, `scipy.signal.firwin` · https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.firwin.html | Descripción | Diseño FIR por ventana; fase lineal | leída |
| smith-z · sm33pdf | Smith, cap. 33 (PDF; el HTML dice «Available Soon») · https://www.dspguide.com/CH33.PDF | pp. iniciales, fig. 33-2 | Plano Z vs plano s: estable con polos dentro del círculo unidad | leída |
| smith-fft-alias · sm122, sm31 | Smith, cap. 12 y 3 · https://www.dspguide.com/ch12/2.htm · ch3/2.htm | How the FFT works; Sampling Theorem | FFT en log₂N etapas; el alias no se deshace después de muestrear | leída |
| patriot · arnold | D. N. Arnold, «The Patriot Missile Failure» (resume GAO/IMTEC-92-26) · https://www-users.cse.umn.edu/~arnold/disasters/patriot.html | página | 1/10 truncado en 24 bits: ≈0,34 s de error tras 100 h; 25-2-1991, 28 muertos | leída |

Extra: HX711, hoja de datos de Avia (copia de SparkFun) https://cdn.sparkfun.com/datasheets/Sensors/ForceFlex/hx711_english.pdf (leída: 10 o 80 muestras por segundo); SciPy `medfilt` https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.medfilt.html (leída: filtro de mediana).

**Casos reales:** balanza (HX711), Patriot (redondeo), eco/audio por FFT (Smith cap. 18, https://www.dspguide.com/ch18/1.htm, abierto).
**Valores:** HX711: 10/80 SPS. Promedio de 50: a 10 SPS la ventana es 5 s (retardo de grupo 2,45 s); a 80 SPS, 0,625 s (0,31 s).
**Error común:** «el promedio móvil filtra bien frecuencias»: smith-mm.
**Sin respaldo o a corregir:**
- El caso de la balanza: «50 lecturas → dos segundos» exige 25 SPS, que el HX711 no da. Poner 10 SPS y 5 s hasta asentarse, o 20 lecturas → 2 s.
- «Mediana contra picos»: medfilt describe la operación, no la comparación.
- No abiertas: Harris 1978 (IEEE, de pago) y Oppenheim y Schafer (sin acceso libre): no citarlos. El informe GAO respondió 403: citar por Arnold. MIT RES.6-008: la URL probada dio 404.

## control-y-pid

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| astrom-lazo · am | Åström y Murray (URL arriba) | §1.4 y §1.5 | Realimentar da robustez ante lo no previsto; on-off, P (deja error), I (lo anula), D (anticipa); «más del 95 %» de los lazos industriales son PID (muchos PI) | leída |
| astrom-pid · am | ídem | §10.3, 10.4, 10.5 | Ziegler-Nichols (tabla 10.1) y sus defectos; windup y anti-windup; derivada filtrada (Tf = Td/N, N entre 2 y 20) | leída |
| astrom-margen · am | ídem | §9.3 y §8 (retardo e^{-sτ}); §8 polos | Márgenes de ganancia y fase; el retardo agrega desfase ωτ; estable si los polos tienen parte real negativa | leída |
| mit-pendulo · r7l26 | Oppenheim, RES.6-007 | Lecture 26, Feedback Example | Péndulo invertido: inestable a lazo abierto; hace falta elegir bien dos ganancias | leída |
| microchip-pid · an937 | C. Valenti, AN937 *Implementing a PID Controller Using a PIC18 MCU*, Microchip, 2004 · https://ww1.microchip.com/downloads/en/AppNotes/00937a.pdf | secciones de código y sintonía | PID en firmware con enteros y período fijo; perturbaciones | leída (parcial) |
| klipper-pid · klip | Klipper, *Configuration checks* · https://www.klipper3d.org/Config_checks.html | Calibrate PID settings | Caso: extrusor y cama de impresora 3D se calibran con `PID_CALIBRATE` (autoajuste) | leída |

**Casos reales:** impresora 3D (klipper-pid); velocidad crucero con pendiente y windup (astrom-pid, ejemplos 10.5 y 10.6); regulador centrífugo de Watt (astrom-lazo).
**Valores (tabla 10.1):** respuesta al escalón: P kp=1/a; PI 0,9/a, Ti=3τ; PID 1,2/a, 2τ, 0,5τ. Frecuencial: P 0,5kc; PI 0,4kc, 0,8Tc; PID 0,6kc, 0,5Tc, 0,125Tc. Ejemplo anti-windup: kp=0,5, ki=0,1, pendiente 6°.
**Error común:** «más ganancia es más precisión» / derivar ruido: astrom-margen y astrom-pid.
**Sin respaldo o a corregir:**
- La ducha: ninguna fuente la trae; es ilustrativa, apoyada en el efecto del retardo.
- Ziegler y Nichols 1942 (ASME, de pago): no leído; citar por Åström. Ogata: sin acceso. MIT 2.004: 404. Los tutoriales CTMS de Michigan respondieron 403.
- «Ajustar los tres a la vez» sin fuente específica.
