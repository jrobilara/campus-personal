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

## pendrive-de-rescate
| id | Qué se leyó |
|---|---|
| ubuntu-verificar | Tutorial de Ubuntu: huellas `8439 38DF … EFE2 1092`, `gpg --verify`, `sha256sum` |
| ubuntu-usb | Ubuntu Desktop 24.04, *Create a bootable USB stick*: Disks, Rufus, balenaEtcher, `dd` |
| bitlocker | Microsoft Support: cuándo pide la clave y dónde está |
| mount | mount(8) local: `ro` puede escribir en ext3/4; `ro,noload` |
| py-hashlib | `hashlib.file_digest`, desde 3.11 |
| sre-cap12, sre-postmortem | SRE, cap. 12 (qué cambió, trampas) y cap. 15 (sin culpas) |
| kcs | KCS v6 Practices Guide: Solve Loop |

`Get-FileHash` (Microsoft Learn): SHA-256 por defecto. La huella de la clave de imágenes coincide con la del llavero `ubuntu-archive-keyring` de Ubuntu 24.04.

Probado: `copiar.py` (enlaces, FIFO, sin permiso, destino existente o dentro del origen) y `grabar.sh` con `lsblk` y `dd` falsos; `gpgv` + `sha256sum` con firma propia. No probado: imagen real, pendrive real, Rufus, Discos, balenaEtcher, arranque, `mount`, Windows, macOS.

## mesa-de-ayuda-familiar
| id | Qué se leyó |
|---|---|
| kcs | KCS v6 Practices Guide: Solve Loop (la plantilla simple se toma del tema de comunicación) |
| ms-quick-assist | Quick Assist: código de tiempo limitado, permiso de ver y de controlar, sin registro en los equipos, Report Abuse |
| nist-63b | SP 800-63B-4 web (primeros 100.000 caracteres): códigos tipeados no resisten phishing; SMS y voz restringidos |
| dial | arXiv 1607.06891, resumen (§II según el tema aprobado, no releído) |

Probado: `mesa.py` con los CSV del texto, dato privado, separador `;`, fila corta, sin filas. No probado: Asistencia rápida, doble factor, los instructivos con personas.

## mesa-profesional-simulada
| id | Qué se leyó |
|---|---|
| itil-glosario | PeopleCert, *DevOps Fundamentals Syllabus*, glosario: Incident y Problem (texto extraído del PDF) |
| py-sqlite | `sqlite3`: `uri=True` con `mode=ro`/`rw`, `Connection.backup` |
| sqlite-window | SQLite, *Window Functions*: `lag` y agregados como ventana |
| kcs, sre-postmortem | las del pendrive y la mesa familiar |

Las páginas de Atlassian (problemas; impacto y urgencia) no entregaron el texto: no se citan. El plan pedía GLPI en Docker: se usó SQLite con Python (sin instalar nada y corrido entero); GLPI queda en «seguir».

Probado: los cinco programas sacados del YAML, incluidos los rechazos y la base con 30 % más de llegadas. No probado: Windows, macOS.
