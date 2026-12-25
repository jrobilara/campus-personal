# Verificación F4: Redes neuronales desde adentro

- **Tema:** `ia/redes-neuronales` (commit 31842b4)
- **Fecha:** 2026-12-24
- **Verificador:** ia-b (Sonnet 5.6, distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Goodfellow caps. 6 a 9 (web): pasajes buscados en el original. Rumelhart: p. 534 leída como imagen. Pasada hacia adelante, gradiente, paso de aprendizaje y diferencias finitas rehechos con script; bloque Python ejecutado; `redNueva`/`entrenar` del simulador corridos (1 a 6 neuronas, 10.000 épocas, y 200 semillas con 1 neurona). Glorot y Bengio 2010 bajado para proponer el reemplazo de H1.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | XOR no es separable; una capa oculta lo resuelve | gf-mlp | §6.1 | ✅ | leído; demostración por desigualdades revisada, correcta |
| 2 | No busca modelar el cerebro | gf-mlp | intro cap. 6 | ✅ | leído |
| 3 | Neurona; sin no linealidad todo es lineal | gf-mlp | §6.1 | ✅ | álgebra correcta |
| 4 | Sigmoide y ReLU "las usuales" | gf-mlp | §6.3 | ⚠️ | Ver H3 |
| 5 | Pesos XOR a mano dan 0,1,1,0 | cálculo | — | ✅ | 0,00005 / 0,99995 |
| 6 | Retropropagación calcula el gradiente; no es el descenso | gf-mlp §6.5; rumelhart | ecs. 4-6 | ✅ | leído; la recursión para capas ocultas es la ec. 7, Ver H4 |
| 7 | ∂L/∂w2 = 0,5; ∂L/∂w1 = 0,75; w1 = −0,075; w2 = 2,95; L 0,25 → 0,176 | cálculo | — | ✅ | diferencias finitas: 0,75 y 0,5 |
| 8 | Minilotes | gf-opt | §8.1.3 | ✅ | leído |
| 9 | Neuronas gemelas por pesos iguales | gf-opt | §8.4 | ⚠️ | Ver H2 |
| 10 | Saturación | gf-mlp | §6.3.2 | ✅ | leído |
| 11 | 0,25^10 ≈ 0,00000095 | cálculo | — | ✅ | 9,5e-7 |
| 12 | Gradientes que se apagan en diez sigmoides | gf-opt | §8.2.5 | ❌ | Ver H1 |
| 13 | Parada temprana, dropout | gf-reg | §7.8, §7.12 | ✅ | leído |
| 14 | Filtro compartido; 10⁶ contra 9 pesos | gf-conv | §9.2 | ✅ | leído y recalculado |
| 15 | Aproximación universal y lo que no promete | gf-mlp | §6.4.1 | ✅ | leído |
| 16 | SimAprendizaje `red`: consigna y números | código | — | ✅ | 100 ép.: 3/4 (ECM 0,249); 1100: 4/4; 1 neurona: nunca 4/4 |

**Ejercicios, `ordenar`, `emparejar` y trivia:** resueltos antes de mirar. e-salida 0,5 (0,73 correcto como error); e-gradiente 4 (errores 2, 1 y 16 correctos); `ordenar` sin intercambio vecino válido; `emparejar` único; trivia sin segunda respuesta defendible.

**Para casa:** `p-red-a-mano` anda (2-2-1 con tasa 2 aprende en 89 de 100 semillas del simulador). `p-simetria` muestra las gemelas; ver H6.

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos

**H1 (medio): la cita dice lo contrario.** §8.2.5 trata de productos repetidos de una misma matriz y cierra diciendo que las redes hacia adelante, que no la repiten, pueden evitar en gran medida el problema incluso siendo muy profundas. No respalda la frase sobre sigmoides encadenadas.
- Actual: `Es una de las causas de los **gradientes que se apagan** (*vanishing gradients*)<Cita f="gf-opt" loc="§8.2.5" />. Las ReLU ayudan.`
- Nuevo: `Es una de las causas de que en redes profundas el gradiente se achique camino a la entrada (**gradientes que se apagan**, *vanishing gradients*), junto con la saturación y la inicialización<Cita f="glorot-2010" loc="§3.1 y §4" />. Las ReLU ayudan.`
- Fuente nueva: `id: glorot-2010`, `tipo: articulo`, autor `"Xavier Glorot y Yoshua Bengio"`, título `"Understanding the difficulty of training deep feedforward neural networks"`, edición `"AISTATS 2010, PMLR 9"`, url `https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf`, `academica: true`. Leídos en el original: resumen y §4 (saturación de la capa oculta de arriba con sigmoide; gradientes retropropagados más chicos hacia la entrada).
- Alternativa sin fuente nueva: Goodfellow §8.7.5 (las conexiones que saltean capas mitigan el gradiente que se apaga en redes hacia adelante).

**H2 (menor): las gemelas necesitan pesos iguales de entrada y de salida.** Con los de entrada iguales y los de salida distintos, se separan (comprobado con el simulador).
- Actual: `dos neuronas de la misma capa con los mismos pesos reciben las mismas correcciones y siguen siendo gemelas.`
- Nuevo: `dos neuronas de la misma capa con los mismos pesos, de entrada y de salida, reciben las mismas correcciones y siguen siendo gemelas.`
- Tarjeta `t-pesos-iguales`, frente: `¿Qué pasa si dos neuronas de la misma capa arrancan con los mismos pesos de entrada y de salida?`

**H3 (menor): la sigmoide no es lo usual en capas ocultas.** §6.3.2 la desaconseja ahí.
- Actual: `Las usuales son la sigmoide $\sigma(z) = 1/(1+e^{-z})$ y la ReLU, $\max(0, z)$`
- Nuevo: `Dos conocidas son la sigmoide $\sigma(z) = 1/(1+e^{-z})$, hoy sobre todo en la salida, y la ReLU, $\max(0, z)$, la habitual en las capas ocultas`

**H4 (menor): ubicación.** Actual `loc="ecs. 4 a 6"`; nuevo `loc="ecs. 4 a 7"` (la 7 es el paso hacia atrás por las capas ocultas).

**H5 (menor): dedazo** en `p-red-a-mano`. Actual `Comparálo`; nuevo `Comparalo`.

**H6 (menor): `p-simetria` con valor 0** no aprende nada (XOR desde todo en cero tiene gradiente nulo), y la lección se confunde.
- Actual: `inicializá todos los pesos en el mismo valor y entrená.`
- Nuevo: `inicializá todos los pesos y sesgos en un mismo valor distinto de cero (por ejemplo, 0,5) y entrená.`

## Cierre de ronda 2 (2026-12-25, `git diff c7ebe4f..13aacde`)

Leídos en el original: Glorot y Bengio §3.1 y §4.3 (con las leyendas de las figuras 6 y 7) y Goodfellow §6.3.1.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | ABIERTO en parte (ver H7) | La cita a §8.2.5 se fue. §3.1 sostiene lo de la sigmoide (la última capa oculta se satura y frena a las de abajo) y §6.3.1 lo de ReLU (fácil de optimizar, derivadas grandes mientras está activa) |
| H2 | CERRADO (13aacde) | "de entrada y de salida" en el tema y en `t-pesos-iguales` |
| H3 | CERRADO (13aacde) | sigmoide "sobre todo en la salida", ReLU en las ocultas; coincide con §6.3 |
| H4 | CERRADO (13aacde) | "ecs. 4 a 7" |
| H5 | CERRADO (13aacde) | "Comparalo" |
| H6 | CERRADO (13aacde) | valor distinto de cero; con 0,5 las dos ocultas quedan iguales (ronda 1) |

Ningún ejercicio, trivia ni tarjeta dependía de lo quitado. YAML leído con un parser.

**H7 (medio, nuevo): §4.3 no midió "el gradiente" a secas.** Lo que llegaba más chico hacia la entrada es el gradiente **retropropagado** (la señal de error de cada capa), en redes con tangente hiperbólica; el mismo párrafo dice que el gradiente **de los pesos** era más o menos parejo entre capas. En este tema "gradiente" es el de los pesos, así que la frase afirma lo contrario de lo medido sobre ellos.
- Actual: `en redes profundas recién inicializadas de la forma habitual en ese momento, Glorot y Bengio midieron que el gradiente llegaba más chico cuanto más cerca de la entrada, una tendencia que se revertía rápido al entrenar<Cita f="glorot-2010" loc="§4.3" />.`
- Nuevo: `en redes profundas con tangente hiperbólica, inicializadas de la forma habitual en ese momento, Glorot y Bengio midieron que la señal de error que se retropropaga llegaba más chica cuanto más cerca de la entrada. El gradiente de los pesos, en cambio, arrancaba parejo entre capas, y la situación cambiaba rápido al entrenar<Cita f="glorot-2010" loc="§4.3" />.`

**Estado del tema: OBSERVADO** (1 abierto).

## Cierre final (2026-12-25, director)
El hallazgo abierto: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
