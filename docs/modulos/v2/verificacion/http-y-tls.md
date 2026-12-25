# Verificación F4: HTTP y TLS: qué hay detrás del candado

- **Tema:** `redes-seguridad/http-y-tls` (commit 6815d24)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO

**Método.** Originales pedidos con WebFetch (frase literal corta); PDF (Durumeric, Aas) pasados a texto con `pdftotext`; el anuncio de Chromium leído entero en el navegador (WebFetch no trae el cuerpo). Ejercicios y trivia contestados y luego contrastados; cuentas con Python. El script de Profundizar, extraído del MDX y corrido (Python 3.12, `cryptography` 41.0.7): salida idéntica a la publicada. Los cuatro comandos `openssl` probados contra un servidor local en 127.0.0.1 con claves temporales. `SimCripto` y `SimFlujo cadena` leídos en `src/simuladores`; no vistos en pantalla. Sin build.

## Vigencias (contra el original)
| Qué | Resultado |
|---|---|
| RFC 9846, julio de 2026, reemplaza a 8446 | ✅ rfc-editor.org/info/rfc9846: julio de 2026; obsoleta 8446, 5246, 5077, 6961, 7627, 8422. §1.2 (en resumen de WebFetch): revisión menor, misma versión; prohíbe reusar KeyShare y negociar TLS 1.0/1.1. El tema lleva la fecha. Ver H1 |
| Vida de certificados, BR 2.3.2 (3/12/2026) §6.3.2 | ✅ tabla leída: 398 antes del 15/3/2026; 200; 100 desde 15/3/2027; 47 desde 15/3/2029. Lleva fecha |
| Let's Encrypt 90 → 64 (10/2/2027) → 45 (16/2/2028) | ✅ anuncio del 2/12/2025 y letsencrypt.org/upcoming-features. Ver H2 |

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Seguros GET/HEAD/OPTIONS/TRACE; idempotentes + PUT/DELETE | rfc9110 | §9.2.1, §9.2.2 | ✅ | pasaje leído |
| 2 | 403, no repetir credenciales; 404 para ocultar; 401 | rfc9110 | §15.5.2, §15.5.4 | ✅ | pasaje leído. Filas 2xx y 3xx: no releídas, coinciden con mi oficio (§15.3-15.4) |
| 3 | Set-Cookie, Secure, HttpOnly | rfc6265 | §3, §4.1.2.5-6 | ✅ | pasaje leído |
| 4 | no-cache revalida; no-store no guarda | rfc9111 | §5.2.2.4-5 | ✅ | pasaje leído |
| 5 | HTTP/1.x usa varias conexiones; HTTP/2 intercala, binario | rfc9113 | §1 | ✅ | pasaje leído |
| 6 | HTTP/3 sobre QUIC, orden por flujo, TLS 1.3; Alt-Svc | rfc9114 | §1.2, §3.1.1 | ✅ | pasaje leído |
| 7 | Autenticación, confidencialidad, integridad | rfc9846 | §1 | ✅ | pasaje leído |
| 8 | Orden del saludo; EE justo tras ServerHello; CV entre Certificate y Finished | rfc9846 | §2, §4.4.1, §4.5 | ✅ | pasaje leído: MUST explícitos |
| 9 | Sin RSA/DH estáticos; 0-RTT repetible | rfc9846 | §1.3, §2.3 | ✅ | pasaje leído |
| 10 | QUIC combina saludo de transporte y cifrado | rfc9000 | §7 | ✅ | pasaje leído |
| 11 | Cadena desde un ancla; SAN | rfc5280 | §6.1, §4.2.1.6 | ✅ | pasaje leído |
| 12 | El cliente verifica el nombre | rfc9110 | §4.3.4 | ✅ | pasaje leído |
| 13 | DV = control del dominio; OV/EV; ACME | aas-le | §2.3, §4 | ✅ | §2.3 leído; §4, fragmentos |
| 14 | Chrome cambia el candado; no indica confianza; casi todo phishing usa HTTPS | chromium-candado | anuncio (2/5/2023) | ⚠️ | el texto lo dice; el tipo de fuente no sirve. H2 |
| 15 | Renovar a 2/3 y monitorear; 90 hoy | le-45 | anuncio | ⚠️ | cierto; tipo de fuente. H2 |
| 16 | HTTP-01 puerto 80; DNS-01 TXT, comodín, sin exponer | le-desafios | HTTP-01, DNS-01 | ⚠️ | pasaje leído; ver H3 y H4 |
| 17 | HSTS: solo por HTTPS; corta ante errores; primera visita; precarga | rfc6797 | §8.1, §8.4, §12.1, §12.3, §14.6 | ✅ | §8.4 es MUST; §12 es no normativa (H6) |
| 18 | TLS no oculta largos | rfc9846 | apéndice F.3 | ✅ | pasaje leído |
| 19 | SNI en claro; ECH; DNS e IP delatan | rfc9849 | §1 (marzo 2026) | ✅ | pasaje leído |
| 20 | Interceptación con CA instalada; la mayoría bajaba la seguridad; validación mala | durumeric | resumen, §II | ✅ | pasaje leído |
| 21 | SSL 3.0 prohibido (2015); TLS 1.0/1.1 baja (2021) | rfc7568, rfc8996 | §3, resumen | ✅ | pasaje leído |
| 22 | La especificación de 2026 declara obsoleta "también" la 1.2 | rfc9846 | §1.2 | ⚠️ | H1 |
| 23 | NIST pedía 1.3 desde 1/2024; revisión anunciada (19/11/2026) | sp800-52 | resumen y nota | ✅ | pasaje leído |
| 24 | e-idas-y-vueltas 240 ms (160, 320) | cálculo | — | ✅ | |
| 25 | e-margen-renovacion 15 días | cálculo | — | ✅ | |
| 26 | e-orden-saludo, un solo orden | rfc9846 | §2, §4 | ✅ | ver abajo |
| 27 | e-parejas, e-proxy, e-vf-secreto; 6 trivia | varias | — | ✅ | una sola respuesta defendible en cada una |
| 28 | Caso c-lunes | le-45 | — | ⚠️ | H4 |

**`e-orden-saludo`.** Probados los 6 intercambios vecinos: ServerHello no puede preceder a ClientHello; EncryptedExtensions va *inmediatamente* tras ServerHello; CertificateVerify *inmediatamente* tras Certificate y antes de Finished; en el saludo sin 0-RTT el cliente manda su Finished después de recibir el del servidor. El orden es único y la consigna fija las condiciones (sin certificado de cliente, sin 0-RTT, "completo").

**Candado.** No se presenta como prueba de honestidad en ningún lado (tema, tarjetas, trivia). Hash, cifrado, firma y MAC no se confunden.

## Hallazgos abiertos

**H1 (medio): "declara obsoleta también a la 1.2" sugiere que es novedad de 2026.** La RFC 8446 ya obsoletaba la 5246 (TLS 1.2) en agosto de 2018 (encabezado leído: "Obsoletes: 5077, 5246, 6961"). `tema.mdx`, "¿Y «SSL»?". Reemplazar la segunda oración por:
> TLS 1.3 es la versión vigente; su especificación actual, de julio de 2026, mantiene obsoleta a la 1.2 (así estaba desde 2018)<Cita f="rfc9846" loc="§1.2" />, aunque la 1.2 todavía la vas a encontrar en uso.

En `FUENTES-redes-b.md`, fila 8, lo mismo.

**H2 (medio): dos blogs tipados como `doc-oficial` respaldan datos.** `blog.chromium.org` es un blog y el brief de v1 (§4) dice "videos y blogs (incluidos blogs de empresas): solo como para ver más. Nunca respaldan un dato". `letsencrypt.org/2025/12/02/…` es un anuncio del blog de Let's Encrypt: es la fuente primaria de su propia política, pero por la misma regla conviene reemplazarlo, y hay documentación que dice lo mismo.
- `chromium-candado`: `tipo: blog`, `verMas: true`, sin `<Cita>`. En su lugar, fuente nueva (frase leída):
  `id: ic3-https`, `tipo: doc-oficial`, `autor: FBI, Internet Crime Complaint Center`, `titulo: "Cyber Actors Exploit 'Secure' Websites in Phishing Campaigns (PSA I-061019-PSA)"`, `edicion: 10 de junio de 2019`, `url: https://www.ic3.gov/PSA/2019/PSA190610`.
  Texto del `Ojo`: "Un sitio de phishing con un dominio parecido al de tu banco puede tener el candado, y el FBI pide no confiar en un sitio solo porque lo muestre<Cita f="ic3-https" />. En 2023 Chrome anunció que lo cambiaba por un ícono neutro, porque el candado no indica que el sitio sea confiable."
- `le-45`: dejarlo como `blog`/`verMas` y citar `le-proximos` (`doc-oficial`, "Upcoming Features", https://letsencrypt.org/upcoming-features/: fechas 64 y 45) y `le-integracion` (`doc-oficial`, "Integration Guide", https://letsencrypt.org/docs/integration-guide/: renovar cuando queda un tercio de la vida). Pasar a ellas `fuente:` de `e-margen-renovacion`, `c-lunes-certificado` y `p-medir-vencimientos` (con `ubicacion: When to renew`). La guía no habla de monitoreo de vencimientos: quitar "y monitorear que haya pasado" de la oración citada y dejar "Monitoreá que la renovación haya pasado." sin cita.

**H3 (medio): la CA propia se recomienda sin advertir su riesgo, y falta la salida habitual.** Quien tenga la clave de esa CA puede hacerse pasar por cualquier sitio ante esos equipos (es lo mismo que explica la sección del proxy). Reemplazar la última oración de la sección de renovación por:
> Para una intranet con un nombre que no existe en el DNS público, una CA pública no puede validar nada. Tenés dos caminos: usar un subdominio de un dominio tuyo y validarlo con DNS-01, o montar una CA propia e instalarla en los equipos. Si elegís la CA propia, cuidá su clave como la llave maestra: quien la tenga puede hacerse pasar por cualquier sitio ante esas máquinas.

**H4 (medio): HTTP-01 exige que el servidor sea accesible desde internet, y el caso lo resuelve abriendo el puerto 80 de la intranet sin decirlo.** Además, un firewall que filtra por puerto no puede limitar "a la ruta del desafío". `practica.yaml`, `c-lunes-certificado`, primera opción de `diagnostico`:
> texto: Volver a permitir el puerto 80 desde internet, con el servidor web publicando por HTTP solo el desafío, renovar, recargar y verificar
> consecuencia: La renovación sale y, tras la recarga, se entrega el certificado nuevo. Queda anotado que ese puerto está expuesto; si la intranet no tiene que verse desde afuera, conviene pasar a DNS-01.

Y en `tema.mdx`: "Con el desafío **HTTP-01** publica un archivo en el sitio, que la CA tiene que poder leer desde internet por el puerto 80".

**H5 (medio): `SimFlujo cadena` no se entiende como idas y vueltas.** El componente (`VistaCadena.tsx`) muestra "Saltos (servicios)", cajas S1-S3, "Servicios en la cadena: 3", disponibilidad compuesta 99,70 %, caída anual, un interruptor "Monolito" y un punto que hace **un** solo viaje de ida y vuelta atravesando las tres cajas: lo contrario de tres viajes. La suma (240 y 160 ms) sí sale con el estado inicial. Arreglo preferido: sacar el simulador y poner en su lugar
> | | Idas y vueltas | Con 80 ms |
> |---|---|---|
> | TCP + TLS 1.3 + pedido | 3 | 240 ms |
> | QUIC (HTTP/3) + pedido | 2 | 160 ms |

El plan pide ese simulador: lo decide el director. Si se queda, consigna: "Usá este dibujo solo como sumadora: S1, S2 y S3 son TCP, TLS y el pedido, y «latencia por salto» es una ida y vuelta completa (el punto que viaja no las representa). ¿Cuánto suman a 80 ms? Bajá a 2 (QUIC y pedido) y compará. Ignorá disponibilidad, caída anual y monolito; el DNS no está contado."

**H6 (menor): "la norma pide" no ofrecer continuar.** RFC 6797 §12 dice "This section is non-normative". `t-hsts`, dorso: "El navegador tiene que cortar la conexión a ese sitio; la norma recomienda además no ofrecer «continuar igual»."

**H7 (menor): redacción y comandos.**
- "Escrita en texto plano" → "Sin cifrar" (HTTP/2 es binario y tampoco va cifrado por serlo).
- Con CA propia no instalada, el primer comando da `Verify return code: 21` (probado). Agregar: "Si usás una CA propia que no está en el almacén del sistema, sumá `-CAfile ca.pem` a `s_client`."
- HSTS: agregar "Empezá con un `max-age` corto; para volver atrás, mandá `max-age=0`<Cita f="rfc6797" loc="§8.1" />" (`p-hsts-plan` pregunta cómo volver atrás).

**H8 (menor): largo.** Cuerpo sin Profundizar: unas 1600 palabras (2040 con él); la guía de estilo pide 700-1500. Recortes que no pierden nada de administración (≈190 palabras):
1. Pasar a Profundizar el párrafo de secreto hacia adelante y 0-RTT.
2. Borrar el párrafo "En HTTP/1.x un pedido lento traba…" y dejar solo la oración de `Alt-Svc` (la tabla ya lo dice).
3. Quitar el bloque de ejemplo pedido/respuesta, o pasarlo a Profundizar.
4. En "¿Y «SSL»?", quitar la oración de NIST (queda en fuentes) o la de certificados OV/EV del `Ojo`.
No recortar: errores de certificado, renovación, HSTS, qué se ve desde afuera ni proxy. Revisar `minutos` (25) después.

**Estado del tema: OBSERVADO** · 8 abiertos (0 graves, 5 medios, 3 menores)

## Cierre de ronda 2 (2026-12-24, `f77829a`)
Método: diff leído; fuentes nuevas contra el original con WebFetch; comandos `openssl` extraídos del MDX y corridos contra un servidor local con una CA de prueba en el scratchpad (borrada después); ids de fuente cruzados con script; los dos YAML parsean. Sin build.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 TLS 1.2 | CERRADO | "mantiene obsoleta a la 1.2 (así estaba desde 2018)" |
| H2 blogs como doc-oficial | CERRADO | Chromium y el anuncio de LE son `blog`/`verMas` y no se citan. `ic3-https` respalda la frase; `le-proximos` (actualizada 22/7/2026: 64 el 10/2/2027, 45 el 16/2/2028) y `le-integracion` leídas. Queda el detalle H10 |
| H3 CA propia | CERRADO | advierte el riesgo de la clave; "selection and addition of trust anchors should be done very carefully" (RFC 9846 C.2, leído) |
| H4 puerto 80 / caso | CERRADO | caso entero releído: contexto (subdominio, no publicada, DNS con API), pregunta, cuatro opciones, desenlaces y lección son coherentes. DNS-01: registro TXT, sin abrir puertos; el riesgo de la credencial en el servidor está ("Keeping API credentials on your web server is risky", leído) y `cerrado` pide anotar dónde se guarda |
| H5 SimFlujo | CERRADO | tabla 3 → 240 ms, 2 → 160 ms |
| H6 "la norma pide" | CERRADO | "recomienda además" |
| H7 redacción y comandos | CERRADO | `-CAfile` probado: sin él, código 21; con él, 0; con nombre errado, 62. `max-age=0`: §6.1.1 leída ("cease regarding the host as a Known HSTS Host") |
| H8 largo | CERRADO | unas 1450 palabras sin Profundizar. Ver H9 |

### Hallazgos nuevos abiertos
**H9 (medio): pasó a Profundizar algo que preguntan la práctica y la trivia.** La explicación de `no-cache`/`no-store` (`t-no-cache`, `q-nocache`) y la de qué prueba CertificateVerify (`t-certificateverify`, `q-firma-saludo`) quedaron solo dentro del bloque plegado; el cuerpo ya no dice ninguna de las dos. Volver a poner en el cuerpo, en versión corta (quedan unas 1490 palabras), y borrar los dos párrafos equivalentes de Profundizar:

Al final de "HTTP: pedido y respuesta":
> En el **caché**, `Cache-Control: no-store` pide no guardar; `no-cache`, pese al nombre, deja guardar pero obliga a revalidar antes de reutilizar<Cita f="rfc9111" loc="§5.2.2.4 y §5.2.2.5" />.

En "El saludo de TLS 1.3", después de la lista numerada:
> **CertificateVerify** es una firma del saludo hecha con la clave privada del certificado: copiar el certificado no alcanza<Cita f="rfc9846" loc="§4.5.2" />. **Finished** confirma que los dos tienen las mismas claves<Cita f="rfc9846" loc="§4.5.3" />.

**H10 (menor): "emite hoy a 90 días" citado a una página que no lo dice.** "Upcoming Features" no menciona los 90 días; la Integration Guide sí ("Let's Encrypt's current 90-day certificates"). Reemplazar el comienzo del párrafo por:
> Let's Encrypt emite hoy a 90 días<Cita f="le-integracion" loc="When to Renew" /> y va a pasar a 64 el 10 de febrero de 2027 y a 45 el 16 de febrero de 2028<Cita f="le-proximos" />.

**Estado del tema: OBSERVADO** · 2 abiertos (0 graves, 1 medio, 1 menor)

## Cierre final (2026-12-24, director)
H9 y H10: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
