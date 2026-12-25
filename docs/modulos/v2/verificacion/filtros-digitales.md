# Verificación F4: Filtros y procesamiento digital

- **Tema:** `senales-control/filtros-digitales`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (primera ronda)

**Método.** Copias originales en `~/.cache/campus-borradores/fuentes-senales/`: Smith cap. 3, 7, 12, 15, 16, 19 y 33 (PDF); HX711; SciPy `medfilt` y `firwin`; Arnold. Además, en vivo, dspguide ch12/4 y ch19/4. Los dos programas extraídos del MDX y corridos (salidas idénticas a las publicadas). Respuestas en frecuencia y práctica recalculadas; el problema de ventanas, ejecutado. KaTeX 35/35. Los números de la consigna contrastados con `SimSenal` terminado (`contenido-energia`, a65a35f/384c4ba): 1,000 en n=4; 0,672, 0,893 y 0,956 en n=4, 9 y 13.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 10 u 80 muestras por segundo | hx711 | características y pin RATE | ✅ | ver H3 |
| 2 | 50 lecturas = 5 s; 20 = 2 s; retardo 2,45 s | cuenta | caso, Formal | ✅ | corrección pedida, presente |
| 3 | Recurrencia, d = −1/ln a, 6,63, parecido al RC, inestable con a>1 | smith-dsp | cap. 19 | ✅ | pasaje leído |
| 4 | Menor ruido a igual flanco, √M, mal separador | smith-dsp | cap. 15 | ✅ | pasaje leído |
| 5 | Sinc recortada, Blackman | smith-dsp | cap. 16 | ✅ | pasaje leído |
| 6 | Fase lineal y retardo (M−1)/2; IIR sin fase lineal | scipy-firwin | descripción | ⚠️ | Ver H2 |
| 7 | FFT en log₂N etapas; N² contra N·log N | smith-dsp | cap. 12 | ✅ | correcto; ver H3 |
| 8 | Alias no se deshace; polos dentro del círculo | smith-dsp | cap. 3 y 33 | ✅ | pasaje leído |
| 9 | Redondeo en enteros; 993 y 1000 | smith-dsp, ejecución | cap. 19 | ✅ | |
| 10 | Patriot: 100 h, 24 bits, 0,34 s, 28 muertos | arnold-patriot | página | ✅ | ver H3 |
| 11 | 25 %, 34 %, 14 %, muestra 13, 530 y 500 | cuenta | tema | ✅ | script |
| 12 | Reiniciar el promedio si salta | sin fuente | «Cómo elegir» | ✅ | razonable y ya rotulado como idea de diseño |
| 13 | Ejercicios (50 ms; 27,1; 21; falso; orden; parejas), tarjetas y 6 trivias | cuenta | `practica.yaml` | ✅ | orden y parejas únicos |
| 14 | Problema de ventanas | ejecución | `p-ventanas` | ❌ | Ver H1 |

**Estado del tema: OBSERVADO** (3 abiertos: 2 medios, 1 menor con varios puntos).

## Hallazgos abiertos

**H1 (medio): el problema lleva a concluir que la ventana empeora.** `practica.yaml`, `p-ventanas`. Con 40 coeficientes la transición ocupa cerca de 100 Hz y el «peor entre 80 y 500 Hz» del programa cae dentro de ella: da −19,5 dB con Blackman, −26,8 con Hamming y −24,2 **sin ventana**. Midiendo desde 150 Hz: −76,7, −68,0 y −37,6 dB.
Texto propuesto: «Modificá el programa del pasabajos para usar la ventana de Hamming y 40 coeficientes (M = 39). Como el filtro corto tiene una transición mucho más ancha, medí el peor rechazo entre 150 y 500 Hz (no desde 80) en los dos programas, y aparte anotá cuánto deja pasar a 80 Hz.»

**H2 (medio): la cita de SciPy no respalda el retardo ni lo del IIR.** `tema.mdx`, «Retardo y fase lineal» (y la `fuente` de `e-retardo-fir`, `t-fase-lineal`). La página de `firwin` dice que el filtro tiene fase lineal y que más coeficientes dan más retardo; no dice (M−1)/2, ni que la simetría sea la condición, ni nada de los IIR. Smith sí: cap. 19, «Phase Response» (https://www.dspguide.com/ch19/4.htm) para simetría, fase lineal y fase no lineal de los recursivos; cap. 16 para el corrimiento de M/2.
Texto propuesto: reemplazar `<Cita f="scipy-firwin" />` de ese párrafo por `<Cita f="smith-dsp" loc="cap. 19, Phase Response" />`, sumar «"Phase Response"» a la `ubicacion` de `smith-dsp` y usar `fuente: smith-dsp` en esos dos ítems.

**H3 (menor): redacción y precisión.**
- Caso: «el HX711 entrega 10 lecturas por segundo» → «el HX711, configurado en 10 por segundo (también puede dar 80), entrega…».
- «N²… N log₂ N»: agregar `<Cita f="smith-dsp" loc="cap. 12, Speed and Precision Comparisons" />` (leído en vivo, dice eso).
- «cuando la diferencia es menor que 8, la división entera da 0» → «cuando la diferencia es positiva y menor que 8…» (en Python `-7 // 8` da −1).
- Mediana: «toma las últimas M lecturas» es la versión causal; `medfilt` usa una ventana centrada. → «toma M lecturas seguidas (acá, las últimas M)…».
- Patriot: el 1/10 se recortó una vez; lo que creció con las horas fue su efecto. «Los errores chicos repetidos pueden costar caro» → «Un error chico multiplicado por un número enorme puede costar caro»; «El desfase acumulado» → «El desfase»; `t-patriot` → frente «En el caso del Patriot, ¿qué error creció con las horas de encendido?».
- «flanco» no está explicado: en su primera aparición, «un flanco igual de abrupto (igual de rápido para subir ante un escalón)».
- `q-promedio-movil-fuerte`: «sin perder flanco» → «con el flanco más abrupto» (sí pierde flanco).

**Sin comprobar:** el esquema y el build; la figura 33-2 como imagen; los simuladores en pantalla.

## Respuesta del autor (2026-12-25)

- H1: aplicado con el enunciado propuesto. Con M = 39 repetí las cuentas: desde 150 Hz, −76,7 (Blackman), −68,0 (Hamming) y −37,6 dB (sin ventana).
- H2: aplicado. Cita a Smith cap. 19, «Phase Response» (https://www.dspguide.com/ch19/4.htm, abierta); `e-retardo-fir` y `t-fase-lineal` pasan a `smith-dsp`.
- H3: aplicados todos los puntos; «Speed and Precision Comparisons» abierta (ch12/4).

## Cierre de ronda 2 (2026-12-25)

Comprobado sobre el tema (8ee3f97), no sobre la respuesta.
- H1: cerrado en lo sustancial. Con M = 39, de 150 a 500 Hz: −76,7 (Blackman), −68,0 (Hamming) y −37,6 dB (sin ventana); a 80 Hz, −19,5, −26,8 y −24,2. Queda la redacción de abajo.
- H2: cerrado. Smith cap. 19, «Phase Response»: simetría → fase lineal, con pendiente según el corrimiento, y el filtro de un polo es de fase no lineal. El (M−1)/2 es ese centro de simetría.
- H3: cerrado en todos los puntos.
Vuelto a correr: los dos programas (salidas iguales a las publicadas), KaTeX 36/36, fuentes declaradas y usadas.

**H4 (menor): «en los dos programas» no se entiende** (la frase era mía). El tema tiene dos programas y el otro es el de enteros. `practica.yaml`, `p-ventanas`.
Actual: «…medí el peor rechazo entre 150 y 500 Hz (no desde 80) en los dos programas, y aparte anotá cuánto deja pasar a 80 Hz.»
Nuevo: «…medí el peor rechazo entre 150 y 500 Hz (no desde 80) en los tres casos (sin ventana, Blackman y Hamming), todos con M = 39, y aparte anotá cuánto deja pasar cada uno a 80 Hz.»

**Estado del tema: OBSERVADO** (1 abierto, menor).

## Cierre final (2026-12-25, director)
H4, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
