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
| https://www.rfc-editor.org/rfc/rfc8110.txt §2 | red abierta: se escucha; contraseña compartida: quien la sabe observa el saludo; OWE |
| https://wiki.wireshark.org/HowToDecrypt802.11 | con WPA/WPA2 personal hacen falta contraseña y saludo EAPOL; con WPA3 no alcanza |

Corrida: espacio de nombres de red sin privilegios (Ubuntu 24.04, curl 8.5.0, tcpdump 4.99.4, dnsmasq 2.91, demora de 20 ms con netem, servidor HTTPS de prueba). Salidas y tiempos del YAML salen de ahí. No probado: Wireshark, `sudo resolvectl flush-caches`, ni una captura en la red real.

## el-pendrive-misterioso

| Fuente | Qué respalda |
|---|---|
| https://academy.cba.mit.edu/classes/networking_communications/SD/FAT.pdf (Microsoft FAT Specification, 2005, copia en MIT) | BPB, FAT, entradas de directorio, 0xE5, fecha y hora |
| https://man7.org/linux/man-pages/man8/mkfs.fat.8.html | `-C`, `-F`, `-n` |
| https://www.rfc-editor.org/rfc/rfc3227.txt §2, §3.2, §4.1 | copia, hash, cadena de custodia |

Corrida: los bloques del YAML extraídos tal cual y ejecutados en un directorio de juguete (Python 3.12.3, mkfs.fat 4.2, 7-Zip 23.01); `fsck.fat -n` aceptó la imagen generada. No probado: `apt install`, The Sleuth Kit (queda en "cómo seguir"). Diferencias con el plan: imagen de disco en vez de pendrive, programas propios en vez de Sleuth Kit y Autopsy (no estaban instalados), sin máquina virtual, y sin el tema `informatica/sistemas-de-numeracion` (no existe en esta rama).

## boveda-de-notas

| Fuente | Qué respalda |
|---|---|
| https://www.rfc-editor.org/rfc/rfc9106.txt §4 | t=3, p=4, m=64 MiB, sal 128, clave 256 |
| https://cryptography.io/en/latest/hazmat/primitives/key-derivation-functions/ | `Argon2id`, desde 44.0.0 |
| https://cryptography.io/en/latest/hazmat/primitives/aead/ | `AESGCM`, `InvalidTag`, no repetir nonce |
| https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf §8.3 | tope de 2^32 invocaciones con nonce al azar |
| https://docs.python.org/3/library/getpass.html | entrada sin eco y `GetPassWarning` |

Corrida: bloques del YAML extraídos y ejecutados (Python 3.12.3, cryptography 51.0.1): 7 pruebas `ok`, fallo provocado del nonce, comandos con terminal simulada. No probado: `apt install` ni `pip install`. Diferencias con el plan: las notas se cifran como un solo bloque (no una por una), y no está el tema `software-gestion/pruebas-y-calidad` (no existe en esta rama).

## red-de-oficina-en-laboratorio

| Fuente | Qué respalda |
|---|---|
| https://ubuntu.com/server/docs/reference/installation/system-requirements/ | 3 GB de RAM y 25 GB sugeridos (24.04) |
| https://man7.org/linux/man-pages/man8/ip-netns.8.html | espacios de nombres, `delete`, `pids` |
| https://man7.org/linux/man-pages/man8/bridge.8.html | `bridge vlan add`: `vid`, `pvid`, `untagged` |
| https://www.rfc-editor.org/rfc/rfc5737.html §3 | 203.0.113.0/24 es de documentación |
| https://thekelleys.org.uk/dnsmasq/docs/dnsmasq-man.html | `--dhcp-range`, `--address`, `--bind-interfaces`, `--no-daemon` |
| https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf §4 | negar por defecto |
| https://www.netfilter.org/projects/nftables/manpage.html (leída como `man nft` local) | `log group` |
| https://www.wireguard.com/quickstart/ | `wg genkey`, `pubkey`, `set` |
| https://www.rfc-editor.org/rfc/rfc3227.txt | evidencia antes del corte, hash |

Corrida: los archivos extraídos del YAML, ejecutados como root de un espacio de usuario sin privilegios (Ubuntu 24.04, núcleo 7.0, dnsmasq 2.91, busybox 1.36.1), sin tocar la red de la máquina. `wg` se reemplazó por un script propio que configura el WireGuard del núcleo por netlink. Ahí AppArmor no deja mandarle señales a `tcpdump`, así que el `tcpdump` que borra `red.sh bajar` no se pudo comprobar (el resto sí). No probado: la VM, `apt`, `sudo`, el `wg` real. Diferencias con el plan: espacios de nombres de Linux en una VM de 3 GB en vez de GNS3/containerlab en 16 GB; sin los temas `servidores/virtualizacion-y-nube` ni `soporte/soporte-remoto-seguro` (no existen en esta rama).

## Correcciones tras la verificación (2026-12-25)

Los bloques se sacaron de la página ya renderizada (`textoCorto`) y se corrieron desde carpetas vacías. Freno de la oficina probado fuera de una VM, sin marca, con marca ajena, con marca y `machine-id` vacíos, sin `freno.sh`, con `freno.sh` vacío y sin `systemd-detect-virt`: en todos los casos ningún script cambió la red ni el cortafuegos. En la corrida completa la VM se simuló (un `systemd-detect-virt` falso montado dentro del espacio aislado). La prueba «sin VPN» da `MAL` si el cortafuegos deja entrar desde afuera, y la de «con VPN» si la clave está mal. No corrido: WPA, Wireshark, VM real.
