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
