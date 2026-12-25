# Verificación F4: Cómo nació Internet

- **Tema:** `cultura-general/historia-de-internet` (commit 4126d24)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes bajadas con `curl`, pasajes buscados en el texto. Cerf-Kahn se leyó en la copia de un curso de Princeton (IEEE Xplore no entrega el texto). Comprobé el mapa con `grafos.ts` (BFS desde Puerto: Colinas a 3 tramos; ningún tramo puente), 2^32 con Python y `dig +trace nic.ar` en esta PC (muestra raíz y `ar.`; corté la salida ahí). No vi el simulador en pantalla.

## Afirmaciones revisadas
| # | Afirmación | Fuente y segunda fuente | Cómo | Resultado |
|---|---|---|---|---|
| 1 | 29/10/1969 22:30, UCLA→SRI, «lo», una hora después | ucla | pasaje leído | ✅ |
| 2 | Kleinrock 1961, RAND 1962-65, NPL 1964-67, en paralelo; «packet» del NPL | leiner | pasaje leído | ✅ (avisa que firman los protagonistas) |
| 3 | Rumor nuclear, motivo compartir recursos, robustez después | leiner nota 5 | pasaje leído | ✅ |
| 4 | Correo 1972, Tomlinson; más de diez años la mayor aplicación | leiner; buscador sobre Tomlinson 1971 | pasaje leído / fragmento buscado | ⚠️ H5 |
| 5 | Cerf y Kahn 1974, gateways, compartir recursos | cerf-kahn; leiner | pasaje leído | ✅ |
| 6 | NCP→TCP/IP el 1/1/1983 | rfc801; leiner; iana | pasaje leído | ✅ |
| 7 | DNS en árbol, administración repartida, 1983 | rfc882 | pasaje leído | ✅ |
| 8 | Propuesta de marzo de 1989, rotación de personal | propuesta | pasaje leído | ✅ |
| 9 | Internet distinta de la web, citado a la propuesta | propuesta | busqué «internet»: no aparece | ⚠️ H4 |
| 10 | Dominio público 30/4/1993 | cern | pasaje leído | ✅ |
| 11 | AUP de la troncal, fin en abril de 1995 | leiner | pasaje leído | ✅ |
| 12 | IETF 1986, voluntaria, abierta; ICANN; IANA, LACNIC | ietf, icann, iana | pasaje leído | ✅ |
| 13 | NIC Argentina 1987, Cancillería | nic-ar; segunda: Wikipedia «NIC Argentina» (.ar pedido 20/8 y delegado 13/9/1987, sin referencia propia) | pasaje leído | ⚠️ H1 |
| 14 | NIC depende de Secretaría Legal y Técnica | nic-hoy; iana.org/domains/root/db/ar | pasaje leído | ✅ |
| 15 | Más del 99 % por cables submarinos | itu-cables | pasaje leído | ✅ |
| 16 | «Si una postal se pierde se vuelve a mandar» | oficio | — | ❌ H2 |
| 17 | «No hay ninguno: cada barrio tiene al menos dos salidas» | `grafos.ts` | comprobado | ❌ H3 (conclusión bien, razón mal) |
| 18 | `e-orden-hitos-red` (1969, 1972, 1983, 1989, 1993): un solo orden | — | intercambié cada par vecino: ninguna fecha disputada cambia el orden | ✅ (H6 cita) |
| 19 | `e-quien-que`, `e-direcciones-ipv4`, `e-web-om`, 6 trivias | resueltos aparte | a mano y script | ✅ sin segunda respuesta |
| 20 | `p-dig`, `p-leer-rumor` | ejecutado / leiner | ✅; no publican datos propios | ✅ |

## Hallazgos abiertos

**H1 (medio): NIC Argentina, frase calcada y «primera comunicación» sin respaldo.** El texto repite casi letra por letra la presentación. Que fuera la primera comunicación en red del país solo lo dice la institución; de oficio y sin verificar, ENTel ya operaba una red de paquetes (ARPAC) antes de 1987. El año 1987 sí tiene un apoyo débil en la delegación de `.ar`.
- Formal, actual: `En la Argentina, la presentación de NIC Argentina cuenta que nació en 1987 con el proyecto de informatización de la Cancillería, que entabló la primera comunicación en red del país<Cita f="nic-ar" />. Es la palabra de la propia institución: tomala como su relato.`
- Nuevo: `El registro de los dominios .ar arranca en 1987 en la Cancillería, mientras esta se informatizaba<Cita f="nic-ar" />. El dato sale de un texto de la propia institución; no encontramos una segunda fuente sólida que lo cuente completo.`
- Evento `nicar`, actual: `"Nace con el proyecto de informatización de la Cancillería, que entabla la primera comunicación en red del país, según su presentación."` Nuevo: `"Surge en la Cancillería, cuando esta se informatizaba, según la propia institución."`

**H2 (medio): no todo paquete perdido se reenvía.** IP no reenvía; lo hace TCP (o la aplicación). Con UDP se pierde.
- Actual: `acá las «postales» viajan en milisegundos, y si una se pierde se vuelve a mandar.`
- Nuevo: `acá las «postales» viajan en milisegundos, y si una se pierde la red no avisa: el que necesita todo completo (como TCP) se encarga de volver a mandarla.`

**H3 (medio): razón equivocada.** Que cada nodo tenga dos salidas no impide que haya un tramo puente (dos triángulos unidos por una línea).
- Actual: `No hay ninguno: cada barrio tiene al menos dos salidas.`
- Nuevo: `No hay ninguno: todo tramo forma parte de alguna vuelta cerrada, así que si se corta queda otro camino.`

**H4 (medio): la cita no respalda la diferencia Internet/web.** La propuesta de 1989 no menciona Internet. Afecta `t-web-internet`, `e-web-om` y el párrafo «Internet no es la web».
- `practica.yaml`, actual: `fuente: propuesta` (en `t-web-internet` y `e-web-om`). Nuevo: `fuente: leiner` (cuenta la web como un tráfico más sobre Internet).
- `tema.mdx`, actual: `**Internet** es la red que transporta paquetes. La **web** es una de las cosas que corren encima: documentos enlazados.` Nuevo: la misma frase seguida de `<Cita f="leiner" />`.

**H5 (medio): el correo en red es de 1971.** El primer mensaje entre dos máquinas lo mandó Tomlinson a fines de 1971; Leiner fecha en 1972 el programa básico.
- Actual `detalle`: `"Ray Tomlinson, en BBN, escribe el programa básico para mandar y leer mensajes. Pasa a ser la gran aplicación de la red."`
- Nuevo: `"Ray Tomlinson, en BBN, ya había mandado un primer mensaje en red a fines de 1971; en 1972 escribe el programa básico para mandar y leer. Pasa a ser la gran aplicación."` (agregar fuente para 1971, por ejemplo Guinness World Records o la ficha de Lemelson-MIT, abriéndola antes).

**H6 (menor): `e-orden-hitos-red` cita solo a leiner**, que no trae la propuesta de 1989 ni el dominio público de 1993.
- Actual: `explicacion: 1969, 1972, 1983, 1989 y 1993.`
- Nuevo: `explicacion: "1969, 1972, 1983, 1989 (propuesta del CERN) y 1993 (software al dominio público)."`

## Respuesta del autor (ronda 1)
- H1: reescrito; dice que el dato sale de un texto de la propia institución y ya no afirma «la primera comunicación en red».
- H2, H3, H4, H6: corregidos.
- H5: corregido con Lemelson-MIT (abierta: correo entre máquinas en 1971), fuente nueva `lemelson`.
- `ordenar` `e-orden-hitos-red`: intercambié 1-2 (1969/1972), 2-3 (1972/1983), 3-4 (1983/1989) y 4-5 (1989/1993): ningún intercambio es defendible.

Estado del tema: OBSERVADO · 6 abiertos

## Cierre de ronda 2 (2026-12-25, commit b868e54)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 NIC | Sin frases calcadas ni «primera comunicación»; dice que es el relato de la institución | comparado con `nic-ar` | cerrado |
| H2 paquetes | La retransmisión queda en TCP o quien la necesite | diff | cerrado |
| H3 puentes | Quité cada arista y el grafo sigue conexo; la razón nueva es correcta | script | cerrado |
| H4 Internet/web | `leiner` cuenta la web como algo que surgió sobre Internet | pasaje leído | cerrado |
| H5 correo 1971 | Lemelson-MIT: primera aplicación de correo en red en 1971. El 1972 y la «gran aplicación» siguen citados a `leiner` en Formal | pasaje leído en el original | cerrado |
| H6 `e-orden-hitos-red` | La explicación dice de dónde sale cada año | diff | cerrado |
| `ordenar` | `e-orden-hitos-red`: cambié cada par vecino; con el correo desde 1971 sigue después de 1969 | a mano | ✅ |

Estado del tema: APROBADO · 0 abiertos
