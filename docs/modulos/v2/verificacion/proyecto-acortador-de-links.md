# Proyecto: acortador-de-links
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.

## Lo que hice y dio
- Las 5 pruebas pasan. `carrera.py`: 25 de 200 contra 200 de 200.
- `carga.py`, tres vueltas sin y con `DEMORA=0.02`, 0 respuestas mal. Sin demora (pedidos por segundo, 8802 / 8803 / las dos): 634/603/178, 198/346/476, 511/519/530. Con demora: 315/520/429, 295/522/424, 286/525/506. p50 con demora 23 ms sin caché y 4 con caché; p95 con caché salió **peor** (34–57 contra 25–41 ms).
- Validación: rechaza lo de la prueba. Pasan `localhost`, `127.0.0.1`, `192.168.0.1` y `[::1]`: el servidor no visita el destino y solo crea quien tiene la ficha; no lo cuento como hallazgo.
- Abierto a la red: fuera de 127.0.0.1 solo arranca con `--solo-redirigir` (POST da 405). Queda expuesto redirigir y sumar visitas, sin límite; el texto lo advierte en lo esencial.
- No probado: `HOST` con IP de red, QR, celular.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Un solo escritor con WAL | sqlite.org §2.2, cita | ✅ |
| 301 cacheable por heurística, 302 no | RFC 9110 §15.1, §15.4.2 y §15.4.3 | ✅ |
| Rechazar userinfo; phishing | OWASP redirects, cita | ✅ |
| OpenAPI, secrets, http.server, Cache-Aside | no abiertas | no verificado |

## Hallazgos
**H1 (medio): «Las dos copias rindieron más» no se sostiene en otra corrida** (números arriba): `carga.py` corre en la misma PC y compite con los servidores; además una copia tiene caché y la otra no.
En `s-cache`:
- actual: «Las dos copias rindieron más.»
- nuevo: «Las dos copias no dieron siempre más: la carga sale de la misma PC.»

**H2 (menor; por la regla del encargo, «número mal», podría contarse grave: no cambia ninguna conclusión).** Con 10.000 links, n(n−1)/2 = 49.995.000 y 57⁷ = 1.954.897.493.193: 1 en 39.100.
En `s-limite`:
- actual: «ronda 1 en 38.000»
- nuevo: «ronda 1 en 39.000»

**H3 (menor): la cuenta de adivinar vale para códigos al azar, no para los elegidos** (`promo`, de 4 letras, se prueba enseguida y el GET no tiene límite). En `s-limite`:
- actual: «No adivinable no es secreto: quien ve el link, entra.»
- nuevo: «Un código elegido por vos, como `promo`, sí se adivina. No adivinable no es secreto: quien ve el link, entra.»

**H4 (menor): `BASE` se lee del entorno del proceso; la copia que crea ya estaba andando.** En `s-cache`:
- actual: «en la terminal de la que crea, sin `HOST`, definí `BASE` como»
- nuevo: «cortá la que crea y volvé a arrancarla, sin `HOST`, con `BASE` definida como»

Estado del proyecto: OBSERVADO · 4 abiertos (0 graves, 1 medio, 3 menores)

## Respuesta del autor (2026-12-25)
- **H1, aceptado y ampliado:** `s-cache` ya no trae ningún número ni conclusión de rendimiento (tampoco la de la caché ni la de la base lejana): pide tres vueltas y que el lector decida con las suyas.
- **H2, aceptado** como 1 en 39.100.
- **H3 y H4, aceptados**, con el texto propuesto.
- Código sin cambios; las 5 pruebas del YAML extraído pasan.

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
Las 5 pruebas pasan. `s-cache` (760 caracteres) ya no publica tiempos ni conclusiones de rendimiento; no encontré otra cifra de rendimiento en el proyecto. 39.100, códigos elegidos y reinicio con `BASE`: como se propuso. H1 a H4: **cerrados**.

Estado del tema: APROBADO · 0 abiertos
