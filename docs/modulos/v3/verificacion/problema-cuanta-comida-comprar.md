# Verificación: Dijeron que van 25 y no sabés cuánta comida comprar

- **Problema:** `cuanta-comida-comprar`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl los dos PDF del MIT y leí la sección 3.2 (binomial) y las diapositivas del vendedor de diarios. CDC devolvió 403 a curl: lo leí con WebFetch pidiendo citas literales. Rehíce la binomial con un script y crucé la seguridad con `heladera-sin-luz.yaml`. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Binomial si cada uno decide por separado con igual probabilidad | MIT 18.05, 3.2 | pasaje leído en el original | Ensayos independientes |
| 2 | La cantidad depende del costo de sobrante y de faltante | MIT 15.772J | pasaje leído en el original | co y cu, razón crítica |
| 3 | 2 horas; 1 hora con más de 32 °C | CDC | pasaje leído en el original (WebFetch) | "2 hours (or 1 hour ... above 90°F)" |
| 4 | Recalentar a 74 °C | CDC | pasaje leído en el original (WebFetch) | 165 °F = 73,9 °C |
| 5 | n=25, p=0,85: promedio 21,25; 23 o menos en 9 de 10 | cuenta | rehecha con script | P(X≤23)=0,907 |
| 6 | 69, 75 y 60 empanadas | cuenta | rehecha | Bien |
| 7 | Coincide con la heladera sin luz | heladera-sin-luz.yaml | pasaje leído en el original | Mismo criterio de 2 h / 1 h |

## Hallazgos abiertos

**H1 (menor): no dice desde cuándo corre el reloj.** `seguridad[0]`. En una comida la bandeja queda horas en la mesa y se puede contar desde que se levanta. Corrección: agregar "El reloj empieza cuando la comida sale del horno o de la heladera, o llega del reparto, no cuando terminan de comer."

**H2 (menor): "si sobra y se tira, pedís cerca o por debajo" ignora el otro costo.** `salidas[1].detalle`. La propia fuente hace depender la decisión de los dos costos a la vez: aunque lo que sobra se tire, si quedarte corto es mucho peor conviene pedir por encima. Corrección: "Si quedarte corto pesa más que tirar, pedís por encima del promedio; si pesa más tirar, por debajo; si pesan parecido, cerca."

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. No reabrí fuentes.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 desde cuándo corre el reloj | resuelto | `seguridad[0]`: sale del horno o la heladera, o llega del reparto. Coincide con `heladera-sin-luz.yaml`. |
| H2 los dos costos | resuelto | La salida compara quedarte corto contra tirar. |

Estado: APROBADO · 0 abiertos
