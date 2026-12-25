# Verificación F4: Electrónica de potencia

- **Tema:** `electronica/electronica-de-potencia`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 2)

**Método.** Abiertos en el original LM340/LM7805, TI SLVA477, SLVA057, SLVA372, SLPA009, SLAA602, AN-1149, MIT 6.334 cap. 5 y Fiore §14.2. Cuentas, práctica y simuladores recalculados. Cruce con `diodos-y-fuentes`, `transformadores-motores-generadores` y el área energía. Esquema, KaTeX, props, ids y enlaces internos: sin errores. Las respuestas estaban a la vista: no fue resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | 23,9 °C/W y 150 °C | LM7805 §6.4 | ⚠️ | la hoja lo dice; ver H1 |
| 2 | Rizado, pico, 20 a 40 %, C mínimo, ESR | SLVA477 | ✅ | pasaje leído; ver H2 |
| 3 | Conducción continua y discontinua, inductancia crítica | SLVA057 §2.1 a §2.3 | ✅ | pasaje leído |
| 4 | Elevador: D = 1 − V_in·η/V_out | SLVA372 ec. 1 | ✅ | pasaje leído |
| 5 | Pérdidas de conducción y de conmutación | SLPA009 §2 y §3 | ✅ | pasaje leído |
| 6 | Llave ideal no disipa (tarjeta `t-pot-llave`) | SLPA009 | ❌ | ver H4 |
| 7 | Puente H, tiempo muerto, tres formas de onda | SLAA602 | ✅ | pasaje leído |
| 8 | Lazos cortos y EMI | AN-1149 | ✅ | pasaje leído |
| 9 | Análisis por promedios | MIT 6.334 cap. 5 | ✅ | pasaje leído |
| 10 | 40 ns de transición | ejemplo | ✅ | el texto lo rotula como inventado |
| 11 | 7 W, 42 %, 0,29 A, 7,3 µF, 146 mA, 0,58, 48 % | cuenta propia | ✅ | recalculado |
| 12 | Simuladores (5,04 V; τ 20 y 200 µs; 1,27/0,42/0,25) | `src/simuladores/` | ✅ | recalculado |
| 13 | Práctica y trivia (33,3 %; 36,5 µH; 2 W; orden; parejas) | cuenta propia | ✅ | sin segunda opción defendible |
| 14 | Seguridad | — | ✅ | el bloque «Ojo» prohíbe armar o abrir 220 V y fuentes de pared; capacitores cargados avisados |
| 15 | Definición de THD | — | ⚠️ | sin cita; coincide con lo que sé de memoria, eso no la aprueba; ver H7 |

## Hallazgos abiertos

**H1 (medio): choca con `diodos-y-fuentes`.** `tema.mdx`, «Por qué el lineal calienta». Usa 23,9 °C/W como la resistencia térmica del TO-220; el tema publicado da 54 °C/W (§6.1, nota 3) para el mismo encapsulado sin disipador y dice «Sin disipador, contá con el número peor». Proponer: «El 7805 en TO-220 sin disipador tiene, según el texto de la hoja, 54 °C/W (su tabla térmica da 23,9 en otras condiciones de medición) y una juntura máxima de 150 °C: con 7 W el salto es de unos 380 °C con el primer número y 167 °C con el segundo. Con cualquiera de los dos, **sin disipador se protege cortando**.» y `loc="§6.1, nota 3, y §6.4"`. Quitar «pero el orden de magnitud no».

**H2 (medio): el ejemplo no cumple su propia meta.** Capacitor de salida: «Para 50 mV alcanza con unos 7 µF ideales; con ESR de 50 mΩ se suman 15 mV.» Son 65 mV. Proponer: «…con ESR de 50 mΩ se suman 15 mV y ya no alcanza: hay que bajar la ESR o subir C.»

**H3 (medio): «serrucho» es la forma equivocada.** Después del simulador PWM: «la salida del interruptor sigue siendo un serrucho entre 0 y 12 V». Es una onda rectangular; el serrucho es la corriente de la bobina. Proponer: «sigue siendo una onda rectangular que salta entre 0 y 12 V».

**H4 (medio): la fuente de la tarjeta no dice eso.** `practica.yaml`, `t-pot-llave`, `ti-slpa009`: la nota calcula pérdidas reales, no da el argumento de la llave ideal. Fiore §14.2 lo da tal cual. Proponer agregar a `fuentes` del tema a Fiore, *Semiconductor Devices*, §14.2, y ponerlo en la tarjeta.

**H5 (menor): definición de armónico.** «Cada senoide de más frecuencia que la fundamental es un **armónico**» → «Cada senoide cuya frecuencia es un múltiplo entero de la fundamental es un **armónico**».

**H6 (menor): consigna que el simulador no deja hacer.** RL: pide mirar «en 5 µs», pero el cursor va en unidades de τ con paso 0,1: con τ = 20 µs, 5 µs son 0,25 τ. Proponer «en los primeros 20 µs».

**H7 (menor): THD sin cita.** Agregar una fuente a la definición o marcarla como definición usada en el tema.

**H8 (menor, de mi conocimiento, sin fuente): elevador sin carga.** A lazo abierto y sin carga, la salida de un elevador sube sin control. Si el escritor lo respalda con una fuente, sumar: «Nunca hagas andar un elevador sin carga ni sin lazo de control: la tensión sube hasta romper algo».

**Estado del tema: OBSERVADO · 8 abiertos**


## Respuesta del autor

Aplicados H1 a H8. H2: se rehízo con capacitor y ESR juntos (C ≥ 10,3 µF; con 22 µF, unos 31 mV); `p-pot-buck` ahora fija la ESR. H7: cita a Fiore §6.3 y aclaración de cómo se calcula en el tema. H8: respaldado con TI SLYT490 (Caldwell y Amidon, 4Q 2012), introducción; el texto se limita a lo que esa nota dice (lazo que se abre por la carga). Además, el simulador de armónicos pasó de `SimFuncion` a `SimSenal` `espectro` (valores por defecto): en esta rama se ve «en construcción» hasta integrar `SimSenal` (0785f83).

## Cierre de ronda 2

Comprobado leyendo el tema y la práctica (no la respuesta del autor). Esquemas, KaTeX, props e ids pasados de nuevo por script, también contra el `props.ts` de `contenido-energia` (0785f83): sin errores. Sin builds.

| Hallazgo | Resultado |
|---|---|
| H1 térmica | cerrado: 54 y 23,9 °C/W, 378 y 167 °C; ya no choca con `diodos-y-fuentes` |
| H2 rizado | cerrado: 15 mV de ESR, C ≥ 10,3 µF, con 22 µF 16,6 + 14,6 = 31 mV como peor caso. `p-pot-buck` se resuelve con la ESR dada (C ≈ 2,8 µF) |
| H3 onda rectangular | cerrado |
| H4 fuente de la llave ideal | cerrado: Fiore §14.2, leído; está en `fuentes`, en el texto y en la tarjeta |
| H5 armónico | cerrado |
| H6 consigna RL | cerrado: 20 µs es 1 τ con 100 µH y 0,1 τ con 1 mH, el cursor llega |
| H7 THD | cerrado: Fiore §6.3 define la THD como los armónicos juntos frente a la señal |
| H8 elevador sin carga | cerrado: SLYT490 (Caldwell y Amidon, 4Q 2012), introducción, leída en la URL; dice lo que dice el texto |

`SimSenal` `espectro`: las props pasan el esquema de 0785f83; el control se llama «Armónicos hasta el», va de 1 a 49, y arranca en onda cuadrada con 9 (THD 48,34 %, como el texto). **En esta rama todavía se ve «en construcción»: la consigna recién se puede hacer al integrar `SimSenal`.**

A ciegas (respuestas quitadas por script; las había visto en la ronda 1): `e-pot-ciclo` 33,3 % y `e-pot-rizado` 36,5 µH; coinciden.

Se me pasó en la ronda 1: una opción de trivia sin comillas se cortaba en la coma. Ya está corregida (a3d2227).

**Estado del tema: APROBADO · 0 abiertos**
