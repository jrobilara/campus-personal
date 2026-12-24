# Plan · Inteligencia artificial (6 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** El que tiene que decidir si un modelo sirve, no el que repite titulares. Cada tema muestra al menos una cuenta hecha a mano y una forma concreta de fallar. Los datos de productos y modelos comerciales envejecen: van con fecha o no van.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `aprender-de-datos` | Aprender de datos: clasificar y predecir | 3670, 3664 |
| 2 | `evaluacion-y-sobreajuste` | Evaluar un modelo: sobreajuste, métricas y trampas | 3670 |
| 3 | `arboles-y-ensambles` | Árboles de decisión y ensambles | 3670 |
| 4 | `busqueda-y-geneticos` | Búsqueda, heurísticas y algoritmos genéticos | 3664 |
| 5 | `redes-neuronales` | Redes neuronales desde adentro | 3664 |
| 6 | `modelos-de-lenguaje` | Modelos de lenguaje: tokens, atención y temperatura | 3668 |

`*` = programa sin leer: va solo por nombre.

## 1. Aprender de datos: clasificar y predecir

`ia/aprender-de-datos` · orden 1 · nivel `intermedio`

- **Caso real:** Te piden avisar qué clientes se van a dar de baja. Hay tres años de historia y ninguna regla escrita. Quizás los datos la tengan.
- **No puede faltar:** regla escrita contra regla aprendida; supervisado, no supervisado y por refuerzo; variables, etiqueta y ejemplo; regresión lineal múltiple en un párrafo; regresión logística: logit, probabilidad y umbral; vecinos más cercanos; k-medias; escalado; función de pérdida; línea de base que hay que superar; sesgos de los datos.
- **Errores típicos:** interpretar coeficientes como causas; aplicar kNN sin escalar; creer que la salida de cualquier clasificador es una probabilidad calibrada; saltarse la línea de base.
- **Materias:** 3670 Ciencia de Datos; 3664 Inteligencia Artificial.
- **Candidatas:** 3656 Estadística Aplicada. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `analisis-datos/regresion-y-causalidad`, `matematica-fisica/derivadas-y-gradiente`.
- **Simulador:** SimFuncion `descenso` con `error-cuadratico` ; SimFuncion `tangente` con `logistica`.
- **Fuentes candidatas:**
  - James, Witten, Hastie y Tibshirani, *An Introduction to Statistical Learning* (libre), cap. 2 a 4 y 12
  - MIT OCW 6.036 *Introduction to Machine Learning*
  - scikit-learn, guía del usuario

## 2. Evaluar un modelo: sobreajuste, métricas y trampas

`ia/evaluacion-y-sobreajuste` · orden 2 · nivel `intermedio`

- **Caso real:** El modelo de fraude acierta el 99,8 %. Aplausos. Después alguien nota que solo 2 de cada 1000 operaciones son fraude y que el modelo contesta siempre "no".
- **No puede faltar:** entrenamiento, validación y prueba; sobreajuste y subajuste; sesgo y varianza; validación cruzada; matriz de confusión, precisión, exhaustividad (recall), F1; curva ROC y precisión-exhaustividad; umbral según costo; fuga de datos (data leakage); datos en el tiempo: no mezclar futuro con pasado; regularización; el modelo que envejece (drift).
- **Errores típicos:** elegir hiperparámetros mirando el conjunto de prueba; escalar antes de separar; usar exactitud con clases desbalanceadas; confundir la precisión con la exactitud.
- **Materias:** 3670 Ciencia de Datos.
- **Prerrequisitos:** `ia/aprender-de-datos`, `probabilidad-estadistica/bayes-falsos-positivos`.
- **Simulador:** SimAprendizaje `sobreajuste` ; SimBayes (precisión según prevalencia).
- **Fuentes candidatas:**
  - James y otros, cap. 5 y 6
  - Hastie, Tibshirani y Friedman, *The Elements of Statistical Learning* (libre), cap. 7
  - Kaufman y otros, "Leakage in Data Mining", ACM TKDD 2012, DOI 10.1145/2382577.2382579
  - scikit-learn, "Common pitfalls"

## 3. Árboles de decisión y ensambles

`ia/arboles-y-ensambles` · orden 3 · nivel `intermedio`

- **Caso real:** El banco tiene que explicar por qué rechazó un crédito. Un árbol lo dice en tres preguntas. Un bosque de 500 árboles acierta más y ya no lo dice tan fácil.
- **No puede faltar:** partir por preguntas; impureza de Gini y entropía con una cuenta completa; ganancia; profundidad y poda; inestabilidad; bagging, bosque aleatorio y por qué promediar baja la varianza; boosting como corrección en cadena; importancia de variables y sus engaños; explicar una decisión.
- **Errores típicos:** creer que el árbol encuentra el óptimo global (es voraz); leer importancia como causalidad; suponer que más profundidad es mejor; decir que un bosque no puede sobreajustar.
- **Materias:** 3670 Ciencia de Datos.
- **Prerrequisitos:** `ia/evaluacion-y-sobreajuste`.
- **Simulador:** SimAprendizaje `arbol`.
- **Fuentes candidatas:**
  - James y otros, cap. 8
  - Breiman, "Random Forests", *Machine Learning* 45, 2001, DOI 10.1023/A:1010933404324
  - Quinlan, "Induction of Decision Trees", 1986, DOI 10.1007/BF00116251
  - scikit-learn, "Permutation feature importance"

## 4. Búsqueda, heurísticas y algoritmos genéticos

`ia/busqueda-y-geneticos` · orden 4 · nivel `intermedio`

- **Caso real:** Hay que armar los turnos de 12 personas para todo el mes. Probar todas las combinaciones llevaría más tiempo que la edad del universo. Alcanza con uno muy bueno.
- **No puede faltar:** agente, estado, acción y objetivo; búsqueda ciega contra informada; A* y heurística admisible; minimax en una idea; búsqueda local y mínimos locales; recocido simulado; algoritmo genético: codificación, aptitud, selección, cruza, mutación y elitismo; exploración contra explotación; sistemas expertos: hechos y reglas; cuándo un método exacto gana.
- **Errores típicos:** "el genético encuentra el óptimo"; tomar la metáfora biológica como prueba de que anda; heurística que sobreestima y prometer camino óptimo; mutación tan alta que es azar puro.
- **Materias:** 3664 Inteligencia Artificial.
- **Prerrequisitos:** `matematica-fisica/grafos`, `informatica/complejidad-algoritmica`.
- **Simulador:** SimAprendizaje `genetico` ; SimGrafo `red-ciudad` modo `camino-minimo`.
- **Fuentes candidatas:**
  - MIT OCW 6.034 *Artificial Intelligence*, clases de búsqueda y de genéticos
  - Russell y Norvig, *Artificial Intelligence: A Modern Approach*, 4.ª ed., cap. 3 a 5
  - Hart, Nilsson y Raphael, 1968, DOI 10.1109/TSSC.1968.300136
  - Mitchell, *An Introduction to Genetic Algorithms*

## 5. Redes neuronales desde adentro

`ia/redes-neuronales` · orden 5 · nivel `avanzado`

- **Caso real:** Una red de tres neuronas resuelve algo que ninguna recta puede: decir si dos entradas son distintas. Con lápiz y papel se ve cómo.
- **No puede faltar:** neurona: suma ponderada, sesgo y activación; por qué hace falta la no linealidad; XOR; capas; pérdida; retropropagación como regla de la cadena, con una cuenta de dos pesos; descenso por minilotes; inicialización, saturación y gradientes que se apagan; convolución en una idea; dropout y parada temprana; aproximación universal y lo que no promete.
- **Errores típicos:** "funciona como el cerebro"; pensar que retropropagación y descenso son lo mismo; creer que el teorema de aproximación universal garantiza que el entrenamiento la encuentre; agregar capas sin mirar validación.
- **Materias:** 3664 Inteligencia Artificial.
- **Prerrequisitos:** `ia/evaluacion-y-sobreajuste`, `matematica-fisica/vectores-y-matrices`.
- **Simulador:** SimAprendizaje `red`.
- **Fuentes candidatas:**
  - Goodfellow, Bengio y Courville, *Deep Learning* (libre en la web), cap. 6 a 9
  - Rumelhart, Hinton y Williams, *Nature* 323, 1986, DOI 10.1038/323533a0
  - Zhang y otros, *Dive into Deep Learning* (libre)
  - MIT OCW 6.036, semanas de redes

## 6. Modelos de lenguaje: tokens, atención y temperatura

`ia/modelos-de-lenguaje` · orden 6 · nivel `avanzado`

- **Caso real:** Le pedís al asistente la cita de un fallo judicial y te la da con número, fecha y jueces. El fallo no existe. No mintió: completó el texto más probable.
- **No puede faltar:** del n-grama al modelo neuronal; token y vector (embedding); predecir el siguiente; atención como promedio ponderado, con una cuenta chica; transformer a grandes rasgos; preentrenamiento y ajuste; temperatura y top-p con una distribución de tres palabras; ventana de contexto; por qué inventa (alucinación); recuperación de documentos (RAG); evaluar con casos propios; inyección de instrucciones y privacidad.
- **Errores típicos:** "sabe" o "miente"; "temperatura 0 es siempre determinista y correcto"; suponer que RAG elimina las invenciones; pegar datos privados sin mirar condiciones; confundir tokens con palabras.
- **Materias:** 3668 Inteligencia Artificial Aplicada.
- **Prerrequisitos:** `ia/redes-neuronales`.
- **Simulador:** SimAprendizaje `temperatura`.
- **Fuentes candidatas:**
  - Vaswani y otros, "Attention Is All You Need", NeurIPS 2017 (arXiv 1706.03762)
  - Jurafsky y Martin, *Speech and Language Processing*, 3.ª ed. (borrador libre), capítulos de n-gramas y transformers
  - Holtzman y otros, "The Curious Case of Neural Text Degeneration", ICLR 2020 (top-p)
  - Lewis y otros, RAG, NeurIPS 2020 (arXiv 2005.11401)
