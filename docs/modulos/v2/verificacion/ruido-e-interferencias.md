# Verificación: Ruido e interferencias: por qué tu circuito ve fantasmas

- **Tema:** `electronica/ruido-e-interferencias`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** PDF guardados por WebFetch y pasados a texto con `pdftotext` (Spinelli, NASA 20090030527, TI slyt499, MIT 6.101, ATmega328P); páginas leídas como texto en el navegador (Microchip §2.2.1, Debounce.ino). Cuentas rehechas con script. No miré las figuras de Spinelli, solo su texto. **OpenStax: no lo abrí** (sus páginas piden no usar el libro en IA generativa sin permiso). Sin build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Interferencia contra ruido | mit-ruido | Noise vs Interference | ⚠️ H5 | pasaje leído en el original: da ejemplos, no la definición |
| 2 | Masa: referencia y retorno | ti-masa | Introduction | ✅ | pasaje leído en el original |
| 3 | Retorno separado, un solo punto; achicar el lazo, orientación | polimi | General approach | ✅ | leído; "alejar los cables" es criterio general |
| 4 | Capacitivo i = CΔV/Δt, 1,2 mA | polimi | Capacitive coupling | ✅ | la diapositiva respalda el modelo; la cuenta, rehecha |
| 5 | Inductancia mutua, 0,2 V | openstax-mutua | §14.1 | ❌ H2 | no abierto; cuenta rehecha |
| 6 | Par trenzado; capacitivo solo balanceado | nasa-blindaje | §III | ✅ | pasaje leído en el original |
| 7 | Una punta / dos puntas | nasa-blindaje | §IV | ⚠️ H3 | pasaje leído. NASA no midió el capacitivo: remite a otros autores |
| 8 | Lazo de masa a baja frecuencia; punto de partida en la referencia de la señal | polimi | Shield connection / grounding | ✅ | leído |
| 9 | λ/20: 15 km, 15 m, 15 cm; después, impredecible | nasa-blindaje | §IV | ✅ | pasaje leído; las tres cuentas dan |
| 10 | Blindaje fino y campo magnético de baja frecuencia | polimi | Total shielding effectiveness | ✅ | leído |
| 11 | Pigtail | nasa-blindaje | §IV | ✅ | leído; conector 360° 11 a 32 dB mejor |
| 12 | Campo cercano y lejano; 48 m a 1 MHz | polimi | Near and far field | ⚠️ H6 | leído; cuenta da 47,7 m |
| 13 | 100 nF pegado a las patas | microchip-desacople | §2.2.1 | ✅ | pasaje leído en el original |
| 14 | Promedio √N y 20 ms contra 50 Hz | sin cita | — | ❌ H4 | |
| 15 | Ruido térmico, 1,3 µV | mit-ruido | Johnson Noise | ✅ | leído; da 1,29 µV |
| 16 | Pull-up interno 20 a 50 kΩ; 0,1 a 0,25 mA; 4,7 kΩ 1,1 mA | atmega328p | §28.2 | ✅ | pasaje leído |
| 17 | Rebote: tiempo mínimo | arduino-rebote | comentario inicial | ✅ | leído |
| 18 | 20 pasos de 4,9 mV; filtro 159 Hz, 95 % a 50 Hz, 1 % a 16 kHz | cuenta | — | ✅ | 20,5 pasos; 0,954; 0,0099. El control de frecuencia del simulador llega a esos valores |
| 19 | Tabla "Cambio / Si mejora" | — | — | ❌ H1 | pasada de "lo armo de verdad" |
| 20 | Ejercicios, casos, trivia y tarjetas | varias | — | ✅ salvo H3 | resueltos; 120 mV y 5 m dan; probé las opciones incorrectas y el orden |

No encontré otro tema del campus que contradiga el consejo de blindaje (busqué blindaje, lazo de masa, malla).

## Hallazgos de la primera vuelta (estado al pie, en "Segunda vuelta")

**H1 (grave): "una resistencia que tome la misma corriente" puede quemarse.** Tabla del método, fila 2. Un motor de 6 V que toma 0,5 a 2 A equivale a una resistencia que disipa 3 a 12 W (y al arrancar el motor toma más que andando). Con las de 1/4 W de un kit se quema, y quien lee no recibe ningún aviso (criterio de oficio, P = V·I). Corrección, en la celda: "Motor cambiado por una resistencia **de potencia** que tome la misma corriente (P = V·I, comprada para el doble: a 6 V y 1 A, 6 Ω y 10 W o más; se calienta, no la toques ni la apoyes en la protoboard)".

**H2 (medio): reemplazar la fuente `openstax-mutua`.** No se puede usar OpenStax. Reemplazo que abrí y leí: MIT OCW 8.02T (primavera 2005), apuntes "Chapter 11, Inductance and Magnetic Energy", §11.1 Mutual Inductance, ecuaciones 11.1.1 a 11.1.6: la fem inducida en una espira es proporcional a la velocidad de cambio de la corriente en la otra, con constante M que depende de la geometría. https://ocw.mit.edu/courses/8-02t-electricity-and-magnetism-spring-2005/5039d9b38e0e96be41771c5455731e34_chap11inductance.pdf (`tipo: curso-abierto`, `academica: true`).

**H3 (medio): las dos puntas no frenan el magnético a cualquier frecuencia.** "Conectado en las dos, circula por él una corriente que se opone al campo magnético", el consejo "Si la molestia es magnética... probá las dos" y la trivia `q-blindaje-dos` lo dicen sin condición. La diapositiva "Shield connection" de Spinelli (la misma que cita el párrafo) dice que solo es eficaz por encima de ωs = Rs/Ls (resistencia sobre inductancia del blindaje); por debajo, frente a los 50 Hz de la red, casi no ayuda. NASA midió apenas 3 a 7 dB en lo más bajo que ensayó (desde 50 kHz). Corrección: "...se opone al campo magnético, pero solo por encima de una frecuencia propia del blindaje (su resistencia dividida por su inductancia, del orden de kHz); a 50 Hz casi no ayuda". El "del orden de kHz" es de oficio: confirmarlo o quitarlo. En la explicación de la trivia: "...se opone al campo, desde cierta frecuencia".

**H4 (medio): promedio y 50 Hz sin cita.** Párrafo "Promediar". Fuentes que abrí:
- √N: Smith, *The Scientist and Engineer's Guide to DSP*, cap. 15, "Noise Reduction vs. Step Response", https://www.dspguide.com/ch15/2.htm (ya está en `filtros-digitales` como `smith-dsp`): el promedio móvil baja el ruido blanco por la raíz de la cantidad de puntos. NIST/SEMATECH e-Handbook §1.3.5.2 muestra el s/√N del promedio.
- Red: Keysight, ayuda de BenchVue, "Aperture Time and Resolution", https://helpfiles.keysight.com/BenchVueSoftware_HDML5HelpFiles/DMMApp/English/Content/GUI/Instrument%20Settings/Measurement/Aperture%20Time%20and%20Resolution.htm : para rechazar la frecuencia de línea hay que integrar un número entero de ciclos. Habla de la integración de un multímetro, no de lecturas sueltas.
Condiciones que conviene escribir: √N vale para ruido independiente entre lecturas y mayor que un paso del conversor; la cancelación vale con lecturas repartidas parejo a lo largo de uno o más períodos **enteros** (20, 40 ms) y una molestia que se repite igual (también cancela los 100 Hz de una lámpara). "Ni una señal que varía despacio" debería decir "ni una molestia que varía despacio".

**H5 (menor): la definición de ruido está mejor en otra fuente.** La diapositiva de MIT lista ejemplos. Sumar `<Cita f="polimi" loc="Interference and noise" />`, que define las dos cosas.

**H6 (menor): "en tu mesa estás en campo cercano".** Vale para 1 MHz. El tema nombra celulares como molestia: a 2,4 GHz λ/2π son 2 cm y en la mesa es campo lejano. Corrección: "para molestias de hasta unos MHz, en tu mesa estás en campo cercano; la de un celular o el Wi-Fi ya llega como campo lejano".

## Segunda vuelta (commits `6781739` y `d3fd3ba`)

Leídos los dos diffs completos y contrastados con el archivo. Pololu, leído como texto en el navegador. La tabla de arriba es la de la primera vuelta. Sin build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 resistencia que se quema | ✅ cerrado | Fila nueva: cerámico de 100 nF, 25 V, sin polaridad. Pololu cap. 9 respalda el ruido por rebote de escobillas y el 0,1 µF cerámico entre bornes, sin polaridad con giro en los dos sentidos. 25 V sobra para un motor de 6 V (margen de oficio; el diodo del caso recorta el pico al apagar). La prueba no cambia la corriente media: si mejora, apunta a las chispas; si no cambia, el texto manda a mirar, sin darlas por descartadas. Sin PWM, bien |
| H2 OpenStax §14.1 | ✅ cerrado | `mit-induccion` §11.1, leído en la primera vuelta; no queda OpenStax en el tema |
| H3 dos puntas a 50 Hz | ✅ cerrado | Texto, consejo y trivia ponen la condición; coincide con la diapositiva "Shield connection" (ω > Rs/Ls) |
| H4 promedio sin cita | ✅ cerrado | `smith-dsp` cap. 15 da la raíz de N para ruido blanco; `keysight-nplc` dice ciclos enteros de línea, presentado como "la idea". Queda el detalle N2 |
| H5 definición | ✅ cerrado | Se sumó la cita a Spinelli |
| H6 campo cercano | ✅ cerrado | Texto nuevo |

Recortes de `d3fd3ba` (caso, analogía, cierre): no cambian ningún dato.

## Hallazgos nuevos, abiertos

**N1 (menor): la frase del capacitor se entiende mal y supone bornes a la vista.** "Se pone desenchufado y con la bomba prendida y apagada directo, sin PWM" mezcla dos cosas; y una bombita sumergible no tiene bornes accesibles. Corrección: "Se suelda o se sujeta con todo desenchufado, en los bornes o, si la bomba es sumergible, en sus cables lo más cerca posible y fuera del agua. Durante la prueba la bomba se prende y se apaga directo, sin PWM".

**N2 (menor): el cap. 15 no respalda "mayor que un paso del conversor".** Esa condición está en Smith cap. 3 (dithering), que `adc-dac-y-pwm` ya cita para lo mismo (vi la cita en ese tema, no reabrí el capítulo). Corrección: en `smith-dsp`, `ubicacion: "cap. 3, dithering; cap. 15, Noise Reduction vs. Step Response"`.

## Cierre (commit `19ea284`)

- **N1:** ✅ cerrado. La frase del archivo separa la colocación (desenchufado, bornes o cables fuera del agua) de la prueba (sin PWM).
- **N2:** ✅ cerrado. Leí en el navegador Smith cap. 3, "Quantization" (https://www.dspguide.com/ch3/1.htm): con la entrada quieta las lecturas salen idénticas y promediar no suma nada; hace falta ruido que las haga saltar entre pasos vecinos. Su ejemplo usa 2/3 de paso de desvío, unos 3 pasos pico a pico. "Mayor que un paso" queda respaldado como condición suficiente, leído pico a pico; Smith no fija ese umbral como mínimo.

Estado del tema: APROBADO · 0 abiertos
