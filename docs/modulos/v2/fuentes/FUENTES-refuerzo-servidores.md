# FUENTES — Refuerzo · servidores
- Escritor: v2 refuerzo (letra c) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## linux-procesos-systemd-logs

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | SIGTERM, SIGKILL, SIGSTOP, SIGHUP; KILL y STOP no se atrapan | Profundizar, e-senales-efecto | signal-man | tabla Standard signals | Leí la man page local |
| 2 | systemd usa SIGHUP para pedir recarga (notify-reload) | e-senales-efecto | signal-man / systemd.service | Type=notify-reload | Leí la man page local de systemd.service (no está en la lista de fuentes como cita del emparejar) |
| 3 | MemoryMax invoca al OOM killer dentro de la unidad; CPUQuota relativo a una CPU | Profundizar, q-memorymax-superado | systemd-resource | MemoryMax=, CPUQuota= | Leí la man page local |
| 4 | memory.max es límite duro con OOM; cpu.max limita ancho de banda | Profundizar | cgroup-v2 | Memory / CPU Interface Files | Extracto textual por WebFetch |
| 5 | journalctl -k: solo kernel, implica -b | Profundizar, e-orden-diagnostico-caido | journalctl-man | -k, --dmesg | Leí la man page local |
| 6 | 128+N en bash; 127 y 126 | q-estado-137 | bash-man | EXIT STATUS | Leí la man page local |
| 7 | KillSignal por defecto SIGTERM | q-senal-al-detener | systemd-kill | KillSignal= | Leí |
| 8 | El zombi ocupa una fila de la tabla | q-zombi-que-ocupa | wait-man | NOTES | Leí |
| 9 | StartLimitIntervalSec=0 desactiva el límite | q-intervalo-cero | systemd-unit | StartLimitIntervalSec= | Leí la man page local |

### Fuentes agregadas
- El plan proponía TLPI cap. 20 a 22: no lo abrí, usé las man pages.
- Comandos: `journalctl -k` y `systemctl show -p MemoryMax -p CPUQuotaPerSecUSec` corridos en esta PC (sin la unidad inventada). El fragmento con MemoryMax y CPUQuota no se aplicó.
