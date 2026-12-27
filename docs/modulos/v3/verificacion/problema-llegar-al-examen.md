# Verificación: El colectivo tarda entre 30 y 70 minutos y rendís a las 9

- **Problema:** `llegar-al-examen`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl la página de NIST (7.2.6.2) y el PDF de Ashwini y otros; leí la definición de percentil y la del Buffer Time Index. Rehíce 80−70 y el rango del percentil con 20 datos. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Definición de percentil 95 | NIST | pasaje leído en el original | "at most (100p) % of the measurements are less than this value" |
| 2 | Buffer: del promedio al percentil 95, para llegar el 95 % de las veces en condiciones normales | Ashwini, fórmula 3 | pasaje leído en el original | "at least 95% of the time under normal delays" |
| 3 | Con 20 viajes el 95 queda casi en el peor | NIST, estimación | rehecha | Rango 0,95·21 = 19,95 de 20 |
| 4 | Saliendo 80 min sobran 10 en el peor viaje recordado | cuenta | rehecha | 80 − 70 = 10 |
| 5 | Punto de no retorno | Ashwini (salidas[2]) | fragmento buscado | El paper no trata plan alternativo ni hora de corte |

## Hallazgos abiertos

**H1 (medio): la fuente de "punto de no retorno" no la respalda.** `salidas[2].fuente: ashwini`. El paper mide confiabilidad de una línea de colectivo (índices de buffer, de viaje y de planificación); no propone cortar la espera y cambiar de medio. El lector cree que es un método publicado. Corrección: borrar `fuente: ashwini` de esa salida (la fuente sigue usada en `datos[1]`).

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. No reabrí fuentes.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 fuente del punto de no retorno | resuelto | La salida ya no cita a Ashwini; la fuente sigue usada en `datos[1]`. |

Estado: APROBADO · 0 abiertos
