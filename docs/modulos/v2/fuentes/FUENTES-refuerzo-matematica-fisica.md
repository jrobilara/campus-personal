# FUENTES — Refuerzo · matematica-fisica
- Escritor: v2 refuerzo (letra a) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## derivadas-y-gradiente

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | El polinomio de Taylor usa las derivadas en a, con factoriales | Profundizar | openstax-calc2 | §6.3, definición | Leí la sección por WebFetch |
| 2 | El resto es el término de orden n+1 en un punto intermedio | Profundizar | openstax-calc2 | §6.3, teorema 6.7 | Leí el teorema |
| 3 | sen x ≈ x tiene error ≤ x³/6; 0,00017 para x = 0,1 | Profundizar | openstax-calc2 | §6.3, teorema 6.7 | Cuenta propia aplicando el teorema (error real 0,000167) |
| 4 | Cadena con una variable independiente y dos intermedias | Profundizar | openstax-calc3 | §4.5, teorema 4.8 | Leí el teorema |
| 5 | Derivadas de x³, sen x, eˣ, ln x | e-parejas-derivadas-basicas | openstax-calc1 | §3.3, §3.5 (teorema 3.8), §3.9 (teoremas 3.14 y 3.15) | Leí §3.5 y §3.9; x³ es la regla de la potencia |
| 6 | p₂ de eˣ en 0,2 = 1,22 | e-taylor-exponencial | openstax-calc2 | §6.3 | Cuenta con Python |
| 7 | x³ tiene punto crítico sin extremo | q-derivada-cero-sin-extremo | openstax-calc1 | §4.3 | Leí la sección: trata x³ como punto crítico sin extremo |
| 8 | El mayor decrecimiento es en −∇f | q-direccion-mas-rapida-de-bajada | openstax-calc3 | §4.6, teorema 4.13 | Ya verificado en v1 |
| 9 | Derivable implica continua; \|x\| muestra que no al revés | q-continua-no-derivable | openstax-calc1 | §3.2, teorema 3.1 | Leí la sección |
| 10 | Taylor de orden 1 de eˣ es 1 + x | q-derivada-recta-tangente-taylor | openstax-calc2 | §6.3 | Definición |
| 11 | El error de sen x ≈ x escala con x³ | q-error-seno-a-la-mitad | openstax-calc2 | §6.3, teorema 6.7 | Cuenta propia |

### Fuentes agregadas
- `openstax-calc2`: OpenStax, *Calculus Volume 2*, §6.3. Acceso libre web.

### Números inventados o cuentas propias
- El ejemplo z = x²y de la cadena es inventado.

## vectores-y-matrices

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Tres incógnitas: intersección de planos | Profundizar | ila | §1.1 | Leí la sección; la figura muestra planos |
| 2 | Tres operaciones de fila conservan las soluciones | Profundizar | ila | §1.2.1 | Leí |
| 3 | Columna aumentada con pivote = incompatible | Profundizar, q-fila-cero-igual-cinco | ila | §1.2 | Leí |
| 4 | Variable libre = infinitas soluciones | Profundizar, q-incognita-sin-pivote | ila | §1.3 | Leí |
| 5 | Rango y teorema del rango | Profundizar, q-rango-* | ila | §2.9 | Leí |
| 6 | No conviene invertir: más cuentas y menos preciso (7x = 21) | Profundizar, q-resolver-sin-invertir | moler | §2.1 | Leí el texto del PDF |
| 7 | Solución (1, 2, 3) por Gauss-Jordan | e-orden-gauss-jordan | ila | §1.2 | Ejecutado en Python |
| 8 | Las columnas son las imágenes de la base | e-parejas-matriz-efecto | ila | §3.3 | Leí en ila §3.3.3 |

### Fuentes agregadas
- `ila`: Margalit y Rabinoff, *Interactive Linear Algebra*, web libre.
- `moler`: C. Moler, *Numerical Computing with MATLAB*, cap. 2, PDF libre.
- El plan proponía Strang (libro y OCW 18.06SC); usé fuentes que pude abrir.

### Números inventados o cuentas propias
- El sistema 3×3 es inventado.

## grafos

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Suma de grados = 2E | Profundizar, q-suma-de-grados | ocw-6042-grafos | §1.2, teorema 1.1 | Leí el PDF |
| 2 | Componentes conexas | Profundizar, q-unir-dos-componentes | ocw-6042-grafos | §2.2 | Leí; el efecto de sumar una arista está en la prueba del teorema 2.9 |
| 3 | Árbol: n-1 aristas | Profundizar, q-aristas-de-un-arbol | ocw-6042-grafos | §3.1, teorema 3.1(6) | Leí |
| 4 | Definición de MST | Profundizar, q-mst-y-camino-minimo | ocw-6046-mst | p. 1 | Leí el PDF |
| 5 | Kruskal: ordenar por peso y unir componentes distintas | Profundizar, e-orden-kruskal | ocw-6046-mst | p. 5 | Leí (el pseudocódigo tiene una errata: "=" donde va "distinto"; la prosa y la prueba hablan de unir componentes distintas) |
| 6 | Ejemplo A-B 4, B-C 4, A-C 5 | Profundizar | ocw-6046-mst | p. 1 | Cuenta a mano |
| 7 | Problema → técnica | e-parejas-problema-algoritmo | ocw-6046-mst | p. 1 (MST); resto ya citado en v1 | Cruzado con ocw-6006 |
| 8 | Bellman-Ford con pesos negativos | q-pesos-negativos-que-algoritmo | ocw-6006 | p. 1, tabla | Fuente ya verificada en v1 |

### Fuentes agregadas
- `ocw-6046-mst` y `ocw-6042-grafos`: PDF de MIT OCW, leídos con pdftotext. El plan citaba CLRS (no accesible).

### Números inventados o cuentas propias
- Los grafos de ejemplo son inventados.

## senales-frecuencia-ruido

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | La DFT de N puntos da N/2+1 frecuencias de 0 a fs/2 | Profundizar, q-linea-mas-alta-dft | smith-dsp | cap. 8, §"Notation and Format of the Real DFT" y ch8/5 | Leí las páginas web |
| 2 | Línea k = k/N de fs: separación fs/N | Profundizar, e-resolucion-dft, q-mejorar-resolucion | smith-dsp | cap. 8, §"The Frequency Domain's Independent Variable" | Leí; cuentas con Python |
| 3 | Fuga espectral, ventanas y compromiso con la resolución | Profundizar, q-ventana-para-que | smith-dsp | cap. 9, "Spectral Analysis of Signals" | Leí ch9/1 |
| 4 | Al superar el rango, el conversor satura y recorta | e-parejas-defectos-senal | bhandari-clipping | §I | Leí el PDF |
| 5 | Cuantización suma ruido; escalón más chico con más bits | e-parejas-defectos-senal, q-bits-y-cuantizacion | smith-dsp | cap. 3, "Quantization" | Leí ch3/1 |
| 6 | dB de potencia = 10 log10 | q-db-de-potencia | smith-dsp | cap. 14, ec. 14-1 | Ya verificado en v1 |

### Fuentes agregadas
- `bhandari-clipping`: arXiv:1707.06340, leído con pdftotext.
- El plan proponía Oppenheim y Schafer (no accesible).

### Números inventados o cuentas propias
- La nota de 440 Hz y los tramos de 1 s y 1024 muestras son ilustrativos.
