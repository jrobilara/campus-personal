# Verificación F4: De 12 a 5 volts sin calentar

- **Proyecto:** `src/content/proyectos/de-12-a-5-sin-calentar.yaml`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Armado desde carpeta vacía con el código sacado del YAML leído (`explorar.py` y `prueba.py` corren, «bien», 2 s). Seis roturas en `control.py`. Modelo del YAML reusado con fallas añadidas (lazo abierto, sin carga, realimentación cortada o pegada, corto). Hojas de datos bajadas y leídas con `pdftotext`: TC4426, IRF9Z24, 1N5822, LM7805; índice y §2 de SLVA057; quickref RP2 por WebFetch. No se armó hardware; la hoja de la Pico y del RP2040 no se abrió.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | TC4426 invierte; patas 2, 3, 4, 6, 7; 1 µF en VDD | tc4426 | tabla 3-1, §3.4 | ✅ | pasaje leído. VIH 2,4 V: los 3,3 V alcanzan |
| 2 | Entrada del TC4426 máx. VDD + 0,3 V | tc4426 | máximos absolutos | ❌ | pasaje leído; H6 |
| 3 | IRF9Z24: canal P, G-D-S, −60 V, ±20 V, 0,28 Ω | irf9z24 | pág. 1 | ✅ | pasaje leído; patillaje de la figura TO-220AB |
| 4 | 1N5822: 40 V, 3 A | 1n5822 | tabla de máximos | ✅ | pasaje leído |
| 5 | LM7805 con 0,33 µF y 0,1 µF | lm7805 | condiciones de ensayo | ⚠️ | la hoja usa 0,22 µF; H8 |
| 6 | §2.1 a 2.3: continua, discontinua, crítica | slva057 | índice y §2 | ✅ | fragmento buscado |
| 7 | PWM, `duty_u16`, ADC 0 a 3,3 V, `ticks_diff` | mpy | quickref RP2 | ✅ | cita literal vía WebFetch |
| 8 | ΔI 0,63 A; límite 0,31 A; pico 0,82 A; ESR 50 mV | cálculo | — | ✅ | recalculado; el modelo da 47 mV |
| 9 | 47 Ω en discontinua y por encima de 12·D; 22 Ω discontinua | modelo | — | ✅ | ejecutado |
| 10 | Divisor 10/43: 2,8 V con 12 V | cálculo | — | ✅ | 2,79 V; el ADC no corre peligro desde s-realimentar |
| 11 | Lineal: 3,5 W y ~40 % | cálculo | — | ✅ | 3,5 W; 41 % |
| 12 | `prueba.py` falla si se invierte el signo | ejecución | — | ✅ | también falla sin las dos protecciones, sin enclavar o con `ki=200`; sin `d_max` pasa (H9) |
| 13 | Rendimiento 80 a 90 % | cálculo de oficio | — | ⚠️ | plausible, no medido |

## Hallazgos abiertos

**H1 (grave): 12 V sobre resistencias que no los aguantan, incluso en el primer encendido.** `s-etapa`, materiales, `s-terminar`. A 12 V: 10 Ω disipa 14,4 W (es de 5 W), 22 Ω 6,5 W (de 3 W), 47 Ω 3,1 W (de 2 W). Pasa con la llave en corto y también con drenador y fuente cruzados (el diodo interno conduce y la salida queda en unos 11 V), y el texto manda el primer encendido con 10 Ω sin decir qué hacer si la salida no da 0.
- Materiales, resistencias de carga: «Resistencias de carga: 10 Ω 25 W, 22 Ω 10 W y 47 Ω 5 W (aguantan los 12 V si la llave falla)». Sumar «1 kΩ de 1/4 W para el primer encendido».
- `s-etapa`, último párrafo: «Primer encendido con **1 kΩ** como carga (a 12 V son 0,14 W). Ponete anteojos, enchufá y medí la salida: tiene que dar 0 V. Si da cualquier otra cosa, **desenchufá** y revisá el patillaje del MOSFET. Recién con 0 V, desenchufá y poné la carga de 10 Ω.»

**H2 (medio): falta la resistencia compuerta-fuente.** `s-etapa`. Si el TC4426 no está puesto o el cable de la pata 7 se suelta, la compuerta queda al aire y el MOSFET puede conducir. El tema `transistores-como-llave` la pide («Resistencia compuerta-fuente (por ejemplo 100 kΩ)»). Agregar a materiales «100 kΩ» y al paso: «100 kΩ entre compuerta y fuente: si el driver falta o se suelta un cable, la llave queda abierta.»

**H3 (medio): la salida no tiene límite de corriente y nadie lo dice.** En el modelo, con la salida en corto (0,05 Ω) la corriente de la bobina llega a 23 A de pico y la protección no salta (lee 1,16 V); el IRF9Z24 es de 11 A y la bobina de 1,5 A. Solo quedan el fusible y el límite de la fuente. Sumar a `seguridad`: «Nunca cortocircuites la salida: este circuito no limita la corriente. La bobina se satura y el MOSFET se puede quemar antes de que salte el fusible.»

**H4 (medio): el resumen promete lo que el último paso prohíbe.** `resumen` dice «para tus placas»; `s-terminar` y `seguridad` dicen que no se enchufe nada que duela romper. Además necesita una Pico alimentada por USB, o sea otra fuente de 5 V. Texto: «Una fuente reductora de 12 a 5 V armada por vos, probada con resistencias y comparada contra un regulador lineal, y la respuesta a por qué todos los cargadores son conmutados.»

**H5 (medio): el orden de encendido no está y la fuente queda muerta.** `s-realimentar`, `s-terminar`. Con `main.py` corriendo, si se desenchufan los 12 V (o la Pico arranca antes), en ~0,1 s se enclava «no hay realimentación»; al volver los 12 V la salida sigue en 0 hasta reiniciar la Pico. «Probá los arranques y cortes» choca con esto. Agregar a `s-realimentar`: «Orden: primero los 12 V, después el USB (o Ctrl+D en Thonny). Si cortás los 12 V aparece «no hay realimentación» y queda apagado hasta reiniciar la Pico: es a propósito. Si aparece con los 12 V puestos, desenchufá y revisá el divisor.»

**H6 (medio): la Pico maneja el TC4426 sin alimentación.** `s-abierto`, `s-realimentar`. Con los 12 V desenchufados y el PWM activo, la entrada supera VDD + 0,3 V, el máximo absoluto. Agregar 1 kΩ en serie entre GP15 y la pata 2 (con los 10 kΩ quedan 3,0 V, sobre los 2,4 V de VIH). En `s-abierto`: «Unir GP15 con la pata 2 del TC4426 a través de 1 kΩ … Antes de desenchufar los 12 V, escribí `d(0)`.» Sumar 1 kΩ a materiales.

**H7 (medio): `s-terminar` exige soldar y no hay soldador ni cuidado.** Materiales: «Soldador, estaño y soporte (para el último paso)». `seguridad`: «Al soldar: ventilá, usá anteojos, apoyá el soldador en su soporte y soldá siempre con la fuente desenchufada.» (la placa iCEBreaker del Pong ya trae esa línea).

**H8 (menor): 0,33 µF no sale de la fuente citada.** `s-lineal`. La hoja de TI usa 0,22 µF a la entrada: poner 0,22 µF (también en materiales).

**H9 (menor): `d_max` no lo prueba nada.** `s-pruebas`: sacar el tope en `control.py` deja la prueba en «bien». Agregar antes de `print("bien")`: `r = control.Regulador()`, `for _ in range(3000): r.paso(2, 0.001)`, `assert r.d == 0.65`.

**H10 (menor): una realimentación mal pero no en cero no se detecta.** Con la lectura pegada en 3 V el modelo llega a 7,5 V (10 Ω) y 8,7 V (47 Ω) sin falla; con el cable de GP26 suelto pasa algo parecido. Agregar a `s-control`: «Esto no detecta todo: si GP26 lee un valor falso mayor que 1 V, sube hasta el tope.»

**H11 (menor): faltan «desenchufá antes de cablear».** `s-abierto` y `s-realimentar` empiezan con «Unir» y «Divisor» sin decirlo (está solo en `seguridad`). Anteponer «Con la fuente desenchufada:».

**Estado del tema: OBSERVADO** (11 abiertos).

## Respuesta del autor

Aplicados los 11. Desde carpeta vacía: `explorar.py` y `prueba.py` corren; fallan con el signo invertido y sin `d_max`. Sin hardware.

- **H1:** 10 Ω 25 W, 22 Ω 10 W, 47 Ω 5 W; primer encendido con 1 kΩ y fuente limitada; qué hacer si no da 0 V. **H2:** 100 kΩ compuerta-fuente. **H5, H6:** 1 kΩ en serie con GP15 y secuencia escrita de encendido y apagado.
- **H3, H4, H7, H8, H9, H10, H11:** como se propuso. La soldadura queda, con material, tiempo y cuidados.
- Agregado: comprobar el 1N5822 antes de alimentar.

## Cierre de ronda 2 (2026-12-25, `c314955`)

Leído el YAML completo, no la respuesta. `explorar.py` y `prueba.py` sacados de carpeta vacía corren («bien»); sin `d_max` la prueba falla. Pasa `esquemaProyecto`. Sin hardware.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO | Con 12 V: 10 Ω 14,4 W de 25, 22 Ω 6,5 de 10, 47 Ω 3,1 de 5; primer encendido con 1 kΩ (0,14 W) y qué hacer si no da 0 V. Con 1,2 A: bobina (1,5 A), diodo y MOSFET (0,4 W) dentro; el fusible de 1 A termina saltando. La nota pide disipador para las de aluminio |
| H2 | CERRADO | 100 kΩ en `s-etapa`, materiales y `s-terminar`; consume 0,12 mA, no afecta la conmutación |
| H3 | CERRADO | primera línea de `seguridad` |
| H4 | CERRADO | `resumen` y `s-terminar` dicen que es un banco de ensayo |
| H5 | CERRADO | Orden seguido paso a paso: 12 V → USB arranca en 0; USB antes enclava y queda en 0; sacar el USB deja la entrada en bajo por los 10 kΩ; cortar 12 V enclava. Todos los casos dejan la llave abierta o regulando |
| H6 | CERRADO | 1 kΩ: con la Pico activa y sin 12 V, unos 2,7 mA; con 12 V quedan 3,0 V (VIH 2,4 V). Retardo de decenas de ns contra 9 µs de pulso (cálculo de oficio) |
| H7 | CERRADO | soldador, prerrequisito, tiempo y cuidados |
| H8 | CERRADO | 0,22 µF |
| H9 | CERRADO | ejecutado |
| H10 | CERRADO | frase en `s-control` |
| H11 | ABIERTO (menor) | `s-abierto` y el armado del divisor ya lo dicen, pero después de medir el punto medio (con todo encendido) no manda apagar antes de unirlo a GP26 |

Con 1 kΩ no se usa PWM (la llave queda abierta), así que no hay discontinua ni salida alta que medir; «sin carga sube casi a 12 V» está avisado y el divisor da 2,8 V como máximo.

**H11, texto actual** (`s-realimentar`): «(con 12 V serían 2,8 V, todavía seguro). Copiá a la Pico `control.py` y `main.py`.»
**Texto nuevo** (el paso queda en 1.175 caracteres): «(con 12 V serían 2,8 V, todavía seguro). Apagá todo y recién ahí uní el punto medio a GP26. Copiá a la Pico `control.py` y `main.py`.»

**Estado del tema: OBSERVADO** (1 abierto).

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
