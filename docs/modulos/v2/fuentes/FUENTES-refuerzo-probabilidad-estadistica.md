# FUENTES — Refuerzo · probabilidad-estadistica
- Escritor: v2 refuerzo (letra a) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## variables-y-distribuciones

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Cov y Var(X+Y) | Profundizar, q-var-suma-covarianza, q-covarianza-cero | mit1805 | Reading 7b, §2 y §2.1 | Leí el PDF |
| 2 | Covarianza 0 no implica independencia (Y = X²) | Profundizar, q-covarianza-cero | mit1805 | Reading 7b, ejemplo 2 | Leí |
| 3 | E[X+Y] = E[X]+E[Y] siempre | Profundizar, q-promedio-de-una-suma | mit1805 | Reading 4b, §2.2 y §2.4 | Leí el PDF |
| 4 | Exponencial: cola, sin memoria | Profundizar, q-sin-memoria, e-espera-exponencial | mit1805 | Reading 5c, §4 | Leí el PDF |
| 5 | Cola pesada: varianza y media según α | Profundizar, q-cola-pesada-media | crovella | §2.3 | Leí el PDF |
| 6 | Archivos y transferencias web tienen cola pesada | Profundizar | crovella | §5 | Leí partes de §5 |
| 7 | Elección de modelo | e-parejas-modelo | mit1805 | Readings 4a, 5c; Poisson ya verificada en v1 | Cruzado con v1 |
| 8 | P(X>20) = e⁻² = 0,135 | e-espera-exponencial | mit1805 | Reading 5c, §4 | Python |

### Fuentes agregadas
- `crovella`: PDF de autor, leído con pdftotext.
- El plan proponía Ross (libro no accesible).

### Números inventados o cuentas propias
- Los casos de llamadas y servidores son ilustrativos.

## tcl-e-intervalos

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Efron 1979: remuestrear para estimar la variación; supone muestra al azar de F | Profundizar | efron | §1-2 | Leí el PDF del artículo |
| 2 | Receta percentil y mediana | Profundizar, e-orden-bootstrap | mit1805 | Class 24, §6, §7 y §9 | Leí el PDF |
| 3 | Misma cantidad que la muestra; con reposición | Profundizar, q-bootstrap-reposicion | mit1805 | Class 24, §5 y §6.2 | Leí |
| 4 | No mejora la estimación puntual; más remuestras estabilizan | Profundizar, q-bootstrap-muchas-repeticiones | mit1805 | Class 24, §8-9 | Leí |
| 5 | Límites con muestra chica para la mediana | Profundizar | mit1805 | Class 24, §11 (cita de Hesterberg) | Leí |
| 6 | Límites por dependencia y sesgo | Profundizar | efron | §2 (supuesto de muestra al azar) | Deducción a partir del supuesto i.i.d.; mirar |
| 7 | Margen a un tercio: 9 veces n | e-om-margen-a-un-tercio | mendenhall | §8.9 | Fórmula ya verificada en v1 |
| 8 | 95 % como tasa de acierto | q-cuantos-no-cubren | mit1805 | Reading 22, §3 | Ya verificado en v1 |
| 9 | TCL sobre promedios | q-tcl-datos-no-se-vuelven-normales | mit1805 | Reading 6b, §5.2 | Ya verificado en v1 |
| 10 | El sesgo no se arregla con n | q-muestra-sesgada-grande | mit1805 | Reading 6b, §2.1 | Ya verificado en v1 |

### Fuentes agregadas
- `efron`: PDF (copia de curso de la U. de Washington), leído con pdftotext.
- El eje "n = 30 no es mágico" no lleva pregunta nueva: ya está en la tarjeta t-tcl-poblacion-asimetrica y en el formal.

### Números inventados o cuentas propias
- El caso de la encuesta es inventado.
