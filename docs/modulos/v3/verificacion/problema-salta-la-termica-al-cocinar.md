# Verificación: Horno, pava y aire juntos, y salta la térmica

- **Problema:** `salta-la-termica-al-cocinar`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Horno 2450 W, pava 2000 W, aire 2200 frig. 1350 W | ENRE, tabla de potencias | pasaje leído en el original |
| 2 | 5800 W a 220 V, unos 26 A | cuenta | rehecha con script (26,4 A) |
| 3 | Muchos aparatos en una conexión sobrecargan | ENRE | pasaje leído en el original |
| 4 | Cable adecuado y matriculado | ENRE | pasaje leído en el original |

## Hallazgos abiertos

**H1 (menor): "resuelve hoy" promete de más.** Salida 1, `ganas`. Sin saber de cuánto es la térmica ni qué más cuelga del circuito, horno y aire solos (3800 W, unos 17 A) pueden seguir cortando. Corrección: "Gratis, y puede alcanzar para cenar hoy."

**H2 (menor): apagar y volver a prender el aire enseguida.** Salida 1, `detalle`. De oficio: un compresor que se rearranca al instante sufre; los fabricantes piden esperar unos minutos. Corrección: agregar "Si apagás el aire, esperá unos minutos antes de volver a prenderlo (mirá su manual)."


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 "resuelve hoy" | resuelto | Dice que puede alcanzar para cenar hoy. |
| H2 reprender el aire | resuelto | Pide esperar unos minutos y mirar el manual. |

Estado: APROBADO · 0 abiertos
