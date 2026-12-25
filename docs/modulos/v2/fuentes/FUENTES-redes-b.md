# FUENTES — Redes y seguridad (letra b: temas 4 y 5)
- Escritor: v2-redes-b · Fecha: 2026-12-24
- Lectura: RFC en texto plano y PDF completos bajados con curl y leídos con pdftotext; páginas web convertidas a texto.

## http-y-tls
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Cliente, pedido y respuesta; métodos seguros e idempotentes | Formal §HTTP | rfc9110 | §3.3, §9.2.1, §9.2.2 |
| 2 | 401, 403 y 404 para ocultar | Tabla, e-parejas-codigos, q-403 | rfc9110 | §15.5.2, §15.5.4 |
| 3 | Cookies, Secure y HttpOnly | Formal §HTTP | rfc6265 | §3, §4.1.2.5, §4.1.2.6 |
| 4 | no-cache revalida; no-store no guarda | Formal §HTTP, q-nocache | rfc9111 | §5.2.2.4, §5.2.2.5 |
| 5 | HTTP/2 mezcla pedidos en una conexión | Tabla de versiones | rfc9113 | §1 |
| 6 | HTTP/3 sobre QUIC con TLS 1.3; Alt-Svc | §versiones | rfc9114 | §1.2, §3.1.1 |
| 7 | TLS 1.3: autenticación, confidencialidad, integridad; no oculta largos | Intuición, F.3 | rfc9846 | §1, apéndice F.3 |
| 8 | Reemplaza a la RFC 8446 y mantiene obsoleta 1.2 (así desde 2018) | §¿Y SSL? | rfc9846 | Abstract, §1.2 |
| 9 | Orden de los mensajes del saludo; CertificateVerify y Finished | §saludo, e-orden-saludo | rfc9846 | §2, §4.4.1, §4.5.2, §4.5.3 |
| 10 | Sin RSA/DH estáticos; 0-RTT repetible | §saludo | rfc9846 | §1.3, §2.3 |
| 11 | QUIC combina saludo de transporte y cifrado | §idas y vueltas | rfc9000 | §7 |
| 12 | 3 × 80 = 240 ms; QUIC 160 ms (cuenta propia, números inventados) | tabla, e-idas-y-vueltas | rfc9846, rfc9000 | §2; §7 |
| 13 | Cadena hasta un ancla; SAN | §certificado | rfc5280 | §6, §4.2.1.6 |
| 14 | El cliente compara el nombre | §certificado | rfc9110 | §4.3.4 |
| 15 | DV = control del dominio; OV y EV; ACME | Ojo, §renovación | aas-le | §2.3, §4 |
| 16 | No confiar en un sitio por el candado | Ojo | ic3-https | aviso del 10/6/2019 |
| 17 | 200 / 100 / 47 días según fecha de emisión | Tabla, q-cien-dias | cabf-br | §6.3.2 y tabla de fechas, v. 2.3.2 |
| 18 | LE: 90 hoy, 64 (10/2/2027), 45 (16/2/2028); renovar al quedar un tercio | §renovación, e-margen | le-proximos, le-integracion | Upcoming Features; When to Renew |
| 19 | HTTP-01 por internet al puerto 80; DNS-01 sin puertos; riesgo de la credencial | §renovación, caso | le-desafios | secciones HTTP-01 y DNS-01 |
| 20 | HSTS: cabecera, corta ante errores, primera visita, precarga | §HSTS | rfc6797 | §8.1, §8.4, §12.1, §12.3, §14.6 |
| 21 | SNI en claro; ECH; DNS e IP delatan | §afuera | rfc9849 | §1 |
| 22 | Interceptación: CA instalada en los equipos; bajaba la seguridad (2017) | §proxy | durumeric-interception | resumen, §II |
| 23 | SSL 3.0 prohibido; TLS 1.0/1.1 dados de baja | §¿Y SSL? | rfc7568, rfc8996 | resúmenes |
| 24 | La CA propia es un ancla de confianza: agregarla con cuidado | §renovación | rfc9846 | apéndice C.2 |

Código: el script de Profundizar se corrió con Python 3.12 y `cryptography` 41; los comandos `openssl` se probaron (OpenSSL 3.0) contra un sitio público. Las claves las genera el script y son de ejemplo. El caso de la oficina es inventado.

Sin abrir: Kurose y Ross (no es libre); se usan los artículos de CCS 2019 y NDSS 2017 como fuente académica.

## criptografia
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | El sistema no debe depender del secreto del método | Intuición, t-kerckhoffs | kerckhoffs | principios resumidos, punto 2 |
| 2 | Base64 no da confidencialidad | Tabla, q-b64 | rfc4648 | §12 |
| 3 | DES de 56 bits quedó corto y fue retirado; AES 128/192/256 | §simétrico | boneh-shoup, fips46, fips197 | §4.2.2; ficha de retiro; FIPS 197 |
| 4 | ECB deja ver patrones; AEAD | §simétrico, p-ecb | boneh-shoup | §4.1.4, §9.1, §9.5 |
| 5 | Repetir IV en GCM filtra información y permite falsificar | §simétrico, t-nonce | sp38d | §8 y apéndice A |
| 6 | Preimagen, colisiones, cumpleaños | §hash, q-cumple | boneh-shoup | §8.11.1, §8.3 |
| 7 | HMAC | §hash, q-hmac | rfc2104 | §1 y §2 |
| 8 | Sal, hash lento, largos 15/8, sin composición ni rotación | §contraseñas | sp63b | §3.1.1.2 |
| 9 | Sal obliga a atacar cuenta por cuenta (500 × 2000, números inventados) | e-diccionario | boneh-shoup | §18.4.1 |
| 10 | Parámetros de Argon2id | Tabla, t-argon2 | owasp-claves, rfc9106 | sección Argon2id; §4 |
| 11 | Logaritmo discreto; DH; intermediario | §DH | boneh-shoup, dh76 | §10.4, §10.7 |
| 12 | RSA; OAEP y PSS | §RSA | rsa78, rfc8017 | artículo; §7, §8 |
| 13 | RSA de menos de 2048 bits no es apropiado | §RSA | rfc9846 | apéndice C.2 |
| 14 | Miller-Rabin; firmas de FIPS 186-5; DSA ya no genera firmas | §aritmética, §curvas | fips186 | apéndice B.3, introducción |
| 15 | Curvas con claves más cortas; firmar y verificar | §curvas | boneh-shoup | cap. 15 introducción, §13.1 |
| 16 | ML-KEM, ML-DSA, SLH-DSA (13/8/2024) | §poscuántico | fips203, fips204, fips205 | resúmenes |
| 17 | Desaconsejados tras 2030, prohibidos tras 2035; simétricos de 128 bits; harvest now | §poscuántico, e-vf-grover | ir8547 | versión final de octubre de 2026, §4.1 |
| 18 | Grover: raíz cuadrada; AES-256 frente a búsqueda cuántica | §poscuántico | boneh-shoup | §4.3.4 |

Números de juguete calculados con script (DH 23/5, RSA 61×53, 17×11 y 5×11, «hola»/«holb» = 129 bits). El código de Profundizar se corrió con Node 24.22 (`argon2Sync` existe desde Node 24.7), sin dependencias. El caso de las contraseñas es inventado.

## Pedidos al director
- `criptografia` sin `matematica-fisica/logica-e-induccion` en prerrequisitos hasta que se publique su tramo (plan).
