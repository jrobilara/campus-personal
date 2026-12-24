# Plan · Ampliación de las áreas de v1 (19 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

Los temas nuevos siguen después de los 4 de v1: el orden arranca en 5. No repiten lo que ya está: antes de escribir, leer los cuatro temas del área.

## analisis-datos (+3)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `series-de-tiempo` | Series de tiempo: tendencia, estación y ruido | 3670 |
| 6 | `modelo-relacional` | Modelo relacional: normalizar, claves y transacciones | 3636 |
| 7 | `warehouse-y-nosql` | Data warehouse, NoSQL y el resto del zoológico | 3641 |

`*` = programa sin leer: va solo por nombre.

### 5. Series de tiempo: tendencia, estación y ruido

`analisis-datos/series-de-tiempo` · orden 5 · nivel `intermedio`

- **Caso real:** Diciembre vendió 40 % más que noviembre y el gerente pide un premio para el equipo. Diciembre vende 40 % más todos los años.
- **No puede faltar:** orden temporal como dato; tendencia, estacionalidad y resto; descomposición aditiva y multiplicativa; comparar contra el mismo mes del año anterior; promedio móvil; autocorrelación; pronósticos de base (último valor, último año); suavizado exponencial; validar hacia adelante; MAE y MAPE con sus trampas; valores ajustados por inflación.
- **Errores típicos:** mezclar futuro y pasado al validar; ajustar una recta a datos estacionales; creer que un promedio móvil pronostica; MAPE con valores cercanos a cero; leer pesos corrientes como crecimiento.
- **Materias:** 3670 Ciencia de Datos.
- **Prerrequisitos:** `analisis-datos/limpieza-y-eda`, `analisis-datos/regresion-y-causalidad`.
- **Simulador:** SimDatos `ventas-mensuales` con vista `lineas` ; SimSerieTemporal `alertas` escenario `disco-llenandose` (extrapolar).
- **Fuentes candidatas:**
  - Hyndman y Athanasopoulos, *Forecasting: Principles and Practice*, 3.ª ed. (libre), cap. 2, 3, 5 y 8
  - NIST/SEMATECH *e-Handbook*, §6.4
  - INDEC, metodología del IPC (para deflactar)

### 6. Modelo relacional: normalizar, claves y transacciones

`analisis-datos/modelo-relacional` · orden 6 · nivel `intermedio`

- **Caso real:** Un cliente se mudó. En la planilla su dirección está en 31 filas y alguien corrigió 30. El camión fue a la otra.
- **No puede faltar:** relación, tupla, clave primaria y foránea; modelo entidad-relación; dependencias funcionales; 1FN, 2FN, 3FN y BCNF con un ejemplo que se va partiendo; cuándo desnormalizar; álgebra relacional: seleccionar, proyectar y juntar; vistas y procedimientos; transacción y ACID; niveles de aislamiento y anomalías; índice B-tree y leer un plan de ejecución.
- **Errores típicos:** "normalizar es partir en muchas tablas"; `NULL = NULL`; poner un índice en cada columna; creer que ACID implica serializable por defecto.
- **Materias:** 3636 Bases de Datos.
- **Candidatas:** 3641 Bases de Datos Aplicada. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `analisis-datos/sql-analitico`.
- **Simulador:** SimAlgoritmo `buscar` (índice contra recorrido) ; SimTablaSQL `group-by`.
- **Fuentes candidatas:**
  - Codd, 1970, DOI 10.1145/362384.362685
  - Silberschatz, Korth y Sudarshan, *Database System Concepts*, 7.ª ed., cap. 2, 6, 7, 14 y 17
  - PostgreSQL, manual vigente: "Transaction Isolation" y "Using EXPLAIN"

### 7. Data warehouse, NoSQL y el resto del zoológico

`analisis-datos/warehouse-y-nosql` · orden 7 · nivel `intermedio`

- **Caso real:** El tablero del directorio y la caja del local usan la misma base. A las 11 se abre el tablero y se congelan las cajas.
- **No puede faltar:** operar contra analizar (OLTP y OLAP); esquema estrella: hechos y dimensiones, grano; ETL y ELT; almacenamiento por filas y por columnas; data lake; minería de datos y KDD como proceso; NoSQL: clave-valor, documento, columna ancha y grafo; ACID contra BASE; modelar en MongoDB: embeber o referenciar; elegir por patrón de acceso.
- **Errores típicos:** "NoSQL es sin esquema y más rápido"; no definir el grano; sumar medidas no aditivas (saldos, porcentajes); usar un lake sin catálogo.
- **Materias:** 3641 Bases de Datos Aplicada.
- **Candidatas:** 3670 Ciencia de Datos. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `analisis-datos/modelo-relacional`.
- **Simulador:** SimTablaSQL `group-by` sobre `ventas` (editable).
- **Fuentes candidatas:**
  - Kimball y Ross, *The Data Warehouse Toolkit*, 3.ª ed., cap. 1 a 3
  - Abadi, Madden y Hachem, "Column-Stores vs. Row-Stores", SIGMOD 2008, DOI 10.1145/1376616.1376712
  - Fayyad y otros, "From Data Mining to Knowledge Discovery", *AI Magazine*, 1996
  - manual de MongoDB, "Data Modeling"

## arquitecturas (+2)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `apis` | Diseñar una API que no te odien | 3660 |
| 6 | `datos-distribuidos` | Datos distribuidos: réplicas, particiones y consenso | 3641 |

`*` = programa sin leer: va solo por nombre.

### 5. Diseñar una API que no te odien

`arquitecturas/apis` · orden 5 · nivel `intermedio`

- **Caso real:** Cambiaste el nombre de un campo en la respuesta. A los diez minutos llaman de dos empresas: sus sistemas dejaron de facturar.
- **No puede faltar:** recurso, representación y las restricciones de REST; métodos y códigos bien usados; paginar con cursor; errores con formato estándar; versionar y no romper compatibilidad; idempotencia con clave; autenticar contra autorizar; OAuth 2.0 en un dibujo; límites de uso; OpenAPI; REST, gRPC, GraphQL y eventos: cuándo cada uno; SOAP como herencia.
- **Errores típicos:** devolver 200 con un error adentro; verbos en la URL; "REST es JSON por HTTP"; exponer ids y confiar en que nadie los cambie; paginar por desplazamiento con datos que se mueven.
- **Materias:** 3660 Sistemas Operativos Avanzados.
- **Candidatas:** 3653 Arquitecturas de Sistemas Software. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `arquitecturas/sincrono-vs-asincrono`, `redes-seguridad/http-y-tls`.
- **Simulador:** SimFlujo `sincrono-vs-asincrono` ; SimFlujo `balanceador` (límite de uso).
- **Fuentes candidatas:**
  - Fielding, tesis doctoral, UC Irvine, 2000, cap. 5
  - RFC 9110 y RFC 9457 (errores)
  - RFC 6749 y RFC 9700 (OAuth 2.0 y sus buenas prácticas)
  - especificación OpenAPI vigente
- **De reserva:** OWASP API Security Top 10.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

### 6. Datos distribuidos: réplicas, particiones y consenso

`arquitecturas/datos-distribuidos` · orden 6 · nivel `avanzado`

- **Caso real:** El usuario cambia su foto, recarga y ve la vieja. Recarga otra vez y ve la nueva. Una tercera, y vuelve la vieja.
- **No puede faltar:** replicar con líder, síncrono y asíncrono; retraso de réplica y leer lo que uno escribió; varios líderes y sin líder; quórum W + R > N y su letra chica; particionar por rango y por hash; hash consistente; transacción distribuida: confirmación en dos fases y su bloqueo; saga y outbox; consenso y elección de líder con Raft; relojes que mienten.
- **Errores típicos:** "W + R > N da consistencia fuerte" sin condiciones; ordenar eventos por la hora de cada máquina; "la réplica es el backup"; partir por fecha y crear un punto caliente.
- **Materias:** 3641 Bases de Datos Aplicada.
- **Prerrequisitos:** `arquitecturas/resiliencia-y-cap`, `analisis-datos/modelo-relacional`.
- **Simulador:** SimFlujo `sincrono-vs-asincrono` (réplica síncrona contra asíncrona) ; SimMaquinaEstados `circuit-breaker` solo si suma.
- **Fuentes candidatas:**
  - Ongaro y Ousterhout, "In Search of an Understandable Consensus Algorithm", USENIX ATC 2014
  - DeCandia y otros, "Dynamo", SOSP 2007, DOI 10.1145/1294261.1294281
  - Kleppmann, *Designing Data-Intensive Applications*, cap. 5, 6, 8 y 9
  - Lamport, 1978, DOI 10.1145/359545.359563
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## servidores (+2)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `scripting` | Scripting: automatizar sin romper todo | 3654 |
| 6 | `virtualizacion-y-nube` | Virtualización y nube | 3654 |

`*` = programa sin leer: va solo por nombre.

### 5. Scripting: automatizar sin romper todo

`servidores/scripting` · orden 5 · nivel `intermedio`

- **Caso real:** `rm -rf "$DIR/"*` anduvo un año. Una noche la variable vino vacía.
- **No puede faltar:** cuándo un script y cuándo otra cosa; Bash: comillas, `set -euo pipefail` y sus límites, códigos de salida, tuberías; `grep`, `awk` y `sed` con tres recetas; PowerShell: objetos en vez de texto; idempotencia; simulacro (`--dry-run`); trampa y limpieza con `trap`; candado con `flock`; tareas programadas; ShellCheck; de script a configuración declarada (Ansible).
- **Errores típicos:** variables sin comillas; recorrer la salida de `ls`; creer que `set -e` corta siempre; claves escritas en el script; probar por primera vez en producción.
- **Materias:** 3654 Virtualización de Hardware.
- **Prerrequisitos:** `servidores/linux-procesos-systemd-logs`.
- **Simulador:** SimMaquinaEstados `proceso-linux` (códigos de salida y señales) ; SimMaquinaEstados `unidad-systemd` (tarea programada que falla).
- **Fuentes candidatas:**
  - *GNU Bash Reference Manual*
  - GNU Awk, *GAWK: Effective AWK Programming*
  - Microsoft Learn, documentación de PowerShell
  - MIT, *The Missing Semester*
- **De reserva:** POSIX.1-2024, Shell & Utilities.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

### 6. Virtualización y nube

`servidores/virtualizacion-y-nube` · orden 6 · nivel `intermedio`

- **Caso real:** El servidor de contabilidad corre en una PC de 2012 debajo de un escritorio. Nadie se anima a apagarla. Existe una forma de meterla entera en un archivo.
- **No puede faltar:** hipervisor tipo 1 y 2; atrapar y emular, ayuda del hardware (VT-x, AMD-V); máquina virtual contra contenedor; sobreasignar CPU y memoria; migración en vivo e instantáneas (que no son backup); almacenamiento: RAID, NAS, SAN y qué falla cubre cada RAID; nube: cinco características y modelos IaaS, PaaS y SaaS del NIST; responsabilidad compartida; región y zona; infraestructura como código; la factura: instancia, disco y salida de datos.
- **Errores típicos:** "la nube es más barata" sin cuenta; tratar snapshot o RAID como backup; creer que el proveedor se ocupa de tu seguridad; confundir elástico con infinito.
- **Materias:** 3654 Virtualización de Hardware.
- **Candidatas:** 3660 Sistemas Operativos Avanzados. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `servidores/contenedores-docker`.
- **Simulador:** SimFlujo `balanceador` (escalar y pagar) ; SimSerieTemporal `alertas` escenario `carga-sostenida` (sobreasignación).
- **Fuentes candidatas:**
  - NIST SP 800-145 (definición de nube)
  - Popek y Goldberg, 1974, DOI 10.1145/361011.361073
  - Arpaci-Dusseau, *OSTEP*, cap. 38 (RAID) y apéndice de máquinas virtuales
  - Barroso y otros, *The Datacenter as a Computer*
- **De reserva:** documentación de KVM/libvirt.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## matematica-fisica (+7)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `logica-e-induccion` | Lógica, conjuntos e inducción | 3621 |
| 6 | `mecanica` | Mecánica: Newton, energía y movimiento | 3628 |
| 7 | `integrales-y-edo` | Integrales y ecuaciones diferenciales | 3633, 3639 |
| 8 | `autovalores` | Autovalores, bases y proyecciones | 3645 |
| 9 | `campos-electromagneticos` | Campos eléctricos y magnéticos | 3634 |
| 10 | `metodos-numericos` | Métodos numéricos: resolver con la computadora | 3662 |
| 11 | `optimizacion` | Optimización: lo mejor posible con lo que hay | 3639 |

`*` = programa sin leer: va solo por nombre.

### 5. Lógica, conjuntos e inducción

`matematica-fisica/logica-e-induccion` · orden 5 · nivel `basico`

- **Caso real:** "Si no es administrador o no tiene permiso, denegar." Cambiaron un "o" por un "y" y durante una semana entró cualquiera.
- **No puede faltar:** proposición, conectivos y tabla de verdad; implicación, contrarrecíproca y recíproca; cuantificadores y su negación; conjuntos y operaciones; relaciones: equivalencia y orden; demostrar: directa, por absurdo e inducción; inducción como invariante de un bucle; divisibilidad, módulo y mcd con Euclides.
- **Errores típicos:** tomar la recíproca por equivalente; negar "todos" como "ninguno"; inducción sin caso base; "o" exclusivo por costumbre del idioma.
- **Materias:** 3621 Matemática Discreta.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimLogica `compuertas`.
- **Fuentes candidatas:**
  - Lehman, Leighton y Meyer, *Mathematics for Computer Science* (libre, MIT), cap. 1 a 5 y 9
  - MIT OCW 6.042J
  - Rosen, *Discrete Mathematics and Its Applications*, cap. 1, 2, 4 y 5

### 6. Mecánica: Newton, energía y movimiento

`matematica-fisica/mecanica` · orden 6 · nivel `intermedio`

- **Caso real:** A 60 km/h el auto frena en unos metros. A 120 km/h, el doble de velocidad, no necesita el doble de distancia: necesita cuatro veces más.
- **No puede faltar:** medir y error de medición; posición, velocidad y aceleración; caída libre y proyectil; las tres leyes y el diagrama de cuerpo libre; rozamiento; trabajo, energía cinética y potencial, potencia; conservación y cuándo no vale; cantidad de movimiento y choques; cuerpo rígido: torque, momento de inercia y rodadura; oscilador armónico.
- **Errores típicos:** "si se mueve, hay una fuerza que lo empuja"; peso y normal como par acción-reacción; velocidad cero implica aceleración cero; usar conservación de energía mecánica con rozamiento; "fuerza centrífuga" sin aclarar el marco.
- **Materias:** 3628 Física I.
- **Prerrequisitos:** `matematica-fisica/derivadas-y-gradiente`.
- **Simulador:** SimMovimiento `proyectil`, `plano` y `oscilador`.
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 1, cap. 1 a 12 y 15
  - MIT OCW 8.01SC *Classical Mechanics*
  - Resnick, Halliday y Krane, *Física* vol. 1

### 7. Integrales y ecuaciones diferenciales

`matematica-fisica/integrales-y-edo` · orden 7 · nivel `intermedio`

- **Caso real:** El caudalímetro te dice litros por minuto a cada instante. El jefe quiere saber cuántos litros entraron. Y si el tanque además pierde, cuánto va a haber mañana.
- **No puede faltar:** integral como suma que se afina; teorema fundamental; primitivas, sustitución y partes; área entre curvas y volumen de revolución; integral impropia (la cola de una distribución); integral doble como volumen; ecuación diferencial: decir cómo cambia algo; variables separables; crecimiento, enfriamiento y RC; lineal de primer orden; condición inicial; campo de pendientes.
- **Errores típicos:** olvidar la constante; "integral = área" sin signo; separar variables y perder la solución constante; confundir valor promedio con suma.
- **Materias:** 3633 Análisis Matemático II; 3639 Análisis Matemático III.
- **Prerrequisitos:** `matematica-fisica/derivadas-y-gradiente`.
- **Simulador:** SimTransitorio `rc` (una EDO que se ve) ; SimDistribucion `normal` con `mostrarIntervalo` (área).
- **Fuentes candidatas:**
  - OpenStax *Calculus* vol. 1, cap. 5 y 6, y vol. 2, cap. 3 y 4
  - OpenStax *Calculus* vol. 3, §5.1 y 5.2
  - MIT OCW 18.01SC y 18.03SC
  - Stewart, *Cálculo de una variable*

### 8. Autovalores, bases y proyecciones

`matematica-fisica/autovalores` · orden 8 · nivel `avanzado`

- **Caso real:** Un buscador tiene que decidir qué página va primero entre millones que se apuntan entre sí. La respuesta es el autovector de una matriz.
- **No puede faltar:** espacio vectorial, subespacio, independencia, base y dimensión; transformación y su matriz en otra base; polinomio característico; diagonalizar y potencias Aⁿ; cuándo no se puede; matriz simétrica; producto interno, proyección ortogonal y distancia a un subespacio; mínimos cuadrados como proyección; PageRank y componentes principales como cierre.
- **Errores típicos:** "toda matriz se diagonaliza"; confundir multiplicidad algebraica y geométrica; proyectar con base no ortogonal como si lo fuera; creer que autovalor 0 significa que no hay autovector.
- **Materias:** 3645 Álgebra y Geometría Analítica II.
- **Prerrequisitos:** `matematica-fisica/vectores-y-matrices`.
- **Simulador:** SimTransformacion2D con `mostrarAutovectores` y `editable`.
- **Fuentes candidatas:**
  - MIT OCW 18.06SC *Linear Algebra* (Strang), unidades 2 y 3
  - Deisenroth, Faisal y Ong, *Mathematics for Machine Learning* (libre), cap. 2 a 4
  - Bryan y Leise, "The $25,000,000,000 Eigenvector", *SIAM Review* 48(3), 2006, DOI 10.1137/050623280
  - Grossman, *Álgebra lineal*
- **Ojo:** El tema `vectores-y-matrices` ya define autovector y resuelve [[3,1],[1,3]]: arrancar desde ahí con otra matriz.

### 9. Campos eléctricos y magnéticos

`matematica-fisica/campos-electromagneticos` · orden 9 · nivel `intermedio`

- **Caso real:** Apoyás el celular en una base y se carga sin que ningún cable lo toque. Entre los dos hay un campo que cambia miles de veces por segundo.
- **No puede faltar:** carga y Coulomb; campo y líneas; flujo y Gauss con un caso simétrico; potencial y energía; capacitor; fuerza magnética sobre carga y cable; Biot-Savart y Ampère (cable y solenoide); Faraday y Lenz; inductancia; Maxwell como cierre narrado y onda electromagnética; apantallar (jaula de Faraday).
- **Errores típicos:** "las líneas de campo son trayectorias"; campo cero implica potencial cero; "el imán hace trabajo sobre la carga"; usar Gauss sin simetría para despejar el campo; equivocar el signo de Lenz.
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `matematica-fisica/integrales-y-edo`, `matematica-fisica/mecanica`.
- **Simulador:** SimTransitorio `rl` ; SimAlterna `rlc` (campo que cambia).
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, cap. 5 a 8 y 11 a 14
  - MIT OCW 8.02 *Electricity and Magnetism*
  - Purcell y Morin, *Electricity and Magnetism*, 3.ª ed.
- **Ojo:** Pedido al director: no hay simulador de líneas de campo; un SVG propio en la intuición lo cubre.

### 10. Métodos numéricos: resolver con la computadora

`matematica-fisica/metodos-numericos` · orden 10 · nivel `intermedio`

- **Caso real:** La calculadora saca raíces cuadradas en un instante y solo sabe sumar, restar, multiplicar y dividir. El truco tiene más de dos mil años.
- **No puede faltar:** error absoluto, relativo, de truncamiento y de redondeo; cancelación; bisección, Newton-Raphson y secante; convergencia y cuándo falla; interpolación y su peligro en los bordes; derivar con diferencias (el paso óptimo no es el más chico); trapecios y Simpson; Euler y Runge-Kutta 4; sistemas lineales y mal condicionamiento.
- **Errores típicos:** "más chico el paso, mejor"; Newton cerca de derivada cero; comparar con tolerancia absoluta números enormes; restar números casi iguales; confiar en Euler con pasos grandes.
- **Materias:** 3662 Matemática Aplicada.
- **Prerrequisitos:** `matematica-fisica/derivadas-y-gradiente`, `matematica-fisica/integrales-y-edo`, `informatica/sistemas-de-numeracion`.
- **Simulador:** SimFuncion `tangente` con `cubica` (Newton a mano) ; SimBits `flotante`.
- **Fuentes candidatas:**
  - MIT OCW 18.330 *Introduction to Numerical Analysis*
  - Burden y Faires, *Análisis numérico*, cap. 1 a 5
  - Goldberg, 1991, DOI 10.1145/103162.103163
  - Trefethen y Bau, *Numerical Linear Algebra* (condicionamiento)

### 11. Optimización: lo mejor posible con lo que hay

`matematica-fisica/optimizacion` · orden 11 · nivel `avanzado`

- **Caso real:** Tenés 40 horas de costura y 60 metros de tela. Hacés mochilas y riñoneras. ¿Cuántas de cada una? A ojo se pierde plata.
- **No puede faltar:** función objetivo, variables y restricciones; extremos libres con hessiano; extremos condicionados y multiplicadores de Lagrange, con el multiplicador como precio; programación lineal en dos variables: región y vértices; simplex como paseo por vértices; dualidad en una idea; entera y por qué redondear falla; convexidad; exacto contra heurística.
- **Errores típicos:** buscar el óptimo lineal en el interior; redondear la solución entera; olvidar la frontera; usar Lagrange sin verificar si es máximo o mínimo.
- **Materias:** 3639 Análisis Matemático III.
- **Prerrequisitos:** `matematica-fisica/derivadas-y-gradiente`, `matematica-fisica/vectores-y-matrices`.
- **Simulador:** SimFuncion `descenso` con `doble-pozo` ; SimAprendizaje `genetico` (comparar con heurística).
- **Fuentes candidatas:**
  - OpenStax *Calculus* vol. 3, §4.7 y 4.8
  - MIT OCW 15.053 *Optimization Methods in Management Science*
  - Boyd y Vandenberghe, *Convex Optimization* (libre), cap. 1 y 4
  - Hillier y Lieberman, *Introducción a la investigación de operaciones*

## probabilidad-estadistica (+3)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `combinatoria` | Combinatoria: contar sin enumerar | 3621, 3651 |
| 6 | `muestreo-anova-y-efecto` | Muestreo, ANOVA y tamaño del efecto | 3656 |
| 7 | `monte-carlo-markov-y-colas` | Monte Carlo, Markov y colas | — |

`*` = programa sin leer: va solo por nombre.

### 5. Combinatoria: contar sin enumerar

`probabilidad-estadistica/combinatoria` · orden 5 · nivel `basico`

- **Caso real:** En una oficina de 23 personas, apostás que dos cumplen años el mismo día. Ganás un poco más de la mitad de las veces.
- **No puede faltar:** regla de la suma y del producto; permutaciones, variaciones y combinaciones; con y sin repetición; ¿importa el orden?; coeficiente binomial y Pascal; contar el complemento; inclusión-exclusión; palomar; cumpleaños y colisiones de hash; fuerza de una contraseña.
- **Errores típicos:** usar combinaciones cuando importa el orden; contar dos veces; sumar cuando hay que multiplicar; creer que hacen falta 183 personas para el 50 %.
- **Materias:** 3621 Matemática Discreta; 3651 Probabilidad y Estadística.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimDistribucion `binomial` ; SimAlgoritmo `crecimiento`.
- **Fuentes candidatas:**
  - MIT OCW 18.05 *Introduction to Probability and Statistics*, clase 1
  - Lehman, Leighton y Meyer, cap. 15
  - Rosen, cap. 6
  - Ross, *A First Course in Probability*, cap. 1

### 6. Muestreo, ANOVA y tamaño del efecto

`probabilidad-estadistica/muestreo-anova-y-efecto` · orden 6 · nivel `intermedio`

- **Caso real:** Tres turnos, tres promedios de demora distintos. ¿Un turno anda mal o es la suerte de la semana? Y si la diferencia es real, ¿es de dos segundos o de veinte minutos?
- **No puede faltar:** población, muestra y marco; muestreo simple, estratificado, por conglomerados y sistemático; sesgo de selección y de no respuesta; grupos independientes contra apareados; ANOVA de un factor con una cuenta completa; supuestos; comparaciones múltiples; medidas de efecto: diferencia, d de Cohen, riesgo relativo y odds ratio; intervalo del efecto; bayesiana en un párrafo.
- **Errores típicos:** "muestra grande, muestra buena"; leer odds ratio como riesgo relativo cuando el evento es común; ANOVA significativo implica que todos difieren; hacer todas las pruebas t de a pares sin corregir; tratar pares como independientes.
- **Materias:** 3656 Estadística Aplicada.
- **Candidatas:** 3651 Probabilidad y Estadística. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `probabilidad-estadistica/pruebas-de-hipotesis-ab`.
- **Simulador:** SimInferencia `intervalos` ; SimInferencia `ab`.
- **Fuentes candidatas:**
  - OpenIntro *Statistics*, 4.ª ed. (libre), cap. 1, 6 y 7
  - NIST/SEMATECH *e-Handbook*, §7.4 (ANOVA)
  - Wasserstein y Lazar, declaración de la ASA sobre el valor p, 2016, DOI 10.1080/00031305.2016.1154108
  - Lohr, *Sampling: Design and Analysis*

### 7. Monte Carlo, Markov y colas

`probabilidad-estadistica/monte-carlo-markov-y-colas` · orden 7 · nivel `avanzado`

- **Caso real:** El servidor está al 90 % de uso y "todavía le queda un 10 %". Los usuarios esperan diez veces más de lo que dura su pedido.
- **No puede faltar:** simular para estimar y error ∝ 1/√N; π con puntos al azar; generador con semilla; cadena de Markov: estados, matriz de transición y distribución estacionaria; proceso de Poisson y tiempos exponenciales; M/M/1: ρ, W = 1/(μ − λ) y L; ley de Little L = λW; por qué la espera explota cerca de 1; varios servidores.
- **Errores típicos:** creer que utilización y espera crecen parejo; usar M/M/1 con llegadas en ráfaga sin avisar; "la cadena recuerda todo"; una sola corrida como resultado; confundir W (en el sistema) con la espera en cola.
- **Materias:** `materias: []`.
- **Candidatas:** 3651 Probabilidad y Estadística. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `probabilidad-estadistica/variables-y-distribuciones`, `matematica-fisica/vectores-y-matrices`.
- **Simulador:** SimFlujo `cola` ; SimInferencia `tcl` (error de Monte Carlo).
- **Fuentes candidatas:**
  - Metropolis y Ulam, 1949, DOI 10.1080/01621459.1949.10483310
  - Little, 1961, DOI 10.1287/opre.9.3.383
  - MIT OCW 6.041SC *Probabilistic Systems Analysis*, procesos de Poisson y cadenas de Markov
  - Harchol-Balter, *Performance Modeling and Design of Computer Systems*

## soporte (+2)

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 5 | `soporte-remoto-seguro` | Soporte remoto y seguro | 3650 |
| 6 | `activos-y-capacidad` | Activos y capacidad: saber qué tenés y cuándo no alcanza | — |

`*` = programa sin leer: va solo por nombre.

### 5. Soporte remoto y seguro

`soporte/soporte-remoto-seguro` · orden 5 · nivel `intermedio`

- **Caso real:** "Hola, soy de sistemas, necesito que me dictes el código que te llegó." A veces es sistemas. A veces, no.
- **No puede faltar:** verificar identidad en los dos sentidos; consentimiento y aviso antes de tomar control; escritorio remoto, VPN y SSH: para qué cada uno; no exponer RDP a internet; privilegio mínimo y cuentas con nombre; elevar y volver; registro de la sesión; reseteo de clave sin pedir la clave; estafas de falso soporte; qué hacer si un usuario ya cayó; cuidar datos personales en capturas.
- **Errores típicos:** pedir la contraseña "para probar"; usar la misma cuenta de administrador para todos; dejar el acceso abierto al terminar; retar a la persona que avisó.
- **Materias:** 3650 Seguridad de la Información.
- **Candidatas:** 3643 Redes de Computadoras. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `soporte/itil-incidente-problema-cambio`, `redes-seguridad/amenazas-y-riesgo`.
- **Simulador:** SimMaquinaEstados `incidente-itil` ; SimBayes contexto `alerta-seguridad`.
- **Fuentes candidatas:**
  - NIST SP 800-46 Rev. 2 (acceso remoto)
  - CISA y otros, *Guide to Securing Remote Access Software* (2023)
  - RFC 4251 (SSH)
  - NIST SP 800-63B, versión vigente
- **De reserva:** Anderson, *Security Engineering*, capítulo de psicología y usabilidad.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

### 6. Activos y capacidad: saber qué tenés y cuándo no alcanza

`soporte/activos-y-capacidad` · orden 6 · nivel `intermedio`

- **Caso real:** Vence una licencia, se rompe un disco y hay que comprar notebooks. Las tres respuestas empiezan igual: "¿alguien sabe cuántas tenemos?".
- **No puede faltar:** inventario mínimo que se mantiene; activo contra elemento de configuración y sus relaciones; ciclo de vida y baja con borrado seguro; licencias; vida útil, garantía y reemplazo escalonado; MTBF, MTTR y disponibilidad; curva de fallas; repuestos con Poisson; capacidad: medir, proyectar y decidir con margen; costo total de propiedad.
- **Errores típicos:** inventario perfecto que nadie actualiza; MTBF leído como "dura eso"; proyectar en línea recta algo estacional; tirar discos sin borrar.
- **Materias:** `materias: []`.
- **Candidatas:** 3665 Gestión Aplicada al Desarrollo de Software II. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** `soporte/prioridad-y-sla`, `servidores/monitoreo-y-alertas`.
- **Simulador:** SimSerieTemporal `alertas` escenario `disco-llenandose` ; SimDistribucion `poisson` (repuestos).
- **Fuentes candidatas:**
  - NIST/SEMATECH *e-Handbook*, cap. 8 (confiabilidad)
  - NIST SP 800-88, revisión vigente (borrado de medios)
  - Schroeder y Gibson, "Disk Failures in the Real World", USENIX FAST 2007
  - PeopleCert, prácticas ITIL 4 de activos y de capacidad
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).
