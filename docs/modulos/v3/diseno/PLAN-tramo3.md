# Plan · tramo 3: análisis, programación y 16 problemas (10 temas, 2 proyectos)

> Lo fija el Arquitecto (2026-12-27). Forma: `docs/modulos/v2/diseno/CONTRATO-V2.md` §2, §3, §9 y §10; problemas, `CONTRATO-V3.md` §3. Reglas: `ENCARGO-ESCRITOR-V3.md`. Donde difieran, manda este plan.
> **Todo es propuesta a contrastar**: los números son ilustrativos y las fuentes, candidatas. Si una fuente contradice el plan, gana la fuente y se avisa.

**Ángulo.** Se usa lo que ya está en el campus, no se repite. Juan prefiere caso, intuición y después lo formal. En análisis, la pregunta es siempre "¿qué decido con esto y cuánto le creo?".

| Área | Orden | Slug | Título | Escribe |
|---|---|---|---|---|
| analisis-datos | 8 | `fue-por-eso-o-casualidad` | ¿Fue por eso o fue casualidad? | 1 |
| analisis-datos | 9 | `medir-bien` | Medir bien: error, incertidumbre y calibración | 1 |
| probabilidad-estadistica | 8 | `decidir-sin-todos-los-datos` | Decidir sin todos los datos | 1 |
| analisis-datos | 10 | `pronosticar-con-margen` | Pronosticar con margen | 2 |
| analisis-datos | 11 | `detectar-lo-raro` | Detectar lo raro sin gritar por todo | 2 |
| informatica | 10 | `del-problema-al-programa` | Del problema al programa | 3 |
| informatica | 11 | `recursividad` | Recursividad: resolver algo con una versión más chica | 3 |
| informatica | 12 | `punteros-y-memoria-en-c` | Punteros y memoria en C | 3 |
| informatica | 13 | `tecnicas-de-algoritmos` | Técnicas de algoritmos: dividir, elegir, recordar, volver atrás | 4 |
| informatica | 14 | `encontrar-el-error` | Encontrar el error: depurar con método | 4 |

**Materias.** Programación, "solo por nombre": `del-problema-al-programa` 3623 · `punteros-y-memoria-en-c` 3629 y 3635 · `recursividad` 3635 · `tecnicas-de-algoritmos` 3652. Las demás, solo si `unlam-planes.md` lo respalda; si no, `materias: []`. No hay simuladores nuevos: se mira el componente antes de escribir la consigna.

## Temas

**fue-por-eso-o-casualidad.** Caso: cambiaste el router de lugar y "anda mejor"; esa misma semana los vecinos se fueron de vacaciones. No puede faltar: el contrafáctico (qué habría pasado si no); confusión, causa inversa y selección; regresión a la media; grupo de comparación y azar; antes y después con control (diferencias en diferencias), en idea; probar en vos mismo alternando al azar; qué se puede decir cuando no se puede experimentar. No repite: correlación y recta (`regresion-y-causalidad`), valor p (`pruebas-de-hipotesis-ab`). Errores: "mejoró después, entonces fue por eso"; elegir qué mirar después de ver los datos. Simulador: `SimDatos` `confusora-temperatura` o `SimInferencia` `ab`.

**medir-bien.** Caso: dos termómetros en la misma pieza marcan 23,1 y 24,6. ¿Cuál tiene razón? No puede faltar: exactitud y precisión; error sistemático y aleatorio; resolución contra exactitud (que muestre un decimal no quiere decir que lo sepa); repetir y qué arregla el promedio, y qué no; incertidumbre tipo A y tipo B, combinar y cifras que valen; calibrar contra una referencia y anotar condiciones; leer la especificación de un multímetro (% de lectura más dígitos). No repite: intervalos (`tcl-e-intervalos`), uso del multímetro (`medir-y-diagnosticar`). Errores: promediar un sesgo; comparar dos números sin su margen. Simulador: `SimInferencia` `intervalos` o `SimMuestreo` `adc`.

**decidir-sin-todos-los-datos.** Caso: la heladera vieja hace ruido y tenés que decidir hoy: arreglar, cambiar o esperar. No puede faltar: separar decisión de resultado; opciones, estados y consecuencias; valor esperado y cuándo no alcanza (ruina, una sola vez); arrepentimiento y el peor caso; cuánto vale averiguar más antes de decidir; decisiones que se pueden deshacer y las que no; el punto donde la decisión cambia (sensibilidad); actualizar con lo que aparece. No repite: Bayes. Errores: juzgar la decisión por cómo salió; esperar el dato perfecto. No es consejo de inversión ni médico. Simulador: `SimBayes` o `SimDistribucion`.

**pronosticar-con-margen.** Caso: tenés que decir cuánto va a venir de luz el mes que viene, y de eso depende cuánto separás. No puede faltar: pronóstico de referencia tonto (igual que el mes pasado, igual que el año pasado) como vara; partir en el tiempo y probar hacia adelante; error medio en unidades de lo que importa; intervalo y no solo un número; comprobar si el intervalo cumple; cómo crece el margen con la distancia; cuándo un modelo más complicado no paga; cambios de régimen. No repite: tendencia y estación (`series-de-tiempo`), sobreajuste. Errores: evaluar con los datos que ya usaste; un número sin margen. Simulador: `SimDatos` `ventas-mensuales` o `SimSerieTemporal`.

**detectar-lo-raro.** Caso: la alarma del medidor de agua sonó 40 veces este mes; una sola era una pérdida. No puede faltar: raro respecto de qué (hora, día, historia); media y desvío contra mediana y MAD, y por qué un valor enorme se esconde solo; gráfico de control; umbral, falsas alarmas y avisos perdidos, con la cuenta de cuántas esperás por mes; duración y persistencia; tipos (punto, contexto, tramo); qué hacer con un valor raro: investigar antes de borrar. No repite: Bayes, alertas (`monitoreo-y-alertas`), limpieza: los usa. Errores: borrar lo que molesta; "3 sigma" para cualquier cosa. Simulador: `SimSerieTemporal` `alertas`, `SimBayes` `alerta-seguridad` o `SimDatos` `latencias`.

**del-problema-al-programa.** Caso: repartir los gastos de una juntada entre los que fueron. Todos saben hacerlo; nadie sabe escribirlo. No puede faltar: entender con ejemplos a mano antes de escribir; entradas, salidas y casos borde; partir en funciones; variables, condición, bucle y acumulador desde ese caso; seguir el programa a mano (traza); el invariante en criollo; probar con lo que puede fallar; mejorar recién cuando anda. En Python. No repite: paradigmas, pruebas. Errores: escribir antes de entender; confundir "corre" con "está bien"; plata en flotantes. (3623)

**recursividad.** Caso: cuánto ocupa una carpeta que tiene carpetas adentro. No puede faltar: caso base y caso más chico; la pila de llamadas, dibujada; confiar en la llamada (el lazo con inducción); recursivo contra iterativo; costo y el árbol de llamadas de Fibonacci; límite de profundidad en Python y desborde de pila en C; recorrer árboles; enlaces simbólicos que hacen ciclo. No repite: inducción (`logica-e-induccion`), estructuras. Errores: falta el caso base; creer que siempre es más lenta. Simulador: `SimAlgoritmo` `estructura` pila o `ordenar` mezcla. (3635)

**punteros-y-memoria-en-c.** Caso: un programa que anda en tu máquina y en otra se cae, con el mismo código. No puede faltar: dirección y valor; `&` y `*`; paso por valor y cómo una función cambia algo de afuera; arreglos y aritmética de punteros; pila y montón, `malloc`, `free` y quién libera; `struct` y una lista enlazada; cadenas y el `\0`; los cuatro errores clásicos (fuera de rango, usar después de liberar, liberar dos veces, no liberar) y qué quiere decir comportamiento indefinido; `-Wall -Wextra` y `-fsanitize=address,undefined`. No repite: caché, memoria virtual. Errores: `sizeof` de un puntero; devolver la dirección de una variable local. (3629, 3635)

**tecnicas-de-algoritmos.** Caso: armar una mochila con peso máximo; probar todo tarda más que el viaje. No puede faltar: fuerza bruta como vara; dividir y vencer; voraz y un contraejemplo donde falla (vuelto con monedas raras); programación dinámica: subproblemas repetidos, recordar o tabla; vuelta atrás con poda; cómo se elige, y cuándo "bastante bueno" alcanza. Con cuentas de operaciones. No repite: O grande, grafos, genéticos: los usa. Errores: usar voraz sin demostrarlo; llamar dinámica a cualquier recursión. Simulador: `SimAlgoritmo` `crecimiento`. (3652)

**encontrar-el-error.** Caso: el total da mal solo algunos días, y nadie tocó nada. No puede faltar: reproducir primero y achicar el caso; hipótesis que se puedan refutar, una por vez; partir por la mitad (datos, código e historia con `git bisect`); leer el mensaje y la traza de abajo para arriba; `print`, `logging` y depurador (`pdb`, `gdb`); errores que cambian al mirarlos; arreglar la causa y no el síntoma; dejar una prueba que lo agarre. No repite: pruebas (`pruebas-y-calidad`), método por capas (`troubleshooting-metodico`). Errores: cambiar tres cosas juntas; culpar al compilador. Simulador: `SimGrafo` `cadena-red` `buscar-falla` o `SimAlgoritmo` `buscar`.

## Proyectos

Con cuaderno: los pasos dicen qué anotar en "qué esperás" antes de medir.

| Slug | Área, tipo y tamaño | Qué queda hecho | Temas nuevos | Escribe |
|---|---|---|---|---|
| `funciona-o-te-parece` | analisis-datos, datos, chico | Una prueba en tu casa con orden al azar (por ejemplo, si tapar la olla ahorra tiempo o gas, o si mover el router mejora la velocidad): el margen de tu instrumento, la regla de decisión escrita antes y la respuesta, aunque sea "no se puede saber" | los 3 del escritor 1 | 1 |
| `sudoku-en-c` | informatica, software, mediano | Un programa en C que resuelve sudokus: primero a fuerza bruta, después con poda, con cuántas vueltas ahorra, sin errores de memoria y con un error plantado que hay que encontrar | los 5 de programación | 4 |

Ampliaciones (escritor 2), solo si el paso nuevo usa de verdad el tema: `pronosticar-con-margen` en `clima-y-demanda` (margen del pronóstico y si cumple) y `detectar-lo-raro` en `termometro-con-registro` o en otro que encaje mejor. **Los `id` de pasos publicados no se tocan ni se reordenan sin necesidad**: se suma un paso con id nuevo. Todo tema tiene que quedar en al menos un proyecto (regla I21).

## Los 16 problemas

Cada uno, situación de casa, estudio o trabajo, sin respuesta única. **Al menos una salida cambia la pregunta** en vez de resolverla de frente, y al menos una no cuesta plata. Las pistas no cuentan la solución. `otroCaso` en otra área.

| Slug | Área | De qué va | Escribe |
|---|---|---|---|
| `el-zumbido-en-los-parlantes` | electronica | Zumban solo con la notebook enchufada | 5 |
| `la-luz-del-pasillo` | electronica | Queda prendida toda la noche | 5 |
| `el-celular-no-llega-a-la-noche` | energia | A las 18 está en rojo | 5 |
| `salta-la-termica-al-cocinar` | energia | Horno, pava y aire juntos | 5 |
| `el-agua-caliente-que-tarda` | energia | Se tiran litros hasta que sale caliente | 5 |
| `medir-un-arbol-sin-subir` | matematica-fisica | ¿Llega a la medianera si se cae? | 5 |
| `el-robot-que-se-traba` | senales-control | La aspiradora se queda siempre en la misma alfombra | 5 |
| `un-horario-para-cinco` | matematica-fisica | Juntar a cinco personas para estudiar | 5 |
| `las-llaves-perdidas` | probabilidad-estadistica | Dónde buscar primero, y por cuánto tiempo | 6 |
| `llegar-al-examen` | probabilidad-estadistica | El colectivo tarda entre 30 y 70 minutos | 6 |
| `cuanta-comida-comprar` | probabilidad-estadistica | Dijeron que van 25; siempre faltan o sobran | 6 |
| `la-balanza-que-no-coincide` | analisis-datos | Cada balanza da distinto y querés saber si algo cambió | 6 |
| `la-planilla-que-no-cierra` | analisis-datos | Dos planillas, una diferencia de plata y mil renglones | 6 |
| `treinta-mil-fotos` | informatica | Copias repetidas en tres discos | 6 |
| `la-clave-que-usa-toda-la-familia` | redes-seguridad | Una sola contraseña, en un papel, para todo | 6 |
| `el-proceso-que-falla-los-lunes` | servidores | De martes a domingo anda | 6 |

- Seguridad: `salta-la-termica` no toca el tablero ni cambia la térmica por una más grande; `el-zumbido` nunca corta la pata de tierra; agua caliente, sin bajar el termotanque a donde crece la legionela; árbol, sin subir ni talar; comida, frío y sobras según `heladera-sin-luz.yaml`; la planilla y las claves, sin datos reales.
- `las-llaves` y `treinta-mil-fotos`: respaldar y comprobar antes de borrar; nada irreversible en una pista.

## Fuentes: por dónde empezar
MIT OCW (6.0001, 6.006, 14.310, 18.05), NIST (Uncertainty Machine, TN 1297, e-Handbook), BIPM GUM y VIM, Hyndman (*Forecasting: Principles and Practice*, en línea), Hernán y Robins (*What If*, versión libre del autor), documentación de Python, GCC, GDB, git y cppreference, SEI CERT C, Erickson (*Algorithms*, libre), ENARGAS, ENRE, OMS, CDC. Al menos una académica abierta y leída por tema. **OpenStax no.** Si una página pide no usarse con IA, se deja y se avisa.

## Informes
- Fuentes: `docs/modulos/v3/fuentes/FUENTES-tramo3-<n>.md`.
- Temas y proyectos: `docs/modulos/v2/verificacion/<slug>.md` y `proyecto-<slug>.md`, última línea `Estado del tema: APROBADO · 0 abiertos`. Los proyectos ampliados suman una sección a su informe.
- Problemas: `docs/modulos/v3/verificacion/problema-<slug>.md`, última línea `Estado: APROBADO · 0 abiertos`.
