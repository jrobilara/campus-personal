# Verificación: La notebook se apaga sola cuando hace calor

- **Problema:** `notebook-que-se-apaga`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl y leí el texto de las cinco fuentes (kernel thermal §5, hwmon, Apple 101576, ASUS FAQ 1015064, Microsoft). Busqué "thermal paste", "grease" y "compound" en ASUS: cero apariciones. No hay cuentas.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Linux apaga o reinicia al cruzar la temperatura crítica | kernel thermal | §5 | pasaje leído en el original | "hardware protection power-off (shutdown) or reboot" |
| 2 | Temperaturas en /sys/class/hwmon en milésimas de grado | kernel hwmon | Temperatures | pasaje leído en el original | La unidad la vi en la nota final de la sección ("instead of millidegree Celsius") |
| 3 | Superficie blanda y ambiente caluroso | Apple | vents | pasaje leído en el original | "its fans might run more"; "turn on sooner and run faster". Es sobre equipos Apple |
| 4 | Batería hinchada: dejar de usar, no apretar ni pinchar | Microsoft | swelling | pasaje leído en el original | "stop using the device immediately… avoid applying pressure or puncturing" |
| 5 | Aire en lata a distancia, sin invertir, sin compresor, apagada y desenchufada | ASUS | cleaning | pasaje leído en el original | "avoid inverting the can"; compresor daña las paletas |
| 6 | Superficie dura, rejillas libres | ASUS | surface | pasaje leído en el original |  |
| 7 | Servicio: ventilador y limpieza | ASUS | service | pasaje leído en el original | "contact the ASUS customer service center" |
| 8 | Pasta térmica | ASUS (citada) | — | no verificado | La fuente no la menciona (H1) |
| 9 | Registro del arranque anterior | kernel hwmon (citada) | — | no verificado | hwmon no trata registros (H5) |

## Hallazgos abiertos

**H1 (medio): la pasta térmica no tiene fuente.** Salida 5, `detalle`, con `fuente: asus-limpieza`. ASUS habla de limpieza, diagnóstico y reemplazo del ventilador, nunca de pasta térmica. Corrección: `detalle: Revisión del ventilador y limpieza interna. Podés preguntar si conviene renovar la pasta térmica (eso no sale de la fuente citada).`

**H2 (medio): "sin darla vuelta" se entiende como la notebook.** Salida 3, `detalle`. La fuente dice "avoid inverting the can": lo que no se invierte es la lata, que boca abajo escupe líquido helado sobre el equipo y la piel. Corrección: "con aire comprimido en lata, a cierta distancia y sin poner la lata boca abajo".

**H3 (medio): el respaldo llega tarde.** La copia de seguridad solo aparece en la salida 5. Los apagones son de golpe, ya van tres, se necesita la máquina mañana y la salida 1 pide esperar a que vuelva a pasar: se puede perder trabajo sin guardar o el disco antes de llegar al técnico. Corrección, primer renglón de `seguridad`: "Antes que nada, mientras anda, copiá lo que no puedas perder a otro lado y guardá seguido."

**H4 (medio): batería hinchada: falta desenchufar y no cargarla.** `seguridad[0]`. "Dejá de usarla" no dice qué hacer con el cargador, y una batería dañada enchufada sigue cargando (de oficio). Corrección: "…apagala, desenchufá el cargador y no la vuelvas a cargar; dejala sobre una superficie dura, lejos de la cama y de cosas que ardan, y llevala al servicio técnico. Si sale humo, alejate y llamá a los bomberos (100)." El 100 es de oficio.

**H5 (menor): el registro del arranque anterior queda sin cómo y con fuente que no lo cubre.** Salida 1. El caso no dice que la notebook use Linux y `kernel-hwmon` solo cubre sensores. Corrección: "…y, si usás Linux, mirás el registro del arranque anterior (`journalctl -b -1`, si el sistema lo guarda)."

**H6 (menor): la dirección de Microsoft redirige.** La URL citada lleva hoy a `https://support.microsoft.com/en-us/windows/experience/power-battery/caring-for-your-battery-in-windows`. Corrección: usar esa.

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `4a32ae7` (HEAD `aa060c5`). Releí el problema entero. Abrí con curl journalctl(1) (opción -b), la página de emergencias y la dirección nueva de Microsoft. 100 (bomberos) y 911 (central nacional) figuran sin restricción de zona. Topes del contrato contados con un script.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 pasta térmica | resuelto | Dice que no sale de la fuente y queda como pregunta. |
| H2 "sin darla vuelta" | resuelto | "sin poner la lata boca abajo". |
| H3 respaldo tardío | resuelto | Es el primer renglón de `seguridad`. Ver H7. |
| H4 batería y cargador | resuelto | Apagar, desenchufar, no cargar, superficie dura; 100 o 911 con humo o fuego. |
| H5 registro anterior | resuelto | `journalctl -b -1`, condicionado a Linux, con dato y fuente propios; el manual lo respalda. |
| H6 URL de Microsoft | resuelto | Actualizada; el pasaje sigue ahí. |

### Hallazgos nuevos, abiertos

**H7 (medio): "antes que nada, copiá" choca con la batería hinchada.** `seguridad[0]` manda copiar antes que nada, mientras anda; `datos[3]` y la fuente de Microsoft dicen dejar de usarla enseguida ("stop using the device immediately"). Quien tenga la batería hinchada puede seguir usándola para copiar. Corrección: "Si la batería no está hinchada ni huele a quemado, antes que nada copiá lo que no puedas perder a otro lado y guardá seguido."

## Tercera vuelta

**Fecha:** 2026-12-27, sobre el commit `0911cf7`. Leí su diff contra el resto del problema; no reabrí fuentes (uso los pasajes leídos antes).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H7 copiar contra batería hinchada | resuelto | La copia queda condicionada a que no esté hinchada ni huela a quemado; ya no choca con dejar de usarla. |

Estado: APROBADO · 0 abiertos
