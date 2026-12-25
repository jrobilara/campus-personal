# FUENTES — Inteligencia artificial, letra a
- Escritor: ia-a · Fecha: 2026-12-24
- Números: Python 3.12.3 solo con la biblioteca estándar (no había numpy ni scikit-learn, y el sistema no permite entorno virtual: falta `ensurepip`). Los de los simuladores, corriendo una copia de su código con Node 24.22.3.

## aprender-de-datos
| # | Afirmación clave | Dónde está | Fuente | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Supervisado: ejemplos con respuesta; categoría = clasificación, número = regresión | Intuición; t-regla-aprendida, t-clasificar-o-regresar, e-parejas-familias | cornell-intro | Supervised Learning, label spaces | Página leída |
| 2 | La pérdida mide el error en el entrenamiento; 0 = perfecto | Intuición | cornell-intro | Loss Functions | Leída |
| 3 | Predictor constante como cota a superar; clase más común, o media con error cuadrático | Ojo; t-linea-de-base, q-base-mayoria, e-exactitud-contra-base | cornell-knn | Best constant predictor | Leída |
| 4 | Mínimos cuadrados; multicolinealidad | Formal, regresión múltiple | skl-lineal | Ordinary Least Squares | Leída |
| 5 | Coeficiente = dependencia condicional, sin lectura causal | Formal; t-coeficiente-causa | skl-coeficientes | conditional dependencies; causality | Leída |
| 6 | La logística clasifica; se ajusta por verosimilitud con descenso | Formal; t-logit, e-probabilidad-baja, q-logistica-rango | skl-lineal, cornell-logistica | Logistic Regression; MLE | Leídas; el despeje del logit es cuenta propia |
| 7 | Calibración; la logística suele calibrar bien si está bien especificada | Formal; t-calibrado | skl-calibracion | introducción | Leída |
| 8 | kNN vota entre los k más cercanos; depende de la distancia; k = n es el constante | Formal; q-knn-todos, p-knn-k | cornell-knn | k-NN classifier; Distance | Leída |
| 9 | Estandarizar; una variable de varianza grande puede dominar | Formal; t-escalar-knn, e-orden-knn, q-escala-estandar, p-baja-propia | skl-escalado | Standardization | Leída. La fuente lo dice del objetivo; lo de la distancia en kNN lo muestra el script |
| 10 | k-medias: pasos, mínimo local, grupos alargados | Formal; t-kmeans-arranque, e-kmeans-paso, q-sin-etiquetas | skl-clusters | 2.3.2 K-means | Leída |
| 11 | Sesgos histórico, de selección y de confirmación | Profundizar | google-sesgos | lista de tipos | Leída |

### Números
- Datos de clientes: **inventados**, generados por el código de la lección (semilla 7). La salida del bloque es la que dio. Logística entrenada con 3000 pasos de descenso: coeficiente de reclamos 0,847 (e^0,847 = 2,33), antigüedad −0,062, exactitud 0,7775.
- Descenso: con tasa 0,1 y 10 pasos w = 2,134; mínimo en w = 1,970; con tasa 1,3 y 10 pasos w = 7,545.
- Logística del simulador: f(4) = 0,982, derivada 0,018.

## Pedidos al director
- No pude abrir ISLR ni ESL: los PDF de `hastie.su.domains` dan 404 con las direcciones que probé y el de ISLR en `statlearning.com` supera el tope de la herramienta (10 MB). No bajé archivos por fuera. La fuente académica es el curso CS4780 de Cornell y los artículos de Quinlan y Breiman.
- Entraron `3656 Estadística Aplicada` en `aprender-de-datos` (`unlam-planes.md`: "Modelos de regresión").
