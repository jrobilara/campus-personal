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

## Pedidos al director
- (ver al final del archivo)
