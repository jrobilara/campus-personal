# Verificación del refuerzo: Resiliencia y CAP

- **Tema:** `arquitecturas/resiliencia-y-cap`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** PDF de Abadi, Azure (bulkhead, circuit breaker) y el libro SRE en sus originales; volumen 45(2) confirmado en Crossref. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / q-pacelc / q-pa | PACELC; PA/EL (Dynamo, Cassandra, Riak) y PC/EC (VoltDB, HBase) | abadi-pacelc, sección PACELC | pasaje leído en el original | ✅ |
| Profundizar / q-bulkhead | Mamparos; pool compartido agotado | azure-bulkhead Context y Solution | pasaje leído en el original | ✅ |
| Profundizar / q-descarte | Descarte de carga | sre-cascadas, Load Shedding | pasaje leído en el original | ✅ |
| e-parejas-patrones-fallas | Qué contiene cada patrón | azure-bulkhead | pasaje leído en el original | ✅ una sola asignación |
| e-orden-ciclo-breaker | Ciclo del breaker | azure-circuit-breaker | fragmento buscado | ✅ orden único |
| q-plazo-propagado | 10 s − 8 s = 2 s | sre-cascadas, Deadline propagation | pasaje leído en el original | ✅ |

## Cálculos y respuestas

Plazo restante 2 s. Opciones incorrectas atacadas: ninguna se sostiene.

## Hallazgos abiertos

Ninguno.

## Notas que no bloquean

- `e-parejas-patrones-fallas` cita solo `azure-bulkhead`, que respalda el mamparo y menciona reintento y breaker como combinables; timeout, jitter y descarte los respaldan otras fuentes del tema.

Estado al cierre de la ronda 1: APROBADO · 0 abiertos

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Único cambio: la `explicacion` de `e-parejas-patrones-fallas` dice que la fuente cubre el mamparo y que los otros están en la lección. Comprobado en `tema.mdx` que timeout, jitter, breaker y descarte tienen cita (fragmento buscado). Sigue bien.

Estado del tema: APROBADO · 0 abiertos
