# FUENTES — Refuerzo · soporte
- Escritor: v2 refuerzo (letra c) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## itil-incidente-problema-cambio

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Cinco porqués sobre factores; dos preguntas de control; varias causas raíz | Profundizar, q-prueba-de-causa-raiz | cms-rca | Step 5 | PDF por WebFetch, leído con pdftotext |
| 2 | Espina de pescado: efecto en la cabeza, categorías, sirve para no olvidar causas | Profundizar, q-cabeza-del-pez | cms-fishbone | Overview y Directions | Idem |
| 3 | Catástrofe requiere varias fallas; atribuir a una causa raíz es un error | Profundizar, q-una-sola-causa | cook-fallan | puntos 3 y 7 | Extractos textuales por WebFetch |
| 4 | Definiciones de los cinco registros | e-registro-ejemplo, q-error-conocido-estado, q-login-caido | axelos-glosario | glosario | Ya verificadas en v1 |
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
