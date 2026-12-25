# Verificación F4: proyecto «Un amplificador con transistores sueltos»

- **Proyecto:** `parlante-con-transistores` (commit 92bc820)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Polarización, recorte, etapa de salida y ganancia rehechas en Python con un modelo exponencial propio (no hay ngspice): β de 100 a 300 en el 2N3904, 50 a 200 en la salida, Vbe de los BD entre 0,58 y 0,70 V a 35 mA, 9 y 7,2 V. Es un modelo, no el circuito armado.

## Lo comprobado
| # | Afirmación | Cómo | Resultado | Nota |
|---|---|---|---|---|
| 1 | Base 1,27 V, emisor 0,55, colector 5,3 (±15 %) | simulado | ✅ | β 100 a 300: 1,21 a 1,29; 0,47 a 0,56; 5,9 a 5,3. Con β 100 el emisor queda al límite |
| 2 | Ganancia 6,4 sin carga, 6,3 con 10 kΩ; 4,1 completa con β 100 | simulado y cálculo | ✅ | emisor sin puentear, como supone la cuenta |
| 3 | Rango «3,7 y 4,8» | cálculo | ⚠️ | A4 |
| 4 | Recorta desde «unos 0,3 V» | simulado | ❌ | A2 |
| 5 | Recorta primero arriba | simulado | ✅ | |
| 6 | Reposo 0,08 V en 2,2 Ω; 0,03 a 0,2 | simulado | ✅ | 0,034 a 0,12 V según Vbe |
| 7 | Unos 2 mV/°C: el colector baja cerca de 0,1 V | cálculo | ✅ | |
| 8 | Disipación normal: 220 Ω 0,06 W (0,19 recortando), 2N3904 0,06 W, BD 0,16 W en reposo; 47 Ω ≤ 1 W | cálculo | ✅ | con un diodo abierto, A1 |
| 9 | Valores comerciales; electrolíticos y polaridades; acople de 1000 µF (16 Hz) | cálculo | ✅ | |
| 10 | Patas: 2N3904 E-B-C; BD139 y BD140 E-C-B | hojas leídas | ✅ | |
| 11 | Degeneración de emisor y resistencia interna (Fiore §7.3); distorsión de cruce y diodos (cap. 9) | fragmentos | ✅ | cap. 5 y §7.4: solo el índice |
| 12 | Seguridad: pilas, fusible, sin auriculares | lectura | ⚠️ | A1, A3, A5 |
| 13 | Horas, costo, temas | criterio propio | ✅ | precios sin relevar, como dice |

**Fallas provocadas en el modelo:** con un solo diodo el reposo cae a ~0 V y lo nota el `listoCuando` (≥ 0,03 V); 33 Ω mal (330) corre el colector a ~8,6 V y lo nota `s-etapa`. El 1000 µF al revés no lo nota ninguna medición (oficio).

## Hallazgos abiertos

**A1 (grave): con un diodo abierto las resistencias de 2,2 Ω y los BD queman.** Calculado con β 100: circula cerca de 1 A, unos 2 W en cada 2,2 Ω (son de 1/4 W) y más de 2 W en cada transistor sin disipador; un fusible de 0,5 A puede tardar en abrir. Los 47 Ω solo protegen el primer encendido, y en la caja un diodo se puede soltar. Texto en materiales: «Resistencias de 1/4 W: 6,8 kΩ, 1,2 kΩ, 220 Ω, 33 Ω, 10 kΩ» y aparte «Dos resistencias de 2,2 Ω y 1 W». En `s-caja`: «Soldá bien los diodos: si uno se suelta, por la salida pasa cerca de 1 A. Si algo calienta de golpe, sacá las pilas; después de cualquier golpe o arreglo, repetí la prueba con los 47 Ω.»

**A2 (grave): el recorte no empieza en 0,3 V.** `s-recorte`: «cuando la entrada supera unos 0,3 V, la relación cae». Simulado: a 0,3 V la ganancia es 6,11 contra 6,16; recién cae a 0,45 a 0,5 V (arriba hay 3,3 a 3,7 V de pico, /6,2 ≈ 0,4 a 0,42 V eficaces). Texto: «cuando la entrada pasa de unos 0,4 a 0,5 V eficaces, la relación cae».

**A3 (medio): no hay capacitor entre los rieles ni ayuda para oscilación o ruido.** El divisor de base cuelga de los +9 V: con pilas gastadas, la corriente del parlante hace variar la alimentación y eso entra a la base; en protoboard, los seguidores de salida pueden oscilar (oficio). Materiales: agregar «470 µF 16 V y 100 nF cerámico». En `s-salida`: «Poné 470 µF y 100 nF entre + y masa, pegados a los BD.» En `s-caja`, hoja de fallas: «Zumbido, silbido, golpeteo o transistores que calientan sin señal: probá pilas nuevas, cables más cortos y los capacitores de alimentación; el cable de audio, lejos del parlante.»

**A4 (medio): el rango no sale de la cuenta del texto.** `s-medir`: «entre 3,7 y 4,8 para β de 50 a 200». Con la fórmula dada salen 3,5 y 4,5; 3,7 y 4,8 salen de un modelo con los dos transistores conduciendo a la vez. Texto: «Total: 4,1 (con esta cuenta, de 3,5 a 4,5 para β de 50 a 200; en señales chicas puede dar algo más, porque conducen los dos transistores a la vez).»

**A5 (medio): no se avisa que la chapa de los BD es el colector.** La del BD139 está a +9 V y la del BD140 a masa (hoja: patas 2 y 4 colector en el encapsulado): si se tocan, o las toca un cable al pegar los diodos, cortocircuitan las pilas. En `s-diodos`: «La chapa metálica de atrás es el colector: que no se toquen entre sí ni con ningún cable; pegá los diodos del lado de plástico.»

**A6 (medio): el primer encendido de la salida va sin los 47 Ω.** `s-salida` alimenta por primera vez los BD sin protección; la resistencia aparece recién en `s-diodos`, y la nota de seguridad habla de «el primer encendido». Con los dos BD intercambiados o una pata mal puede haber un corto (oficio). En `s-salida`: «Poné las pilas con los 47 Ω de 2 W en serie con el positivo; si hay más de 3 V sobre ellos sin tono, sacá las pilas. Si no, quitalos y escuchá.»

**A7 (menor):** `listoCuando` dice «La corriente de reposo (sobre 2,2 Ω) está entre 0,03 y 0,2 V». Texto: «La tensión en reposo sobre una resistencia de 2,2 Ω está entre 0,03 y 0,2 V».

**A8 (menor):** `s-caja` pide «una llave en el positivo», que no está en materiales; y muchos celulares no tienen salida de 3,5 mm. Agregar «Llave de encendido» y en el cable «(o adaptador USB-C a 3,5 mm)».

**Sin comprobar:** circuito armado, oscilación y ruido reales, hojas del 1N4001 (usé un modelo de memoria), precios.

Estado del tema: OBSERVADO · 8 abiertos

## Respuesta del autor

Aplicados los 8. Cambio de diseño para que ningún diodo abierto, invertido o flojo queme: **22 Ω 5 W permanentes** tras el fusible (riel en reposo 8 V), 1000 µF y 100 nF en el riel, 47 Ω extra en los primeros encendidos. Modelo propio (Ebers-Moll, riel resuelto con los 22 Ω), no circuito armado.

- **A1:** con diodo abierto y solo los 22 Ω: 0,19 A, 0,8 W en los 22 Ω, 0,55 W en un BD, 0,4 V sobre 2,2 Ω. Además 2,2 Ω pasan a 1 W.
- **A2:** «0,4 a 0,5 V eficaces» (etapa sola, con los 22 Ω). Circuito completo: la ganancia cae desde unos 0,3 V; dicho en `s-medir`.
- **A3:** capacitores de alimentación desde `s-etapa` y renglón de oscilación y ruido en `s-caja`.
- **A4:** texto propuesto, con 3,4 a 4,4. **A5:** chapa = colector, diodos sobre plástico.
- **A6:** 47 Ω desde el primer encendido de la salida. Paso nuevo `s-probar-diodos`: tester con el diodo suelto; puesto, tensión por diodo (sano 0,7 y 0,7; abierto 1,6 a 2,2 y 0).
- **A7, A8:** aplicados.
- Reposo rehecho: etapa sola base 1,22, emisor 0,51, colector 5,28; completa 46 mA y 0,07 V sobre 2,2 Ω.

## Cierre de ronda 2 (2026-12-25, `git show 3ad0a97`)

Modelo propio nuevo: simulación en el tiempo (Ebers-Moll, diodos y capacitores, riel tras los 22 Ω), y aparte uno casi estático para ganancia y distorsión; β 50 a 200 en la salida, Vbe 0,58 a 0,70 V. No es el circuito armado. Esquema: pasa.

**Normal.** Reposo 43 mA, riel 8,05 V, 0,06 a 0,07 V en 2,2 Ω (0,03 a 0,11 según Vbe), 0,70 V por diodo. Etapa sola: riel 8,65, base 1,17 a 1,24, emisor 0,44 a 0,51, colector 5,3 a 5,8; recorta entre 0,4 y 0,5 V. Completo: ganancia 3,6 / 4,3 / 4,7 (β 50 / 100 / 200) con 0,1 V. **Sigue valiendo la pena:** unos 0,08 W al 3 % de distorsión y 0,17 a 0,2 W al 7 a 12 %; parlantito de taller, bajo pero audible, y el texto promete justo «una o dos décimas». Con 7,2 V distorsiona bastante antes.

**Fallas simples** (W; 22 Ω de 5 W, BD 1,25 W, 2,2 Ω de 1 W):

| Falla | Corriente | 22 Ω | Peor BD | Peor 2,2 Ω |
|---|---|---|---|---|
| Diodo abierto o al revés | 0,18 A | 0,75 | 0,56 | 0,22 |
| Diodo en corto | 0,02 a 0,09 A | 0,16 | 0,16 | 0,03 |
| BD139 colector-emisor en corto | 0,22 A | 1,0 | 0,79 | 0,25 |
| BD140 colector-emisor en corto | 0,29 A | 1,85 | 0,42 | 0,19 |
| Parlante en corto (con señal) | 0,18 A | 0,69 | 0,30 | 0,20 |
| 1000 µF de salida en corto | 0,24 A | 1,3 (0,46 en el parlante) | 0,34 | 0,13 |
| 2N3904 en corto o abierto; BD abierto o base-colector | ≤ 0,07 A | ≤ 0,10 | 0,24 | ≈ 0 |
| Riel o chapas en corto (cálculo) | 0,41 A | 3,7 | — | — |

Nada pasa su máximo; la 220 Ω llega como mucho a 0,21 W. Con riel en corto el fusible de 0,5 A no abre: protege la 22 Ω de 5 W, que queda muy caliente. Con 47 Ω: sano 1,6 V y 0,68 V por diodo; diodo abierto 2,9 V, 1,7 V en el abierto y ~0 en el otro.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| A1 (grave) | CERRADO | tabla de fallas |
| A2 (grave) | CERRADO | 0,4 a 0,5 V etapa sola; desde 0,3 V el circuito completo, dicho en `s-medir` |
| A3 a A6 | CERRADOS | capacitores del riel, cuenta 3,4 a 4,4, chapa, 47 Ω desde el primer encendido |
| A7, A8 | CERRADOS | texto y materiales |
| Coherencia texto, tabla y `listoCuando` | ✅ | mismos rangos: 0,03 a 0,2 V, 0,55 a 0,85 V, 20 %, 1 a 2 y 2,5 V sobre 47 Ω |

Hallazgos nuevos: ninguno. **Sigue sin comprobar:** armado real, oscilación, ruido, calentamiento dentro de la caja.

Estado del tema: APROBADO · 0 abiertos
