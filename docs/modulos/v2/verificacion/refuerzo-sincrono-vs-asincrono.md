# Verificación del refuerzo: Síncrono contra asíncrono

- **Tema:** `arquitecturas/sincrono-vs-asincrono`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** Richardson (outbox), Reactive Streams, Azure (colas) y Kafka en sus originales. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / q-doble-escritura | Doble escritura sin 2PC; outbox en la misma transacción | richardson-outbox Context, Problem, Solution | pasaje leído en el original | ✅ |
| Profundizar / q-outbox-duplica | El publicador puede duplicar | richardson-outbox issues | pasaje leído en el original | ✅ |
| Profundizar | Contrapresión y colas acotadas | reactive-streams, The Problem | pasaje leído en el original | ✅ |
| e-orden-outbox | Orden único | richardson-outbox | probados otros órdenes | ❌ hallazgo 1 |
| e-vaciar-atraso / q-cola-esconde | Atraso y drenado | azure-colas Problems and considerations | pasaje leído en el original | ✅ |
| q-mas-consumidores-que-particiones | Un consumidor por partición dentro del grupo | kafka-diseno, Consumer Position | pasaje leído en el original | ✅ («dos sin partición» sale directo) |
| q-misma-clave-mismo-orden | Misma clave, misma partición, mismo orden | kafka-intro | pasaje leído en el original | ✅ |

## Cálculos y respuestas

(300−200)·60 = 6000; /(200−100) = 60 s; errores comunes 30 y 20 correctos.

## Hallazgos abiertos

1. **[grave]** `e-orden-outbox`: «Escribir el pedido» y «Escribir el evento en la tabla outbox» van dentro de la misma transacción y su orden relativo es indistinto, pero el ejercicio solo acepta uno. Arreglo: fundirlos en un paso («Escribir el pedido y el evento en la outbox»).

Estado al cierre de la ronda 1: OBSERVADO · 1 abierto

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: el pedido y el evento quedaron en un solo paso. Revisados los cinco pares vecinos (abrir, escribir, confirmar, leer, publicar, marcar): hay un solo orden. Publicar antes de marcar sale de la fuente.

Estado del tema: APROBADO · 0 abiertos
