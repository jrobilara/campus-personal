# Proyecto: red-de-oficina-en-laboratorio
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md` · sobre `ed11964`.

## Qué hice
Saqué los archivos del YAML **corrigiendo antes H1** (sin eso no hay nada que copiar) y los corrí como root de un espacio de usuario aislado (`unshare -Urnmpf`), sin VM, sin `apt` ni `sudo`. `wg` no está: lo reemplacé por un script propio (netlink); la sintaxis de `wg set` la comparé con wg(8). Ubuntu 7.0.0, dnsmasq y busybox del sistema.

| Qué | Resultado |
|---|---|
| `subir`, `subir` otra vez, `servicios`, `registro`, `vpn`, `probar` | ✅ corrido: dos concesiones DHCP, 10 filas OK, «todo bien» |
| `incidente`, `aislar`, `sha256sum -c`, admin sin intranet, visitas navegan | ✅ corrido (`aislar` 12 s) |
| `bajar`, y `subir` cortado a 0,02 / 0,1 / 0,3 s y después `bajar` | ✅ no quedan espacios ni `/run/oficina` |
| `bajar` mata los `tcpdump` | sin verificar: AppArmor del espacio aislado niega la señal |
| `tcpdump -r` del informe | sin verificar (no puede cambiar de usuario acá) |
| VM, `apt`, `sudo`, `wg` real, netem | no corridos |
| 3 GB RAM y 25 GB (Ubuntu 24.04) | pasaje leído: «Suggested minimum» ✅ |
| `ip netns delete`/`pids` | pasaje leído ✅ |
| bridge(8), dnsmasq(8), nft(8), RFC 5737, SP 800-41, RFC 3227 §2 | no releídas para este proyecto; el comportamiento sí se vio al correr |

Si el lector corre los scripts en su PC: solo crean cosas dentro de los espacios `of-*`, así que no se queda sin red; el peligro es `firewall.nft` cargado a mano (H2).

## Hallazgos

**H1 (grave): el YAML tiene `\n` literales en bloques `|-`; la página no muestra bien ningún paso y no se puede copiar ningún script.** En un bloque literal `\n` son dos caracteres. Las cercas quedan pegadas a la prosa («…\n```») y `textoCorto` invierte código y texto: `red.sh`, `firewall.nft`, etc. salen como un párrafo corrido y se pierde lo que sigue a cada cerca de cierre (simulé el algoritmo de `src/lib/texto-corto.ts`). Igual pasa en el `apt install` (`\\\n`), la tabla del plan, las órdenes finales y el grep del incidente (`10\\.10\\.`, que corrido tal cual **no devuelve nada**). Corrección: convertir todos los `\n` de los pasos en salto de línea (con la sangría de 6), `\\\n` en `\`+salto y `\\.` en `\.`, **salvo** las dos líneas de código `f.write(f"{time.strftime…` y `printf '%-4s…`. Este script lo hace; con su salida los bloques son los que corrí:
```
import sys
f = sys.argv[1]; out = []
for l in open(f, encoding='utf-8').read().split('\n'):
    if l.startswith('      ') and 'f.write(f"{time' not in l and "printf '%-4s" not in l:
        l = l.replace('\\\\\\n', '\\\n      ').replace('\\n', '\n      ').replace('10\\\\.', '10\\.').replace('[0-9]*\\\\.', '[0-9]*\\.')
    out.append(l)
open(f, 'w', encoding='utf-8').write('\n'.join(out))
```
El build no lo detecta: revisar la página a ojo después.

**H2 (medio): no hay aviso ni freno contra correrlo en la PC.** (Probado: `systemd-detect-virt -v` da error fuera de una VM.)
- `s-red-3`, actual: `subir) subir; echo "oficina arriba" ;;` → nuevo:
```
  subir) systemd-detect-virt -qv || { echo "esto va dentro de la VM, no en tu PC"; exit 1; }
    subir; echo "oficina arriba" ;;
```
- `s-firewall`, actual: «`firewall.nft`: se permite lo que está en tu plan y el resto se anota y se descarta.» → nuevo: «`firewall.nft` (cargalo solo con `registro.sh`: a mano borra las reglas del equipo). Niega lo no permitido.»

**H3 (medio): la prueba «sin VPN» no puede fallar.** Con `wg0` abajo, `of-rem` no tiene ruta a 10.10.x: da «no» aunque el cortafuegos permita todo. En `s-probar`, debajo de `ip -n of-rem link set wg0 down` agregar `ip -n of-rem route add 10.10.20.0/24 via 203.0.113.1` (corrido: sigue dando «no», y ahora por la regla). Para que entre en 1200, actual: «`probar.sh`, y corré `sudo bash probar.sh`: todo `OK` y al final `todo como se esperaba`. Un `MAL` en una fila que esperaba `si` suele ser DHCP o rutas; en una que esperaba `no`, el cortafuegos.» → nuevo: «`probar.sh` (`sudo bash probar.sh`): todo `OK` y al final `todo bien`. `MAL` esperando `si` suele ser DHCP o rutas; esperando `no`, el cortafuegos.» (arregla también H5).

**H4 (medio): correr `aislar.sh` dos veces pisa la evidencia.** Corrido: la segunda vez `tcpdump` falla, el script sigue y reescribe `puerto.txt`, `central-al-aislar.log` (152 → 154 líneas) y `SHA256SUMS`. En `s-aislar`, debajo de la línea `cd …/evidencia` agregar: `[ ! -e SHA256SUMS ] || { echo "ya hay evidencia: no la piso"; exit 1; }`

**H5 (menor):** el texto promete `todo como se esperaba`; el script imprime `todo bien`. Ver H3.

**H6 (menor):** `s-plan` prohíbe «cualquiera al router», pero la cadena `entrada` permite DHCP, DNS, ping desde admin y la VPN. Actual «cualquiera al router» → «cualquiera al router (salvo DHCP, DNS, la VPN y el ping de admin)».

**H7 (menor, oficio, sin verificar):** `sudo bash incidente.sh &` se suspende si `sudo` pide contraseña en segundo plano. En `s-incidente`: «Corré `sudo -v` y después `sudo bash incidente.sh &`».

Estado del proyecto: OBSERVADO · 7 abiertos (1 grave, 3 medios, 3 menores)

## Cierre de ronda 2
Sobre `58abf48`. Bloques sacados con `textoCorto` (el de la app), carpeta vacía, orden del texto, en espacio aislado. La VM se simuló con un `systemd-detect-virt` falso; no corrí VirtualBox, KVM, `apt`, `sudo` ni `wg` real.

H1 a H7: **cerrados**. Sin `\n` literales (quedan solo los dos de código); todo corrió: DHCP, `todo bien`, grep del incidente con salida, `aislar` se niega la segunda vez y las sumas no cambian, `bajar` limpia tras cortar `subir` (4 tiempos) y tras cortar el propio `bajar`. «Sin VPN» da `MAL` si el cortafuegos deja entrar desde afuera; «con VPN», con clave mala o sin la regla de `wg0`. Que `bajar` mate los `tcpdump` sigue sin verificar (AppArmor del espacio aislado).

**Freno.** No lo pude saltear: sin marca, con marca ajena, con el `machine-id` propio en una máquina física, en «VM» sin marcar, sin `freno.sh` o con él vacío, los ocho scripts fallan y no cambia dirección, ruta, `nft` ni `ip_forward`. Pegado en una terminal, cierra la sesión. Órdenes con `sudo` sin freno: `apt update`/`install` (instalan paquetes en la PC), `cp /etc/machine-id` (condicionada a ser VM), `ip netns exec of-adm curl` y las líneas sueltas de los scripts: en una PC fallan porque no hay espacios `of-*`; `nft -f firewall.nft` falla por `WAN` sin definir. Si la «PC» es ya una máquina virtual y se marca, los scripts corren, pero solo tocan sus espacios. No frena de más según `systemd-detect-virt(1)` (`--vm` da 0 en cualquier virtualización de hardware): leído, no probado en una VM.

**H8 (medio, nuevo): volver a correr `registro.sh` no saca reglas.** Al quitar `flush ruleset`, las reglas se acumulan. Corrido: borré la regla de admin a internet, repetí `registro.sh` y admin seguía saliendo. En `s-registro`, antes de `ip netns exec of-fw nft -D WAN=wan -f firewall.nft` agregar la línea `ip netns exec of-fw nft flush ruleset` (corrido: admin deja de salir; 822 caracteres).

**H9 (menor, nuevo): «para repetir, renombrá la carpeta `evidencia`» falla** (corrido: `cd: evidencia: No existe el archivo o el directorio`, y el puerto sigue abajo). En `s-aislar`, actual: «Si ya hay evidencia se niega: para repetir, renombrá la carpeta `evidencia`.» → nuevo: «Si ya hay evidencia se niega: para repetir, `bajar`, renombrá `evidencia` y volvé desde `subir`.»

Estado del proyecto: OBSERVADO · 2 abiertos (0 graves, 1 medio, 1 menor)

## Cierre final (2026-12-25, director)
Lo que quedaba de la ronda 2: aplicado con el texto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
