# FUENTES — Refuerzo · soporte
- Escritor: v2 refuerzo (letra c) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## itil-incidente-problema-cambio

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Cinco porqués sobre factores; dos preguntas de control; varias causas raíz | Profundizar, q-prueba-de-causa-raiz | cms-rca | Step 5 | PDF por WebFetch, leído con pdftotext |
| 2 | Espina de pescado: efecto en la cabeza, categorías, sirve para no olvidar causas | Profundizar, q-cabeza-del-pez | cms-fishbone | Overview y Directions | Idem |
| 3 | Catástrofe requiere varias fallas; atribuir a una causa raíz es un error | Profundizar, q-una-sola-causa | cook-fallan | puntos 3 y 7 | Extractos textuales por WebFetch |
| 4 | Definiciones de los cinco registros | e-registro-ejemplo, q-error-conocido-estado, q-login-caido | atlassian-problemas | definiciones y "Create a known error record" | Leí la página (curl) |
| 5 | Orden incidente → problema → error conocido → cambio → verificar | e-orden-de-caida-a-arreglo | atlassian-problemas | The problem management process | Ya citado en v1; el orden entre documentar y pedir el cambio lo fija el enunciado |

### Fuentes agregadas
- El plan proponía Card (BMJ QS 2017): BMJ responde 403 y no lo cité; usé las guías de CMS (escritas para salud) y Cook.
- El ejemplo de la impresora es inventado.

## troubleshooting-metodico

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Cambios sistemáticos y documentados; anotar | Profundizar, q-dos-cambios-juntos | google-sre-troubleshooting | Test and Treat | Extracto textual por WebFetch; que dos cambios juntos no dejan distinguir es consecuencia lógica |
| 2 | Anotar despliegues sobre el gráfico; lo último que se tocó | Profundizar, q-coincide-con-despliegue | google-sre-troubleshooting | What touched it last | Extracto textual |
| 3 | Correlación no es causa | Profundizar, q-coincide-con-despliegue | google-sre-troubleshooting | Common Pitfalls | Extracto textual |
| 4 | Delta debugging reduce el caso a uno mínimo | Profundizar, q-delta-debugging | zeller-delta | resumen y §I | PDF leído con pdftotext |
| 5 | P(A y B) = P(A)P(B) si son independientes | Profundizar, e-pruebas-sin-falla, q-diez-pruebas-limpias | openstax-independencia | §3.2 | Extracto textual |
| 6 | Cuentas: 0,9^10 = 0,349; n = 28,43 → 29; 0,9^28 = 0,0523 | idem | — | — | Python |
| 7 | Orden de abajo hacia arriba | e-orden-de-abajo-hacia-arriba | ping-man | OPTIONS -W | Ya citado en v1 |

### Fuentes agregadas
- El plan proponía Agans y RFC 1122: Agans no lo abrí; RFC 1122 no hacía falta.
- Los números (1 de cada 10) son inventados.

## prioridad-y-sla

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Hambruna en planificación por prioridades; subir prioridad periódicamente | Profundizar, q-hambruna | ostep-mlfq | cap. 8, §8.2 y §8.3 | PDF leído con pdftotext; el traslado a tickets está dicho como analogía |
| 2 | L = λW; exacta si el sistema está vacío al inicio y al final, extendida a colas que no se vacían | Profundizar, e-little-tickets, q-little-meta | little-2011 | §1, §2.1 (LL.1) y §2.2 | PDF leído con pdftotext |
| 3 | Impacto alto puede tener urgencia baja si el daño llega después | q-impacto-alto-lejano | atlassian-impacto-urgencia | definición de urgency | Extracto textual por WebFetch; el caso de sueldos es inventado (e-orden-cinco-tickets usa la matriz de ejemplo del tema, sin fuente) |
| 4 | SLI, SLO, SLA | q-cual-es-sli | google-sre-slo | cap. 4 | Ya verificado en v1 |
| 5 | 99 % = 7,2 h/mes | q-caida-99 | google-sre-disponibilidad | Table 1-1 | Ya verificado en v1; 1 % de 720 h |

### Fuentes agregadas
- El plan proponía Little 1961 (de pago): usé el repaso del propio Little de 2011.
- Los tickets y sus cantidades son inventados.

## comunicacion-kb-postmortem

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | El sesgo de retrospectiva es el principal obstáculo al investigar | Profundizar, q-sesgo-retrospectiva | cook-fallan | punto 8 | Extracto textual por WebFetch |
| 2 | Hacen falta varios factores juntos | Profundizar | cook-fallan | puntos 3 y 7 | Extracto textual |
| 3 | Contar hacia adelante; error humano como síntoma; "cómo" y "qué" antes que "por qué" y "quién" | Profundizar, q-error-humano-sintoma, q-pregunta-como | pagerduty-blameless | secciones citadas | Extractos textuales por WebFetch |
| 4 | La línea de tiempo es el primer foco; acciones y reunión de cierre | e-orden-postmortem, q-primera-tarea-postmortem | pagerduty-postmortem | Owner Responsibilities | Extractos textuales por WebFetch (URL nueva docs.pagerduty.com) |
| 5 | Criterios de redacción y acciones verificables | e-reescribir-frases | google-sre-workbook-pm | cap. 10 | Ya verificado en v1; las frases son inventadas |
| 6 | Capturar con las palabras del usuario | q-articulo-que-nadie-encuentra | kcs-v6 | Práctica 1 | Ya verificado en v1 |

### Fuentes agregadas
- El plan proponía Dekker (libro, no lo abrí) y Fischhoff 1975 (la copia en PMC pide verificación humana; no la pasé): usé Cook y PagerDuty.
- La guía de PagerDuty de v1 ahora redirige a docs.pagerduty.com.
