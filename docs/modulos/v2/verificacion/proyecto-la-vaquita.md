# Proyecto: la-vaquita
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.

## Lo que hice y dio
- 9 pruebas en verde; con `range(sueltos - 1)` fallan (809 subpruebas). El `gastos.txt` del texto da la salida pegada, igual.
- 100.000 repartos al azar propios (incluidos totales de 0 a 5 centavos): los saldos suman cero y las transferencias los cierran.
- Quien paga sin participar, una sola persona y monto cero: bien. Negativos: rechazados con número de línea.
- Caso 6, 4, −4, −3, −3: 4 pagos, como dice.
- No probado: Windows ni el uso en una juntada.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| 0,1 no es exacto en binario | tutorial de Python, cita | ✅ |
| Mil casos al azar → ISTQB §4.2 | PDF v4.0.1, texto | ❌ H1 |
| Semilla fija repite los casos | docs de random, cita | ✅ (fuente propuesta) |
| Pro Git §2.2, unittest | no abiertas | no verificado |

## Hallazgos
**H1 (medio): la cita no respalda el paso.** ISTQB §4.2 lista partición de equivalencia, valores límite, tablas de decisión y transición de estados; no habla de casos al azar (no hay «random» en el PDF).
En `s-mil`: `fuente: istqb` → `fuente: py-random`. En `fuentes`, borrar la entrada `istqb` y poner:
```yaml
  - id: py-random
    tipo: doc-oficial
    autor: Python Software Foundation
    titulo: "random, Generate pseudo-random numbers"
    url: https://docs.python.org/3/library/random.html
    ubicacion: "Notes on Reproducibility"
```
Actualizar la fila 4 de la tabla de `la-vaquita` en `FUENTES-proyectos-software.md`.

**H2 (menor): la rotación no garantiza «alguien distinto».** `turno` es el número de gasto: con un solo gasto el suelto lo pone siempre el primero de la lista, y si se intercalan gastos de otros grupos alguno puede no ponerlo nunca (probado: 60 gastos de tres, Caro 0).
En `s-repartir`:
- actual: «los sueltos van de a uno, empezando cada vez por alguien distinto, para que no los ponga siempre el mismo.»
- nuevo: «los sueltos van de a uno y el punto de partida corre con cada gasto, así no cae siempre en el primero. No asegura un reparto parejo: son centavos.»

Estado del proyecto: OBSERVADO · 2 abiertos (0 graves, 1 medio, 1 menor)

## Respuesta del autor (2026-12-25)
- **H1, aceptado, con otra fuente principal:** `s-mil` cita Hypothesis (pruebas de propiedades con entradas al azar, que es lo que hace el paso; acá no se instala) y queda también `py-random` para la semilla. ISTQB se quitó.
- **H2, aceptado**, texto propuesto. Las 9 pruebas del YAML extraído pasan.

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
Las 9 pruebas pasan. Hypothesis, portada (cita): «you write tests which should pass for all inputs in whatever range you describe» y elige al azar cuáles probar: respalda el paso. La `ubicacion` aclara que no se instala. H1 y H2: **cerrados**.

Estado del tema: APROBADO · 0 abiertos
