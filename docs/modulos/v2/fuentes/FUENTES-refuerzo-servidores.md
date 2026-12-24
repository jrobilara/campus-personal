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

## monitoreo-y-alertas

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | USE: utilización, saturación, errores (recursos); RED: tasa, errores, duración (servicios) | Profundizar, q-metodo-red | grafana-metodos | USE / RED method | Extracto textual por WebFetch |
| 2 | Burn rate; velocidad 1 = 30 días; 10 = 3 días | Profundizar, e-agotamiento-presupuesto, q-velocidad-uno | sre-workbook-slo | Table 5-4 | Extracto textual; cuenta con la definición |
| 3 | Umbrales 14,4 / 6 / 1 para 2 %, 5 %, 10 % | Profundizar | sre-workbook-slo | Table 5-6 | Extracto; cuentas 14,4/720, 6·6/720, 72/720 |
| 4 | Umbral simple tiene baja precisión | Profundizar | sre-workbook-slo | primer enfoque | Extracto textual |
| 5 | Cuatro señales | e-senal-metrica | sre-monitoring | The Four Golden Signals | Ya verificado en v1; las métricas son ejemplos propios |
| 6 | Promedio 1.090 ms | q-promedio-con-un-lento | sre-monitoring | Worrying About Your Tail | Cuenta propia |
| 7 | wa, us, sy, id | q-vmstat-espera-es | vmstat-man | campos de CPU | Man page local (ya en v1 para wa) |
| 8 | Evitar avisos sin acción | q-alerta-sin-accion | prom-practices | What to alert on | Ya verificado en v1 |

### Fuentes agregadas
- El plan proponía Gregg, *Systems Performance*: no lo abrí; usé la doc de Grafana para USE/RED.
