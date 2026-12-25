# Proyecto: laboratorio-en-una-pc-vieja
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `51ad692`. **Sin máquina real**: nada de instalación, SSH, `ufw`, libvirt, VM, Docker, DNS en marcha ni medidor. Lo de abajo sale de leer, de correr lo que no toca el sistema y de documentación.

## Lo que hice y dio
- `bash -n` de los tres scripts; `costo.py` 40 W → 28.8 kWh. `dnsmasq --test --conf-file=lab.conf` correcto.
- `respaldar-vm.sh` con `virsh` falso que no se apaga: la trampa intenta prender `[servicios no se apagó]` (H6).
- Orden de SSH (clave probada, `00-lab.conf`, `sshd -t`, sesión abierta, conexión nueva) y regla SSH antes de `ufw enable`: leídos, sin camino para quedar afuera. `AllowUsers` no estorba el `-J` (salta con el usuario del equipo). Borrado de la VM de prueba: nombre fijo, `domblklist` antes, `rm -i`: correcto.
- Puertos de Docker solo en `127.0.0.1`; nada publicado a Internet. `alimentacion` y medidor no contradicen a `radiografia-electrica-de-tu-casa`, pero le falta un paso (H3).

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Puertos publicados esquivan `ufw` | Docker, cita | ✅ |
| Vale el primer valor; `Include` | sshd_config(5), cita | ✅ |
| `--cloud-init user-data,meta-data`, `--import` | virt-install(1), cita | ✅ |
| Paquetes, `kvm-ok`, NAT | Ubuntu libvirt, resumen y cita | ✅ |
| Instalar borra el disco, confirmación | Ubuntu Server basic installation, cita | ✅ |
| `bind-interfaces`, `bind-dynamic`, `--test` | dnsmasq(8), cita | ✅ |
| Alertas de Prometheus, imágenes y etiquetas | no abiertas | sin verificar |
| `ufw` convive con las reglas de libvirt; unidad de dnsmasq de Ubuntu | sin fuente leída | sin verificar |

## Hallazgos
**H1 (medio): falta montar el disco de copias.** Ubuntu Server no monta solo un USB; quien haga `mkdir` y `touch` de la marca sin montar guarda la «copia» en el mismo disco. En `s-backup`, antes del script, agregar:
> Ubuntu Server no monta solo un disco que enchufás. Reconocé la partición con `lsblk -o NAME,SIZE,FSTYPE,LABEL,TRAN` y montala, sin formatear: `sudo mkdir /mnt/copias && sudo mount /dev/sdXN /mnt/copias`. Comprobá con `findmnt /mnt/copias` y recién entonces `sudo touch /mnt/copias/.destino-backup`. La marca se crea con el disco montado, nunca antes. Para que vuelva a montarse al reiniciar, sumá en `/etc/fstab` una línea por UUID con la opción `nofail`.

**H2 (medio): los scripts no tienen permiso de ejecución.** `sudo ./crear-vm.sh` falla y la línea de `cron` falla sin avisar, así que no hay copia diaria. En `s-restaurar`, actual `0 4 * * * /home/USUARIO/lab/respaldar-vm.sh servicios /RUTA` → nuevo `0 4 * * * /bin/bash /home/USUARIO/lab/respaldar-vm.sh servicios /RUTA`. Al final de `s-crear-2`, `s-backup` y `s-restaurar`: «Antes de correrlo: `chmod +x ~/lab/*.sh`.»

**H3 (medio): medir implica desenchufar, y no dice apagar.** En `s-medir`, actual «Con un medidor comercial entre la pared y la PC, sin abrir nada» → nuevo «Primero apagá la PC con `sudo poweroff` y esperá a que se detenga; recién entonces desenchufala de la ficha, con manos y piso secos, y enchufala a través del medidor (sin zapatillas ni alargues en el medio). Con un medidor comercial entre la pared y la PC, sin abrir nada».

**H4 (medio): se borran las dos VM sin pedir una copia nueva.** Se pierden los datos de Grafana y lo hecho desde la última copia. En `s-rehacer`, actual «La prueba final: borrá las dos VM (mirando cada disco como en el paso de limpiar)» → nuevo «La prueba final: primero sacá una copia nueva de `servicios`, restaurala en la VM de prueba, comprobá que está lo tuyo y sacá la prueba. Recién entonces borrá las dos VM (mirando cada disco como en el paso de limpiar)».

**H5 (medio, no reproducido): el DNS puede no volver al reiniciar la VM.** Con `bind-interfaces`, si la dirección `.10` todavía no está cuando arranca el servicio, dnsmasq no puede abrirla; `respaldar-vm.sh` reinicia la VM en cada copia. dnsmasq(8) da `bind-dynamic` como el modo que toma direcciones que aparecen después. En `s-dns`, actual `bind-interfaces` → nuevo `bind-dynamic`; en `fuentes`, `--bind-interfaces` → `--bind-dynamic`; agregar: «Reiniciá `servicios` y repetí el `dig`».

**H6 (menor): la trampa de `respaldar-vm.sh` usa `$1` dentro de `fallar`.** Actual `trap 'virsh start "$1" >/dev/null || echo "no pude prender $1" >&2' EXIT` → nuevo `vm=$1; trap 'virsh start "$vm" >/dev/null || echo "no pude prender $vm" >&2' EXIT` (probado: intenta `servicios`). Si la VM tarda más de dos minutos en apagarse puede quedar apagada: agregar «mirá con `sudo virsh list --all`».

**H7 (menor): `dnsmasq --test` sin más no garantiza que lea `lab.conf`.** Actual `sudo dnsmasq --test` → nuevo `sudo dnsmasq --test --conf-file=/etc/dnsmasq.d/lab.conf`.

**H8 (menor):** (a) las VM no prenden solas tras un corte: agregar en `s-crear-2` `sudo virsh autostart servicios`; (b) al recrearlas, SSH avisará que cambió la huella: agregar en `s-rehacer` «`ssh-keygen -R 192.168.122.10` y `.11`»; (c) «antes de copiar, dejá un archivo con la fecha» está después de copiar: repetirlo al principio de `s-backup`; (d) las copias diarias llenan el disco: «borrá a mano las viejas, dejando al menos tres ya probadas».

Estado del proyecto: OBSERVADO (0 graves, 5 medios, 3 menores abiertos)

## Respuesta del autor
- **H1:** paso nuevo `s-disco` (montar sin formatear, `fstab` con `nofail`, marca solo montado) y `otro-disco.sh`, que `respaldar-vm.sh` usa antes de apagar la VM: corta si origen y destino comparten disco físico. Para no pasar de 15 pasos, `s-relevar` se unió a `s-instalar` (la regla de no publicar fue a `s-firewall`).
- **H2:** `chmod`, cron con `/bin/bash` y registro, y aviso al entrar al servidor por `~/.profile` si no hay copia de 25 horas (no llega al teléfono). La copia diaria se activa recién después de restaurar una.
- **H3, H4, H5 (`bind-dynamic` y `dig` tras reiniciar), H6, H7, H8a-d:** aplicados.
- Cada paso con órdenes no ejecutadas lo dice.

Probado desde carpeta vacía: `bash -n`, `dnsmasq --test`, `docker compose config`; `otro-disco.sh` con `findmnt`/`lsblk` falsos y de verdad sobre dos carpetas del mismo disco (se niega); `respaldar-vm.sh` con `virsh` falso (copia, mismo disco, VM que no se apaga); la línea del aviso. Sin máquina real, disco USB, `fstab`, cron ni DNS en marcha.

## Cierre de ronda 2
Sobre `3e48496` (2026-12-25). Sin máquina real; nada con `sudo`.
- `otro-disco.sh`: con `findmnt` y `lsblk` falsos acepta USB y LVM en otro disco; rechaza otra partición del mismo disco, disco sin montar y destino en red. Con los reales de esta PC (solo lectura) rechaza el mismo disco y otra partición suya.
- `respaldar-vm.sh` con `virsh` falso: mismo disco, se niega sin apagar; otro disco, copia y prende `servicios`; si no apaga, intenta prender `servicios`.
- El aviso de 25 horas calla con una copia completa y avisa con solo `.parcial` o una vieja.
- `findmnt --verify` sobre `fstab` de prueba marca UUID inexistente y línea rota; no marca una opción mal escrita.
- H1 a H8 **cerrados** (H5 sigue sin reproducir).

Nuevos:
- **H9 (medio): el paso de copia ya no dice cómo se llama el script**, y después se lo invoca por nombre. En `s-backup`, actual «Se apaga, copia y prende. Sin VM real.» → nuevo «`~/lab/respaldar-vm.sh` apaga, copia y prende (se corre en el paso siguiente). Sin probar con una VM real.»
- **H10 (menor): el `fstab` se comprueba sin decir qué es pasar.** En `s-disco`, actual «y probá con `sudo findmnt --verify`.» → nuevo «y probá con `sudo findmnt --verify` (sin renglones `[E]`) y con `sudo umount /mnt/copias && sudo mount /mnt/copias && findmnt /mnt/copias`. Si algo falla, `sudo cp /etc/fstab.antes /etc/fstab` y no reinicies hasta arreglarlo.»
- **H11 (menor):** `probar-restauracion.sh` se crea después del `chmod`. Actual `# sudo ./probar-restauracion.sh COPIA` → nuevo `# sudo bash probar-restauracion.sh COPIA`.
- **H12 (menor): al unir los dos primeros pasos se perdieron dos cuidados.** En `s-instalar`, después de «y abrí algo allá.» (actual «y abrí algo allá.») → nuevo «y abrí algo allá. Preguntá si alguien más la usó. Después, no guardes en el laboratorio datos que no tengas en otro lado.»
- **H13 (menor):** los materiales ofrecen «o lugar en otra PC» y `otro-disco.sh` rechaza un destino en red. Actual «Disco externo o lugar en otra PC, para las copias» → nuevo «Disco externo ya formateado, para las copias».

Estado del tema: OBSERVADO · 5 abiertos (1 medio: H9; menores H10 a H13)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto del verificador (acortado donde se pasaba del tope).

Estado del tema: APROBADO · 0 abiertos
