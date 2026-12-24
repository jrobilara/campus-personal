# Plan · Refuerzo de los 24 temas de v1

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Reglas propias.**

- Solo se agrega. No se cambian ids, textos, ejercicios, fuentes ni afirmaciones de v1. Si algo de v1 parece mal, se anota en el informe y no se toca.
- `<Profundizar>`: 150 a 350 palabras, dentro de `<Formal>`, con su `<Cita>`, y sin repetir los `<Profundizar>` que ya están.
- `ordenar`: 3 a 7 pasos y un único orden defendible. Si dos pasos se pueden permutar, el enunciado fija el criterio o se cambia el ejercicio.
- `emparejar`: cada elemento de la izquierda corresponde a uno solo de la derecha; la derecha va en texto plano, corta.
- Los cinco ejes de trivia son temas, no preguntas: ninguna repite una tarjeta ni un ejercicio, viejo o nuevo.
- Los números de abajo se recalculan con un script antes de escribirlos.

## analisis-datos

### `analisis-datos/limpieza-y-eda`

- **`<Profundizar>`:** Por qué falta un dato: al azar, según otra variable o según su propio valor (MCAR, MAR, MNAR), y qué le hace al promedio borrar filas en cada caso. Ejemplo: los tickets sin cerrar no tienen minutos, y son justo los más largos.
- **Ejercicio `ordenar`:** Poner en orden el flujo: contar filas → quitar duplicados → corregir unidades → decidir faltantes → calcular vallas → revisar extremos uno por uno. El enunciado aclara por qué unidades va antes de vallas (está en el tema).
- **Ejercicio `numerico`:** 200 tickets, 20 sin minutos que en realidad son los más lentos (media real 300) y 180 con media 60: calcular la media real (84) contra la que se informa (60).
- **Ejes de trivia:** faltante disfrazado de 0; qué detecta y qué no la valla de 1,5 IQR; MNAR; mediana contra media ante un error de unidad; duplicado contra conflicto de id.
- **Fuentes candidatas:** Little y Rubin, *Statistical Analysis with Missing Data*; Van Buuren, *Flexible Imputation of Missing Data* (libre).

### `analisis-datos/elegir-el-grafico`

- **`<Profundizar>`:** Color y escala: paletas secuencial, divergente y cualitativa; daltonismo; eje logarítmico, cuándo aclara y cuándo engaña; por qué evitar dos ejes verticales.
- **Ejercicio `emparejar`:** Pregunta con gráfico: evolución de 24 meses → líneas; relación entre dos variables → dispersión; distribución → histograma; comparar 8 sucursales → barras ordenadas.
- **Ejercicio `opcion-multiple`:** Mapa de temperatura sobre y bajo el promedio: ¿qué paleta? (divergente).
- **Ejes de trivia:** por qué la barra arranca en cero y el punto no; paleta según el dato; qué muestra una recta en eje logarítmico; torta con ocho porciones; doble eje.
- **Fuentes candidatas:** Wilke, *Fundamentals of Data Visualization* (libre), cap. 3, 4 y 19; Cleveland y McGill, 1984, DOI 10.1080/01621459.1984.10478080.

### `analisis-datos/sql-analitico`

- **`<Profundizar>`:** Retención por cohortes y huecos: series con `generate_series` para que los días sin ventas aparezcan en cero, y el promedio móvil que cambia por eso.
- **Ejercicio `ordenar`:** Orden lógico de una consulta: FROM → WHERE → GROUP BY → HAVING → ventanas y SELECT → ORDER BY → LIMIT.
- **Ejercicio `emparejar`:** Función con lo que devuelve: row_number, rank, dense_rank, lag, ntile.
- **Ejes de trivia:** filtro sobre una ventana; empates en rank; marco por defecto; count(*) contra count(columna) con nulos; días faltantes en un promedio.
- **Fuentes candidatas:** PostgreSQL, manual vigente: "Set Returning Functions", "Window Functions" y "SELECT"; Tanimura, *SQL for Data Analysis*, cap. 4 (cohortes).

### `analisis-datos/regresion-y-causalidad`

- **`<Profundizar>`:** Paradoja de Simpson con una tabla chica, y diagrama causal: confusora, mediadora y colisionadora, con la regla de cuál controlar y cuál no.
- **Ejercicio `emparejar`:** Rol con ejemplo: confusora, mediadora, colisionadora y efecto.
- **Ejercicio `numerico`:** Dos mesas de ayuda con casos fáciles y difíciles donde el total se invierte: calcular las dos tasas globales. Datos: A resuelve 81/87 fáciles y 192/263 difíciles; B 234/270 y 55/80. Total A 273/350 = 78 %, B 289/350 ≈ 82,6 %. Son los números del estudio clásico de cálculos renales: citarlo.
- **Ejes de trivia:** Simpson; controlar una colisionadora; R² alto con modelo malo; extrapolar; por qué el azar permite hablar de causa.
- **Fuentes candidatas:** Hernán y Robins, *Causal Inference: What If* (libre); Charig y otros, *BMJ*, 1986, DOI 10.1136/bmj.292.6524.879.

## arquitecturas

### `arquitecturas/monolito-y-microservicios`

- **`<Profundizar>`:** Ley de Conway y migración con higuera estranguladora (*strangler fig*): sacar un servicio por vez detrás de una fachada, con criterio para frenar.
- **Ejercicio `ordenar`:** Extraer un módulo: definir el límite → cortar accesos directos a sus tablas → poner una fachada → desviar una parte del tráfico → comparar → desviar todo → borrar el código viejo.
- **Ejercicio `emparejar`:** Síntoma con diagnóstico: dos servicios que siempre se despliegan juntos; base compartida; cadena de seis llamadas; un equipo por servicio.
- **Ejes de trivia:** Conway; monolito distribuido; disponibilidad en serie; base por servicio; cuándo no migrar.
- **Fuentes candidatas:** Conway, "How Do Committees Invent?", *Datamation*, 1968; Newman, *Monolith to Microservices*; Fowler, "StranglerFigApplication".

### `arquitecturas/sincrono-vs-asincrono`

- **`<Profundizar>`:** Bandeja de salida (*transactional outbox*): por qué "guardar y después publicar" pierde mensajes o inventa, y cómo se arregla. Agregar contrapresión (*backpressure*).
- **Ejercicio `ordenar`:** Outbox: abrir transacción → escribir pedido → escribir evento en la tabla outbox → confirmar → un proceso lee la tabla → publica → marca como enviado.
- **Ejercicio `numerico`:** Pico de 300 mensajes/s durante 60 s con consumo de 200/s, después llegan 100/s: atraso máximo (6000) y tiempo para vaciarlo (60 s).
- **Ejes de trivia:** doble escritura; al menos una vez; orden dentro de una partición; más consumidores que particiones; cuándo la cola esconde el problema.
- **Fuentes candidatas:** Richardson, *Microservices Patterns*, cap. 3; documentación de Kafka, "Design".

### `arquitecturas/escalabilidad-balanceo-cache`

- **`<Profundizar>`:** Estampida de caché (*cache stampede*): vence una clave popular y miles van juntos a la base. Vencimiento con azar, un solo recálculo y servir lo viejo mientras tanto. Sumar políticas LRU y LFU.
- **Ejercicio `emparejar`:** Estrategia con riesgo: cache-aside, write-through, write-back, TTL muy largo.
- **Ejercicio `numerico`:** 2000 pedidos/s; el acierto cae de 95 % a 90 %: la base pasa de 100 a 200 pedidos/s. Preguntar el factor (2).
- **Ejes de trivia:** cinco puntos de acierto duplican la base; estampida; sesión pegada; round robin con un servidor lento; escalar la app cuando limita la base.
- **Fuentes candidatas:** Nishtala y otros, "Scaling Memcache at Facebook", NSDI 2013; Vattani y otros, "Optimal Probabilistic Cache Stampede Prevention", VLDB 2015.

### `arquitecturas/resiliencia-y-cap`

- **`<Profundizar>`:** PACELC: aun sin partición hay que elegir entre latencia y consistencia. Mamparos (*bulkheads*) y descarte de carga como complemento del breaker.
- **Ejercicio `emparejar`:** Patrón con falla que contiene: timeout, reintento con jitter, circuit breaker, bulkhead, descarte de carga.
- **Ejercicio `ordenar`:** Ciclo del breaker: las fallas superan el umbral → el breaker se abre y rechaza rápido → vence la espera → pasa un pedido de prueba → la prueba sale bien y vuelve a dejar pasar todo.
- **Ejes de trivia:** "dos de tres"; reintentos que multiplican; jitter; PACELC; timeout mayor que el de quien llama.
- **Fuentes candidatas:** Abadi, "Consistency Tradeoffs in Modern Distributed Database System Design", *IEEE Computer*, 2012, DOI 10.1109/MC.2012.33; Nygard, *Release It!*, 2.ª ed..

## servidores

### `servidores/linux-procesos-systemd-logs`

- **`<Profundizar>`:** Señales, `cgroups` y el OOM killer: por qué un servicio muere sin decir nada, cómo se ve en `journalctl -k` y qué hacen `MemoryMax=` y `CPUQuota=`.
- **Ejercicio `emparejar`:** Señal con efecto: SIGTERM, SIGKILL, SIGHUP, SIGSTOP.
- **Ejercicio `ordenar`:** Diagnóstico de un servicio caído: ver el estado → leer el log de la unidad → confirmar la causa en el log del kernel → corregir → resetear el contador → arrancar → verificar.
- **Ejes de trivia:** código 137; proceso en D; zombi; límite de arranques; journal en memoria.
- **Fuentes candidatas:** Kerrisk, *The Linux Programming Interface*, cap. 20 a 22; `man systemd.resource-control`; documentación del kernel, cgroup v2.

### `servidores/monitoreo-y-alertas`

- **`<Profundizar>`:** Métodos USE y RED, y presupuesto de error: alertar por velocidad de consumo en vez de por umbral fijo, con una cuenta para un SLO de 99,9 %.
- **Ejercicio `numerico`:** SLO 99,9 % a 30 días: presupuesto 43,2 min. Si la tasa de error es 1 %, ¿en cuántos días se agota? (velocidad 10×, 3 días).
- **Ejercicio `emparejar`:** Señal con métrica: latencia → p95; tráfico → pedidos/s; errores → % de 5xx; saturación → cola de disco.
- **Ejes de trivia:** load alto con CPU baja; promedio contra p99; alerta sin acción; velocidad de consumo; memoria "usada" por caché.
- **Fuentes candidatas:** Beyer y otros, *The Site Reliability Workbook*, cap. 5; Gregg, *Systems Performance*, 2.ª ed., cap. 2.

### `servidores/backups-rpo-rto`

- **`<Profundizar>`:** Completo, diferencial e incremental: cuánto ocupa y qué hace falta para restaurar cada uno; copia inmutable y retención abuelo-padre-hijo.
- **Ejercicio `numerico`:** Completo el domingo (100 GB) e incrementales diarios de 5 GB. Falla el jueves antes del respaldo: ¿cuántos archivos hacen falta? (completo + lun, mar, mié = 4) y cuántos GB (115).
- **Ejercicio `ordenar`:** Restaurar una base: aislar → elegir punto → restaurar completo → aplicar incrementales → verificar → medir tiempo → volver a servicio.
- **Ejes de trivia:** réplica no es backup; incremental roto en el medio; inmutable; RPO contra RTO; respaldo nunca probado.
- **Fuentes candidatas:** NIST SP 800-34 Rev. 1, cap. 5; PostgreSQL, "Continuous Archiving and Point-in-Time Recovery".

### `servidores/contenedores-docker`

- **`<Profundizar>`:** Qué es un contenedor por debajo: espacios de nombres, cgroups y sistema de archivos por capas. De ahí salen los límites de aislamiento y por qué el orden del Dockerfile cambia el tiempo de build.
- **Ejercicio `ordenar`:** Dockerfile que aprovecha la caché: imagen base → directorio → copiar dependencias → instalarlas → copiar el código → comando.
- **Ejercicio `emparejar`:** Mecanismo con lo que aísla: espacio de PID, de red, de montaje, cgroup.
- **Ejes de trivia:** contenedor contra máquina virtual; EXPOSE; root adentro; datos sin volumen; etiqueta `latest`.
- **Fuentes candidatas:** `man 7 namespaces` y `man 7 cgroups`; Docker, "Building best practices"; NIST SP 800-190.

## matematica-fisica

### `matematica-fisica/derivadas-y-gradiente`

- **`<Profundizar>`:** Polinomio de Taylor: aproximar una función cerca de un punto, con el error de sen x ≈ x para 0,1 rad (≈ 0,00017) y su uso en calculadoras y física. Sumar regla de la cadena en dos variables.
- **Ejercicio `emparejar`:** Función con derivada: x³, sen x, eˣ, ln x (las respuestas van en texto plano: 3x², cos x, eˣ, 1/x).
- **Ejercicio `numerico`:** Taylor de orden 2 de eˣ en 0, evaluado en 0,2: 1,22 (exacto ≈ 1,2214).
- **Ejes de trivia:** derivada cero sin extremo; dirección del gradiente; tasa que diverge; orden de Taylor y error; derivable implica continua, no al revés.
- **Fuentes candidatas:** OpenStax *Calculus* vol. 2, §6.3; Stewart, capítulo de series de Taylor.

### `matematica-fisica/vectores-y-matrices`

- **`<Profundizar>`:** Sistemas lineales por Gauss: una solución, infinitas o ninguna, vistos como planos; rango; y por qué no se invierte la matriz para resolver.
- **Ejercicio `ordenar`:** Pasos de Gauss-Jordan para un sistema de 3×3 dado (con las operaciones de fila ya escritas y un único orden válido).
- **Ejercicio `emparejar`:** Matriz con efecto: identidad, reflexión, proyección, cizalla.
- **Ejes de trivia:** determinante cero y sistema; orden del producto; rango; proyección no se deshace; determinante negativo.
- **Fuentes candidatas:** Strang, *Introduction to Linear Algebra*, cap. 2; MIT OCW 18.06SC, unidad 1.

### `matematica-fisica/grafos`

- **`<Profundizar>`:** Árbol generador mínimo (Kruskal) contra camino mínimo: cablear barrios no es lo mismo que ir de un barrio a otro. Agregar componentes conexas y grado.
- **Ejercicio `ordenar`:** Kruskal sobre un grafo de 5 aristas con pesos distintos: ordenar las que se agregan.
- **Ejercicio `emparejar`:** Problema con algoritmo: menos trasbordos → BFS; ruta más barata → Dijkstra; orden de instalación → topológico; cablear todo al menor costo → árbol generador mínimo.
- **Ejes de trivia:** Dijkstra con pesos negativos; suma de grados = 2E; árbol de n nodos tiene n − 1 aristas; ciclo en dependencias; MST contra camino mínimo.
- **Fuentes candidatas:** Cormen y otros, cap. 21; MIT OCW 6.046J, clase de árbol generador mínimo.

### `matematica-fisica/senales-frecuencia-ruido`

- **`<Profundizar>`:** Transformada discreta de Fourier: resolución en frecuencia fs/N, ventana y fuga espectral, con una nota de 440 Hz grabada un segundo.
- **Ejercicio `numerico`:** fs = 8000 Hz y N = 1024: separación entre líneas = 7,8125 Hz.
- **Ejercicio `emparejar`:** Efecto con causa: alias, recorte (clipping), fuga espectral, ruido de cuantización.
- **Ejes de trivia:** 0,95 fs aparece como 0,05 fs; duplicar potencia no duplica capacidad; dB de potencia; fs/N; el antialias va antes del conversor.
- **Fuentes candidatas:** Smith, *The Scientist and Engineer's Guide to DSP* (libre), cap. 8 y 9; Oppenheim y Schafer, *Discrete-Time Signal Processing*.

## probabilidad-estadistica

### `probabilidad-estadistica/variables-y-distribuciones`

- **`<Profundizar>`:** Esperanza y varianza de sumas, covarianza y dos variables a la vez; y colas pesadas: cuándo el promedio tarda mucho en estabilizarse (tamaños de archivos, incidentes).
- **Ejercicio `emparejar`:** Situación con modelo: fallas en 50 servidores → binomial; llamadas por hora → Poisson; tiempo hasta la próxima llamada → exponencial; error de medición → normal.
- **Ejercicio `numerico`:** Tiempo entre llamadas exponencial con media 10 min: P(esperar más de 20) = e⁻² ≈ 0,135.
- **Ejes de trivia:** sin memoria; Poisson: media = varianza; independencia y covarianza cero; varianza de una suma; sin reposición.
- **Fuentes candidatas:** MIT OCW 18.05, clases 4 a 7; Ross, *Introduction to Probability and Statistics for Engineers and Scientists*, cap. 4 y 5.

### `probabilidad-estadistica/tcl-e-intervalos`

- **`<Profundizar>`:** Bootstrap: remuestrear los propios datos para dar un intervalo de la mediana, cuando no hay fórmula. Con sus límites (muestra chica, dependencia).
- **Ejercicio `ordenar`:** Bootstrap: tomar la muestra → remuestrear con reposición del mismo tamaño → calcular la mediana → repetir miles de veces → tomar percentiles 2,5 y 97,5.
- **Ejercicio `opcion-multiple`:** ¿Qué hace falta para achicar el margen a un tercio? (9 veces más datos).
- **Ejes de trivia:** qué significa 95 %; el TCL no vuelve normales a los datos; n = 30 no es mágico; muestra sesgada y grande; bootstrap no crea información.
- **Fuentes candidatas:** Efron, 1979, DOI 10.1214/aos/1176344552; MIT OCW 18.05, clase de bootstrap.

### `probabilidad-estadistica/pruebas-de-hipotesis-ab`

- **`<Profundizar>`:** Muchas comparaciones: Bonferroni contra Benjamini-Hochberg, con diez valores p en una tabla. Y diseño: unidad de asignación y chequeo de proporción de la muestra.
- **Ejercicio `ordenar`:** Diseño de un A/B: hipótesis y métrica → efecto mínimo que importa → tamaño de muestra → asignar al azar → esperar hasta el final → analizar → decidir.
- **Ejercicio `emparejar`:** Concepto con definición: error I, error II, potencia, valor p.
- **Ejes de trivia:** valor p; mirar antes de tiempo; 20 métricas; significativo y chiquito; no rechazar no prueba igualdad.
- **Fuentes candidatas:** Benjamini y Hochberg, 1995, DOI 10.1111/j.2517-6161.1995.tb02031.x; Kohavi, Tang y Xu, *Trustworthy Online Controlled Experiments*.

### `probabilidad-estadistica/bayes-falsos-positivos`

- **`<Profundizar>`:** Inferencia bayesiana con datos: distribución Beta para una tasa de conversión, antes y después de ver 3 ventas en 20 visitas; intervalo creíble contra intervalo de confianza.
- **Ejercicio `numerico`:** Previa Beta(1,1), 3 éxitos en 20: media posterior = 4/22 ≈ 0,182.
- **Ejercicio `emparejar`:** La fórmula a la izquierda y el término a la derecha (el desplegable no admite fórmulas): sensibilidad, especificidad, valor predictivo positivo, prevalencia.
- **Ejes de trivia:** sensibilidad no es VPP; prevalencia baja; previa; evidencia dependiente; creíble contra confianza.
- **Fuentes candidatas:** MIT OCW 18.05, clases de actualización bayesiana; Gelman y otros, *Bayesian Data Analysis*, 3.ª ed. (PDF libre de los autores), cap. 2.

## soporte

### `soporte/itil-incidente-problema-cambio`

- **`<Profundizar>`:** Análisis de causa: cinco porqués, espina de pescado y sus límites (los sistemas complejos rara vez tienen una sola raíz), con un caso llevado hasta el cambio.
- **Ejercicio `emparejar`:** Registro con ejemplo: incidente, problema, cambio, solicitud de servicio, error conocido.
- **Ejercicio `ordenar`:** De la tercera caída al arreglo: restaurar el servicio → abrir el problema con los incidentes vinculados → hallar la causa → registrar el error conocido → pedir el cambio → implementarlo → verificar y cerrar.
- **Ejes de trivia:** objetivo del incidente; cuándo cerrar un problema; cambio estándar; solicitud contra incidente; límite de los cinco porqués.
- **Fuentes candidatas:** Card, "The problem with '5 whys'", *BMJ Quality & Safety*, 2017, DOI 10.1136/bmjqs-2016-005849; Cook, "How Complex Systems Fail".

### `soporte/troubleshooting-metodico`

- **`<Profundizar>`:** Cuando la falla es intermitente: cambiar una cosa por vez, línea de tiempo, correlacionar con registros y saber cuántas repeticiones hacen falta para creer que se arregló.
- **Ejercicio `ordenar`:** De abajo hacia arriba: enlace → dirección IP → puerta de enlace → IP externa → DNS → aplicación.
- **Ejercicio `numerico`:** La falla aparece en 1 de cada 10 intentos. ¿Cuántas pruebas seguidas sin falla para tener 95 % de confianza? ln 0,05 / ln 0,9 ≈ 28,4 → 29.
- **Ejes de trivia:** mitad por mitad; ping bien no prueba todo; cambiar dos cosas juntas; correlación en el log; falla intermitente "arreglada".
- **Fuentes candidatas:** Agans, *Debugging: The 9 Indispensable Rules*; RFC 1122; Zeller, *Why Programs Fail* (depuración delta).

### `soporte/prioridad-y-sla`

- **`<Profundizar>`:** Orden de atención y espera: prioridad estricta y hambruna de los P4; envejecimiento; y la ley de Little para saber cuánto espera un ticket con 120 abiertos y 30 cierres por día (4 días).
- **Ejercicio `numerico`:** 120 tickets abiertos, 30 cierres por día: tiempo medio = 4 días.
- **Ejercicio `ordenar`:** Ordenar cinco tickets con impacto y urgencia dados según la matriz del tema (sin empates).
- **Ejes de trivia:** orden de llegada; SLO contra SLA; 99,9 % en minutos; hambruna de baja prioridad; cumplir el SLA con el usuario enojado.
- **Fuentes candidatas:** Little, 1961, DOI 10.1287/opre.9.3.383; Beyer y otros, *Site Reliability Engineering* (libre), cap. 4.

### `soporte/comunicacion-kb-postmortem`

- **`<Profundizar>`:** Sesgo de retrospectiva y factores contribuyentes: por qué "error humano" es el comienzo del análisis y no el final; cómo redactar una línea de tiempo sin juzgar.
- **Ejercicio `ordenar`:** Post-mortem: juntar datos → línea de tiempo → impacto → factores contribuyentes → acciones con dueño y fecha → revisión → publicar.
- **Ejercicio `emparejar`:** Frase con reescritura: "X se equivocó", "tener más cuidado", "todo mal", "ya está".
- **Ejes de trivia:** error humano; acción verificable; cada cuánto avisar; retrospectiva; artículo que nadie encuentra.
- **Fuentes candidatas:** Dekker, *The Field Guide to Understanding 'Human Error'*; Beyer y otros, *Site Reliability Engineering*, cap. 15; Fischhoff, 1975, DOI 10.1037/0096-1523.1.3.288.
