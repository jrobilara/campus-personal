# FUENTES — Proyectos de arquitecturas y software-gestion

- Escritor: v2-proyectos-software · Fecha: 2026-12-25
- El código publicado se extrajo del YAML ya leído a una carpeta vacía, en el orden del texto, y se corrió con Python 3.12.3 en Linux, solo biblioteca estándar. Nada se probó en Windows ni en macOS.
- Las horas son estimación propia, sin cronometrar con un lector.

## romper-a-proposito

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Reintentar con demora creciente y repartida; cuidado con lo no idempotente | s-reintentos | azure-retry | Retry strategies, Idempotency | página abierta |
| 2 | Cerrado, abierto, semiabierto; contador por período en la versión de referencia | s-breaker | azure-breaker | Solution | página abierta |
| 3 | Backoff exponencial aleatorio y plazo | s-prueba-2 | sre-cascadas | Retries, Latency and Deadlines | WebFetch, frases literales |
| 4 | Latencia, errores, tráfico, saturación | s-medir-3, s-leer | sre-senales | cap. 6 | WebFetch |
| 5 | `timeout` por operación que bloquea; `TimeoutError` | s-ingenuo | py-urllib | urlopen | WebFetch, cita literal |
| 6 | `http.server` no es para producción | s-proveedor-2 | py-http | aviso del módulo | WebFetch, cita literal |

- Números de s-leer: salida de `medir.py` (varían en décimas entre corridas). La prueba falla con `umbral=1000` (corrido).
- Nygard, *Release It!* (candidata del plan) no se usó: no se abrió.
