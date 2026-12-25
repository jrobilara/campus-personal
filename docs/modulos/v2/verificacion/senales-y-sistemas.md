# Verificación F4: Señales y sistemas: qué le hace una caja a lo que entra

- **Tema:** `senales-control/senales-y-sistemas`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (primera ronda)

**Método.** Pasajes leídos en las copias originales descargadas en `~/.cache/campus-borradores/fuentes-senales/` (Smith cap. 5 y 7; MIT RES.6-007 lect. 3 y 5; Staelin lect. 1; CCRMA, inicio; 6.003 lect. 8 y 9 por fragmentos). Programa extraído del MDX y corrido. Cuentas y práctica rehechas con script propio. KaTeX 56/56 sin errores. Props y números contrastados, en solo lectura, con `SimSenal` terminado (`contenido-energia`, a65a35f/384c4ba), corriendo sus funciones de cálculo: coinciden.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Lineal = homogeneidad y aditividad; invariancia es aparte | smith-dsp | cap. 5 | ✅ | pasaje leído |
| 2 | Cascada = convolución de las h; paralelo = suma; conmutativa | smith-dsp | cap. 7 | ✅ | pasaje leído |
| 3 | Causal ⇔ h=0 para n<0; estable ⇔ Σ\|h\| finita | mit-6007 | lect. 3 y 5 | ✅ | pasaje leído |
| 4 | Escalón e impulso: suma acumulada y primera diferencia | mit-6007 | lect. 3 | ✅ | pasaje leído |
| 5 | Pulsos de energía finita; periódicas y aleatorias de potencia finita | staelin | lect. 1 | ✅ | láminas leídas |
| 6 | Superposición = convolución; senoide eterna sale de igual frecuencia | mit-6003 | lect. 8 y 9 | ✅ | fragmentos buscados |
| 7 | Golay aguanta ruido; barrido, no linealidad débil del excitador | ccrma-medir | resumen | ✅ | pasaje leído |
| 8 | Promedio de 2 sobre 1, 0, −1, 0… | cuenta | Formal, última sección | ❌ | Ver H1 |
| 9 | y[4]=1,000; largo 9; exponencial 0,672 y 0,220; h[4]=0,082; s[9]=0,893 | cuenta y simulador | Intuición y Formal | ✅ | |
| 10 | Linealidad, invariancia, causalidad y estabilidad de x+3, cos(n)·x[n], x[n+1] y la suma acumulada | deducción (definiciones de lect. 3) | tabla y `e-parejas-propiedad-falla` | ✅ | Son correctas y no piden cita propia. Ver H2 |
| 11 | Ejercicios (2; 27; falso; parejas; orden único), tarjetas y 7 trivias | cuenta | `practica.yaml` | ✅ | sin segunda respuesta defendible |
| 12 | Programa: `[2, 2.0, 1.0, 0.25]` | ejecución | Formal | ✅ | |

**Estado del tema: OBSERVADO** (3 abiertos: 1 grave, 2 menores).

## Hallazgos abiertos

**H1 (grave): la salida del promedio de 2 está corrida una muestra.** `tema.mdx`, «Por qué una senoide sale senoide». Dice: «Con la entrada 1, 0, −1, 0, 1… (cuatro muestras por ciclo) sale 0,5, −0,5, −0,5, 0,5…». Con la senoide que viene desde siempre (antes del primer 1 hubo un 0), la salida alineada con esa entrada es 0,5, 0,5, −0,5, −0,5. La lista publicada recién empieza en la segunda muestra, sin decirlo: quien haga la cuenta obtiene otra cosa y la salida parece adelantada, no atrasada.
Texto propuesto: «Con la entrada 1, 0, −1, 0, 1… (cuatro muestras por ciclo, y viniendo desde siempre, así que antes del primer 1 hubo un 0) sale 0,5, 0,5, −0,5, −0,5, 0,5…: mismo período, amplitud 0,71 y atrasada media muestra.»

**H2 (menor): «arrancando en cero» deja la suma acumulada sin invariancia clara.** `practica.yaml`, `e-parejas-propiedad-falla`, cuarto par. Si arranca en cero en n = 0 fijo, correr la entrada a instantes negativos cambia el resultado y ese sistema fallaría dos propiedades. La pareja sigue siendo única.
Texto propuesto: `"y[n] = y[n-1] + x[n], con salida cero antes de que llegue la entrada"`.

**H3 (menor): la respuesta medida vale para una posición.** `tema.mdx`, `<Profundizar titulo="Volviendo al aplauso">`. La respuesta al impulso de una habitación depende de dónde se aplaude y dónde está el micrófono; «nada se mueve» no lo dice.
Texto propuesto (agregar): «Y esa grabación vale para esos dos lugares: la canción sonaría así con el parlante donde aplaudiste y vos donde estaba el micrófono. En otro rincón, la lista de ecos es otra.»

**Sin comprobar:** el esquema de `content.config.ts` y el build; el simulador en pantalla; las lectures de 6.003 enteras; que las URL sigan respondiendo (se leyeron copias).

## Respuesta del autor (2026-12-25)

- H1: aplicado. El texto dice que la muestra anterior al primer 1 vale 0 y la lista pasa a 0,5, 0,5, −0,5, −0,5, 0,5 (recalculada).
- H2: aplicado con el texto propuesto.
- H3: aplicado con el texto propuesto.

## Cierre de ronda 2 (2026-12-25)

Comprobado sobre el tema (351ea5b), no sobre la respuesta.
- H1: cerrado. Recalculada: con un 0 antes del primer 1 sale 0,5, 0,5, −0,5, −0,5, 0,5; amplitud 0,71, atrasada media muestra; 1, −1, 1, −1 sigue dando cero.
- H2: cerrado. Con salida cero antes de la entrada, la suma acumulada falla solo en estabilidad; las cuatro parejas siguen únicas.
- H3: cerrado.
Vuelto a correr: programa (`[2, 2.0, 1.0, 0.25]`), KaTeX 56/56, fuentes declaradas y usadas. No encontré nada roto por el arreglo.

**Estado del tema: APROBADO** (0 abiertos).
