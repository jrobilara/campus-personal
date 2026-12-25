# Verificación F4: Soporte remoto y seguro

- **Tema:** `soporte/soporte-remoto-seguro` (commit e2cf8f0)
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor (Sonnet)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** NIST 800-63B-4, 800-46r2 y el paper de arXiv: PDF pasado a texto y leído en el pasaje. Páginas de Microsoft: texto completo vía WebFetch. Manuales de OpenBSD y Saltzer: citas literales cortas vía WebFetch. Comandos de `ssh-keygen` (con `-N`/`-P`) y `ssh -G` corridos en una carpeta temporal. Esta máquina no tiene `sshd`: la configuración del servidor no se probó.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | El titular responde por no divulgar sus secretos | nist-800-63b | §1 | ✅ leído | |
| 2 | Un código copiado a mano no resiste el engaño | nist-800-63b | §3.2.5 | ✅ leído | |
| 3 | Métodos de recuperación, notificación, otros métodos con análisis de riesgo | nist-800-63b | §4.2, §4.2.1 | ✅ leído | |
| 4 | VPN como túnel | nist-800-46 | §2.2.1 | ✅ leído | |
| 5 | RDP/VNC solo para casos excepcionales | nist-800-46 | §2.2.3 | ✅ leído | |
| 6 | Reautenticar, p. ej. a los 30 min | nist-800-46 | §3.3.1 | ✅ leído | |
| 7 | RDP abre puerto; redes de confianza; NLA | ms-rdp | intro, NLA | ✅ leído | la página figura actualizada 2026-02-16 (H5) |
| 8 | Redirigir 3389 expone; preferir VPN | ms-rdp-afuera | advertencia | ✅ leído | |
| 9 | Código temporal, ver y control aparte, sin registros en las PC, no contacta sin pedido | ms-quick-assist | Working, Data and privacy, Report Abuse | ✅ leído | |
| 10 | El código "solo sirve si fue ella quien pidió ayuda" | ms-quick-assist | Report Abuse | ❌ | H1 |
| 11 | `authorized_keys`, huella | openssh-ssh | Authentication, Verifying | ✅ cita leída | |
| 12 | Frase perdida no se recupera | openssh-keygen | Description | ✅ cita leída | |
| 13 | `PasswordAuthentication`, defecto `yes` | openssh-sshd | opción | ✅ cita leída | |
| 14 | `KbdInteractiveAuthentication`, defecto `yes` | openssh-sshd | opción | ✅ cita leída | |
| 15 | `PermitRootLogin`, defecto `prohibit-password` | openssh-sshd | opción | ✅ cita leída | |
| 16 | `AllowUsers`, sin él entran todas | openssh-sshd | opción | ✅ cita leída | |
| 17 | `ClientAliveInterval`, defecto 0 | openssh-sshd | opción | ✅ cita leída | |
| 18 | Orden para no quedarse afuera | ninguna | Formal | ⚠️ incompleto | H2 |
| 19 | Mínimo privilegio | saltzer-schroeder | §I.A.3 | ✅ cita leída | no habla de cuentas compartidas (H3) |
| 20 | 60 llamadas, 81 % con dos comerciales, US$ 290,9, patrón, Visor y netstat | miramirkhani-2017 | §I, §II, resultados | ✅ leído | 81 % y 290,9 están en la introducción y en resultados; §II es el patrón |

**Otros puntos.** Nada sirve para entrar a un equipo ajeno; RDP nunca se presenta expuesto a internet; no se afirma nada de la ley 25.326. `ordenar`: los cuatro intercambios vecinos quedan inválidos. Ejercicio de VPP: 16,1 % (y 49,0 % con 99 %), coincide. Trivia: ninguna segunda respuesta defendible. `SimBayes` y `incidente-itil` permiten contestar las consignas. Prácticas: `ssh-keygen` deja 600/644 y los comandos andan; `ssh -G` muestra `stricthostkeychecking ask` y `forwardagent no`; `ss -tln` solo lee. No abren accesos. YAML sin campos cortados.

**Fuera del tema.** El prerrequisito `redes-seguridad/amenazas-y-riesgo` no está en esta rama (sí en `contenido/redes`): hasta unirlas, el build estricto da error I4.

## Hallazgos abiertos

**H1 (grave): el código sí funciona aunque llame un estafador.** Decir que "solo sirve" si la persona pidió ayuda hace creer que el de un extraño no anda. La fuente dice que no hay que permitir la conexión si no la iniciaste.
- Actual: "Ese código va de la mesa a la persona, nunca al revés, y solo sirve si fue ella quien pidió ayuda<Cita f="ms-quick-assist" loc="Report Abuse" />."
- Nuevo: "Ese código va de la mesa a la persona, nunca al revés. Ojo: funciona igual si lo manda un estafador, así que solo se ingresa si fuiste vos quien pidió ayuda<Cita f="ms-quick-assist" loc="Report Abuse" />."

**H2 (medio): la advertencia no alcanza para no quedarse afuera.** Probar la clave "antes" no protege de `AllowUsers` sin tu cuenta, ni de `PermitRootLogin no` si entrás como `root`; falta validar, recargar y probar de nuevo. Además, el manual dice que vale el **primer** valor obtenido de cada opción (leído); que las distribuciones suelen incluir archivos en `sshd_config.d/` que pisan tu cambio es de oficio, no lo comprobé aquí.
- Actual: "Antes de deshabilitar contraseñas en un servidor real: entrá **con la clave desde una segunda terminal** y dejá abierta la primera, o te podés quedar afuera."
- Nuevo: "Orden para no quedarte afuera: 1) copiá la clave pública y entrá **con ella desde una segunda terminal**; 2) dejá abierta la primera; 3) cambiá las opciones, con tu propia cuenta (que no sea `root`) en `AllowUsers` si lo usás; 4) validá con `sudo sshd -t`, mirá con `sudo sshd -T` qué quedó vigente (de cada opción vale el primer valor que se lee) y recargá el servicio; 5) probá una conexión **nueva** antes de cerrar la que tenías."

**H3 (medio): Saltzer y Schroeder no respaldan la trivia `q-admin-compartido`.** El principio de mínimo privilegio no trata cuentas compartidas ni saber quién hizo cada cosa. No encontré fuente leída para reemplazarlo; se cambia la pregunta por una que la fuente sí cubre.
- Actual: pregunta "¿Qué se pierde si toda la mesa usa la misma cuenta de administrador?"
- Nuevo (mismo id):
  - pregunta: "Para instalar un programa hace falta ser administrador. Según el mínimo privilegio, ¿cómo trabaja quien atiende?"
  - opciones: "Con cuenta común, y eleva solo para esa acción" (correcta); "Siempre como administrador, para no perder tiempo"; "Como administrador durante todo su turno"; "Dándole administrador a la persona que pidió ayuda"
  - explicacion: "Cada persona y programa opera con lo justo para la tarea, y el permiso extra dura lo que dura la tarea."
- En `tema.mdx`, la cita queda igual: el paréntesis sobre el "admin" compartido es consejo propio y conviene que se lea así: "En la práctica, y esto ya es consejo nuestro: ..." en lugar de "En la práctica: ...".

**H4 (medio): la fuente del caso `c-codigo-ya-dictado` no respalda la lección.** El paper no trata códigos dictados, desconexión ni recuperación de cuentas.
- Actual: `fuente: miramirkhani-2017`
- Nuevo: `fuente: ms-quick-assist` (respalda cortar la sesión y reportar; la recuperación de la cuenta queda como criterio propio).

**H5 (menor): fecha de edición de `ms-rdp`.**
- Actual: `edicion: "actualizada el 18 de junio de 2025"`
- Nuevo: `edicion: "actualizada el 16 de febrero de 2026"`

**Estado del tema: OBSERVADO · 5 abiertos**

## Cierre de ronda 2 (2026-12-25, `git diff 1a7ad6e~1 1a7ad6e`)
Releídos tema, tarjetas, ejercicios, caso y trivia buscando "código" y "llam". sshd(8) (`SIGHUP`, `-t`, `-T`) y sshd_config(5) (`Include`, primer valor): citas literales vía WebFetch. No se probó en un servidor.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (1a7ad6e) | Dice que el código no prueba quién llama y que la defensa es cortar y llamar a un número conocido; lo mismo en `t-dos-sentidos`, `t-codigo-asistencia` y `e-om-reseteo`. En ningún lado un código acredita a quien llama. Que cualquiera con cuenta Microsoft puede generarlo está en "Before you begin". |
| H2 | CERRADO (1a7ad6e) | Los seis pasos están en orden y coinciden con los manuales. "Un archivo incluido antes" cubre `sshd_config.d/` sin nombrarlo (`Include` y primer valor, leídos); `sshd -T` muestra lo que quedó vigente. |
| H3 | CERRADO (1a7ad6e) | La trivia nueva tiene una sola respuesta defendible y la cubre mínimo privilegio; el consejo propio quedó rotulado. |
| H4 | CERRADO (1a7ad6e) | El caso cita `ms-quick-assist`. |
| H5 | CERRADO (1a7ad6e) | Fecha igual al `updated_at` de la página. |

Hallazgos nuevos: ninguno.

Estado del tema: APROBADO · 0 abiertos
