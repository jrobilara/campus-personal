# Verificación F4: Linux: procesos, systemd y logs (refuerzo v2)

- **Tema:** `servidores/linux-procesos-systemd-logs`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | SIGTERM atrapable; SIGKILL y SIGSTOP no se atrapan, bloquean ni ignoran | signal(7) | ✅ | fragmento buscado en el original (man local) |
| 2 | SIGHUP: terminal colgada; systemd la manda en `notify-reload` | signal(7), systemd.service(5) | ✅ | fragmento buscado en el original |
| 3 | `MemoryMax=` y OOM dentro de la unidad; `CPUQuota=` relativo a una CPU | systemd.resource-control(5) | ✅ | pasaje leído en el original (man local; freedesktop.org respondió 503) |
| 4 | memory.max límite duro con OOM; cpu.max limita ancho de banda | cgroup-v2 | ✅ | pasaje leído en el original |
| 5 | `journalctl -k` implica `-b` | journalctl(1) -k | ✅ | pasaje leído en el original (man local) |
| 6 | 128+N, 127, 126; 137 = SIGKILL | bash(1) EXIT STATUS | ✅ | pasaje leído en el original (man local) |
| 7 | KillSignal por defecto SIGTERM | systemd.kill(5) | ✅ | pasaje leído en el original (man local) |
| 8 | Zombi ocupa una fila de la tabla de procesos | wait(2) NOTES | ✅ | pasaje leído en el original (man local) |
| 9 | StartLimitIntervalSec=0 desactiva el límite | systemd.unit(5) | ✅ | pasaje leído en el original (man local) |
| 10 | Comandos `journalctl -k` y `systemctl show -p MemoryMax -p CPUQuotaPerSecUSec` | — | ✅ | corridos en esta PC (solo lectura, con cron.service); `systemctl edit` no se corrió |
| 11 | `e-orden-diagnostico-caido` tiene un solo orden | enunciado | ❌ | Ver H1 |

## Hallazgos abiertos
**H1 (grave): `e-orden-diagnostico-caido` admite dos órdenes.** `practica.yaml`. La regla del enunciado es "del dato más resumido al más detallado", pero `journalctl -k` no es más detallado que `journalctl -u` (es un filtro, y con la sospecha de OOM es razonable mirarlo apenas visto el estado). `status → -k → -u` es defendible y se marcaría mal. Propuesta de enunciado: "Ordená el diagnóstico: primero todo lo que dice la unidad (su estado y después su log), recién entonces confirmá en el kernel, y no limpies el contador hasta haber corregido la causa."

**H2 (menor): Falta avisar que el tope se aplica en caliente.** `tema.mdx`, bloque `systemctl edit`. De oficio, no de la fuente: al recargar, un `MemoryMax=` menor que el consumo actual puede matar el servicio en ese momento. Propuesta: "Antes, mirá cuánto consume (`systemctl status`): un tope por debajo de eso puede matarlo apenas se aplica."

Estado del tema: OBSERVADO · 2 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: `e-orden-diagnostico-caido`. Vecinos 1-2, 2-3, 3-4, 4-5 y 6-7 quedan descartados por el enunciado o por dependencia. 5-6 (arrancar y después `reset-failed`): pasado el intervalo del límite, el `start` andaría (systemd.unit(5), leído en ronda 1) y el `reset-failed` posterior no serviría para nada; no lo cuento como respuesta defendible.
- H2 cerrado: el aviso sobre el consumo antes de poner `MemoryMax=` está en `tema.mdx`.

Estado del tema: APROBADO · 0 abiertos
