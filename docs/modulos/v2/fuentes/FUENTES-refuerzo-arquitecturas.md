# FUENTES — Refuerzo · arquitecturas
- Escritor: v2 refuerzo (letra b) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## monolito-y-microservicios

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | El diseño copia la comunicación de la organización (1968) | Profundizar, q-conway-que-dice, e-parejas-sintomas-cortes | conway | tesis y conclusión | Leí el texto en el sitio del autor |
| 2 | Reemplazo gradual; nombre por la planta | Profundizar | fowler-strangler | artículo | Leí |
| 3 | Fachada, desvío gradual, riesgos, cuándo no | Profundizar, e-orden-extraer-modulo, q-fachada-al-principio, q-cuando-no-strangler | azure-strangler | Solution, Problems and considerations, When to use | Leí |
| 4 | Síntomas y diagnóstico | e-parejas-sintomas-cortes | azure-microservicios | Best practices | Ya verificado en v1 |
| 5 | 0,99² = 98,01 % | q-serie-dos-de-99 | aws-disponibilidad | dependencias duras | Python |
| 6 | Base por servicio | q-reporte-cruza-bases | azure-microservicios | introducción | Ya verificado en v1; la consecuencia sobre JOIN es deducción |

### Fuentes agregadas
- `conway` (sin referato: sin marca académica), `azure-strangler`, `fowler-strangler`. Newman, *Monolith to Microservices*: no accesible.

### Números inventados o cuentas propias
- El criterio para frenar es opinión propia y el texto lo dice. La ley de Brooks se menciona de paso en una explicación, sin cita.

## sincrono-vs-asincrono

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Doble escritura sin 2PC; outbox en la misma transacción; publicador aparte | Profundizar, e-orden-outbox, q-doble-escritura-caida | richardson-outbox | Problem, Solution | Leí la página |
| 2 | El publicador puede duplicar; consumidor idempotente | Profundizar, q-outbox-duplica | richardson-outbox | issues | Leí |
| 3 | Backpressure y colas acotadas | Profundizar | reactive-streams | introducción | Leí |
| 4 | 6000 de atraso, 60 s | e-vaciar-atraso | azure-colas | Problems and considerations | Python |
| 5 | Una partición por consumidor del grupo; clave y orden | q-mas-consumidores-que-particiones, q-misma-clave-mismo-orden | kafka-diseno, kafka-intro | v1 | Ya verificado en v1; el "quedan sin partición" es deducción |
| 6 | Desequilibrio sostenido | q-cola-esconde-problema | azure-colas | v1 | Ya verificado en v1 |

### Fuentes agregadas
- `richardson-outbox`, `reactive-streams`. El libro *Microservices Patterns*: no accesible.

### Números inventados o cuentas propias
- 300, 200 y 100 mensajes por segundo.
