# Fuentes · proyectos de redes-seguridad (v2)

Consultadas el 2026-12-24. "Corrida" = salida propia del autor.

## radiografia-de-tu-red

| Fuente | Qué respalda |
|---|---|
| https://www.tcpdump.org/manpages/pcap-filter.7.html | `ether host`, `port` |
| https://www.tcpdump.org/manpages/tcpdump.1.html | `-i`, `-p`, `-w`, `-Z` |
| https://curl.se/docs/manpage.html | variables `time_*` y `remote_ip` |
| https://man7.org/linux/man-pages/man1/resolvectl.1.html | `flush-caches` |
| https://www.wireshark.org/docs/wsug_html_chunked/ChWorkTimeFormatsSection.html | formatos de tiempo |
| https://www.wireshark.org/docs/dfref/t/tls.html | nombres de los campos `tls.handshake.*` |
| https://www.rfc-editor.org/rfc/rfc9293.html §3.5 | saludo de tres vías |
| https://www.rfc-editor.org/rfc/rfc9846.html §1.3 y §2 | lo posterior al ServerHello va cifrado |
| https://www.rfc-editor.org/rfc/rfc9849.html §1 | el SNI va en claro sin ECH |

Corrida: espacio de nombres de red sin privilegios (Ubuntu 24.04, curl 8.5.0, tcpdump 4.99.4, dnsmasq 2.91, demora de 20 ms con netem, servidor HTTPS de prueba). Salidas y tiempos del YAML salen de ahí. No probado: Wireshark, `sudo resolvectl flush-caches`, ni una captura en la red real.
