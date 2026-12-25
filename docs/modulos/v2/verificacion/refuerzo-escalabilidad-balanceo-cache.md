# Verificación del refuerzo: Escalabilidad, balanceo y caché

- **Tema:** `arquitecturas/escalabilidad-balanceo-cache`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** PDF de Vattani y de Nishtala, Redis, AWS, Oracle Coherence y Azure en sus originales. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / q-estampida | Estampida; 10/s × 3 s = 30 | vattani-xfetch §1 | pasaje leído en el original | ✅ |
| Profundizar | Vencimiento anticipado probabilístico | vattani-xfetch §1 | pasaje leído en el original | ✅ |
| Profundizar / q-lease | Leases, 17.000 → 1.300/s; valores viejos | nishtala §3.2.1 | pasaje leído en el original | ✅ |
| Profundizar / q-lru-vs-lfu | LRU y LFU | redis-desalojo | fragmento buscado | ✅ |
| e-parejas-estrategias-riesgo | Riesgos por estrategia | aws (lazy, write-through, TTL) | pasaje leído en el original (lazy y write-through); fragmento buscado (cache churn) | ✅ |
| e-parejas / q-write-behind | La caché es la referencia hasta volcar | coherence Write-Behind | pasaje leído en el original | ✅ |
| e-factor-carga-base | Fallos 100 → 200 | cuenta propia | recalculado | ✅ |
| q-escalar-app-limita-base | Más instancias pueden empeorar una base saturada | azure-escalado | fragmento buscado | ❌ hallazgo 1 |

## Cálculos y respuestas

20 × 2 = 40; 2000·0,05 = 100 y 2000·0,10 = 200, factor 2. Opciones incorrectas atacadas: ninguna se sostiene.

## Hallazgos abiertos

1. **[medio]** `q-escalar-app-limita-base`: en `azure-escalado` no encontré que sumar instancias de aplicación empeore una base saturada (el autor lo da como deducción). Sí lo dice la página `azure-colas` (queue-based load leveling, Problems and considerations): autoescalar consumidores sin acotar la carga hacia abajo solo traslada la sobrecarga a las dependencias. Arreglo: agregar esa fuente al tema y citarla.

## Notas que no bloquean

- `e-parejas-estrategias-riesgo` cita solo AWS, que no trata write-behind (lo respalda `coherence-write-behind`).
- `e-factor-carga-base` cita `azure-cache-aside` para una cuenta que la página no hace.

Estado al cierre de la ronda 1: OBSERVADO · 1 abierto

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: `q-escalar-app-limita-base` cita `azure-colas`, Problems and considerations (pasaje leído en el original: autoescalar sin acotar la carga hacia abajo solo traslada la sobrecarga a las dependencias). La fecha 2026-06-09 es la `ms.date` de la página.
- `e-factor-carga-base` sin `fuente`: no la necesita. Es una cuenta sobre datos del enunciado y el campo es opcional en el esquema.
- La `explicacion` de `e-parejas-estrategias-riesgo` ahora dice qué cubre cada fuente; correcto.

Estado del tema: APROBADO · 0 abiertos
