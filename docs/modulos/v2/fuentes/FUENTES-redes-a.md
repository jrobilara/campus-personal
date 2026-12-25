# FUENTES — Redes y seguridad (temas 1 a 3)
- Escritor: redes-a · Fecha: 2026-12-24
- Todo lo web se leyó con WebFetch (entrega un resumen con pasajes literales). RFC en rfc-editor.org; libro en book.systemsapproach.org.

## tcp-ip
| Afirmación | Dónde | Fuente · ubicación |
|---|---|---|
| Encapsulamiento; 4 capas vs 7 de OSI; números de capa | Intuición; t-capas-numeros; e-orden-encapsulado | pd-redes §1.3 |
| TTL / Hop Limit descontado por el router | Analogía | rfc791 §3.2; rfc8200 §3 |
| MAC 48 bits | Formal; e-emparejar-capas | pd-redes §2.6 |
| ARP: pregunta por difusión, respuesta directa | Formal; t-arp-gateway; e-orden-conexion-lan | rfc826 |
| IPv6 usa Neighbor Discovery (multicast, ICMPv6) | Formal; t-ipv6-sin-arp | rfc4861 §3 y §3.1 |
| TCP: flujo de bytes confiable y en orden; sin relación write/segmento | Formal; t-write-no-es-segmento | rfc9293 §2.2, §3.7 |
| Saludo de tres vías | Formal; q-tres-vias | rfc9293 §3.5 |
| Retransmisión; corte tras R2 y aviso a la aplicación | Formal | rfc9293 §3.8.1, §3.8.3 |
| Ventana anunciada | Formal | pd-redes §5.2.4 |
| cwnd, tres ACK duplicados, mínimo de cwnd y rwnd | Formal; t-rwnd-cwnd; q-dup-ack | rfc5681 §3.1, §3.2 |
| UDP sin garantía de entrega ni de duplicados; puertos | Formal; q-udp-promesa | rfc768 |
| QUIC sobre UDP, TLS, flujos sin orden entre sí | Formal | rfc9000 §1, §2 |
| Ancho de banda, latencia, producto | Formal; t-bdp; e-bdp-enlace; q-enlace-lento-rtt | pd-redes §1.5 |
| Ventana de 16 bits y Window Scale | Formal | rfc7323 §1.1, §2 |
| MTU 1500 en Ethernet | Formal; q-mtu-ethernet | rfc894 |
| MSS y encabezados (1460 / 1440) | Formal; t-mss-ipv4; e-mss-vpn | rfc9293 §3.7.1 |
| DF en IPv4; IPv6 no fragmenta en routers; mínimo 1280 | Formal; q-router-ipv6-grande | rfc791 §2.3; rfc8200 §4.5, §5; rfc8201 §3 |
| Agujero negro de MTU por ICMP filtrado | Formal; t-agujero-negro; c-vpn-cuelga-grande | rfc2923 §2.1; rfc8201 §1, §6 |
| Opciones de ping, ss, tracepath | Formal; problemas | man7.org |

Números: los del caso real, el caso de guardia (MTU 1500/1400, 192.0.2.10) y los ejercicios son inventados; las cuentas se hicieron con Python. La línea de `ss -tin`, el error de `ping` y el `pmtu 1480` son salidas reales de esta PC, sin direcciones.

Los simuladores se usan como analogía y el texto lo dice (SimBits `trama` es UART; SimFlujo `cadena` es de servicios).
No se citó Kurose y Ross (libro no abierto).

## subredes-vlan-y-ruteo
| Afirmación | Dónde | Fuente · ubicación |
|---|---|---|
| Máscara, red/equipo; entrega directa o puerta de enlace por defecto | Intuición; Formal; t-mascara-decide; e-orden-entre-vlan | pd-redes §3.3.4, §3.3.5 |
| Notación /n; prefijo más largo | Formal; t-prefijo-largo; e-ruta-ganadora | rfc4632 §3.1, §5.1 |
| 2^(32−n)−2 y cuentas | Formal; t-hosts-27; e-prefijo-500; e-red-21; q-hosts-26 | rfc4632 §3.1 (la resta es cuenta propia, verificada con `ipaddress`) |
| /31 sin difusión dirigida | Formal; t-slash31 | rfc3021 §2.1, §2.2 |
| Bloques privados | Formal; q-privada | rfc1918 §3 |
| NAPT y sesiones desde adentro | Formal | rfc3022 §2, §2.2 |
| NAT no es mecanismo de seguridad | Formal; t-nat-firewall | rfc4864 §2.2, §4.2 |
| Notación IPv6 canónica | Formal; q-comprimir-ipv6 | rfc5952 §4 |
| Sin difusión; fe80::/10; identificador de 64 bits | Formal; t-ipv6-difusion; t-link-local; q-slash56 | rfc4291 §2, §2.4, §2.5.1 |
| fc00::/7 | Formal; e-parejas-direcciones | rfc4193 |
| /127 entre routers | Formal | rfc6164 |
| Aprendizaje, inundación, VLAN, etiqueta 802.1Q de 12 bits | Formal; t-switch-desconocido; t-troncal; c-vlan-voz-segundo-piso; q-vlan-alcance | pd-redes §3.2 (802.1Q se cita por el libro) |
| Estático vs protocolo; OSPF con Dijkstra | Formal | pd-redes §3.4 |
| BGP entre sistemas autónomos, con políticas | Formal; q-bgp | rfc4271 §1 |
| `ip route get` no manda paquetes | Formal; p-leer-tu-ruta | man-ip-route |

Números: la oficina, la impresora, los teléfonos y las redes de los ejercicios son inventados; las cuentas se hicieron con `ipaddress` de Python, y los caminos de `red-ciudad` (18 min; cambia a Sur con tráfico ×3) con sus datos. La salida de `ip route get` está en rangos de documentación.
Para revisar con cuidado: el diagnóstico de la impresora (supone que responde ARP a un origen fuera de su subred) y la frase de la puerta de enlace fuera de subred.

## dns-y-dhcp
| Afirmación | Dónde | Fuente · ubicación |
|---|---|---|
| Árbol, raíz, TLD, autoritativos, resolutor con caché | Intuición; t-dns-vs-ping | pd-redes §9.3.1 |
| Stub y recursivo | Formal | rfc9499 §6 |
| Iterativa, delegación por NS | Formal; t-recursiva-iterativa; e-orden-resolucion | rfc1034 §4.2, §4.3 |
| Puerto 53 UDP/TCP; TTL; tipos de registro | Formal; e-parejas-registros; q-mx | rfc1035 §3.2.2, §4.1.3, §4.2 ; rfc3596 §2.1 (AAAA) |
| CNAME sin otros datos, excepto DNSSEC | Formal; t-cname-raiz | rfc1034 §3.6.2; rfc4035 §2.5 |
| Caché negativa: menor entre TTL del SOA y MINIMUM | Formal; e-ttl-negativo; t-nxdomain-cache; q-servfail-nxdomain | rfc2308 §3, §5 |
| Datos vencidos permitidos | Formal | rfc8767 §4, §5 |
| DNSSEC, DoT, DoH | Formal; t-dnssec-cifra; q-dnssec | rfc4033 §1; rfc7858; rfc8484 §9 |
| DORA, Request por difusión, relay | Formal; e-orden-dora; q-request-difusion; t-relay | rfc2131 §3.1 |
| T1 y T2 | Formal; e-renovacion-t2; q-t1 | rfc2131 §4.4.5 |
| 169.254/16 | Formal; t-apipa | rfc3927 |
| SLAAC; router por Neighbor Discovery; DHCPv6 (el 8415 fue reemplazado por el 9915) | Formal; q-ipv6-gateway | rfc4862 §3, §4; rfc4861 §3; rfc9915 §5.2 |
| Opciones de dig y resolvectl | Formal; problemas | manuales |

Números y casos (oficina, router intruso, TTL 3600/600) inventados; la salida de dig es real con la dirección reemplazada por 192.0.2.10. El `ping -c 3 1.1.1.1` y sus 12 ms son ilustrativos.
Para revisar: el caso c-dhcp-intruso; la consigna del balanceador (30/s contra 2×10/s).

## Correcciones tras la verificación (ronda 1)
| Afirmación nueva | Dónde | Fuente · ubicación |
|---|---|---|
| UDP: la aplicación regula su envío | tcp-ip Formal | rfc8085 §3.1 |
| Conexión ociosa no detecta al otro caído | tcp-ip Formal | rfc9293 §2.2 |
| MSS clamping (solo TCP) como arreglo en el túnel | c-vpn-cuelga-grande | RFC 4459 §3.2 (el caso conserva su fuente rfc2923) |
| Estados de `ip neigh` | subredes Intuición | man-ip-neigh |
| Costo OSPF configurado, no según la carga | subredes Intuición | pd-redes §3.4.4 |
| Marcas pvid/untagged | subredes Formal | man-bridge (que la nativa coincida en las dos puntas es oficio) |

## Pedidos al director
- `redes-seguridad/subredes-vlan-y-ruteo` tiene de prerrequisito `informatica/sistemas-de-numeracion`, que no está en esta rama: resolver al integrar (ambas áreas son del tramo 2).
- SimBits no tiene modo Ethernet: en `tcp-ip` se usa la trama UART como analogía.
