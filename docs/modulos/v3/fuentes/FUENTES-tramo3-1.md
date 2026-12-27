# Fuentes · tramo 3, escritor 1 (medir bien, fue por eso, decidir, proyecto "funciona o te parece")

Abiertas y leídas el 2026-12-27 (PDF: texto extraído con pdftotext).

| # | Dato | Dónde se usa | Fuente | Ubicación | Estado |
|---|---|---|---|---|---|
| 1 | Error aleatorio y sistemático, tipo A/B, s/√n, rectangular a/√3, δ/√12, combinación, cifras, corrección | medir-bien | GUM (JCGM 100:2008) | §3.2, §3.3, §4.2.3, §4.3.7, §5.1.2, §6, §7.2.6, F.2.2.1 | Leído (PDF) |
| 2 | Exactitud, precisión, errores, calibración (y no ajuste), resolución | medir-bien | VIM (JCGM 200:2012) | §2.13, §2.15, §2.17, §2.19, §2.39, §4.14 | Leído (PDF) |
| 3 | Dardos y sesgo invisible, cuadratura, restas de números parecidos | medir-bien | MIT 16.621 error analysis | diaps. 7, 8, 13, 14 | Leído (PDF) |
| 4 | Punto de hielo | medir-bien | NIST, Mercury Thermometer Alternatives | procedimiento | Leído (resumen de WebFetch) |
| 5 | ±(% + dígitos), exactitud y resolución | medir-bien | Fluke (blog del fabricante) | — | Leído (resumen de WebFetch) |
| 6 | Contrafáctico, confusión, causa inversa, selección, azar, experimentos naturales | fue-por-eso | Levin, STAT 340 L11 | secciones de causalidad | Leído (resumen de WebFetch, dos tramos) |
| 7 | Regresión a la media y grupo de control | fue-por-eso | Lane, onlinestatbook | Regression toward the mean | Leído (resumen) |
| 8 | Diferencias en diferencias y tendencias paralelas | fue-por-eso | Cameron, UC Davis | dos períodos | Leído (PDF) |
| 9 | Decidir el análisis después de ver datos | fue-por-eso | Gelman y Loken | resumen y §1 | Leído (PDF). Manuscrito sin referato |
| 10 | Bloquear y sortear | fue-por-eso, proyecto | NIST §5.3.3.2 | — | Leído (resumen) |
| 11 | Estados, actos, utilidad no es plata, decisión única | decidir | R. A. Briggs, SEP | — | Leído (resumen con citas) |
| 12 | Valor de la información perfecta e imperfecta | decidir | MIT 15.053 L19 | — | Leído (PDF) |
| 13 | Maximin, arrepentimiento, valor esperado | decidir | Marshall, York | — | Leído (PDF) |
| 14 | Sesgo de resultado, decisión contra resultado | decidir | Baron y Hershey 1988 | resumen e introducción | Leído (PDF) |
| 15 | Diferencias pareadas; t crítico 2,571 / 2,365 / 2,262 | proyecto | NIST §7.3.1.1 y §1.3.6.7.2 | — | Leído (resumen) |

## Números propios e inventados
- Inventados: lecturas de los termómetros, especificaciones (±1 °C, ±(0,5 % + 2)), velocidades del router, tabla de costos de la heladera, probabilidades del diagnóstico, mediciones de ejemplo del proyecto.
- Con script (Python 3.12, stdlib): incertidumbres, ADC (675 → 704), regresión a la media (1024, 36,0 → 49,9), sorteo (semilla 2026), costos esperados (5,29; 0,71; 2,59), binomial (0,63), salida del análisis del proyecto.

## No abrieron (se dejaron)
PMC (verificación de navegador; no se usó Bradford Hill), Banco Mundial (403, Impact Evaluation in Practice), Hernán y Robins en PDF (supera el tope de WebFetch), AHRQ N-of-1 (no entregó texto), UC Davis Bonanno (404).

## Para el verificador
- Los simuladores no se probaron en el navegador: mirar la consigna de `SimMuestreo` adc (código 675 → 704), la de `SimInferencia` ab con A = B = 10 % y la de `SimDistribucion` (n = 1 → 20).
