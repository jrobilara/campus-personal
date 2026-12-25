# Verificación F4: DNS y DHCP: nombres y direcciones automáticas

- **Tema:** `redes-seguridad/dns-y-dhcp`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé el texto de los RFC, el índice de RFC, la página del libro y los manuales, y leí los pasajes citados. Resolví ejercicios y trivia y probé cada intercambio de pasos vecinos. Leí el código de SimFlujo (`balanceador`) y SimGrafo (`buscar-falla`). No ejecuté consultas DNS. Vigencia: rfc8415 figura reemplazado por rfc9915 (Internet Standard), así que la cita nueva es la correcta.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Árbol, TLD, autoritativos, caché | pd-redes §9.3.1 | fragmento buscado | ✅ |
| 2 | Stub y recursivo | rfc9499 §6 | pasaje leído | ✅ |
| 3 | Iterativa, delegación con NS | rfc1034 §4.2, §4.3 | fragmento buscado | ✅ |
| 4 | Puerto 53 UDP/TCP, TTL, tipos | rfc1035; rfc3596 | pasaje leído (§3.2.2, rfc3596 §2.1); puerto 53 buscado | ✅ |
| 5 | CNAME sin otros datos salvo DNSSEC | rfc1034 §3.6.2; rfc4035 §2.5 | pasaje leído | ✅ |
| 6 | Caché negativa: menor entre TTL del SOA y MINIMUM | rfc2308 §3, §5 | pasaje leído | ✅ |
| 7 | Datos vencidos | rfc8767 §4 | pasaje de §4 leído; §5 no | ✅ |
| 8 | DNSSEC no cifra | rfc4033 | fragmento buscado | ✅ |
| 9 | DoT 853; DoH y DNSSEC | rfc7858; rfc8484 §9 | pasaje leído | ✅ |
| 10 | DORA, Request por difusión, relay | rfc2131 §3.1 | pasaje leído | ✅ |
| 11 | T1 50 %, T2 87,5 % | rfc2131 §4.4.5 | pasaje leído | ✅ |
| 12 | 169.254/16 | rfc3927 | fragmento buscado | ✅ |
| 13 | SLAAC; router por ND; Solicit…Reply | rfc4862 §4; rfc4861 §3; rfc9915 §5.2 | pasaje leído | ✅ |
| 14 | Opciones de dig y resolvectl | manuales | fragmento buscado | ✅ |
| 15 | `Temporary failure in name resolution` | — | de oficio: es el mensaje cuando el resolutor no contesta o da SERVFAIL; un nombre inexistente da otro | coherente con el caso |
| 16 | Balanceador: 30/s contra 2×10/s; con 50 % llegan 15, con 20 % llegan 24 | código | ✅ se contesta desde el estado inicial |
| 17 | Ejercicios (21 h; 600 s), trivia, tarjetas, orden | — | resueltos | ✅, sin opción incorrecta defendible |
| 18 | Materia 3643 | unlam-planes.md | pasaje leído | ✅ |

## Hallazgos abiertos

**H1 (medio): el simulador pone al DNS como un tramo del camino.** `cadena-red` dibuja PC … proveedor → DNS → servidor, en serie. El tema dice que la guía «no te lleva a ningún lado»: los paquetes al servidor no pasan por el DNS. La consigna se contesta (3 pruebas sobre 8 tramos), pero enseña lo contrario. Agregar antes del simulador: «El dibujo pone todo en fila para practicar la búsqueda. En una red real el DNS no está en el camino: se le pregunta aparte y los datos van directo al servidor.»

**H2 (menor): IP pública en el texto.** El caso usa `1.1.1.1` (resolutor público conocido, no es un dato de nadie) con un tiempo inventado. La regla del director pide rangos de documentación en lo que se muestre: decidir él. Alternativa: `ping -c 3 192.0.2.10` «(una dirección de afuera)».

**H3 (menor): renovar después del intruso.** Las PC con 192.168.0.x intentan renovar con el router ya desconectado y pueden conservar la concesión. Texto para `final-bien`/opción: «…y en cada PC afectada libero y pido de nuevo la concesión (o desconecto y vuelvo a conectar la red).» De oficio también: un switch sin administración no tiene tabla de MAC; ahí se busca el equipo físicamente.

**H4 (menor): fuente de `e-parejas-registros`.** AAAA lo define rfc3596, no rfc1035.

Estado del tema: OBSERVADO · 4 abiertos (1 medio, 3 menores)

## Cierre de ronda 2 (2026-12-24, `git show d1e36c8`)

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 DNS como tramo | Cerrado | El texto nuevo aclara que no está en el camino |
| H2 IP pública | **Abierto** | Sin cambios: `1.1.1.1` sigue en el caso y en la analogía |
| H3 renovar tras el intruso | Cerrado | Libera y vuelve a pedir; tabla de MAC solo si el switch es administrable |
| H4 fuente de AAAA | Cerrado | La explicación nombra el RFC 3596 |

**H2 (menor), texto.** En «'No anda internet'…»: «Probás desde una PC `ping -c 3 192.0.2.10` (una dirección de afuera) y responde en 12 ms.» En la analogía: «Eso es el ping a `192.0.2.10`.» Si se decide que un resolutor público conocido como destino de `ping` no cae en la regla de rangos de documentación, el hallazgo se cierra sin cambios.

Estado del tema: OBSERVADO · 1 abierto (1 menor: H2)

## Cierre final (2026-12-24, director)
H2: se cierra sin cambios. `1.1.1.1` es un resolutor público conocido, no un dato de esta red.

Estado del tema: APROBADO · 0 abiertos
