# Verificación F4: proyecto «Tu propia radio, escrita en Python»

- **Proyecto:** `radio-por-software` (commit 3519e37)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Armado desde carpeta vacía con el código del YAML (Python 3.12.3): `sintetizar.py`, `radio.py` con archivo y con tubería, `medir.py`, `prueba.py`; 14 roturas a propósito; respuesta de los filtros calculada. No hay grabación que bajar: la señal es simulada o la graba la persona. Sin receptor ni antena.

## Lo comprobado
| # | Afirmación | Cómo | Resultado | Nota |
|---|---|---|---|---|
| 1 | Se arma en orden; `prueba.py` da 0,604 contra 0,603 de teoría, vecina 5·10⁻⁶, «bien» | ejecutado | ✅ | |
| 2 | Cambiar `return a, b` por `return i, q` hace fallar | ejecutado | ✅ | también fallan sin de-énfasis, con 50 µs, sin memoria de fase y con canal de 400 kHz |
| 3 | Demodulación: fase de z[n]·conj(z[n−1]) | pasaje leído (PySDR, RDS) y cálculo | ✅ | signo y escala correctos; ver R6 |
| 4 | Filtro de audio: −35 dB en 19 kHz; con corte 23 kHz pasa el piloto | cálculo | ✅ | |
| 5 | λ a 98 MHz 3,06 m; 73 cm por brazo; 10 s = 19 MB; 1 min = 115 MB | cálculo | ✅ | |
| 6 | 73 + j42 Ω (Ellingson vol. 2) | pasaje leído | ⚠️ | está en §7.5: R3 |
| 7 | Sinc con ventana (Smith cap. 16) | pasaje leído | ✅ | |
| 8 | `rtl_sdr -f -s -g -n -` | uso leído en `rtl_sdr.c` | ✅ | 960.000 muestras/s en el rango del chip (oficio) |
| 9 | Bloqueo de `dvb_usb_rtl28xxu`, `rtl_test`, V4 | pasaje leído (guía) | ✅ | |
| 10 | Receptor USD 35 a 50 | leído en la tienda de rtl-sdr.com: 34,95 a 49,95 | ✅ | |
| 11 | 47 CFR 73.317(e): 75 µs | pasaje leído | ✅ | es de EE. UU.: R2 |
| 12 | Seguridad: solo recibe, USB, antena y tormenta | lectura | ✅ | no contradice al tema de antenas |

## Hallazgos abiertos

**R1 (medio): «está listo» exige una antena marcada como opcional.** Materiales: «La antena que venga con el receptor, para comparar», `opcional: true`; el `listoCuando` y `s-medir` la necesitan, y el receptor solo (el precio bajo) viene sin antena. Texto: quitar `opcional` y poner «Antena de fábrica para comparar (el kit con antena) o, si compraste el receptor solo, un alambre de 20 cm como referencia», y en `listoCuando`: «…frente a la antena de referencia».

**R2 (medio): no dice qué de-énfasis usar en Argentina.** `s-enfasis`: «Si querés saber cuál usa tu país, buscá la norma local: acá no la comprobé». El valor por defecto (75) es el que corresponde según lo que encontré, pero **la norma argentina (Res. 142-SC/96) no la pude abrir**; UIT-R BS.450-3 (leída) solo nombra Europa 50 y EE. UU. 75. Wikipedia «FM broadcasting» (leída) dice que en América se usan 75 µs. Texto: «Europa usa 50 µs y EE. UU. 75 µs; en América, incluida Argentina, se usan 75 µs (dato de enciclopedia: la norma argentina no la comprobé). Por eso el programa trae 75.»

**R3 (medio): sección equivocada en la cita del dipolo.** Fuente `ellingson`, «(73 + j42 Ω) y §9.7»: el valor está en el vol. 2 **§7.5 «Why 50 Ohms?»**; §9.7 trata el campo radiado. El recorte de «alrededor de un 5 %» no está ahí. Texto: `ubicacion: "§7.5 (impedancia del dipolo de media onda)"` y en `s-dipolo` «…se corta algo más corto, alrededor de un 5 % (criterio de oficio)».

**R4 (medio): la prueba no nota que falte el filtro de audio.** Cambiando en `procesar` `self.audio(...)` por `self.fm(...)[::5]`, `prueba.py` pasa. Corrección (probada: pasa con el código bueno y falla sin filtro): en `sintetizar.py` sumar el piloto a la desviación de `fase1`, `+ 7_500 * math.sin(2 * math.pi * 19_000 * n / fs)`, y en `prueba.py` agregar `assert amplitud(x, 19_000) < 0.001`.

**R5 (menor): no llega a tiempo real en una notebook común.** Medido (Ryzen 5 3450U): 1,07 s por segundo de audio con 48 y 96 coeficientes; 0,83 s con 32 y 64. El texto avisa que «va justo». Agregar en `s-vivo`: «En un Ryzen 5 3450U no llegó con 48 y 96 (1,1 s por segundo) y sí con 32 y 64 (0,8 s).»

**R6 (menor): PySDR (RDS) no respalda el pico del centro.** `s-bajar` cita esa página para sintonizar 240 kHz abajo por el pico propio del aparato; allí se ve un corrimiento de 57 kHz por otro motivo. Citar el capítulo de PySDR donde se explica el pico de continua (no lo abrí) o rotularlo de oficio.

**R7 (menor): faltan los comandos para grabar las dos antenas.** En `s-medir`: «`rtl_sdr -f <tu frecuencia − 240000> -s 960000 -g 30 -n 1920000 fabrica.bin`, y lo mismo con `dipolo.bin`.»

**Sin comprobar:** receptor real, controladores, Gqrx, `aplay`, recepción, comportamiento de la antena, la norma argentina.

Estado del tema: OBSERVADO · 7 abiertos

## Respuesta del autor

Aplicados los 7. Corrido desde carpeta vacía; `prueba.py` falla ahora sin filtro de audio (o con corte en 23 kHz), sin corrimiento, con canal de 400 kHz, sin de-énfasis, con 50 µs y sin memoria de fase.

- **R1, R3, R4, R5, R7:** como se propuso.
- **R2:** la norma argentina tampoco la pude abrir. El texto lo dice, atribuye los 75 µs a Wikipedia (abierta; figura solo como «para ver más») y explica cómo elegir de oído.
- **R6:** abierto el capítulo de muestreo de PySDR, «DC Spike and Offset Tuning»: respalda el pico y sintonizar corrido.
- Seguridad: solo FM pública y art. 153 del Código Penal (abierto en InfoLeg).

## Cierre de ronda 2 (2026-12-25, `git show d3b6d54`)

Armado de nuevo desde carpeta vacía: `prueba.py` da «bien», `radio.py` y `medir.py` corren. Esquema: pasa.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| R1 | CERRADO | antena de referencia sin `opcional`, igual en materiales, `s-medir` y `listoCuando` |
| R2 | CERRADO | 75 µs atribuido a Wikipedia y dicho que la norma no se comprobó |
| R3 | CERRADO | §7.5 y «criterio de oficio» |
| R4 | CERRADO | la prueba falla sin filtro de audio y con corte en 23 kHz; también sin corrimiento, con canal de 400 kHz, sin de-énfasis, con 50 µs y sin memoria de fase |
| R5, R7 | CERRADOS | texto y comandos en el YAML |
| R6 | CERRADO | PySDR, muestreo, «DC Spike and Offset Tuning»: pasaje leído |
| Nuevo: art. 153 del Código Penal | ✅ | captar comunicaciones privadas: leído en argentina.gob.ar (ley 26.388). El enlace citado de InfoLeg me respondió 403 y no lo comprobé |

**N1 (menor): la advertencia contradice a «Cómo seguir».** `seguridad` dice «solo emisoras públicas de FM» y `seguir` propone recibir en 1090 MHz. Texto actual: «Escuchá solo emisoras públicas de FM. Captar sin derecho comunicaciones privadas es delito (Código Penal, art. 153), aunque la señal llegue a tu antena». Texto nuevo: «Escuchá solo emisiones abiertas, como la FM o los avisos de posición de los aviones. Captar sin derecho comunicaciones privadas es delito (Código Penal, art. 153), aunque llegue a tu antena». (Que recibir esos avisos no choque con el art. 153 es lectura mía, no asesoramiento legal.)

Estado del tema: OBSERVADO · 1 abierto

## Cierre final (2026-12-25, director)
N1: se resolvió al revés de lo propuesto. La advertencia queda estricta (solo emisoras públicas de FM) y la sugerencia de 1090 MHz se cambió por la FM en estéreo, porque nadie comprobó la parte legal.

Estado del tema: APROBADO · 0 abiertos
