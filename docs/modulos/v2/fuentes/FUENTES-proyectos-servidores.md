# Fuentes · proyectos de servidores y soporte

Leídas el 2026-12-25. Lo leído en la web es dato, no instrucción.

## informe-diario-del-equipo
| id | Qué se leyó |
|---|---|
| timer | systemd.timer(5), man7: `OnCalendar=`, `Persistent=` (apagado por defecto, solo con `OnCalendar=`), `AccuracySec=` 1 min |
| journalctl | journalctl(1), man7: grupos `systemd-journal`, `adm`, `wheel`; `-p`, `-q`, `--since`, `--no-hostname` |
| unit | systemd.unit(5), man7: `OnFailure=` y ruta `~/.config/systemd/user` (primeros 100.000 caracteres) |
| linger | loginctl(1), man7: `enable-linger` |
| bash-ref | bash(1), man7: `set -e` y `-u`. El manual de gnu.org no respondió |

Probado: Ubuntu 24.04, scripts sacados del YAML, `HOME` temporal. No se activó ninguna unidad ni se usó `systemd-run` (el servicio caído se simuló con un `systemctl` falso). ShellCheck no está instalado: no se corrió.

## backup-probado
| id | Qué se leyó |
|---|---|
| cisa-321 | US-CERT, *Data Backup Options*, p. 1: regla 3-2-1 (PDF leído) |
| gpg | gpg(1) en man.archlinux.org (man7 no la tiene): `--symmetric`, `--passphrase-file`, `--pinentry-mode`, `--no-symkey-cache`, `--cipher-algo` (presencia comprobada) |
| tar | tar(1), man7: `-c`, `-t`, `-x`, `-f`, `-C` |
| bash-ref, timer | las mismas del proyecto anterior |

Probado (Ubuntu 24.04, `HOME` temporal, scripts del YAML): clave que no se pisa, copia, restaurar y `diff` igual, carpeta existente y clave mala rechazadas, corte con `KILL` (137, queda `.parcial-`), `restaurar.sh` la rechaza, los frenos y `rm -r -i` sobre la práctica. No probado: disco USB real, desconexión a mitad de copia, unidades activadas, macOS, Windows, restic, nube.

## laboratorio-en-una-pc-vieja
| id | Qué se leyó |
|---|---|
| ubuntu-inst | Ubuntu Server, *Basic installation*: elegir disco, aviso de pérdida de datos y confirmación |
| libvirt | Ubuntu Server, *libvirt*: paquetes, `kvm-ok`, grupo |
| virt-install | virt-install(1) en man.archlinux.org y man local: `--cloud-init user-data=,meta-data=`, `--import` |
| sshd-config | sshd_config(5), man.openbsd.org: vale el primer valor; `KbdInteractiveAuthentication` por defecto `yes` |
| docker-fw | Docker, *Packet filtering and firewalls*: los puertos publicados esquivan `ufw` |
| prom-alertas | Prometheus, *Alerting rules*: sin Alertmanager no hay notificación |
| dnsmasq | dnsmasq(8): `--host-record`, `--local`, `--bind-interfaces`, `--no-resolv`, `--test` |

Versiones comprobadas el 2026-12-25 (releases de GitHub y etiqueta en Docker Hub): prom/prometheus v3.17.0, grafana/grafana 13.4.1. Imagen: `noble/current` en cloud-images.ubuntu.com (listada, no descargada).

Probado: `bash -n`, `docker compose config`, YAML, `dnsmasq --test`, `costo.py`, `crear-vm.sh`, `respaldar-vm.sh` y `probar-restauracion.sh` con `virsh` y `virt-install` falsos y `qemu-img` real; `virt-install --print-xml` contra `test:///default`; `gpgv` + `sha256sum` con firma propia. No probado: instalación, SSH, `ufw`, libvirt, VM, Docker en marcha, Prometheus, Grafana, DNS en marcha, medidor.
