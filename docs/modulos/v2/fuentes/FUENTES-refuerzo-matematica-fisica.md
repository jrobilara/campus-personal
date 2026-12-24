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
