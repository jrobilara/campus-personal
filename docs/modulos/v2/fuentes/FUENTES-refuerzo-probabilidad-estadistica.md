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
| 5 | Muestra chica: distribución tosca, pero intervalo percentil cerca del exacto | Profundizar | mit1805 | Class 24, §11 | Leí |
| 6 | Con dependencia se remuestrean bloques | Profundizar | buhlmann-bootstrap | §1 y §2.3 | Leí el PDF con pdftotext; se sacó la frase sobre sesgo |
| 7 | Margen a un tercio: 9 veces n (el ancho va con 1/√n) | e-om-margen-a-un-tercio | mit1805 | Reading 22, §4.1 | Leí el PDF con pdftotext; cuenta propia |
| 8 | 95 % como tasa de acierto | q-cuantos-no-cubren | mit1805 | Reading 22, §3 | Ya verificado en v1 |
| 9 | TCL sobre promedios | q-tcl-datos-no-se-vuelven-normales | mit1805 | Reading 6b, §5.2 | Ya verificado en v1 |
| 10 | El sesgo no se arregla con n | q-muestra-sesgada-grande | mit1805 | Reading 6b, §2.1 | Ya verificado en v1 |

### Fuentes agregadas
- `efron`: PDF (copia de curso de la U. de Washington), leído con pdftotext.
- El eje "n = 30 no es mágico" no lleva pregunta nueva: ya está en la tarjeta t-tcl-poblacion-asimetrica y en el formal.

### Números inventados o cuentas propias
- El caso de la encuesta es inventado.

## pruebas-de-hipotesis-ab

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | BH: mayor i con p(i) ≤ i·q/m; garantía con independencia | Profundizar | benjamini-hochberg | §3, ec. 1 y teorema 1 | Leí el PDF |
| 2 | Bonferroni compara con α/m y controla el error por familia | Profundizar, q-bonferroni-veinte | benjamini-hochberg | §1 y §3 | Leí (usa 0,05/15 en el ejemplo) |
| 3 | Tabla de diez p-valores: 2 contra 6 | Profundizar | benjamini-hochberg | §3 | Python |
| 4 | Unidad experimental: usuario, experiencia consistente | Profundizar, q-unidad-de-asignacion | kohavi-guia | §3 | Leí el PDF |
| 5 | SRM: chi cuadrado, ~6 % en Microsoft | Profundizar, q-srm-grupos-desparejos | fabijan-srm | §4, §4.1 | Leí; chi² de 50000/48500 = 22,8 con Python |
| 6 | Orden del diseño | e-orden-diseno-ab | kohavi-guia | §3 | Coincide con v1 (tamaño antes del experimento, Reading 17b §4) |
| 7 | Errores I y II, potencia, p-valor | e-parejas-errores-test | mit1805 | Reading 17b, §4 y §7 | Ya verificado en v1 |
| 8 | Métodos secuenciales: p-valores siempre válidos | q-mirar-todos-los-dias | johari-peeking | resumen | Fuente de v1; verificar en el resumen |
| 9 | Significativo no es importante | q-significativo-y-diminuto | greenland | Misinterpretations of single P values, punto 7 | Leí el pasaje literal en PMC |

### Fuentes agregadas
- `benjamini-hochberg`, `kohavi-guia`, `fabijan-srm`: PDF leídos con pdftotext (la copia de BH es de un tercero, dcscience.net; se cita el DOI).
- El plan proponía el libro de Kohavi, Tang y Xu (no accesible).

### Números inventados o cuentas propias
- Los diez p-valores, los grupos 50.000/48.500 y la conversión 8,00/8,05 % son inventados.

## bayes-falsos-positivos

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Beta(a,b); Beta(1,1) plana | Profundizar, q-previa-plana | mit1805 | Reading 15, §3 y nota "Flat beta" | Leí el PDF |
| 2 | Posterior Beta(a+x, b+N−x) | Profundizar, q-actualizar-en-dos-tandas, e-media-posterior-beta | mit1805 | Reading 15, §5.1 | Leí |
| 3 | Media de la Beta | Profundizar, q-mas-datos-pesa-menos-previa | nist-beta | §1.3.6.6.17 | Leí la página |
| 4 | Intervalo creíble | Profundizar, q-creible-vs-confianza | mit1805 | Reading 16b, §2, nota 3 | Leí |
| 5 | Intervalo 95 % de Beta(4,18): 5,4 % a 36,3 % | Profundizar | mit1805 | cuenta propia | Python (colas iguales) |
| 6 | 4/22 = 0,182; 301/2002 = 0,150 | e-media-posterior-beta, q-mas-datos-pesa-menos-previa | nist-beta | §1.3.6.6.17 | Python |
| 7 | Nombres de sensibilidad, especificidad, VPP; prevalencia como probabilidad previa | e-parejas-terminos-test | healthknowledge-screening | definiciones | Pasajes literales vía WebFetch |
| 8 | Prevalencia alta sube el VPP | q-prevalencia-sube-vpp | mit1805 | Reading 3, §7.1 | Ya verificado en v1 |

### Fuentes agregadas
- `nist-beta`: página web de NIST. Readings 15 y 16b de MIT 18.05, PDF leídos con pdftotext.
- El plan proponía Gelman BDA3 (el PDF supera el límite de la herramienta).
- El eje "evidencia dependiente" no lleva pregunta nueva: ya está en la tarjeta t-evidencia-independiente.

### Números inventados o cuentas propias
- 3 ventas en 20 visitas y las carpetas de malware son ilustrativos.
