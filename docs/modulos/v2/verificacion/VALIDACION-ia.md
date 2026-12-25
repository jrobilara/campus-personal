# Validación final del área Inteligencia artificial

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** db4fada
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: A1 a A5; 0 graves, 2 medios, 3 menores)

La parte formal está sana: no encontré ninguna fórmula, garantía ni cuenta equivocada, ni un `ordenar` o una trivia con dos respuestas. Lo que se escapó es una práctica sin los datos para que salga y un dato que envejeció: la documentación que cita el tema de modelos de lenguaje habla de la temperatura, y la misma empresa ya la sacó de su API.

## Qué miré de verdad

- **Los 6 temas enteros**, con ejercicios, tarjetas, problemas y trivia, y los 6 informes del contraste.
- **Cuentas rehechas con script (Python 3.12):** contraejemplo de A* con y sin reabrir (6 y 5; con h(A) = 2 da 5 en los dos casos) y el que sobreestima (entrega 5); pesos de atención (0,045, 0,768 y 0,187) y salida (7,68; 1,87); ganancias de los 14 días de Quinlan (0,247, 0,029, 0,152 y 0,048); intervalo de Wilson; 4^360. A mano: gradientes de la red, matriz de confusión, tabla de umbrales, Gini y entropía, softmax, recocido y mutación.
- **Código publicado:** los fragmentos de datos, fuga, redes y modelos de lenguaje dan la salida impresa. El de árboles lo corrí entero solo en la variante que pide su problema.
- **Ejercicios:** todos los numéricos y de opciones, resueltos aparte. Los errores comunes numéricos salen del error que describen.
- **Prácticas corridas:** `p-knn-k` (0,70, 0,7425, 0,765, 0,7775 y 0,6925), `p-experimento-ruido` (el árbol corto le gana al bosque en promedio solo en la recta con 0,3 de ruido: 0,653 contra 0,630), `p-fuga-semillas` con 4 semillas, `p-a-estrella-a-mano`, `p-red-a-mano` y `p-simetria`.

### Citas contrastadas

"Original" es la página o el PDF pasado a texto con el pasaje leído.

| Tema | Pasajes confirmados |
|---|---|
| aprender de datos | Original: Cornell lec. 2 (mejor predictor constante); scikit-learn, coeficientes (dependencia condicional, cautela causal) |
| evaluación | Original: Cornell lec. 12 (descomposición, los dos regímenes y sus remedios); scikit-learn, fuga (definición, separar primero), series temporales, umbral (no ajustarlo con el entrenamiento) |
| árboles | Original: Breiman, teoremas 1.2 y 2.3; scikit-learn, permutación (sesgo por muchos valores, variables correlacionadas, "para un modelo en particular"); Cornell lec. 19 (el boosting baja el sesgo) |
| redes | Original: Glorot y Bengio §4.3 (se achica el gradiente retropropagado, el de los pesos arranca parejo) |
| modelos de lenguaje | Original: Jurafsky y Martin, borrador del 19 de agosto de 2026, §7.1, §7.6.3, introducción del cap. 11 y §11.4; glosario de Anthropic; además, sus páginas de migración y de bajas (ver A2) |
| búsqueda | Original: Hart 1968, p. 102 (pasos 1 a 4, ec. 2, desempate); CS188 §1.4 (admisible, *graph search* y el mismo grafo S-A-B-C-G); Luke §2.4 |

Ninguna cita dice algo distinto de lo que afirma el tema.

### `ordenar` y trivia

- **`ordenar`:** son 6, uno por tema. Probé los intercambios de pasos vecinos: ninguno es defendible.
- **Trivia:** las 33 preguntas, buscando una segunda respuesta. Ninguna. Un flanco menor apareció en una opción múltiple (A5).

### Lo que envejece

Los porcentajes del estudio legal llevan año, modelos y la aclaración de que no valen para hoy. No hay precios, tamaños ni rankings. Ningún tema afirma que un modelo entienda o razone. Lo único vencido es A2.

### Contradicciones entre temas

Ninguna. Crucé la línea de base (temas 1 y 2), escalar solo con entrenamiento, el descenso por gradiente con `derivadas-y-gradiente`, la precisión con `bayes-falsos-positivos`, el peso y la causa con `regresion-y-causalidad`. En la rama `contenido/ampliacion`: el genético de juguete con `optimizacion` (la misma tarea, y allá con 300 semillas) y óptimo local contra global, los mínimos cuadrados con `autovalores`, y la calidad de la muestra con `muestreo-anova-y-efecto`.

Dos notas fuera de la lista. El prerrequisito `informatica/complejidad-algoritmica` no está en esta rama, pero sí en `main`: hay que traer `main` antes de compilar. Y `redes-neuronales` dice 20 minutos cuando la cuenta de la guía de estilo da unos 12; los otros cinco se pasan en 5 o menos.

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/ia/`.

### A1 · MEDIO · `redes-neuronales/practica.yaml`, `p-red-a-mano`
No da tasa ni épocas, y no se entiende qué hay que comparar con las diferencias finitas. Con tasa 0,1 (la del ejemplo del tema) y 1000 épocas aprende en 0 de 50 semillas: el lector busca un error que no tiene. Con tasa 2 y 3000 épocas, en 41 de 50.

- **Actual:** «Programá la red 2-2-1 de XOR en tu lenguaje sin bibliotecas. Comparalo contra diferencias finitas peso por peso y recién después entrená. Probá cinco semillas y anotá en cuántas aprende.»
- **Nuevo:** «Programá la red 2-2-1 de XOR en tu lenguaje sin bibliotecas, con sigmoide en las tres neuronas y el error cuadrático promedio de los cuatro casos. Compará el gradiente que calcula tu retropropagación contra diferencias finitas, peso por peso, y recién después entrená, con pesos iniciales al azar entre −1 y 1, tasa 2 y 3000 épocas. Probá cinco semillas y anotá en cuántas aprende (es normal que alguna se trabe). Repetí con tasa 0,1 y 1000 épocas y explicá la diferencia.»

### A2 · MEDIO · `modelos-de-lenguaje`, la temperatura ya no se puede elegir en todos lados
El tema cita a Anthropic para la temperatura 0. Su página de bajas (leída el 2026-12-25) dice que `temperature`, `top_p` y `top_k` se quitaron en la versión `2026-10-21` de la API y dan error 400, y que en versiones anteriores ya lo daban con valores distintos del predeterminado en Claude 4.7 y posteriores. Quien pruebe lo que leyó se choca con eso. El aviso del glosario sigue publicado y es correcto donde se puede elegir.

`modelos-de-lenguaje/tema.mdx`, fuente nueva

- **Actual:** «fechaVerificacion: 2026-12-24»
- **Nuevo:** «  - id: anthropic-bajas
    tipo: doc-oficial
    autor: Anthropic
    titulo: "Claude Platform Docs, Model deprecations (consultado en diciembre de 2026)"
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
    ubicacion: "tabla de parámetros de la API"
fechaVerificacion: 2026-12-24»

`modelos-de-lenguaje/tema.mdx`, sección "Temperatura y top-p"

- **Actual:** «Y repetir la misma respuesta no la hace correcta.»
- **Nuevo:** «Además, no todos los servicios te dejan tocar estas perillas: la API de Anthropic, por ejemplo, quitó temperatura y top-p en su versión del 21 de octubre de 2026<Cita f="anthropic-bajas" loc="tabla de parámetros" />. Y repetir la misma respuesta no la hace correcta.»

`modelos-de-lenguaje/practica.yaml`, `q-temp-cero`

- **Actual:** «Usás un servicio por internet con temperatura 0.»
- **Nuevo:** «Usás un servicio por internet que te deja poner la temperatura en 0.»

### A3 · MENOR · `modelos-de-lenguaje/tema.mdx`, qué mezcla la atención
Dice que mezcla «las anteriores», pero el ejemplo de abajo le da a «cayó» un peso de 0,187 sobre sí mismo. La fuente (§7.1, figura 7.4) incluye al propio token.

- **Actual:** «arma una representación nueva de cada uno mezclando las anteriores, con distintos pesos»
- **Nuevo:** «arma una representación nueva de cada uno mezclando la suya con las de los tokens anteriores, con distintos pesos»

### A4 · MENOR · `aprender-de-datos/tema.mdx`, el redondeo no cierra
e^0,85 da 2,34, no 2,33. El 2,33 sale del peso sin redondear, 0,847 (dato del informe del contraste). Quien haga la cuenta cree que se equivocó.

- **Actual:** «el peso de "reclamos" dio 0,85, o sea que cada reclamo más multiplica las chances de baja por $e^{0{,}85} \approx 2{,}33$»
- **Nuevo:** «el peso de "reclamos" dio 0,847, o sea que cada reclamo más multiplica las chances de baja por $e^{0{,}847} \approx 2{,}33$»

### A5 · MENOR · `arboles-y-ensambles/practica.yaml`, `e-bosque-explica`
Encabezar una lista no quiere decir pesar mucho: todas las importancias pueden ser chicas. Se cierra con una afirmación comparativa.

- **Actual:** «El modelo depende mucho de los ingresos en general»
- **Nuevo:** «En general, y según esa medida, el modelo se apoya en los ingresos más que en cada una de las otras variables»

## Lo que no comprobé

- Los simuladores en pantalla y el build. De sus cálculos me apoyo en el contraste.
- Las prácticas `p-genetico-turnos`, `p-bigrama`, `p-evaluar`, `p-baja-propia`, `p-quinlan-mano` (solo las ganancias) y `p-costo-umbral` (solo la cuenta a mano).
- El ajuste de la regresión logística de los 600 clientes y las 120 repeticiones completas de árboles.
- Las citas de Goodfellow, Rumelhart, Vaswani, Holtzman, Lewis, Dahl, Louppe, Quinlan, la clase del MIT y Google: me apoyo en el contraste.
- Materias y texto copiado.

## Sobre los verificadores

El contraste fue bueno: ninguna cita de la muestra se cayó. En `p-red-a-mano` el informe anota que «anda» con tasa 2, un dato que el enunciado no le da al lector. Y el aviso de la temperatura se cotejó con la página citada, no con lo que la misma documentación dice en otra parte.

**Cierre:** aplicados A1 a A5 con esta redacción, el área queda aprobada sin otra vuelta. Si se cambia el texto de A1 o A2, que lo mire otro agente.

Estado del área: APROBADA CON ARREGLOS · 5 abiertos (0 graves, 2 medios, 3 menores)

## Cierre (2026-12-24, director)

Los 5 arreglos (7 reemplazos): aplicados con el texto exacto. La baja de la temperatura en la API, comprobada aparte por el director en la página citada.

Estado: APROBADA · 0 abiertos
