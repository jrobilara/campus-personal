# FUENTES — Inteligencia artificial, letra a
- Escritor: ia-a · Fecha: 2026-12-24
- Números: Python 3.12.3 solo con la biblioteca estándar (no había numpy ni scikit-learn, y el sistema no permite entorno virtual: falta `ensurepip`). Los de los simuladores, corriendo una copia de su código con Node 24.22.3.

## aprender-de-datos
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Supervisado: ejemplos con respuesta; categoría = clasificación, número = regresión | Intuición; t-regla-aprendida, t-clasificar-o-regresar, e-parejas-familias | cornell-intro | Supervised Learning, label spaces | Página leída |
| 2 | La pérdida mide el error en el entrenamiento; 0 = perfecto | Intuición | cornell-intro | Loss Functions | Leída |
| 3 | Predictor constante como cota a superar en la métrica que importa; clase más común, o media con error cuadrático | Ojo; t-linea-de-base, q-base-mayoria, e-exactitud-contra-base | cornell-knn | Best constant predictor | Leída |
| 4 | Mínimos cuadrados; multicolinealidad | Formal, regresión múltiple | skl-lineal | Ordinary Least Squares | Leída |
| 5 | Coeficiente = dependencia condicional, sin lectura causal | Formal; t-coeficiente-causa | skl-coeficientes | conditional dependencies; causality | Leída |
| 6 | La logística clasifica; se ajusta por verosimilitud con descenso | Formal; t-logit, e-probabilidad-baja, q-logistica-rango | skl-lineal, cornell-logistica | Logistic Regression; MLE | Leídas; el despeje del logit es cuenta propia |
| 7 | Calibración; la logística suele calibrar bien si está bien especificada | Formal; t-calibrado | skl-calibracion | introducción | Leída |
| 8 | kNN vota entre los k más cercanos; depende de la distancia; k = n es el constante | Formal; q-knn-todos, p-knn-k | cornell-knn | k-NN classifier; Distance | Leída |
| 9 | Estandarizar; una variable de varianza grande puede dominar | Formal; t-escalar-knn, e-orden-knn, q-escala-estandar, p-baja-propia | skl-escalado | Standardization | Leída. La fuente lo dice del objetivo; lo de la distancia en kNN lo muestra el script |
| 10 | k-medias: pasos, mínimo local, grupos alargados | Formal; t-kmeans-arranque, e-kmeans-paso, q-sin-etiquetas | skl-clusters | 2.3.2 K-means | Leída |
| 11 | Sesgos histórico, de selección y de confirmación | Profundizar | google-sesgos | lista de tipos | Leída |
| 12 | No supervisado y por refuerzo | Intuición; e-parejas-familias | google-ml-intro | Unsupervised / Reinforcement learning | Leída (WebFetch) |

### Números
- Ronda 1: con las semillas 1 a 30 del generador, kNN sin escalar quedó bajo la línea de base en 28 y escalado la superó en 30. `p-baja-propia`: semillas 1 a 10, con la variable al azar sin escalar queda bajo la línea de base en las 10; con dos variables la supera en las 10.
- Datos de clientes: **inventados**, generados por el código de la lección (semilla 7). La salida del bloque es la que dio. Logística entrenada con 3000 pasos de descenso: coeficiente de reclamos 0,847 (e^0,847 = 2,33), antigüedad −0,062, exactitud 0,7775.
- Descenso: con tasa 0,1 y 10 pasos w = 2,134; mínimo en w = 1,970; con tasa 1,3 y 10 pasos w = 7,545.
- Logística del simulador: f(4) = 0,982, derivada 0,018.

## evaluacion-y-sobreajuste
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Un memorizador tiene error 0 y falla en datos nuevos | Intuición | cornell-intro | ejemplo del memorizador | Leída |
| 2 | Entrenamiento / validación / prueba; separar por tiempo | Formal; t-tres-conjuntos, t-temporal | cornell-intro | splits | Leída |
| 3 | Elegir mirando la prueba la contamina; k-fold; estratificada; series temporales | Formal; e-orden-evaluacion, q-kfold-entrenamientos | skl-cv | 3.1 | Leída |
| 4 | Sesgo² + varianza + ruido; remedios | Formal; t-sobreajuste-sintoma, q-varianza-remedio | cornell-sesgo | decomposition, regimes | Leída |
| 5 | Ridge achica con alfa; lasso deja ceros | Formal; t-ridge-alfa | skl-ridge | 1.1.2 y 1.1.3 | Leídas |
| 6 | Precisión, exhaustividad, F1, balanceada, ROC, PR | Formal; t-precision-vs-recall, t-recall, e-precision-fraude, q-metrica-recall, q-roc-ejes | skl-metricas | secciones de cada métrica | Leídas |
| 7 | La precisión cae con la prevalencia | Formal; q-prevalencia-baja | mit1805 | Reading 3, §7.1 | Leí las pp. 9-11 del PDF |
| 8 | Umbral según costo; no ajustarlo con entrenamiento | Formal; e-umbral-costo, p-costo-umbral | skl-umbral | introducción y cross-validation | Leída |
| 9 | Fuga: definición, separar primero | Formal; t-fuga-escalado, e-escalar-antes, p-fuga-semillas, e-parejas-trampas | skl-trampas | Data leakage | Leída |
| 10 | Deriva: la calidad cae si los datos cambian; qué vigilar | Profundizar; t-drift | google-monitoreo | página de monitoreo | Leída |

### Números
- Fraude (100 000 operaciones, 200 fraudes, VP 150, FP 998): inventados. 98,95 %, 13,1 %, 75 %, F1 22,3 %.
- Tabla de umbrales: `random.Random(11)`, legítimas N(0,1), fraude N(2,5;1); costos 20 000 y 300 inventados.
- Fuga: el bloque de la lección, semilla 3, dio 0,86 y 0,5. Promedios con las semillas 1 a 10, k = 5/20/100: con fuga 0,684/0,828/0,928; sin fuga 0,474/0,528/0,484 (con 11 a 20 y 21 a 30 se repite el patrón).
- Sobreajuste (semilla 42, ruido 0,25): grado 1 0,421/0,585; 3 0,279/0,365; 9 0,117/0,996; 10 0,009/3,464.
- SimBayes, población 10 000: VPP 15,3 / 64,7 / 95,7 %.
- No cité Kaufman y otros (2012): no abrí el artículo.

## arboles-y-ensambles
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Gini y entropía; XOR y criterio voraz | Formal; t-nodo-puro, q-gini-mitad | cornell-arboles | impurity, XOR | Leída |
| 2 | Ganancia; ID3 elige la mayor; no garantiza el mejor árbol | Formal; t-ganancia, t-voraz, e-gini-ganancia, p-quinlan-mano | quinlan | pp. 88-91 | Leí las páginas del PDF |
| 4 | Inestabilidad, NP-completo, profundidad y poda por costo-complejidad | Ojo y Formal; t-inestable | skl-arbol | 1.10 | Leída |
| 5 | Bootstrap con reposición; out-of-bag | Formal; t-bootstrap, q-oob | cornell-bagging | Bagging, OOB | Leída |
| 6 | Varianza de un promedio de predictores correlacionados | Formal | louppe | §4.2.3, ec. 4.28, p. 66 | Leí la derivación |
| 6b | Variables al azar; cota por fuerza y correlación; converge al sumar árboles | Formal; t-azar-variables, q-promedio-correlacion, e-mas-arboles | breiman | §1.1, Teoremas 1.2 y 2.3, §3 | Leí pp. 1-7 |
| 7 | Cadena de árboles, paso chico, baja el sesgo | Formal; t-boosting, e-boosting-paso, e-orden-boosting, q-boosting-blanco | cornell-boosting | Gradient boosted trees | Leída. Bagging contra varianza: cornell-bagging |
| 7b | El paso chico controla el sobreajuste; early stopping | Formal | skl-ensambles | 1.11.1, shrinkage y early stopping | Leída (WebFetch) |
| 8 | Importancia por impureza sesgada; permutación y sus límites | Formal; t-permutacion, e-bosque-explica | skl-permutacion | 5.2 | Leída |

### Números
- Simulador (copia del código): entropía 0,940; ganancias 0,247 / 0,029 / 0,152 / 0,048; aciertos 9, 10, 14, 14.
- "5 de 14": invertí la etiqueta de cada día por vez y recalculé la primera pregunta por entropía (cambia en los días 3, 6, 7, 12 y 13; con Gini cambia en 8).
- Solicitudes de crédito y experimento de fronteras: inventados.
- El experimento está entero en el tema, con sus dos salidas: la corrida única (semilla 5) y las 120 repeticiones (semillas 1 a 20, 100/300/1000 casos; 118 veces el bosque supera al árbol sin límite).
- `p-experimento-ruido` (1000 casos, semillas 1 a 8, ruido 0/0,1/0,3): la logística gana en la recta 8, 6 y 7; XOR: bosque 5 (3 empates), 7 y 5; árbol 4: 0, 1 y 3. El árbol 4 supera en promedio al bosque solo en la recta con ruido 0,3 (0,653 contra 0,630).
- Para que corra en 1 o 2 minutos: bosque de 50 árboles, logística de 500 pasos (contra 2000, el acierto cambia como mucho 0,011) y la búsqueda del corte en una pasada sobre los datos ordenados. Medido en un Ryzen 5 3450U con la máquina ocupada: 1 min 32 s el archivo completo; 26 a 52 s cada corrida de la práctica.

## Pedidos al director
- No pude abrir ISLR ni ESL: los PDF de `hastie.su.domains` dan 404 con las direcciones que probé y el de ISLR en `statlearning.com` supera el tope de la herramienta (10 MB). No bajé archivos por fuera. La fuente académica es el curso CS4780 de Cornell y los artículos de Quinlan y Breiman.
- Entraron `3656 Estadística Aplicada` en `aprender-de-datos` (`unlam-planes.md`: "Modelos de regresión").
