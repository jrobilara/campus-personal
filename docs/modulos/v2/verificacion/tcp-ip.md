# Verificación F4: TCP/IP: cómo llega un paquete

- **Tema:** `redes-seguridad/tcp-ip`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé con `curl` el texto de los RFC (rfc-editor.org), el índice de RFC para la vigencia, cuatro páginas del libro y las páginas de manual, y busqué y leí los pasajes citados (no los documentos enteros). Recalculé MSS, BDP y la ventana. Leí el código de SimBits (`trama`) y SimFlujo (`cadena`). Probé `ping -M do -s 1473` (error local) y `ss -tulnp` sin root (10 de 30 líneas traen proceso). Todos los RFC citados siguen vigentes (ninguno obsoleto; varios tienen actualizaciones que no cambian lo citado, según el índice; no leí esas actualizaciones).

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Encapsulamiento, OSI 7 capas, números de capa | pd-redes §1.3 | pasaje leído | ✅ |
| 2 | TTL / Hop Limit | rfc791 §3.2; rfc8200 §3 | fragmento buscado | ✅ (ver H8) |
| 3 | MAC de 48 bits | pd-redes §2.6 | fragmento buscado | ✅ |
| 4 | ARP por difusión, respuesta directa | rfc826 | fragmento buscado | ✅ |
| 5 | Neighbor Discovery: multicast, ICMPv6 | rfc4861 §3, §3.1 | pasaje leído | ✅ |
| 6 | TCP confiable y en orden; sin relación write/segmento (§3.7) | rfc9293 §2.2, §3.7 | pasaje leído | ✅ |
| 7 | Saludo de tres vías | rfc9293 §3.5 | no releí el pasaje; coincide con mi conocimiento | sin verificar en el original |
| 8 | Retransmisión, R2 y aviso | rfc9293 §3.8.1, §3.8.3 | pasaje leído | ✅ (ver H7) |
| 9 | Ventana anunciada | pd-redes §5.2.4 | fragmento buscado | ✅ |
| 10 | cwnd, 3 ACK duplicados, mínimo | rfc5681 §3.1, §3.2 | pasaje leído | ✅ |
| 11 | UDP sin garantías | rfc768 | fragmento buscado | ✅ (H9) |
| 12 | QUIC sobre UDP, TLS, flujos sin orden | rfc9000 §1, §2 | fragmento buscado | ✅ |
| 13 | Ancho de banda, latencia, producto | pd-redes §1.5 | fragmento buscado | ✅ |
| 14 | Ventana de 16 bits, Window Scale | rfc7323 §1.1 | pasaje leído | ✅ |
| 15 | MTU 1500 | rfc894 | pasaje leído | ✅ |
| 16 | MSS 1460 / 1440 | rfc9293 §3.7.1 | pasaje leído | ✅ |
| 17 | DF; IPv6 no fragmenta en routers; 1280 | rfc791 §2.3; rfc8200 §4.5, §5 | pasaje leído | ✅ |
| 18 | Agujero negro de MTU | rfc2923 §2.1; rfc8201 §1, §6 | pasaje leído | ✅ |
| 19 | Opciones de ping, ss, tracepath; 1428 = 1500−40−20−12 | man | pasaje leído | ✅ |
| 20 | Línea de `ss -tin` y `pmtu 1480` por IPv6 | salidas de la PC del autor | no reproducidas | sin verificar (sin direcciones, no exponen nada) |
| 21 | Ejercicios (1420; 2,5 MB), trivia, tarjetas, `ordenar`, `emparejar` | — | resueltos; probé cada intercambio de vecinos | ✅, orden único (ver H6) |
| 22 | Materia 3643 | unlam-planes.md | pasaje leído | ✅ |

## Hallazgos abiertos

**H1 (grave): el caso de la VPN se contradice.** `practica.yaml`, `c-vpn-cuelga-grande`. El ping funciona (contexto, `-s 56` y hasta `-s 1372`) y el desenlace `final-bien` dice «El firewall estaba descartando todo ICMP». El eco es ICMP: si se descartara todo, ningún ping volvería. Además enseña que «filtrar ICMP» es compatible con que el ping ande, sin decir qué se filtra.
Texto propuesto para `final-bien`: «El firewall dejaba pasar el eco (por eso el ping chico andaba) pero descartaba los mensajes ICMP de error, entre ellos "fragmentation needed". Con esos avisos permitidos, el camino se ajusta solo. Anotás la regla y por qué.»

**H2 (medio): la solución queda incompleta.** Mismo caso: el túnel figura con MTU 1500 y el camino real es 1400 (1372 + 8 + 20), pero nunca se corrige eso. Agregar al final de `final-bien`: «Además, poné la MTU correcta (1400 acá) en la configuración de la VPN, o ajustá el MSS en el concentrador (*MSS clamping*): así no dependés solo de que llegue el aviso ICMP.» Y en `final-parche`, aclarar que lo malo es hacerlo a mano en cada equipo, no bajar la MTU. (De oficio.)

**H3 (medio): `p-observar-conexiones` no muestra lo que pide.** `cwnd` es del emisor (el propio tema lo dice). Bajando un archivo, el `ss -tin` de tu equipo casi no mueve `cwnd`. Texto: «Bajá un archivo grande de un servidor tuyo y, mientras tanto, mirá cada segundo `ss -tin` **en el servidor**, que es quien envía (o hacé la prueba subiendo el archivo y mirá en tu equipo). Anotá cómo cambia cwnd y compará mss, pmtu y rtt entre una máquina de la LAN y una remota.»

**H4 (menor): el SimBits como analogía.** Dice dónde difiere (direcciones, control más fuerte) pero no lo principal: en UART el recargo es por cada byte; en Ethernet, una vez por trama, así que pesa menos cuanto más grande es la trama. Agregar esa oración después de «…que un bit de paridad.»

**H5 (menor): consigna de la cadena.** «¿qué pesa más?» no tiene respuesta: la latencia es saltos × latencia por salto (4×20 = 80, 8×20 = 160, 8×5 = 40 ms). Texto: «…¿cuánto cambió con cada ajuste, y cuál de los dos la bajó?»

**H6 (menor): `e-mss-vpn`, error 1460.** «Solo restaste 20 bytes. Faltan los dos encabezados completos» es confuso. Texto: «Restaste solo 20 bytes. Falta el encabezado IPv6, que ocupa 40: son 60 en total.»

**H7 (menor): «si se rinde te enterás».** Si el programa ya cerró el socket, no se entera, y una conexión sin datos para enviar no detecta un extremo caído (rfc9293 §2.2, «does not inherently include a liveness detection capability»). Texto: «…y que, si se rinde mientras seguís usando la conexión, te devuelve un error.»

**H8 (menor): la analogía del sobre.** «la dirección de la ciudad sigue igual»: con NAT (tema 2) cambia. Agregar: «(salvo que haya NAT, tema siguiente)».

**H9 (menor, de oficio): UDP.** «no frena por su cuenta» se lee como ventaja. Agregar: «y por eso la aplicación tiene que frenar sola para no saturar la red».

**H10 (menor): fuente de `e-emparejar-capas`.** rfc768 solo respalda UDP; usar `pd-redes`.

Estado del tema: OBSERVADO · 10 abiertos (1 grave, 2 medios, 7 menores)
