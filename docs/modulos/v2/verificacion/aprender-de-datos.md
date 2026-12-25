# Verificación F4: Aprender de datos: clasificar y predecir

- **Tema:** `ia/aprender-de-datos` (commit `67c72b5`)
- **Fecha:** 2026-12-24
- **Verificador:** ia-a (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 1 grave, 2 medios, 5 menores)
- **Ronda 2 (2026-12-25):** APROBADO

**Método.** Páginas originales bajadas con `curl` y pasadas a texto (sin resumen). Código del tema extraído del `.mdx` y corrido con Python 3.12.3: la salida coincide carácter por carácter con la publicada. Ejercicios, trivia y `ordenar` recalculados o probados a mano y con script. `SimFuncion` contrastado leyendo el componente (no se abrió en el navegador). Sin build.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Resultado | Cómo |
|---|---|---|---|---|
| 1 | Regla aprendida de ejemplos; clasificación y regresión; pérdida 0 = perfecto | cornell-intro | ✅ | pasaje leído |
| 2 | No supervisado y por refuerzo | cornell-intro | ❌ H2 | página entera leída: no los nombra |
| 3 | Predictor constante: clase común o media; k = n es ese predictor | cornell-knn | ✅ | pasaje leído |
| 4 | "Un modelo que no le gane a eso no aporta nada" | cornell-knn | ❌ H1 | la fuente dice que hay que superarlo, medido con su pérdida |
| 5 | Mínimos cuadrados; multicolinealidad | skl-lineal | ✅ | pasaje leído |
| 6 | Dependencia condicional; cautela causal | skl-coeficientes | ✅ | fragmento buscado |
| 7 | Logística clasifica; MLE; descenso | skl-lineal, cornell-logistica | ✅ | pasaje leído |
| 8 | Calibración | skl-calibracion | ✅ | pasaje leído |
| 9 | kNN, distancia | cornell-knn | ✅ | pasaje leído |
| 10 | Estandarizar | skl-escalado | ✅ | pasaje leído (habla de la función objetivo; lo de kNN lo muestra el script) |
| 11 | k-medias | skl-clusters | ✅ | pasaje leído |
| 12 | Sesgos histórico, selección, confirmación | google-sesgos | ✅ con M4 | fragmento buscado |

**Números.** 277/400 = 69 %. Logística por máxima verosimilitud sin penalización sobre los 600: peso de reclamos 0,847, e^0,847 = 2,33, acierto 0,7775 ✅. Descenso: 10 pasos con 0,1 → w = 2,134; con 1,3 → 7,545; mínimo 1,970 ✅. f(4) = 0,982, derivada 0,018 ✅. Ejercicios: 71,1 %; 12; orden único; emparejamiento único. Trivia: sin segunda respuesta defendible. No hay fuga en el código (media y desvío salen del entrenamiento).

## Hallazgos

### H1 (grave) · "no aporta nada" es falso, y el tema siguiente lo desmiente
En `evaluacion-y-sobreajuste` el umbral 2 acierta 97,70 %, por debajo del 99,81 % de no marcar nunca, y cuesta 1 673 500 contra 4 000 000 (200 × 20 000). Un ranking de bajas para llamar puede servir aunque su exactitud no le gane a la línea de base.
- **Actual:** "Un modelo que no le gane a eso no aporta nada. La **línea de base** (*baseline*) es el predictor tonto que hay que superar: la categoría más común, o el promedio si predecís un número"
- **Nuevo:** "Si tu modelo no le gana a eso en exactitud, todavía no demostraste que sirva: puede servir por otro lado (ordenar a quién llamar primero, por ejemplo), y eso se mide con otra métrica, como vas a ver en el tema siguiente. La **línea de base** (*baseline*) es el predictor tonto que hay que superar en la métrica que te importa: para la exactitud, la categoría más común; si predecís un número con error cuadrático, el promedio"

### H2 (medio) · "No supervisado" y "por refuerzo" sin fuente; `e-parejas-familias` cita una que no los trata
Fuente abierta, leída: Google for Developers, "What is Machine Learning?", https://developers.google.com/machine-learning/intro-to-ml/what-is-ml (secciones "Unsupervised learning" y "Reinforcement learning").
- **Actual:** frontmatter sin esa fuente; `fuente: cornell-intro` en `e-parejas-familias`.
- **Nuevo:** agregar la fuente `id: google-ml-intro` (`tipo: doc-oficial`); en `tema.mdx`, "…por ejemplo grupos de clientes parecidos<Cita f="google-ml-intro" loc="Unsupervised learning" />." y "…premios o castigos<Cita f="google-ml-intro" loc="Reinforcement learning" />."; en `e-parejas-familias`, `fuente: google-ml-intro`.

### H3 (medio) · `p-baja-propia`, seguido tal cual, no muestra el efecto
Con la semilla 7, agregando la variable al azar dentro del generador: sin escalar 0,635 → 0,655 y escalado 0,765 → 0,7975 (mejora). El gasto ya había arruinado la distancia sin escalar, así que la variable nueva no cambia nada visible.
- **Actual:** "Con los datos inventados de la lección, sumá una cuarta variable que sea puro azar entre 0 y 1 000 000. Medí kNN con y sin escalar y contá qué pasa en cada caso."
- **Nuevo:** "En el generador de la lección, dejá la línea que sortea el gasto pero sacalo de la lista de variables (quedan antigüedad y reclamos) y anotá kNN con y sin escalar. Después agregá a la lista `rng.uniform(0, 1000000)`, puro azar, y repetí. ¿Cuál de las dos versiones se rompe?"
- Comprobado: sin escalar 0,78 → 0,6525 (debajo de la línea de base, 0,6775); escalado 0,7975 → 0,7825.

### Menores
- **M1.** `cornell-intro`: `loc="Label spaces"` es la sección "Examples of Label Spaces".
- **M2.** Consigna del descenso: tras 10 pasos queda w = 2,13, no 1,97. Agregar en "Lo que tenés que notar": "con 10 pasos llegás a 2,13 y sigue bajando".
- **M3.** El 0,85 y el 0,7775 no salen del código mostrado. **Actual:** "(el generador está en el código de más abajo)". **Nuevo:** "(el generador está en el código de más abajo; el ajuste es por máxima verosimilitud, sin penalización, con un script aparte)".
- **M4.** google-sesgos define la confirmación como inconsciente. **Actual:** "ordenás los datos para que digan lo que ya creías." **Nuevo:** "sin darte cuenta, ordenás los datos para que digan lo que ya creías."
- **M5.** `p-knn-k` compara k sobre el conjunto de prueba. Sumar al enunciado: "Es para ver los extremos; para elegir k se usa validación (tema siguiente)."

## No comprobado
El simulador en pantalla y el build. La materia 3664 queda respaldada solo por nombre: `unlam-planes.md` dice que sus contenidos mínimos no se extrajeron.

**Estado al cerrar la ronda 1: OBSERVADO** (8 abiertos).

## Cierre de ronda 2
Revisado el diff `753bd2c..7859b52`. Código corrido de nuevo: salida idéntica.

| Hallazgo | Resultado | Cómo |
|---|---|---|
| H1 línea de base | ✅ | El tema 1 y el 2 dicen lo mismo: la base se compara en la métrica que importa; 1 673 500 contra 4 000 000 y 99,80 % rehechos |
| H2 fuente de no supervisado y refuerzo | ✅ | La página de Google (leída en la ronda 1) lo dice en las secciones citadas |
| H3 `p-baja-propia` | ✅ | Seguida al pie con semillas 1 a 10 y 101 a 110: con la variable de azar, sin escalar queda bajo la línea de base en 10 de 10; con dos variables la supera en 10 de 10; escalado la supera siempre |
| M1 a M5 | ✅ | diff leído |
| Nuevo: "semillas 1 a 30: en 28; escalado le ganó en las 30" | ✅ | reproducido |

**Estado del tema: APROBADO · 0 abiertos**
