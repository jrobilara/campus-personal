# Verificación F4: Sensores e Internet de las cosas

- **Tema:** `electronica/sensores-e-iot`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé como texto las notas de Harvey Mudd, el preprint arXiv 2002.12646, MQTT 5.0, NISTIR 8259A y la hoja del ATmega328P; ubiqué por búsqueda los pasajes citados y leí esos fragmentos. Los datos de publicación (IEEE Access 8, 2020, pp. 67646-67673) los confirmé en Crossref; el texto publicado no lo abrí. Recalculé con Python (0,699 mA; 0,287 mA; 363 días; 31 h; 3588 Ω; 0,871 V; 0,27 mW; 40 °C). Leí `VistaCola.tsx`. No hice comparación sistemática de texto copiado.

## Afirmaciones revisadas
| # | Afirmación | Fuente y ubicación | Resultado |
|---|---|---|---|
| 1 | MCP9701A: 19,5 mV/°C, ±2 °C de 0 a 70 | hmc | ✅ |
| 2 | NTC no lineal, divisor, autocalentamiento, N parámetros = N puntos | hmc | ✅ |
| 3 | Comodines, QoS, retained, Will, 8883 | mqtt5 §4.7.1, §4.3, §3.3.1.3, §3.1.2.5, §4.2 | ✅ (la aplicación del Will, H1) |
| 4 | Alcances; Zigbee 250 kbit/s | ding tabla II | ✅ (LoRa, H2) |
| 5 | Power-down | atmega §9.5 | ✅ |
| 6 | Capacidades base | nist8259a tabla 1 | ✅ |
| 7 | Ejercicios y 5 trivias | resueltos aparte | ✅ sin opción incorrecta defendible |
| 8 | Materias 3660 y 3631 | plan y `unlam-planes.md` | ✅ |

## Hallazgos abiertos
- **H1 (grave).** El Will no sirve como está planteado para un nodo a pila que duerme (`t-will` y Formal). Si el nodo se despide con DISCONNECT normal antes de dormir, el broker borra el Will (mqtt5 §3.1.2.5) y la pila que muere dormida no avisa nunca. Si duerme sin despedirse, al pasar 1,5 veces el keep-alive el broker corta como si hubiera fallado la red (§3.1.2.10) y publica el Will en cada ciclo más largo que eso: falsas alarmas. Corregir: el tablero avisa cuando pasan N ciclos sin lectura; el Will queda para nodos siempre conectados.
- **H2 (medio).** LoRa «de bits a cientos de kbit/s» citando tablas II y IV: la II no trae LoRa y la IV da máximo 50 kbit/s. El «50 bit/s a 300 kbit/s» está en el texto de la sección II (y, a mi criterio, los 300 kbit/s no son de la modulación LoRa). Poner «hasta unos 50 kbit/s» (tabla IV).
- **H3 (medio).** `c-riego-loco` tiene `fuente: nist8259a`; en la tabla 1 no encontré la lección «un actuador tiene que fallar hacia lo seguro». Marcarlo como criterio o citar otra fuente.
- **H4 (medio).** `q-sensor-resolucion` cita hmc, y en las notas no aparecen «resolution» ni «sensitivity». Las cuatro definiciones de «Cómo se compara un sensor» van sin cita.
- **H5 (medio).** La consigna de `SimFlujo` pregunta «¿Y si la capacidad es chica?» y la capacidad no es un control (queda en 20). Cambiar la consigna (la tasa sí se puede subir).
- **H6 (medio).** Riego con bomba y tanque sin nada de seguridad eléctrica: falta decir bomba de baja tensión y que una de 220 V junto al agua es trabajo de electricista.
- **H7 (menor).** Se cita «IEEE Access 8» y el enlace es el preprint de arXiv: decirlo en la ficha de la fuente.

Estado del tema: OBSERVADO · 7 abiertos

## Cierre de ronda 2 (commit 80c8f5e)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 Will | DISCONNECT normal borra el Will (§3.1.2.5); corte a 1,5 × keep alive (§3.1.2.10). Vigilar del lado que recibe es correcto | pasaje leído en el original | cerrado lo grave; queda H8 |
| H2 LoRa | 50 kbit/s en tabla IV; 50 bit/s a 300 kbit/s en el texto del artículo, y el tema lo aclara | tabla: pasaje leído; frase del texto: fragmento buscado | cerrado |
| H3 caso de riego | Se quitó la cita al NIST y se marca como criterio | pasaje leído en el tema | cerrado |
| H4 definiciones | VIM §2.13, §4.7, §4.12 y §4.14 dicen lo que dice el tema (el PDF del BIPM está en inglés y francés) | pasaje leído en el original | cerrado |
| H5 consigna | Se contesta con los controles que hay | `VistaCola.tsx` leído; pendiente de ver en pantalla | cerrado |
| H6 bomba | Aviso de baja tensión y bomba de 12 V en el caso | criterio de oficio | cerrado |
| H7 preprint | Dicho en la ficha de la fuente | pasaje leído en el tema | cerrado |

## Hallazgo nuevo
- **H8 (medio).** «Con un nodo a pila que duerme, el Will no alcanza… lo publica en cada ciclo» y `t-will` («no para uno que duerme») son demasiado absolutos. MQTT 5, la versión que el tema cita, tiene **Will Delay Interval** (§3.1.3.2.2, pasaje leído): el broker espera ese plazo, o hasta que venza la sesión, y no publica el Will si el nodo vuelve antes. Con plazo y sesión de varios ciclos, sirve para un nodo que duerme. No lo vi en la ronda 1 y la corrección que propuse ahí lo heredó. Arreglo: aclarar «sin configurar nada más» y sumar una frase sobre Will Delay, dejando la vigilancia del receptor como lo más simple; ajustar el dorso de `t-will` igual.

Estado del tema: OBSERVADO · 1 abierto

## Cierre final (2026-12-24, director)
Aplicado H8 como lo pidió la ronda 2. Lo vuelve a mirar la validación Opus del área.

Estado del tema: APROBADO · 0 abiertos
