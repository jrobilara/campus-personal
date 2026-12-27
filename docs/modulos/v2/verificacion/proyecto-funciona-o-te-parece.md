# Verificación: ¿Funciona o te parece? Una prueba en tu cocina

- **Proyecto:** `proyectos/funciona-o-te-parece`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Extraje por script los bloques de los pasos y los corrí (Python 3.12 o el del sistema) con el CSV de ejemplo, y con una ronda de más. Leí NIST §5.3.3.2, §7.3.1.1 y §1.3.6.7.2 completos. Seguí los pasos como quien lo hace; no herví nada. Sin build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Bloquear y sortear; 3 y 3 | nist-bloques | §5.3.3.2 | ✅ | pasaje leído en el original |
| 2 | Diferencia por ronda, media y s/√n | nist-pares | §7.3.1.1 | ✅ | leído |
| 3 | t: 2,571, 2,365, 2,262 | nist-t | §1.3.6.7.2 | ✅ | leídos en la tabla |
| 4 | Salida: 52,2 s, 41,0 a 63,3 | script | | ✅ idéntica | |
| 5 | Sorteo: corre y el formato coincide | script | | ✅ | |
| 6 | Materiales alcanzan | cuenta | | ❌ H1 | |
| 7 | Regla escrita antes; tamaño de muestra | lectura y script | | ⚠️ H3, H5 | |
| 8 | Seguridad de gas y agua hirviendo | lectura | | ⚠️ H2, H4, H6 | |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (grave): faltan la mitad de los litros.** Son 6 rondas × 2 hervores × 1 L = **12 L**, y los materiales dicen "6 L". A la cuarta ronda no hay más agua y la que se saque de la canilla arranca a otra temperatura. Corrección: `cantidad: "12 L"`, y en `s-agua`: "Llená 12 L (dos hervores de 1 L por cada una de las 6 rondas), y 2 L más por si repetís una".

**H2 (medio): llama apagada con gas abierto.** `s-medir` pone "se apagó la llama" como algo que se anota y se repite, y la lista de seguridad solo actúa "si sentís olor". Corrección, en `seguridad`: "Si la llama se apaga (un derrame puede apagarla), cerrá la llave enseguida, ventilá y no vuelvas a encender hasta que no haya olor", y "Cociná con la ventilación de siempre y sin corrientes de aire sobre la llama".

**H3 (medio): "sumar rondas" rompe el programa y la regla.** `s-decidir` lo sugiere sin decir cuántas: con 7 rondas sale `KeyError: 6`, y con más de 10 también falla. Además, seguir sumando hasta que dé, después de ver el resultado, es lo que el tema enseña a no hacer. Corrección: "Si dio «no se puede saber», esa es la respuesta de esta prueba. Si querés seguir, hacé una prueba nueva y decidí antes cuántas rondas (8 o 10, mitad empezando con tapa), sorteando de nuevo", y en `s-agua` cómo armar `base` con 4 y 4 o 5 y 5.

**H4 (menor): dónde va el agua hirviendo.** "Guardá el agua caliente para usarla" sin decir en qué; a mano solo hay botellas y bidón. Corrección: "pasala a un termo o dejala enfriar en otra olla; nunca en las botellas de plástico".

**H5 (menor): el umbral propio no llega al programa.** `s-pregunta` pide escribir el tuyo y menciona 30 s "en el programa", pero `s-calcular` no dice que lo cambies. Corrección: "Antes de correrlo, poné en `UMBRAL` el número que anotaste en el primer paso".

**H6 (menor): tamaño de la olla.** No se dice; con 1 L en una olla chica y tapada, rebalsa y apaga la llama. Corrección: `"Olla metálica de 2 L o más con tapa de vidrio"` (y 3 L o más para la variante de 2 L de `seguir`).

**H7 (menor): la hornalla queda caliente.** El segundo hervor de cada ronda arranca con la reja caliente y el primero de la primera ronda con ella fría; eso agranda el desparramo y empuja a "no se puede saber". Corrección, en `s-medir`: "Dejá pasar el mismo tiempo (unos 10 minutos) entre hervor y hervor, también antes del primero después de haber usado la hornalla".

**H8 (menor): no dice cómo sacar el desvío de `s-reaccion`.** Corrección: agregar `python3 -c "import statistics as st; print(st.stdev([10.1, 9.9, 10.2]))"` con tus diez lecturas en la lista.

## Segunda vuelta (commit `4f60c85`)

Leí el diff y releí el proyecto entero. Volví a extraer los bloques y a correrlos: con 6 rondas la salida es idéntica a la mostrada (`diff`); con 8 y 10 (cambiando `RONDAS`) da intervalo y respuesta; 7 filas con `RONDAS = 6` corta con un mensaje claro. El sorteo da 3/3, 4/4 y 5/5. El desvío de ejemplo imprime lo que dice. No herví nada. Sin build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 litros | ✅ cerrado | 14 L: 12 para 6 rondas y 2 de repuesto; `s-agua` dice 2 L por ronda para 8 o 10 |
| H2 llama apagada | ✅ cerrado | En `s-medir` y en `seguridad`: cerrar, ventilar, no tocar llaves de luz, distribuidora desde afuera |
| H3 sumar rondas | ✅ cerrado | Número fijado antes (6, 8 o 10), el programa lo exige y `s-decidir` pide prueba nueva. Solo falla con un `RONDAS` fuera de esos tres, que el texto no ofrece |
| H4 agua hirviendo | ✅ cerrado | Termo u olla, también en materiales |
| H5 umbral propio | ✅ cerrado | `s-calcular` pide poner `UMBRAL` y `RONDAS` |
| H6 olla | ✅ cerrado | 2 L o más; 3 L para la variante |
| H7 hornalla caliente | ✅ cerrado | Precalentado y 10 minutos entre hervores |
| H8 desvío | ✅ cerrado | Comando agregado |

Horas (cuenta mía, con los tiempos del ejemplo): 6 rondas son unos 85 min de hervor y 110 de esperas; entra en 4 a 6 h. Con 10 rondas son unas 5 h y media solo de cocina y puede pasarse un poco: es la opción voluntaria, no lo cuento como hallazgo.

Estado del tema: APROBADO · 0 abiertos
