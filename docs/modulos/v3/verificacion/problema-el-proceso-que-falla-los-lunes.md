# Verificación: El proceso nocturno que solo falla los lunes

- **Problema:** `el-proceso-que-falla-los-lunes`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl systemd.time(7), crontab(5), journalctl(1) y el capítulo de SRE y leí los pasajes. Corrí `systemd-analyze calendar weekly` en esta PC. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | `weekly` = lunes 00:00 | systemd.time(7) | pasaje leído en el original; probado | `Mon *-*-* 00:00:00`. Ojo: `@weekly` de cron es domingo; el texto lo limita bien a systemd |
| 2 | 0 y 7 son domingo | crontab(5) | pasaje leído en el original | Bien |
| 3 | `-u`, `--since`, `--until` | journalctl(1) | pasaje leído en el original | Bien |
| 4 | Mirar cambios recientes; coincidir no es causar | SRE, Effective Troubleshooting | pasaje leído en el original | "correlation is not causation" |

## Hallazgos abiertos

**H1 (medio): el reintento automático puede duplicar lo que el proceso ya hizo.** `salidas[3]`. El caso dice que queda a medias: volver a correrlo puede duplicar filas o reenviar correos. La seguridad lo advierte para la corrida a mano, no para el reintento. Corrección, `cuesta`: "No arregla la causa y puede esconderla. Antes de agregar un reintento hay que saber que correr dos veces no duplica datos ni correos. Los datos pueden no estar listos a otra hora."

**H2 (menor): el journal no guarda memoria ni disco.** `salidas[0].detalle`. Muestra mensajes (incluso de falta de memoria o disco lleno) y tiempos, no cuánto había libre. Corrección: "…error y duración; la memoria y el disco de esa hora solo si algo los venía registrando (por ejemplo, sar)."

**H3 (menor): la pista 3 dicta la salida 2.** "Hay tareas programadas por semana que quizá no puso nadie de tu equipo" junto con `datos[0]` casi entrega la hipótesis. Corrección: "¿Todo lo que corre en ese servidor lo pusieron ustedes? ¿Cómo lo sabrías?"

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. No reabrí fuentes.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 reintento | resuelto | Solo si repetir es seguro; `cuesta` lo explica. |
| H2 memoria y disco | resuelto | Condicionado a que algo los registrara. |
| H3 pista 3 | resuelto | Pregunta sin dar la hipótesis. |

Estado: APROBADO · 0 abiertos
