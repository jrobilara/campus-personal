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
- El criterio para frenar es opinión propia y el texto lo dice; el límite de la vuelta atrás con datos separados sale de azure-strangler (ejemplo de base de datos). La ley de Brooks se menciona de paso en una explicación, sin cita.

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

## escalabilidad-balanceo-cache

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Estampida; 10/s × 3 s = 30 | Profundizar, q-estampida-cuantos | vattani-xfetch | §1 | Leí el PDF |
| 2 | Vencimiento anticipado probabilístico | Profundizar | vattani-xfetch | §1 | Leí |
| 3 | Leases, 17K/s a 1,3K/s; servir valores viejos | Profundizar, q-lease-para-que | nishtala-memcache | §3.2.1 | Leí el PDF |
| 4 | LRU, LFU, recomendación de LRU | Profundizar, q-lru-vs-lfu | redis-desalojo | Eviction policies | Leí |
| 5 | Riesgos de carga perezosa, write-through, TTL | e-parejas-estrategias-riesgo | aws-estrategias-cache | Lazy loading, Write-through, Adding TTL | Leí la página |
| 6 | Write-behind: la caché es la referencia hasta volcar | e-parejas-estrategias-riesgo, q-write-behind-caida | coherence-write-behind | Write-Behind Caching | Leí |
| 7 | Fallos 100 a 200 | e-factor-carga-base | azure-cache-aside | cuenta propia | Python |
| 8 | Escalar consumidores sin acotar traslada la sobrecarga | q-escalar-app-limita-base | azure-colas | Problems and considerations | Leí la página |

### Fuentes agregadas
- `nishtala-memcache`, `vattani-xfetch`, `redis-desalojo`, `aws-estrategias-cache`, `coherence-write-behind`. La URL de AWS del whitepaper hoy sirve la página "Caching strategies for Memcached".

### Números inventados o cuentas propias
- 2000 pedidos/s, 95 % y 90 %; 20 lecturas/s y 2 s.

## resiliencia-y-cap

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | PACELC y clasificación PA/EL, PC/EC | Profundizar, q-pacelc-sin-particion, q-pa-el-significado | abadi-pacelc | sección PACELC | Leí el PDF del autor |
| 2 | Mamparos por dependencia o consumidor | Profundizar, e-parejas-patrones-fallas, q-bulkhead-pool-unico | azure-bulkhead | Context and problem, Solution | Leí la página |
| 3 | Descarte de carga | Profundizar, q-descarte-temprano | sre-cascadas | Load Shedding | Ya verificado en v1 |
| 4 | Ciclo del breaker | e-orden-ciclo-breaker | azure-circuit-breaker | Solution | Ya verificado en v1 |
| 5 | Propagar el plazo restante | q-plazo-propagado | sre-cascadas | Latency and Deadlines | Ya verificado en v1 |

### Fuentes agregadas
- `abadi-pacelc` (IEEE Computer, marca académica), `azure-bulkhead`. Nygard, *Release It!*: no accesible. Volumen y número 45(2) confirmados en Crossref.

### Números inventados o cuentas propias
- Los plazos de 10 y 8 s.
