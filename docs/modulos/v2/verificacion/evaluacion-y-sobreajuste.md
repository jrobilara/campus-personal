# Verificación F4: Evaluar un modelo: sobreajuste, métricas y trampas

- **Tema:** `ia/evaluacion-y-sobreajuste` (commit `ab933a4`)
- **Fecha:** 2026-12-24
- **Verificador:** ia-a (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 2 medios, 3 menores)
- **Ronda 2 (2026-12-25):** APROBADO

**Método.** Páginas originales bajadas con `curl` y pasadas a texto. Código de la fuga corrido (salida idéntica) y repetido con las semillas 1 a 10 y k = 5, 20 y 100. Matriz, métricas y tabla de umbrales rehechas (la tabla se reproduce con `random.Random(11)`, legítimas primero). `ordenar`: probé cada intercambio de pasos vecinos. Sobreajuste recalculado con una copia de `aprendizaje/calculo.ts`; `SimBayes` leído. Sin build ni navegador.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Resultado | Cómo |
|---|---|---|---|---|
| 1 | Memorizador; tres conjuntos; separar por tiempo | cornell-intro | ✅ | pasaje leído |
| 2 | Elegir mirando la prueba contamina; k-fold; estratificada; series temporales | skl-cv | ✅ | pasaje leído |
| 3 | Sesgo², varianza, ruido; remedios | cornell-sesgo | ✅ | pasaje leído |
| 4 | Ridge y lasso | skl-ridge | ✅ | pasaje leído |
| 5 | Precisión, exhaustividad, F1, balanceada, ROC, PR | skl-metricas | ✅ | pasaje leído |
| 6 | La precisión depende de la prevalencia | skl-metricas | ✅ con M1 | se deduce de la definición |
| 7 | Umbral según costo; no ajustarlo con el entrenamiento | skl-umbral | ✅ | pasaje leído |
| 8 | Fuga y cómo evitarla | skl-trampas | ✅ | pasaje leído |
| 9 | Deriva y monitoreo | google-monitoreo | ✅ | pasaje leído ("Monitor model age") |

**Números.** VP 150, FN 50, FP 998, VN 98 802: 98,95 %, 13,1 %, 75 %, F1 22,3 % ✅; FP/legítimas en umbral 2 = 2,25 % ✅. Las 4 filas de la tabla ✅; con falsa alarma a 3000 gana el umbral 3 (3 283 000). RMSE 0,421/0,585, 0,279/0,365, 0,009/3,464 ✅. VPP 15,3 / 64,7 / 95,7 % ✅. F1 = 20 %; 140 000 contra 305 000; recall 75 %; k-fold 5. Coincide con `bayes-falsos-positivos` y no contradice `regresion-y-causalidad`. La fuga del ejemplo es real (0,86 contra 0,5) y la versión sin fuga no la comete. `e-orden-evaluacion`: ningún intercambio vecino es válido. Trivia sin segunda respuesta defendible.

## Hallazgos

### H1 (medio) · `p-fuga-semillas` promete una diferencia de dispersión que no aparece
Semillas 1 a 10 (media, desvío): k = 5: con 0,684 (0,069), sin 0,474 (0,041); k = 20: con 0,828 (0,063), sin 0,528 (0,058); k = 100: con 0,928 (0,029), sin 0,484 (0,064). La dispersión cambia de signo según k; lo que se ve siempre es el nivel.
- **Actual:** "Anotá la exactitud con y sin fuga y explicá la diferencia de dispersión."
- **Nuevo:** "Anotá la exactitud con y sin fuga (promedio de las diez). Explicá por qué con fuga sube al usar más variables y sin fuga queda cerca de 0,5, y por qué con 50 casos de prueba una semilla sola puede dar 0,4 o 0,66."

### H2 (medio) · La tabla elige umbral sin decir sobre qué conjunto
Justo debajo se exige elegir con validación, y "Con estos costos gana el umbral 2" no dice que la tabla lo sea.
- **Actual:** "Puntajes **simulados** para 100 000 operaciones con 200 fraudes"
- **Nuevo:** "Puntajes **simulados** de un conjunto de validación de 100 000 operaciones con 200 fraudes"

### Menores
- **M1.** `skl-metricas` define la precisión pero no dice que baje con la prevalencia. En `q-prevalencia-baja` conviene `mit1805` (Reading 3, §7.1), ya usada en `bayes-falsos-positivos`.
- **M2.** `cornell-intro`: no existen las secciones "Train / Validation / Test" ni "temporal split". Usar "Train / Test splits" y "How to Split the Data?".
- **M3.** `q-kfold-entrenamientos`: agregar a la explicación "(el entrenamiento final, con todo, es aparte)".

## No comprobado
Los simuladores en pantalla y el build.

**Estado al cerrar la ronda 1: OBSERVADO** (5 abiertos).

## Cierre de ronda 2
Revisado el diff `753bd2c..7859b52`. Código corrido de nuevo: salida idéntica.

| Hallazgo | Resultado | Cómo |
|---|---|---|
| H1 `p-fuga-semillas` | ✅ | Seguida con semillas 1 a 10, 101 a 110 y 201 a 210. Con fuga, k = 5/20/100: 0,684/0,828/0,928; 0,686/0,768/0,890; 0,708/0,788/0,908. Sin fuga: entre 0,47 y 0,54. Las semillas sueltas van de 0,34 a 0,66 sin fuga |
| H2 conjunto de la tabla | ✅ | dice validación |
| M1 `mit1805` §7.1 | ✅ | PDF leído: con tasas de error fijas y tasa base baja, la mayoría de los positivos son falsos. La monotonía sale de la fórmula que muestra |
| M2, M3 | ✅ | diff leído |
| Coherencia de la línea de base con el tema 1 | ✅ | mismo criterio |

**Estado del tema: APROBADO · 0 abiertos**
