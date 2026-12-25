# Verificación F4: Subredes, VLAN y ruteo

- **Tema:** `redes-seguridad/subredes-vlan-y-ruteo`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé el texto de los RFC y las páginas del libro y del manual, y leí los pasajes citados. Rehíce con Python (`ipaddress`) todas las redes, hosts, /31, /32, el plan del /22 (400, 200, 100 y 2 entran: /23 + /24 + /25 + /31) y los caminos de `red-ciudad` para cada factor de tráfico. Leí el código de SimBits (`subred`) y SimGrafo. No encontré RFC obsoletos.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Máscara; entrega directa o ruta por defecto | pd-redes §3.3.4, §3.3.5 | fragmento buscado | ✅ |
| 2 | Notación /n; prefijo más largo | rfc4632 §3.1, §5.1 | pasaje leído | ✅ |
| 3 | 2^(32−n)−2 y cuentas | cuenta propia | script | ✅ (H4) |
| 4 | /31 sin difusión dirigida | rfc3021 §2.1, §2.2 | pasaje leído | ✅ |
| 5 | Bloques privados | rfc1918 §3 | pasaje leído | ✅ |
| 6 | NAPT | rfc3022 §2, §2.2 | tramo de §2 leído | ✅ |
| 7 | NAT no es firewall | rfc4864 §2.2, §4.2 | pasaje leído | ✅ |
| 8 | Notación IPv6 canónica | rfc5952 §4 | pasaje leído | ✅ |
| 9 | Sin difusión; fe80::/10; /64 | rfc4291 §2, §2.4, §2.5.1 | pasaje leído | ✅ |
| 10 | fc00::/7; /127 | rfc4193; rfc6164 | fragmento buscado | ✅ |
| 11 | Aprendizaje, inundación, VLAN, 12 bits, 802.1Q | pd-redes §3.2, §3.2.5 | pasaje de §3.2.5 leído | ✅ (H5) |
| 12 | OSPF y Dijkstra | pd-redes §3.4, §3.4.3 | fragmento buscado | ✅ (H3) |
| 13 | BGP entre sistemas autónomos | rfc4271 §1 | pasaje leído | ✅ |
| 14 | `ip route get` | man-ip-route | pasaje leído («get a single route»); «sin mandar paquetes» no figura textual | ⚠️ cierto según mi oficio |
| 15 | Ejercicios (23; 32; por B), trivia, tarjetas, `ordenar`, `emparejar` | — | resueltos; probé cada intercambio de vecinos | ✅, respuesta y orden únicos |
| 16 | Simuladores: .50 fuera de .128/25; /26 = 62; Oeste→Colinas 18 min, cambia a Sur (25 contra 26) en ×3 | código + script | ✅ con el estado inicial |
| 17 | Materia 3643 | unlam-planes.md | pasaje leído | ✅ |

## Hallazgos abiertos

La frase de la puerta de enlace fuera de la subred («Cómo se arregla el caso») la revisé y no le encontré error.

**H1 (medio): el diagnóstico de la impresora se presenta como seguro.** rfc826 no obliga a mirar la subred del que pregunta y muchas pilas responden, pero no todas. De memoria (no probado): un Linux sin ruta de vuelta y con `rp_filter` activo tampoco contesta el ARP, y ahí `ip neigh` no mostraría la MAC; alguna pila embebida contesta el ping a la MAC de origen y «andaría». Texto para agregar tras «…que la impresora no tiene.»: «Esto es lo que hace un equipo que responde el ARP y decide la vuelta con su tabla de rutas. No todos se comportan igual: algunos ni contestan el ARP de una dirección que consideran ajena. En cualquier caso, la causa es la misma, las dos puntas tienen máscaras distintas.»

**H2 (medio): impresora con IP fija dentro del rango que se reparte.** Los equipos nuevos reciben direcciones «de la 128 en adelante» y la impresora está puesta a mano en `.130`: puede haber IP duplicada. Lo pasan por alto el caso y el arreglo (y el tema 3 habla de reservas). Agregar en «Cómo se arregla el caso»: «Además, `.130` cae donde el DHCP reparte direcciones: cargale una reserva en el servidor o elegí una dirección fuera del rango, para que no la reciba otro equipo.»

**H3 (medio): el mapa sugiere que el ruteo reacciona al tráfico.** La consigna pide leer minutos como costo del enlace y «subí el tráfico… conviene dar la vuelta». En OSPF el costo lo fija quien administra y no cambia con la carga (pd-redes §3.4.4 discute por qué es difícil hacerlo). Agregar después de «Gana el camino…»: «Acá se corta la analogía: OSPF no cambia de camino porque un enlace esté cargado; el costo es un número configurado.»

**H4 (menor): cita de las tarjetas y ejercicios de hosts.** rfc4632 §3.1 da direcciones por bloque (/27 = 32), no resta red y difusión. Aclarar en la explicación que la resta es la regla de la subred (sin cita nueva) o citar también el libro.

**H5 (menor, de oficio): VLAN nativa.** «Por la etiqueta 802.1Q» omite que en un troncal la VLAN nativa suele viajar sin etiqueta, causa típica de errores. Agregar en «Switch y VLAN»: «Muchos equipos mandan una VLAN (la nativa) sin etiqueta por el troncal: tiene que ser la misma en las dos puntas.»

**Pendiente de integración (ya avisado):** el prerrequisito `informatica/sistemas-de-numeracion` no existe en esta rama.

Estado del tema: OBSERVADO · 5 abiertos (3 medios, 2 menores)

## Cierre de ronda 2 (2026-12-24, `git show d1e36c8`)

Leí ip-neighbour(8), bridge(8), pd-redes §3.4.4, el `arp_ignore` de la documentación del núcleo Linux y la guía 802.1Q de Meraki.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 ARP de la impresora | Cerrado, ver H6 | Con respuesta se ve la MAC; sin respuesta, `INCOMPLETE`/`FAILED` (ip-neighbour(8)). Coincide con el caso. El texto no afirma nada sobre `rp_filter`: lo que dije de él en la ronda 1 era de memoria y no quedó publicado |
| H2 `.130` en el rango | Cerrado, ver H8 | |
| H3 OSPF y tráfico | Cerrado | pd-redes §3.4.4: en la mayoría de las redes las métricas cambian poco y solo por decisión de quien administra |
| H4 hosts | Cerrado | La resta se presenta como regla de la subred |
| H5 VLAN nativa | Cerrado, ver H7 | `pvid`/`untagged` coinciden con bridge(8) |

**H6 (menor): «alguno puede no contestar ni el ARP» quedó sin fuente, y la hay.** Reemplazar en ese párrafo «…de una dirección que considera ajena.» por «…de una dirección que considera ajena (Linux, por ejemplo, se puede configurar así con `arp_ignore=2`)<Cita f="kernel-ip-sysctl" loc="arp_ignore" />.» y agregar en `fuentes`:

```yaml
  - id: kernel-ip-sysctl
    tipo: doc-oficial
    autor: Proyecto del núcleo Linux
    titulo: "IP Sysctl"
    url: https://docs.kernel.org/networking/ip-sysctl.html
    ubicacion: "arp_ignore"
```

**H7 (menor): la coincidencia de la VLAN nativa va sin cita.** Meraki lo documenta: recomienda configurar igual las dos puntas y advierte que si no, el tráfico sin etiqueta cambia de VLAN. Reemplazar «tiene que ser la misma en las dos puntas.» por «configurala igual en las dos puntas: si no coincide, lo que sale sin etiqueta de una VLAN entra en otra del otro lado<Cita f="meraki-8021q" />.» y agregar:

```yaml
  - id: meraki-8021q
    tipo: doc-oficial
    autor: Cisco Meraki
    titulo: "Fundamentals of 802.1Q VLAN Tagging"
    url: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Routing_and_Firewall/Fundamentals_of_802.1Q_VLAN_Tagging
```

**H8 (menor, de oficio): reserva para una impresora configurada a mano.** La reserva la recibe un equipo que pide por DHCP. Reemplazar el párrafo «Además, `.130`…» por: «Además, `.130` cae donde se reparten direcciones: dejá que la impresora pida por DHCP y cargale una reserva en el servidor o, si la configurás a mano, usá una dirección fuera del rango, para que no la reciba otro equipo.»

Sigue pendiente de integración el prerrequisito `informatica/sistemas-de-numeracion`.

Estado del tema: OBSERVADO · 3 abiertos (3 menores: H6, H7, H8)

## Cierre final (2026-12-24, director)
H6 a H8: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
