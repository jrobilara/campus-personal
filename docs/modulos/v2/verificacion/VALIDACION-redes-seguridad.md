# Validación final del área Redes y seguridad

- **Fecha:** 2026-12-24
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** cd3154f. Mientras validaba entró 50de6ca (comillas en `e-seguro` de amenazas): leí el cambio y los arreglos valen igual
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: R1 a R11; 0 graves, 6 medios, 5 menores)

El cuerpo de los temas está sano: no encontré datos falsos, cuentas mal, otro orden defendible ni trivia con dos respuestas. Lo que se escapó está, como en Informática, en lo que el lector hace en su máquina: comandos de ejemplo que nunca contestan y prácticas que no muestran lo que prometen.

## Qué miré de verdad

- **Los 7 temas enteros**, con ejercicios, tarjetas, casos, problemas y trivia, y los 7 informes del contraste.
- **A fondo, 3:** `forensia-digital` (un paso mal dado destruye evidencia, y toca lo legal), `http-y-tls` (el que más depende de fechas y normas de 2026, y manda a tocar servidores) y `dns-y-dhcp` (su contraste no ejecutó ninguna consulta).
- **Código:** los fragmentos de Python, Node y Bash de `http-y-tls`, `criptografia` y `forensia-digital` dan las salidas publicadas (Python 3.12, Node 24.22, e2fsprogs 1.47). Los de `openssl`, contra un servidor local con una CA de prueba: código 21 sin `-CAfile` y 0 con él.
- **Laboratorio de red aislado** (espacios de nombres de Linux, sin salida a la red ni cambios en la configuración de la PC):
  - *La impresora en /25:* el ping falla en los tres casos probados. Con `rp_filter` en 0 la PC ve la MAC; en 1 y en 2 queda `INCOMPLETE`. Son las dos ramas que describe el tema. Con /24 contesta.
  - *MTU 1500:* pasa `-s 1472` y falla 1473 en IPv4; pasa 1452 y falla 1453 en IPv6. El mensaje de error es el publicado, salvo el «mtu:» en lugar de «mtu=» en IPv6.
  - *DNS:* `systemd-resolved` 255 con un servidor propio de juguete. El TTL baja en la caché y el SOA aparece en la sección de autoridad.

### Citas contrastadas

«Original» es el texto o el PDF con el pasaje leído.

| Tema | Pasajes confirmados en el original |
|---|---|
| forensia | RFC 3227 §2.1 (orden), §2.2 (no apagar, *deadman switches*) y §2.3; Resolución 232/2023, puntos 1.2, 2.11, 3.3, 5.15 (captura en el inciso e, corte de energía en el f) y 5.16; SWGDE 17-F-002 §8 (zonas que pueden no leerse) y §9 (hash aprobado por NIST); NIST SP 800-86 §4.1.3 (archivos borrados) |
| http-y-tls | RFC 9846: encabezado (julio de 2026, reemplaza a 8446 y 5246), EncryptedExtensions justo después de ServerHello, CertificateVerify entre Certificate y Finished, apéndice C.2; RFC 6797 §6.1.1 y §8.4; RFC 9849 §1; Baseline Requirements 2.3.2 (200, 100 y 47 días); Let's Encrypt: 64 y 45 días con sus fechas, cuándo renovar (ver R10), HTTP-01 y DNS-01 |
| dns-y-dhcp | RFC 2131 (T1 = 0,5 y T2 = 0,875); RFC 2308 (el menor entre MINIMUM y TTL del SOA); RFC 8767 §4; RFC 9915 §5.2 y que reemplaza a la 8415; RFC 4035 §2.5; manual local de `dig` (`+trace`) |

La única cita que se queda corta es la de R10.

### `ordenar`, trivia y simuladores

- **`ordenar`:** son 10. Probé cada intercambio de pasos vecinos: ninguno es defendible.
- **Trivia:** las 40 preguntas, buscando una segunda respuesta. Ninguna.
- **Textos cortados por una coma sin comillas** (el caso de 50de6ca): lo busqué con un script en las 7 prácticas y no queda ninguno.
- **Simuladores:** leí todas las consignas contra su componente. Se pueden contestar con el estado inicial y los controles que hay. El desvío de `red-ciudad` aparece en ×3 (25 contra 26 minutos). No los vi en pantalla.

### Seguridad, lo legal y datos personales

- Todo es defensivo o en laboratorio propio. Ningún paso sirve para atacar o evadir, abre un puerto ni toca el router. HTTP-01 avisa que expone el servidor, y HSTS avisa qué se rompe y cómo se vuelve atrás.
- Lo legal va con fuente, aclara que no es asesoramiento y separa el protocolo de las fuerzas federales de lo que hace el lector.
- No hay IP públicas de una casa, MAC, usuarios ni nombres de esta PC en los temas, los mapas de fuentes ni los informes. Las direcciones son privadas, de documentación o `1.1.1.1`.

### Contradicciones

Ninguna entre los 7 temas: amenazas y forensia coinciden en guardar antes de reiniciar y en aislar sin apagar; TLS y criptografía, en Diffie-Hellman, firma y certificado; subredes y DNS, en reservas, VLAN y relay. Contra lo publicado busqué por palabras clave, no releí los temas enteros: el orden ante ransomware de backups, el ping y el DNS de troubleshooting y los métodos idempotentes de resiliencia dicen lo mismo.

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/redes-seguridad/`.

### R1 · MEDIO · `tcp-ip/tema.mdx`, comandos para mirar
`192.0.2.10` es un rango de documentación: no contesta nunca. Quien copie la orden ve 100 % de pérdida y, con lo que acaba de leer, concluye que tiene un agujero negro de MTU.

- **Actual:** «# 1472 + 8 + 20 = 1500, sin fragmentar»
- **Nuevo:** «# 1472 + 8 + 20 = 1500, sin fragmentar. Cambiá la IP: esta es de ejemplo y no contesta»

### R2 · MEDIO · `dns-y-dhcp/tema.mdx`, diagnóstico
Lo mismo con `192.0.2.53`: da tiempo agotado, que el tema explica como un resolutor que «ni contestó».

- **Actual:** «# a otro resolutor, para comparar»
- **Nuevo:** «# a otro resolutor, para comparar (cambiá la IP: esta es de ejemplo y no contesta)»

### R3 · MEDIO · `forensia-digital/practica.yaml`, `p-linea-tiempo`
Promete comparar con el registro del sistema, que no anota esas acciones: creé, modifiqué, copié y borré un archivo y su nombre salió 0 veces en `journalctl`, ni en el del sistema ni en el del usuario. Y `stat` después de borrar da error.

- **Actual:** «Después compará tus notas con lo que muestran stat y el registro del sistema, y explicá cada diferencia.»
- **Nuevo:** «Corré stat sobre el archivo y la copia después de cada paso, porque una vez borrado ya no hay qué mirar. Compará tus notas con esas fechas y explicá cada diferencia. Después buscá el nombre del archivo con journalctl. Lo normal es que no aparezca, porque el registro del sistema no anota por defecto lo que hacés con tus archivos. Decí qué otra fuente te habría servido.»

### R4 · MEDIO · `criptografia/practica.yaml`, `p-ecb`
La herramienta que cualquiera probaría no puede: `openssl enc -aes-256-gcm` corta con «AEAD ciphers not supported». Con `node:crypto` sale: 4 bloques iguales en ECB y 4 distintos en GCM.

- **Actual:** «repetidos, con una clave generada para la ocasión, y compará los cifrados bloque por bloque.»
- **Nuevo:** «repetidos, con una clave generada para la ocasión, y compará los cifrados bloque por bloque. Partí del código de Profundizar (para ECB, createCipheriv con aes-256-ecb y null en lugar del nonce), porque la orden openssl enc hace ECB pero no GCM.»

### R5 · MEDIO · `amenazas-y-riesgo/practica.yaml`, `p-sensibilidad`
No dice qué pasa con la frecuencia que queda después de cada propuesta, y el resultado cambia. Si la baja se mantiene en proporción, el doble factor pierde en 1 de las 27 combinaciones; si lo que queda se deja fijo, en 6. Además, en proporción y moviendo un escenario por vez, no pierde nunca.

- **Actual:** «duplicá y reducí a la mitad cada frecuencia en una planilla y marcá en qué combinaciones deja de ganar el doble factor.»
- **Nuevo:** «probá en una planilla las 27 combinaciones de frecuencias de hoy (la mitad, igual o el doble para cada escenario). Mantené en proporción lo que baja cada propuesta, por ejemplo de 0,5 a 0,05 pasa a ser de 1 a 0,1. Marcá si en alguna deja de ganar el doble factor y explicá por qué.»

### R6 · MEDIO · `forensia-digital/practica.yaml`, `c-notebook-encendida`
El camino correcto deja toda la noche una portátil con disco cifrado y no avisa que se puede suspender, bloquear o quedar sin batería, justo lo que el caso quiere evitar. (De oficio; NIST SP 800-86 también trata el equipo suspendido o bloqueado como un obstáculo para juntar lo volátil.)

- **Actual:** «consecuencia: Se mantiene encendida y la custodia no tiene huecos.»
- **Nuevo:** «consecuencia: Se mantiene encendida y la custodia no tiene huecos. No le bajás la tapa, porque puede suspenderse, y le preguntás al perito por teléfono qué hacer si se bloquea sola.»

### R7 · MENOR · `tcp-ip/practica.yaml`, `p-mtu-propio`
Muchas redes de casa no tienen IPv6, y ahí la mitad del ejercicio no se puede hacer. Cuando hay, la puerta de enlace suele ser una `fe80::`, que en una PC con varias placas necesita la interfaz.

- **Actual:** «que llega a tu puerta de enlace, en IPv4 y en IPv6.»
- **Nuevo:** «que llega a tu puerta de enlace, en IPv4 y, si ip -6 route muestra una, también en IPv6 (si empieza con fe80, agregale la interfaz, como en fe80::1%eth0).»

### R8 · MENOR · `dns-y-dhcp/practica.yaml`, `p-ver-cache`
El TTL va en segundos enteros: dos consultas pegadas pueden mostrar el mismo número. En el laboratorio, con dos segundos de diferencia, bajó de 299 a 297.

- **Actual:** «Preguntá dos veces seguidas el mismo nombre con dig y compará»
- **Nuevo:** «Preguntá dos veces el mismo nombre con dig, con unos diez segundos entre una y otra, y compará»

### R9 · MENOR · `forensia-digital/tema.mdx`, disco de juguete
`mke2fs` y `debugfs` viven en `/usr/sbin`, que en Debian no está en el `PATH` de un usuario común (de oficio). Con ese `PATH` no se encuentran.

- **Actual:** «alcanza para verlo, sin montar nada ni tocar tu disco:»
- **Nuevo:** «alcanza para verlo, sin montar nada ni tocar tu disco (si tu Linux no encuentra `mke2fs` o `debugfs`, escribilos con la ruta: `/usr/sbin/mke2fs`):»

### R10 · MENOR · `http-y-tls/tema.mdx`, cuándo renovar
La guía citada recomienda primero consultar ARI al menos dos veces por día; el tercio de vida es el respaldo.

- **Actual:** «Recomienda renovar solo, cuando queda un tercio de la vida»
- **Nuevo:** «Recomienda que el programa consulte al menos dos veces por día cuándo conviene renovar (**ARI**, *ACME Renewal Information*) y, como respaldo, que renueve solo cuando queda un tercio de la vida»

### R11 · MENOR · `minutos` de tres temas
La guía de estilo de v1 fija la cuenta (palabras / 200, más 2 por simulador y 1 por ejercicio, redondeado a 5). Da 15,0 en TCP/IP, 14,2 en subredes y 13,4 en DNS. Los otros cuatro la respetan o se pasan en 5, como se aceptó en Informática.

`tcp-ip/tema.mdx`

- **Actual:** «minutos: 25»
- **Nuevo:** «minutos: 15»

`subredes-vlan-y-ruteo/tema.mdx`

- **Actual:** «minutos: 30»
- **Nuevo:** «minutos: 15»

`dns-y-dhcp/tema.mdx`

- **Actual:** «minutos: 30»
- **Nuevo:** «minutos: 15»

## Lo que no comprobé

- La guía de CISA contra ransomware respondió 403 y no lo esquivé. Me apoyo en el contraste.
- El artículo 153 bis: no abrí la ley, me apoyo en el contraste.
- Nada contra internet: `dig +trace`, `tracepath` ni `ping` a equipos ajenos. Tampoco DHCP, VLAN ni `resolvectl`.
- Las prácticas que solo leí: `p-observar-conexiones`, `p-plan-subredes`, `p-trace-nombre`, `p-medir-vencimientos`, `p-hsts-plan`, `p-anonimo`, `p-registro-propio`, `p-stride-servicio` y `p-custodia-propia`.
- Las citas de TCP/IP, subredes, criptografía y amenazas, salvo lo que confirmó el laboratorio.
- Nada en Windows, macOS ni otra distribución. Tampoco materias ni texto copiado.

**Cierre:** aplicados R1 a R11 con esta redacción, el área queda aprobada sin otra vuelta. Si se cambia el texto de R1 a R6, que lo mire otro agente.

Estado del área: APROBADA CON ARREGLOS · 11 abiertos (0 graves, 6 medios, 5 menores)

## Cierre (2026-12-24, director)

R1 a R11 aplicados con el texto exacto (13 reemplazos por script).

Estado: APROBADA · 0 abiertos
