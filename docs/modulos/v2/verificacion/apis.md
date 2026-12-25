# Verificación F4: Diseñar una API que no te odien

- **Tema:** `arquitecturas/apis` (commit `f8c7ede`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** RFC 9110, 9457, 9700, 5789, 6750, 6585, 9745, 8594, borrador 09 de Idempotency-Key, datatracker, Fielding, SQLite, AIP-180 y OWASP bajados con curl y buscados como texto. `cobros.py` extraído del tema y corrido desde carpeta vacía en 127.0.0.1; servidores cerrados por su id. Esperas y cola recalculadas con `flujo/sincrono.ts`. OpenAPI validado contra el esquema 3.2 (2025-11-23). Las respuestas estaban a la vista: no fue resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué hice |
|---|---|---|---|---|
| 1 | REST, sin estado, recurso y representación, código bajo demanda opcional | Fielding §5.1, §5.2.1 | ✅ | fragmento buscado |
| 2 | Seguros e idempotentes; `PATCH` | RFC 9110 §9.2.1-9.2.2; RFC 5789 §2 | ✅ | pasaje leído en el original |
| 3 | 202, 403, 404, 422, 429; GET con cuerpo | RFC 9110 §15; RFC 6585 §4 | ✅ | pasaje leído en el original |
| 4 | `type` identifica el problema | RFC 9457 §3 | ✅ | pasaje leído en el original |
| 5 | Idempotency-Key es borrador; 400, 409, 422 | borrador 09 §2.6-2.7 | ✅ | pasaje leído; hoy (25/12/2026) sigue activo: 09 del 21/11/2026, "I-D Exists" |
| 6 | PKCE, implícito, contraseña, token en la URL | RFC 9700 §2, §4.3.2; RFC 6750 §2.3 | ✅ | pasaje leído en el original |
| 7 | `OFFSET` calcula y descarta | SQLite §3.1 | ✅ | pasaje leído en el original |
| 8 | Sacar, renombrar, defaults, obligatorios; `Deprecation`, `Sunset` | AIP-180; RFC 9745 §2; RFC 8594 §3 | ✅ | fragmento buscado |
| 9 | Autorización por objeto | OWASP API1:2023 | ✅ | fragmento buscado |
| 10 | gRPC, GraphQL, SOAP | páginas citadas | ✅ | fragmento buscado |
| 11 | Salida de `demo`, cuatro pasos con curl, 409 | ejecución | ✅ | igual a lo publicado |
| 12 | Dos pedidos simultáneos con la misma clave | ejecución, 300 pares | ✅ | 198 dieron 201+409 y 102 dieron 201+201 (mismo cobro); 0 claves con más de un cobro |
| 13 | Variante sqlite del problema | la escribí | ✅ | el enunciado alcanza; corte, reinicio y reintento dejan 1 cobro |
| 14 | Consigna del simulador (450/160, 3250, cola) | `sincrono.ts` | ✅ | cola 15, 32, 49 |
| 15 | Ejercicios, `ordenar`, `emparejar`, trivia | — | ✅ | cada par vecino de OAuth probado; sin opción incorrecta defendible |

Materia 3660: su unidad 6 nombra web services y REST/SOAP (`unlam-planes.md`). ✅

## Hallazgos abiertos

**H1 (medio): la transacción no cubre el cobro externo.** (De oficio.) El programa simula "el banco tarda". Si la plata se mueve en un proveedor de pagos, registrar clave y cobro en una transacción local no evita cobrar dos veces cuando el proceso cae entre la llamada y el `COMMIT`.
- `tema.mdx`, actual: `La versión seria registra la clave y el cobro en la misma transacción, con una restricción de unicidad.`
- Nuevo: `La versión seria registra la clave y el cobro en la misma transacción, con una restricción de unicidad. Eso alcanza si el cobro es una fila de tu base. Si además llamás a un banco o a un proveedor de pagos, esa llamada queda fuera de la transacción: asentá el intento antes de llamar, mandale al proveedor tu misma clave si la admite y, ante la duda, consultale antes de volver a cobrar.`
- `practica.yaml`, caso `c-api-cobro-doble`, actual: `la API la registra junto con el cobro en una transacción, y recién ahí vuelve el reintento.` Nuevo: `la API la registra junto con el cobro en una transacción y se la pasa al proveedor de pagos, y recién ahí vuelve el reintento.`

**H2 (menor): la clave va sin comillas en la práctica.** El borrador §2.1 pide un String de campos estructurados (entre comillas), y `cobrar()` las manda.
- `p-api-probar-con-curl`: `"Idempotency-Key: k1"` → `'Idempotency-Key: "k1"'`.
- `p-api-dos-a-la-vez`: `"Idempotency-Key: lenta"` → `'Idempotency-Key: "lenta"'`.

**H3 (menor): `HEAD` devuelve 501.** RFC 9110 §9.1 obliga a soportar `GET` y `HEAD`; además `PUT /v1/nada` da 405 y no 404. Probado.
- Agregar al final del párrafo de límites: `Tampoco implementa HEAD, que un servidor de verdad tiene que soportar.` (con `HEAD` como código).

**H4 (menor): al recorte OpenAPI le faltan dos respuestas que el programa da.**
- En `responses`, agregar `"400": { description: Cuerpo inválido }` y `"409": { description: El pedido original sigue en curso }`.

**H5 (menor): ubicación.** `p-api-transaccion`: §2.5 del borrador habla de responsabilidades, no de esto. `ubicacion: "§2.5 y §2.6"` → `"§2.6"`.

Aparte (integración, no del autor): el prerrequisito `redes-seguridad/http-y-tls` no existe en esta rama.

Estado del tema: OBSERVADO · 5 abiertos

## Cierre de ronda 2
Revisado `209aa13`. H1 a H5 cerrados.

- Corte entre cobrar y anotar con proveedor externo: el texto pide asentar el intento antes, pasar la clave y consultar antes de cobrar de nuevo; el caso y `p-api-transaccion` dicen lo mismo. Leído, no simulado.
- `demo` da la misma salida que en la ronda 1. Con la clave entre comillas: dos POST dan el mismo cobro 1; simultáneos 201 y 409, y después 201.
- OpenAPI vuelto a validar: 0 errores, con 400 y 409.
- Sin abrir, solo redacción: las dos últimas frases del párrafo de límites repiten "preguntale al proveedor".

Estado del tema: APROBADO · 0 abiertos
