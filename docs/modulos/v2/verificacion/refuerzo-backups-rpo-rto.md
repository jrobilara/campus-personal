# Verificación F4: Backups, RPO y RTO (refuerzo v2)

- **Tema:** `servidores/backups-rpo-rto`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Completo, incremental, diferencial y qué pide restaurar | NIST 800-34 §5.1.2, pp. 44-45 | ✅ | pasaje leído en el original |
| 2 | PostgreSQL no lleva la cuenta de dependencias; restaurar pide los anteriores | postgres-pitr §25.3.3 y §25.3.5 | ✅ | pasaje leído en el original |
| 3 | Object lock / delete protection; salvedad normativa del almacenamiento inmutable | #StopRansomware Guide, Parte 1 | ✅ | pasaje leído en el original: cisa.gov respondió 403; leí la copia oficial conjunta en ic3.gov/CSA/2023/230523.pdf (versión de mayo de 2023) |
| 4 | Retención por defecto 5 días, 7 semanas, indefinida | acronis-gfs | ✅ | pasaje leído en el original; el tema aclara que es un ejemplo de fabricante |
| 5 | El standby aplica el WAL de forma continua | postgres-standby §26.2.2 | ✅ | pasaje leído en el original; que replica un DROP es consecuencia directa |
| 6 | RTO/RPO; 8 h en `q-rto-real` | NIST §3.2.1, p. 17 | ✅ | fragmento buscado en el original |
| 7 | 115 GB (errores 105 y 120) | — | ✅ | recalculado |
| 8 | `e-orden-restaurar-base`: orden único | enunciado | ✅ | razonado a mano: el enunciado fija aislar antes de tocar respaldos y anotar al final |
| 9 | `e-orden-restaurar-base`: completo para un incidente de seguridad | caso `c-ransomware-viernes` y guía | ⚠️ | Ver H1 |
| 10 | Edición "PostgreSQL 18" | fuentes postgres-* | ❌ | Ver H2 |

## Hallazgos abiertos
**H1 (medio): El orden devuelve el servicio tras un incidente sin evidencia ni puerta cerrada.** `practica.yaml`, `e-orden-restaurar-base`. La lección del caso del mismo tema es "aislar, reportar, guardar evidencia, reconstruir limpio y restaurar"; el ejercicio salta de aislar a restaurar y entrega el servicio sin decir que la entrada quedó cerrada (de oficio: también que el punto elegido sea anterior a la intrusión). Propuesta al enunciado: "El incidente ya está reportado y la evidencia guardada; la puerta de entrada se cierra antes de volver a dar servicio", o sumarlo como paso.

**H2 (menor): Edición desactualizada.** La URL `/docs/current/` sirve hoy PostgreSQL 19 (los números de sección coinciden). Cambiar `edicion` en `postgres-pitr` y `postgres-standby`.

Estado del tema: OBSERVADO · 2 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado. Contrastado con la guía (copia de ic3.gov, pasajes de los pasos 1, 2, 9, 16, 17 y 19): aislar, tomar imagen como evidencia, reconstruir limpio, cerrar vulnerabilidades y persistencia, y recién reconectar. El ejercicio restaura en un entorno limpio y verifica la entrada cerrada antes de dar servicio: no la contradice.
- "Punto anterior a la intrusión" y el orden completo → incrementales no están en esos pasajes de CISA; el primero es criterio de oficio coherente con "no reinfectar" y el segundo lo respaldan NIST y PostgreSQL en el Profundizar. No lo dejo abierto.
- `ordenar`: cambié cada par vecino (1-2 a 6-7); ninguno sirve con el enunciado nuevo.
- H2 cerrado: `/docs/18/` responde, dice PostgreSQL 18, y §25.3.3, §25.3.5 y §26.2.2 contienen los pasajes citados (fragmentos buscados en el original).

Estado del tema: APROBADO · 0 abiertos
