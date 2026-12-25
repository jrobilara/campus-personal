# Proyecto: radiografia-de-tu-red
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md` · sobre `ed11964`.

## Qué hice
En un espacio de red aislado (servidor HTTPS y dnsmasq propios, 20 ms con netem) corrí las órdenes de `s-capturar` y `s-abrir` sin `sudo` y sin `resolvectl`, y `linea.py`. Wireshark no está instalado: los filtros van contra su documentación. No corrí `apt`, `resolvectl` ni una captura en la red real.

| Qué | Resultado |
|---|---|
| `tcpdump` con el filtro, `curl -w`, reuso de conexión | ✅ corrido: 3 SYN para 4 pedidos, saludo 20,1 ms y `tcp−dns` 20,4 ms |
| `linea.py` con los cinco números | ✅ salida idéntica a la pegada |
| `tls.handshake.type`, `extensions_server_name`, `tcp.port`, `tcp.flags.syn/ack` | entradas leídas en la referencia ✅ (`dns.qry.name`, `ip.addr`: no verificados) |
| «Seconds Since Previous Displayed Packet» | leído en la guía ✅ |
| `-p`, `-U`, `-Z`; variables de `curl` | pasajes leídos ✅ |
| RFC 9293, 9846, 9849; pcap-filter; resolvectl(1) | no releídos |

Solo mira lo propio ✅ (`ether host` + `-p`). No toca configuración de red ✅. Sin datos de esta máquina ✅. Sin comparación posible para el lector: `s-abrir` (H4), `s-dns` y `s-tls` (Wireshark, no probado por nadie).

## Hallazgos
**H1 (medio, oficio): falta la wifi**, y el resumen promete «quién más se entera». En `s-tls`, actual: «y quién sí lo ve (el sitio y lo que ese sitio cargue de terceros).» → nuevo: «y quién sí lo ve (el sitio y lo que cargue de terceros). En tu wifi, quien administra el router ve lo mismo que el proveedor; en una red abierta, cualquiera cerca.»

**H2 (menor):** al tapar capturas faltan la columna Info (nombres consultados y SNI) y tu usuario en rutas. En `s-limpiar`, actual: «y el nombre de tu equipo en la terminal.» → «la columna Info, y tu usuario y equipo (terminal, rutas y título).»

**H3 (menor):** el ejemplo de `s-tcp` es salida de `tcpdump`, y el lector está en Wireshark. Actual: «(red simulada, 20 ms de ida y vuelta agregados) dio:» → «(red simulada, 20 ms agregados; salida de tcpdump, en Wireshark se ve distinto) dio:»

**H4 (menor):** `s-abrir` no muestra qué tiene que salir. Agregar al final (salida de mi corrida de laboratorio): «Cada `vez` es una línea como `dns=0.045481 tcp=0.065911 tls=0.120254 primer_byte=0.206017 total=0.206132 ip=10.9.0.1`, y el último comando imprime `* Re-using existing connection with host example.com`.»

Estado del proyecto: OBSERVADO · 4 abiertos (0 graves, 1 medio, 3 menores)

## Cierre de ronda 2
Sobre `58abf48`. H1 a H4: **cerrados**. `s-wifi` contra RFC 8110 §2 (leído en el original: red abierta, contraseña compartida y saludo, OWE) y la wiki de Wireshark (citas: hacen falta los cuatro mensajes; con WPA3, contraseña y saludo no alcanzan) ✅. «El administrador del punto de acceso ve lo mismo que el proveedor»: oficio. La salida de ejemplo de `s-abrir` tiene la forma de la de mi corrida ✅. WPA y Wireshark no corridos.

**H5 (menor, nuevo): falta una coma** en `s-limpiar`. Actual: «el panel de bytes la columna Info» → «el panel de bytes, la columna Info».

Estado del proyecto: OBSERVADO · 1 abierto (0 graves, 0 medios, 1 menor)

## Cierre final (2026-12-25, director)
Lo que quedaba de la ronda 2: aplicado con el texto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
