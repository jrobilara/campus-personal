# Plan · Redes y seguridad (7 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

> **Director (24/12):** SimLineaTiempo solo se recorre; no deja ordenar eventos. La consigna no pide "armar" la secuencia: para eso, un ejercicio `ordenar`.

**Ángulo.** El que administra la red de una oficina y tiene que explicar por qué algo no llega o quién entró. Las prácticas de seguridad son solo en laboratorio propio (máquinas virtuales o equipos tuyos), con el alcance escrito. Las explicaciones de ataques llegan hasta entender y defender: sin recetas de explotación. Se recomienda caso de guardia en todos los temas.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `tcp-ip` | TCP/IP: cómo llega un paquete | 3643 |
| 2 | `subredes-vlan-y-ruteo` | Subredes, VLAN y ruteo | 3643 |
| 3 | `dns-y-dhcp` | DNS y DHCP: nombres y direcciones automáticas | 3643 |
| 4 | `http-y-tls` | HTTP y TLS: qué hay detrás del candado | 3643, 3650 |
| 5 | `criptografia` | Criptografía: esconder, firmar y comprobar | 3662, 3650 |
| 6 | `amenazas-y-riesgo` | Amenazas, vulnerabilidades y riesgo | 3650, 3655 |
| 7 | `forensia-digital` | Forensia digital: juntar evidencia sin arruinarla | 3666 |

`*` = programa sin leer: va solo por nombre.

## 1. TCP/IP: cómo llega un paquete

`redes-seguridad/tcp-ip` · orden 1 · nivel `intermedio`

- **Caso real:** La videollamada se entrecorta y la descarga del mismo minuto llega perfecta. Van por el mismo cable. Una prefiere llegar a tiempo; la otra, llegar entera.
- **No puede faltar:** capas TCP/IP y su relación con OSI; encapsulamiento; Ethernet y MAC, IP y direcciones, puertos; ARP; TCP: saludo de tres vías, números de secuencia, retransmisión, ventana y control de congestión; UDP y para qué se elige; MTU y fragmentación; latencia, ancho de banda y producto entre ambos; QUIC en una línea.
- **Errores típicos:** "TCP garantiza la entrega" (garantiza orden y aviso de falla, no milagros); "UDP es más rápido" sin decir por qué; pensar que un `write` equivale a un paquete; confundir ancho de banda con latencia.
- **Materias:** 3643 Redes de Computadoras.
- **Prerrequisitos:** `soporte/troubleshooting-metodico`.
- **Simulador:** SimBits `trama` (encapsular con cabecera y control) ; SimFlujo `cadena` (latencia por salto).
- **Fuentes candidatas:**
  - RFC 9293 (TCP)
  - RFC 768 (UDP) y RFC 791 (IP)
  - Kurose y Ross, *Computer Networking: A Top-Down Approach*, cap. 3 y material del sitio de los autores
  - Peterson y Davie, *Computer Networks: A Systems Approach* (libre)
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## 2. Subredes, VLAN y ruteo

`redes-seguridad/subredes-vlan-y-ruteo` · orden 2 · nivel `intermedio`

- **Caso real:** Compraron 40 equipos y la impresora nueva quedó con la dirección 192.168.1.130/25. Desde la mitad de las máquinas no se la ve. El cable está bien.
- **No puede faltar:** dirección, máscara y prefijo CIDR; red, difusión y hosts utilizables (2^(32−n) − 2, con las excepciones /31 y /32); partir una red en subredes; direcciones privadas y NAT; IPv6: notación, /64 y por qué no hay difusión; switch, tabla MAC y VLAN 802.1Q; enlace troncal; puerta de enlace; tabla de rutas y prefijo más largo; ruteo estático, OSPF y BGP en una idea.
- **Errores típicos:** "NAT es un firewall"; pensar que dos VLAN se ven sin ruteo; restar 2 hosts también en /31; asumir que la máscara siempre es /24; tratar IPv6 como IPv4 más largo.
- **Materias:** 3643 Redes de Computadoras.
- **Prerrequisitos:** `redes-seguridad/tcp-ip`, `informatica/sistemas-de-numeracion`.
- **Simulador:** SimBits `subred`; SimGrafo `red-ciudad` modo `camino-minimo` (ruteo por costo).
- **Fuentes candidatas:**
  - RFC 4632 (CIDR), RFC 1918 (privadas), RFC 3021 (/31), RFC 8200 y 4291 (IPv6)
  - Peterson y Davie, capítulos de interconexión
  - Kurose y Ross, cap. 4 a 6
  - IEEE 802.1Q citada por un libro
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## 3. DNS y DHCP: nombres y direcciones automáticas

`redes-seguridad/dns-y-dhcp` · orden 3 · nivel `intermedio`

- **Caso real:** "No anda internet", dice toda la oficina. Pero `ping 1.1.1.1` responde. Lo que no anda es la guía telefónica.
- **No puede faltar:** jerarquía DNS: raíz, TLD, autoritativo y resolutor; consulta recursiva e iterativa; registros A, AAAA, CNAME, MX, TXT, NS; TTL y caché, también negativa; "propagación" explicada como vencimiento de cachés; DHCP: DORA, concesión, renovación, reservas y relay; 169.254.x.x como síntoma; DNSSEC, DoT y DoH: qué cuida cada uno.
- **Errores típicos:** "el cambio de DNS tarda 48 horas en propagarse"; poner CNAME en la raíz del dominio; creer que DNSSEC cifra; dos servidores DHCP en la misma red sin querer.
- **Materias:** 3643 Redes de Computadoras.
- **Prerrequisitos:** `redes-seguridad/subredes-vlan-y-ruteo`.
- **Simulador:** SimGrafo `cadena-red` modo `buscar-falla` ; SimFlujo `balanceador` con `cache` (resolutor con caché).
- **Fuentes candidatas:**
  - RFC 1034 y 1035 (DNS), RFC 2308 (caché negativa), RFC 2131 (DHCP), RFC 4033 (DNSSEC)
  - Kurose y Ross, cap. 2
  - Peterson y Davie, capítulo de aplicaciones
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## 4. HTTP y TLS: qué hay detrás del candado

`redes-seguridad/http-y-tls` · orden 4 · nivel `intermedio`

- **Caso real:** Lunes 8:00: todos los navegadores muestran "la conexión no es privada". Nadie hackeó nada. El certificado venció el domingo a la noche.
- **No puede faltar:** pedido y respuesta HTTP: métodos, códigos, cabeceras, cookies y caché; HTTP/1.1, 2 y 3; qué da TLS: confidencialidad, integridad y autenticación del servidor; saludo de TLS 1.3 a grandes rasgos; certificado, cadena y autoridad; vencimiento y renovación automática; HSTS; qué se sigue viendo desde afuera (IP, tamaño, tiempos, a veces el nombre); intermediarios y proxy corporativo.
- **Errores típicos:** "el candado significa que el sitio es confiable"; ignorar el error de certificado; creer que HTTPS oculta a qué servidor entrás; confundir 401 con 403; decir SSL como si siguiera vigente.
- **Materias:** 3643 Redes de Computadoras; 3650 Seguridad de la Información.
- **Prerrequisitos:** `redes-seguridad/dns-y-dhcp`.
- **Simulador:** SimCripto `diffie-hellman` ; SimFlujo `cadena` (idas y vueltas del saludo).
- **Fuentes candidatas:**
  - RFC 9110 (semántica HTTP), RFC 9114 (HTTP/3), RFC 8446 (TLS 1.3), RFC 6797 (HSTS)
  - NIST SP 800-52 Rev. 2
  - Kurose y Ross, cap. 8
  - documentación de Let's Encrypt
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## 5. Criptografía: esconder, firmar y comprobar

`redes-seguridad/criptografia` · orden 5 · nivel `avanzado`

- **Caso real:** Dos personas que nunca se vieron acuerdan una clave secreta hablando a los gritos en una plaza llena. Todos escuchan todo y nadie más la puede calcular.
- **No puede faltar:** principio de Kerckhoffs; simétrico: bloque, modos y cifrado autenticado (AES-GCM); de DES a AES; hash: resistencia a colisiones y preimagen; HMAC; guardar contraseñas con sal y función lenta (Argon2id); aritmética modular, primos y primalidad; Diffie-Hellman; RSA con números chicos; curvas elípticas y ECDSA como idea; firma contra cifrado; poscuántica (FIPS 203 a 205).
- **Errores típicos:** "encriptar una contraseña" cuando se guarda un hash; usar SHA-256 pelado para contraseñas; "firmar es cifrar con la clave privada" como definición general; inventar el propio algoritmo; repetir nonces; creer que la computación cuántica rompe AES como rompe RSA.
- **Materias:** 3662 Matemática Aplicada; 3650 Seguridad de la Información.
- **Prerrequisitos:** `redes-seguridad/tcp-ip`. Se agrega recién cuando se publique su tramo: `matematica-fisica/logica-e-induccion` (tramo 3).
- **Simulador:** SimCripto `hash`, `diffie-hellman` y `rsa`.
- **Fuentes candidatas:**
  - Diffie y Hellman, 1976, DOI 10.1109/TIT.1976.1055638
  - Rivest, Shamir y Adleman, 1978, DOI 10.1145/359340.359342
  - Boneh y Shoup, *A Graduate Course in Applied Cryptography* (libre)
  - NIST FIPS 197, 180-4, 186-5 y 203
- **De reserva:** MIT OCW 6.875 o 6.857.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).
- **Ojo:** Aclarar en cada ejemplo con números chicos que es didáctico y no sirve para proteger nada.

## 6. Amenazas, vulnerabilidades y riesgo

`redes-seguridad/amenazas-y-riesgo` · orden 6 · nivel `intermedio`

- **Caso real:** Hay plata para una sola mejora este año: un firewall nuevo, doble factor para todos o un curso contra el phishing. Las tres suenan importantes.
- **No puede faltar:** confidencialidad, integridad y disponibilidad; activo, amenaza, vulnerabilidad, impacto y riesgo; valoración cualitativa y cuantitativa (pérdida anual esperada); tratar el riesgo: evitar, reducir, transferir, aceptar; phishing, ransomware, fuga interna y cadena de suministro; menor privilegio, defensa en profundidad, doble factor resistente al phishing; CVE y CVSS y qué no dicen; modelado de amenazas; marcos: NIST CSF 2.0, ISO/IEC 27001, OWASP Top 10.
- **Errores típicos:** tratar CVSS como riesgo propio; "somos chicos, a nadie le interesamos"; obligar a cambiar la clave cada 30 días (NIST lo desaconseja sin indicio de compromiso); sumar controles sin decir qué riesgo bajan.
- **Materias:** 3650 Seguridad de la Información; 3655 Auditoría y Legislación.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimBayes contexto `alerta-seguridad` ; SimMatrizPrioridad (impacto por urgencia, aclarando que riesgo usa probabilidad).
- **Fuentes candidatas:**
  - NIST CSF 2.0 (2024) y SP 800-30 Rev. 1
  - NIST SP 800-63B, versión vigente
  - Anderson, *Security Engineering*, 3.ª ed. (capítulos libres)
  - OWASP Top 10, edición vigente
- **De reserva:** FIRST, especificación de CVSS v4.0.
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).

## 7. Forensia digital: juntar evidencia sin arruinarla

`redes-seguridad/forensia-digital` · orden 7 · nivel `intermedio`

- **Caso real:** Encontraron una notebook que quizás filtró datos. Alguien, con la mejor intención, la prende para mirar. En ese minuto cambiaron cientos de archivos.
- **No puede faltar:** qué es evidencia digital y para qué sirve; orden de volatilidad; cadena de custodia; imagen bit a bit, bloqueador de escritura y hash; trabajar siempre sobre la copia; metadatos y tiempos de archivo; línea de tiempo y husos horarios; recuperación de borrados y por qué en SSD (TRIM) muchas veces no hay nada; registros; fases de respuesta a incidentes; informe reproducible; límites legales y cuándo interviene un perito.
- **Errores típicos:** "apagar siempre" o "no apagar nunca" como regla fija; confiar en la fecha de un archivo como prueba sola; analizar el original; creer que borrar es destruir (y que nunca lo es).
- **Materias:** 3666 Seguridad Aplicada y Forensia.
- **Prerrequisitos:** `redes-seguridad/amenazas-y-riesgo`, `servidores/linux-procesos-systemd-logs`.
- **Simulador:** SimCripto `hash` (un bit cambia todo) ; SimLineaTiempo (armar la secuencia del incidente).
- **Fuentes candidatas:**
  - NIST SP 800-86 y SP 800-61, revisión vigente
  - RFC 3227 (recolección de evidencia)
  - Carrier, *File System Forensic Analysis*
  - SWGDE, buenas prácticas de adquisición
- **Caso de guardia:** obligatorio (`exigeCasoDeGuardia`).
