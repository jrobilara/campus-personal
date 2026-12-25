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
