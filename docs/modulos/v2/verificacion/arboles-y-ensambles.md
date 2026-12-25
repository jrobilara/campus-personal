# Verificación F4: Árboles de decisión y ensambles

- **Tema:** `ia/arboles-y-ensambles` (commit `4b11563`)
- **Fecha:** 2026-12-24
- **Verificador:** ia-a (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 1 grave, 6 medios, 4 menores)
- **Ronda 2 (2026-12-25):** OBSERVADO (1 menor)

**Método.** Páginas originales bajadas con `curl` y pasadas a texto; Quinlan y Breiman, con `pdftotext` sobre los PDF que dejó WebFetch. Experimento corrido tal cual (salida idéntica), con las semillas de datos 1 a 8, con 0 % y 30 % de ruido y con 3000 casos. "5 de 14" reproducido con una copia de `aprendizaje/calculo.ts`. `ordenar`: probé cada intercambio vecino. Sin build ni navegador.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Resultado | Cómo |
|---|---|---|---|---|
| 1 | Gini, entropía, XOR | cornell-arboles | ✅ | pasaje leído |
| 2 | Ganancia; ID3; no garantiza el mejor árbol | quinlan pp. 88-90 | ✅ con H5, M2 | pasaje leído |
| 3 | No partir por un atributo irrelevante | quinlan p. 93 | ✅ | pasaje leído |
| 4 | Inestabilidad, NP-completo, poda | skl-arbol | ✅ | pasaje leído |
| 5 | Bootstrap, out-of-bag, más árboles no sube el error | cornell-bagging | ✅ | pasaje leído |
| 6 | Variables al azar; Teoremas 1.2 y 2.3 | breiman | ✅ con H7, M1 | pasaje leído |
| 7 | Cadena con paso chico; residuo con error cuadrático; baja el sesgo | cornell-boosting | ✅ | pasaje leído: la fuente dice lo del residuo, no hace falta rotularlo cuenta propia |
| 8 | "Con demasiadas rondas puede sobreajustar" | ninguna | ❌ H4 | la lectura 19 entera no lo dice |
| 9 | Importancia por impureza y por permutación | skl-permutacion | ✅ | pasaje leído |
| 10 | ρσ² + (1−ρ)σ²/B | propia | ✅ cuenta; H3 | rehecha |

**Números.** Tabla de deuda: Gini 0,480 / 0,375 / 0,278, promedio 0,317, ganancia 0,163; entropía 0,256; ingresos 0,020 ✅. Ganancia 0,333 y errores 0,361 y 0,167 ✅; boosting 7 ✅. Simulador: 9, 10, 14, 14 y "cielo" con los dos criterios ✅. Varianza: (1/B²)(Bσ² + B(B−1)ρσ²) ✅. `e-orden-boosting`: ningún intercambio vecino es válido.

## Hallazgos

### H1 (grave) · "En el XOR un árbol corto le gana al bosque" sale de una semilla favorable
Cambiando solo la semilla de los datos (`random.Random(5)`):

| XOR, prueba | 5 | 1 | 2 | 3 | 4 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Árbol prof. 4 | 0,852 | 0,751 | 0,509 | 0,861 | 0,588 | 0,847 | 0,612 | 0,498 |
| Bosque | 0,822 | 0,855 | 0,866 | 0,856 | 0,868 | 0,865 | 0,840 | 0,872 |

El bosque gana 6 de 8 (promedio 0,856 contra 0,690). Con 3000 casos, que es lo que pide `p-experimento-ruido`: árbol de profundidad 4 = 0,506, bosque = 0,905. Es una regla falsa sobre qué modelo conviene. En la recta, en cambio, la logística gana en las 8; y el bosque le gana al árbol sin límite en los dos problemas, en las 8.
- **Actual:** "En la recta gana la logística. En el XOR ella no puede, y un árbol corto le gana al bosque. El bosque le gana al árbol sin límite en los dos."
- **Nuevo:** "En la recta gana la logística. En el XOR ella no puede. El árbol de profundidad 4 le gana al bosque con estos datos, pero es suerte: repetí todo con las semillas de datos 1, 2, 3, 4, 6, 7 y 8 (en vez de 5) y el árbol corto fue de 0,50 a 0,86, contra 0,82 a 0,87 del bosque, que ganó en seis de las ocho corridas. El bosque le gana al árbol sin límite en los dos. Ojo: esta tabla sale del conjunto de prueba y sirve para comparar acá; para elegir profundidad o modelo se usa validación (la de profundidad 2, que el código también imprime, no está en la tabla)."
- La última frase cierra además el problema de elegir mirando la prueba sin avisarlo.

### H2 (medio) · "5 de 14" no dice el criterio, y con Gini da otra cosa
Con entropía cambian los días 3, 6, 7, 12 y 13 (5 de 14); con Gini, 8 de 14 (1, 3, 4, 6, 7, 8, 12, 13).
- **Actual:** "En esos 14 días, probé cambiar la etiqueta de uno por vez: en 5 de los 14 casos la primera pregunta dejó de ser "cielo" (cuenta propia)."
- **Nuevo:** "En esos 14 días, probé invertir la respuesta (sí/no) de un solo día, uno por vez, y volver a elegir la primera pregunta por entropía: en 5 de los 14 casos (días 3, 6, 7, 12 y 13 de la tabla de Quinlan) dejó de ser "cielo" (cuenta propia). Con Gini pasa en 8."

### H3 (medio) · La fórmula de la varianza tiene fuente abierta y le faltan supuestos
Vale para el **promedio** de predicciones numéricas (no para el voto), con todos los predictores de igual varianza e igual correlación de a pares. Fuente leída: Gilles Louppe, "Understanding Random Forests: From Theory to Practice", tesis doctoral, Universidad de Lieja, 2014, §4.2, ecuación 4.28, https://arxiv.org/abs/1407.7502.
- **Actual:** "Por qué ayuda: si $B$ predictores tienen varianza $\sigma^2$ y correlación $\rho$ entre sí, el promedio tiene varianza $\rho\sigma^2 + \frac{1-\rho}{B}\sigma^2$ (cuenta propia). El segundo término se achica con más árboles; el primero solo baja si los árboles dejan de parecerse."
- **Nuevo:** "Por qué ayuda: si promediás $B$ predicciones numéricas, cada una con varianza $\sigma^2$ y correlación $\rho$ con cualquiera de las otras, el promedio tiene varianza $\rho\sigma^2 + \frac{1-\rho}{B}\sigma^2$<Cita f="louppe" loc="§4.2, ec. 4.28" />. Es para promedios, no para el voto, pero la idea es la misma. El segundo término se achica con más árboles; el primero no depende de $B$: para bajarlo hay que lograr que los árboles se parezcan menos (o que cada uno varíe menos)."

### H4 (medio) · Sobreajuste del boosting sin cita
Fuente leída: scikit-learn 1.7, `modules/ensemble.html`, §1.11.1 (el `learning_rate` controla el sobreajuste; la cantidad de árboles se fija con *early stopping*).
- **Actual:** "Con demasiadas rondas puede sobreajustar, así que la cantidad se elige con validación."
- **Nuevo:** agregar la fuente `skl-ensambles` (`doc-oficial`, https://scikit-learn.org/1.7/modules/ensemble.html) y cerrar la frase con `<Cita f="skl-ensambles" loc="Gradient-boosted trees: shrinkage y early stopping" />`.

### H5 (medio) · `e-gini-ganancia` cita a Quinlan, que no usa Gini
- **Actual:** `fuente: quinlan`
- **Nuevo:** `fuente: cornell-arboles`
- En "La **ganancia** de una pregunta es…", sumar `<Cita f="cornell-arboles" loc="Impurity Functions" />` (Quinlan la define solo con entropía).

### H6 (medio) · `e-bosque-explica`: con importancia por impureza la opción correcta no se sostiene
El tema acaba de mostrar que esa importancia da 0,17 a 0,20 a una columna de puro azar; "ingresos" es justo una variable de muchos valores.
- **Actual:** "Un bosque marca como riesgosa una solicitud, y la variable "ingresos" encabeza la importancia global."
- **Nuevo:** "Un bosque marca como riesgosa una solicitud, y la variable "ingresos" encabeza la importancia global por permutación, medida en datos que el modelo no usó."

### H7 (medio) · `e-mas-arboles`: la fuente citada dice "no sobreajusta" y la justificación no lo aclara
Breiman habla de agregar árboles. Que el entrenamiento dé 100 % y la prueba 84 % no alcanza como explicación.
- **Actual:** "Converge a un límite, que puede ser peor que el de otro modelo. En el experimento acierta 100 % en entrenamiento y menos de 85 % en prueba."
- **Nuevo:** "Lo que demostró Breiman es que sumar árboles no empeora: el error tiende a un límite. No promete que ese límite sea bueno: el bosque entero puede estar ajustando ruido, y eso lo decide cómo crece cada árbol y qué datos hay. En el experimento acierta 100 % en entrenamiento y menos de 85 % en prueba, y la regresión logística, mucho más simple, le gana en la recta."

### Menores
- **M1.** El Teorema 2.3 es una cota superior. **Actual:** "gobiernan el error del bosque". **Nuevo:** "fijan una cota para el error del bosque".
- **M2.** `q-id3-primera`: el artículo imprime 0,246 (0,940 − 0,694); con más decimales es 0,247. **Nuevo:** "unos 0,247 bits (Quinlan redondea 0,246)".
- **M3.** Los 0,17 y 0,20 son del bosque (el árbol solo da 0,16 y 0,10). **Actual:** "le asignó 0,17". **Nuevo:** "en el bosque le asignó 0,17".
- **M4.** `cornell-boosting` no respalda que bagging apunte a la varianza: eso es la lectura 18. Sumar `<Cita f="cornell-bagging" loc="Bagging Reduces Variance" />`.

## No comprobado
El simulador en pantalla y el build. No pude comparar la fórmula con ESL (el escritor tampoco lo abrió).

**Estado al cerrar la ronda 1: OBSERVADO** (11 abiertos).

## Cierre de ronda 2
Revisado el diff `753bd2c..7859b52`.

| Hallazgo | Resultado | Cómo |
|---|---|---|
| H1 XOR | ✅ | Código publicado corrido entero: las dos salidas, idénticas. Recta: logística 19/19/18; XOR: bosque 14/14/16, árbol 4 6/6/4; bosque sobre árbol sin límite 118 de 120. La conclusión no dice más que las tablas |
| Búsqueda del corte en una pasada | ✅ | Contra probar todos los cortes en fracciones exactas: 336 árboles, 7805 nodos; un solo nodo distinto, y es un empate exacto (Gini 1/3 en los dos cortes, lo define el redondeo) |
| `p-experimento-ruido` | ✅ | Seguida con `range(1, 9)` y con `range(101, 109)`, ruido 0, 0,1 y 0,3. Con las dos, el árbol 4 supera en promedio al bosque solo en la recta con 0,3 (0,653 contra 0,630; 0,646 contra 0,636). Cada corrida tardó de 26 a 79 s |
| H2 "5 de 14" | ✅ | dice criterio y días |
| H3 Louppe ec. 4.28 | ✅ | §4.2.3.1 leída: regresión, modelos con semillas independientes e idénticamente distribuidas, ρ entre dos modelos del mismo conjunto. El tema respeta los supuestos |
| H4 a H7, M1 a M4 | ✅ | diff leído; `skl-ensambles` leída en la ronda 1 |
| Recortes (analogía, "ingresos altos", Quinlan p. 93) | ✅ | nada de la práctica depende de ellos |

### R1 (menor) · El tiempo de corrida depende de nombrar un procesador
Lo medí con la máquina muy cargada (carga de 23 a 29): 4 min 44 s de reloj, 3 min 33 s de CPU. No pude medirlo en reposo.
- **Actual:** "Con Python 3.12.3. El archivo completo, con las repeticiones de más abajo, tardó cerca de un minuto y medio en una PC con un Ryzen 5 3450U:"
- **Nuevo:** "Con Python 3.12.3. El archivo completo, con las repeticiones de más abajo, tarda uno o dos minutos en una PC común; si la máquina está ocupada, bastante más:"

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-25, director)
El menor de la ronda 2: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
