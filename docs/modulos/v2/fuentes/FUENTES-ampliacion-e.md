# FUENTES — Ampliación de v1 (escritor e)
- Fecha: 2026-12-25 · Temas: arquitecturas/apis (5), datos-distribuidos (6), servidores/scripting (5) y virtualizacion-y-nube (6)

## apis
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Recurso, representación, restricciones de REST, sin estado. | Formal, trivia | fielding-rest | §5.1, §5.2.1 | Página descargada y leída. |
| 2 | Seguros e idempotentes; reintento. | Formal, práctica | rfc9110 | §9.2.1, §9.2.2 | Texto del RFC. |
| 3 | PATCH ni seguro ni idempotente, puede hacerse idempotente. | Formal | rfc5789 | §2 | Texto del RFC. |
| 4 | Significado de 201, 202, 401, 403, 404, 405, 409, 422; Retry-After. | Intuición, Formal, práctica | rfc9110, rfc6585 | §15; 6585 §4 (429) | Textos de los RFC. |
| 5 | problem+json y sus campos; reemplaza al 7807. | Formal, trivia | rfc9457 | §3 | Texto del RFC. |
| 6 | Idempotency-Key: 400, 409, 422, resultado guardado. Es borrador (rev. 09), no norma. | Formal, práctica | idem-draft | §2.6, §2.7 | Borrador 09 leído; estado visto en datatracker. |
| 7 | OFFSET calcula y descarta lo salteado. | Paginar | sqlite-ventana | §3.1 | Leída. |
| 8 | Renombrar es sacar y agregar; cambios que rompen. | No romper | aip180 | Removing or renaming, defaults, required fields | Leída. |
| 9 | Deprecation y Sunset. | No romper | rfc9745, rfc8594 | §2; §3 | Textos de los RFC. |
| 10 | Autorización por objeto. | Formal, práctica | owasp-bola | página API1:2023 | Leída. |
| 11 | Token en URL desaconsejado y prohibido a clientes. | Formal, trivia | rfc6750, rfc9700 | §2.3; §4.3.2 | Textos de los RFC. |
| 12 | Flujo con código; PKCE; implícito desaconsejado; contraseña prohibido. | Formal, ordenar | rfc6749, rfc9700 | §4.1; §2.1, §2.4 | Textos de los RFC. |
| 13 | OpenAPI, gRPC, GraphQL, SOAP. | Formal | openapi, grpc-intro, graphql-learn, soap12 | intro de cada una | Leídas por encima. El recorte YAML validó (0 errores) contra el esquema oficial 3.2 (2025-11-23) con jsonschema 4.10.3. |

Código: Python 3.12.3, stdlib, servidor en 127.0.0.1. Corridos: la demo, los cuatro pasos con curl, el 409 con dos pedidos y una variante con sqlite3 para el problema de la transacción. Las salidas de paginación salen de un script propio. Simulador: esperas calculadas con `flujo/sincrono.ts`. Inventados: caso, facturas, fichas y montos.

## Pedidos al director
- apis: prerrequisito `redes-seguridad/http-y-tls` no está en esta rama (queda como dice el plan).
- apis: 3653 (candidata) omitida: sus contenidos mínimos no nombran APIs.
