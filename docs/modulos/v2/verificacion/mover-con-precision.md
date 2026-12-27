# Verificación: Mover con precisión (puente H, encoder, servo y paso a paso)

- **Tema:** `electronica/mover-con-precision`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor
- **Veredicto:** APROBADO (cierre)

**Método.** Originales descargados y pasados por `pdftotext`: MIT 2.12 cap. 2 (§2.1, §2.2, §2.3, §2.5, §2.6), TI SLVSAR1E (máximos, rangos, §7.3), Parallax v3.0 (entera), pasajes de AN907 (tipos, tamaño de paso, par), ficha de Pololu y la hoja de datos de FEETECH que esa ficha enlaza (`/file/0J1435/FS90-specs.pdf`). Cuentas rehechas. `SimControl` `lazo`: leí `control/calculo.ts` y rehice 40 y 47,14; no lo corrí. `SimMuestreo`: contra CONTRATO-V2 §9.7. Nada corrido en hardware.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Par contra velocidad, back EMF, fórmula τ | mit212 §2.1 | ✅ | pasaje leído (ec. 2.1.3 a 2.1.6) |
| 2 | Reducción: par × r, velocidad / r | mit212 §2.2 | ✅ | pasaje leído (ec. 2.2.2) |
| 3 | 1,5 A; 7,5 mN·m; 1200 rad/s; 9,8 mN·m; 180 mN·m; 0,08 A | cuenta | ✅ | |
| 4 | PWM suaviza por la inductancia; 2 a 20 kHz; 15 kHz; pérdidas | mit212 §2.3 | ⚠️ | H7 |
| 5 | Puente H: diagonales, libre, freno, rama en corto | mit212 §2.3.3 | ✅ | pasaje leído |
| 6 | Tabla IN1/IN2, PWM, 2,7 a 10,8 V (máx. 11,8), 500 mA o 1,5 A RMS, límite por resistencia | drv8833 | ✅ | pasaje leído |
| 7 | Encoder, cuadratura, incremental | mit212 §2.5 | ✅ | pasaje leído |
| 8 | 2112 cuentas, 0,097 mm | cuenta | ✅ | |
| 9 | Pulso cada 20 ms; fuente aparte y masa común | parallax | ⚠️ | H8 |
| 10 | FS90: 900 a 2100 µs, 120°, 3,3 o 5 V, 1,5 kg·cm | fs90 | ✅ | pasaje leído; la hoja del fabricante coincide |
| 11 | FS90: unos 600 mA trabado | fs90 | ❌ | H1 |
| 12 | Paso a paso: 200 pasos, pierde pasos, par cae con la velocidad | an907 | ✅ | fragmento leído |
| 13 | Sin escobillas | mit212 §2.6 | ✅ | pasaje leído |
| 14 | `e-corriente-trabado` 2,4; `e-avance-encoder` 0,224 (error 0,898); trivia 2 V, 200, 10,8 V | cuenta | ✅ | resueltos aparte |
| 15 | Opciones incorrectas de puente H, par máximo, límite del DRV y fuente del servo | | ✅ | ninguna defendible |
| 16 | `e-elegir-motor` | an907 | ⚠️ | H5 |
| 17 | `p-reduccion-optima` | mit212 §2.2 | ❌ | H4 |
| 18 | Materias E34 y E25 | materias.yaml | ✅ | solo por nombre |
| 19 | MIT OCW como académica | | ✅ | |

## Hallazgos de la primera ronda (texto original)

**H1 (medio): la corriente de trabado del FS90 queda corta.** `tema.mdx`, «Servo». Pololu midió 600 mA a 6 V, pero la hoja de FEETECH enlazada desde esa misma ficha dice «Stall current 700 mA (4.8 V), 800mA (6V)». Para elegir fuente vale el número mayor.
Texto propuesto: «A 6 V da 1,5 kg·cm trabado; ahí pide 800 mA según la hoja del fabricante (700 mA a 4,8 V); el vendedor midió unos 600 mA. Dimensioná la fuente con 800 por servo.» Sumar la hoja a `fuentes` (`https://www.pololu.com/file/0J1435/FS90-specs.pdf`).

**H2 (medio): faltan las advertencias de seguridad del plan** (≤12 V, dedos y pelo, motor trabado). Un motorcito trabado calienta y un engranaje agarra pelo.
Texto propuesto, en el `Ojo` o en uno nuevo: «Trabajá con 12 V o menos (con el DRV8833, 10,8 como máximo). Dedos, pelo y cables lejos de engranajes y carreteles. No dejes un motor trabado: chupa la corriente máxima y calienta él, el puente y los cables.»

**H3 (medio): el pico no es solo el de trabado.** Si se invierte el sentido con el motor lanzado, la tensión en contra se suma a la de la fuente: de la ec. 2.1.4 de mit212, i = (u + E)/R, casi el doble del trabado (con el motor del tema, cerca de 3 A). El texto dice que la de arranque es la máxima y manda dimensionar sobre ella.
Texto propuesto, al final de «Por qué el pico de arranque manda»: «Y no inviertas de golpe: con el motor girando, la tensión en contra se suma a la de la fuente y la corriente puede llegar casi al doble. Frená primero y después cambiá el sentido.»

**H4 (medio): `p-reduccion-optima` pide leer una deducción que no existe.** mit212 §2.2 solo plantea el «Exercise 2-2», sin resolverlo.
Texto propuesto: «Resolvé el ejercicio 2-2 del capítulo: con las ecuaciones de §2.2, deducí qué reducción da la mayor aceleración de la articulación y hacé la cuenta con un motor y una carga tuyos.»

**H5 (medio): `e-elegir-motor` cita AN907, que no respalda los pares de servo, dron y encoder** (la nota es de motores paso a paso). Propuesta: `fuente: mit212` (respalda encoder y sin escobillas) y dejar el par del servo apoyado en parallax desde la explicación, o quitar la fuente del ejercicio.

**H7 (menor): ubicación.** «suele ir de 2 a 20 kHz» está en §2.3.1, no en §2.3.2. Propuesta: `loc="§2.3.1 y §2.3.2"`.

**H8 (menor):** «nunca … del regulador de la placa» es más fuerte que parallax, que admite un regulador compartido si banca el pico. Propuesta: «Un pin no puede y el regulador de la placa no está para eso.» sin atribuirle el «nunca».

**H9 (menor): `p-curva-motor`.** Medir con multímetro un bobinado de pocos ohms tiene mucho error (puntas y escobillas); de oficio. Propuesta: «restale lo que marcan las puntas en corto, girá el eje y quedate con la lectura más baja».

(No hay H6.)

## Segunda ronda (commit 192a9b2)

**Método.** Leí el diff completo y el archivo; validé `tema.mdx` y `practica.yaml` contra `esquemas.ts` con `node` (pasan). No corrí build ni simuladores.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 corriente de trabado | cerrado | El texto dice 800 mA a 6 V y 700 a 4,8 V y suma la fuente `feetech`; coincide con la fila 4-5 de la hoja |
| H2 seguridad | cerrado | `Ojo` con 12 V / 10,8 V, dedos y pelo, motor trabado |
| H3 pico al invertir | cerrado | Párrafo nuevo; sigue de la ec. 2.1.4 de mit212 |
| H4 `p-reduccion-optima` | cerrado | Pide resolver el ejercicio 2-2, que existe |
| H5 fuente de `e-elegir-motor` | cerrado | `mit212` (encoder y sin escobillas); servo y paso a paso están citados en el cuerpo del tema |
| H7 ubicación del PWM | cerrado | `§2.3.1 y §2.3.2` |
| H8 «nunca del regulador» | cerrado | Título y frase sin «nunca» |
| H9 `p-curva-motor` | cerrado, abre N1 | Enunciado cambiado |

## Nuevos

**N1 (menor): `p-curva-motor`, «girá el eje y quedate con la lectura más baja».** El texto salió de mi propuesta y está mal dicho: un motor que gira genera tensión (mit212, ec. 2.1.3) y falsea el óhmetro.
Texto propuesto: «…restale lo que marcan las puntas en corto, medí en varias posiciones del eje, siempre quieto, y quedate con la lectura más baja.»

## Cierre

**N1: cerrado** (commit 99cba18). El enunciado dice «medí en varias posiciones del eje, siempre quieto»; `practica.yaml` valida contra el esquema.

Estado del tema: APROBADO · 0 abiertos
