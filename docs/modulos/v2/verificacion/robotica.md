# Verificación: Robótica (sentir, decidir y moverse)

- **Tema:** `senales-control/robotica`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor
- **Veredicto:** APROBADO (segunda ronda)

**Método.** Originales: Lynch y Park (intro del cap. 6, §10.2.4, §13.4), Stanford EE 267 (§3.3 y los pasajes sobre acelerómetro y yaw), Welch y Bishop (ecuaciones del filtro y §3, fragmentos). OSHA: citas literales por WebFetch (la descarga directa dio 403; no leí el final de la página). Cuentas rehechas con script. `SimGrafo`: rehice los costos sobre `grafos.ts` (cambia con factor > 2,75, o sea ×3). No corrí simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Directa, inversa, atan2, 0/1/2 soluciones, corona | modern §6 | ✅ | pasaje leído (ver H5) |
| 2 | (15, 8): 58,45/−72,76 y −2,30/72,76; (25, 0) sin solución | cuenta | ✅ | |
| 3 | Odometría acumula error y conviene corregirla | modern §13.4 | ✅ | pasaje leído |
| 4 | 0,217 rad, 12,5°, 54 cm | cuenta | ✅ | |
| 5 | Filtro complementario | ee267 §3.3 | ⚠️ | H1 |
| 6 | 0,245° y 30° | cuenta | ✅ | |
| 7 | Kalman: predecir y corregir; K, 12,4 y 0,8 | kalman, cuenta | ⚠️ | H2 |
| 8 | A* con estimación optimista | modern §10.2.4 | ✅ | pasaje leído |
| 9 | Colaborativa; 250 mm/s en enseñanza | osha | ✅ | citas literales; ver H4 |
| 10 | `e-codo` 90, `e-alcance`, `e-deriva` 24, orden, parejas, trivia | cuenta | ✅ | sin segunda respuesta defendible |
| 11 | Caso del carrito | modern | ⚠️ | H3 |
| 12 | `SimGrafo` y `SimTransformacion2D` contestan la consigna | código | ✅ | |
| 13 | E31 solo por nombre | materias.yaml | ✅ | |

## Hallazgos de la primera ronda (texto original)

**H1 (medio): el filtro complementario que se presenta no corrige el error que el tema plantea.** El acelerómetro da inclinación, no rumbo: ee267 dice que «accelerometer measurements alone are insufficient to estimate yaw», y lo que se corre en la aspiradora es el rumbo. Además mide gravedad más aceleración lineal: en un robot que arranca, frena o choca, la inclinación sale mal, y el texto solo dice que es «ruidoso».
Texto propuesto, después de la fórmula: «Dos límites. Esto corrige la inclinación, no el rumbo: girar sobre el piso no cambia lo que mide la gravedad, así que para el rumbo hace falta otra referencia (una pared, una marca, un magnetómetro). Y el acelerómetro mide gravedad más la aceleración del propio robot: cuando arranca o frena, se equivoca.»

**H2 (medio): Kalman simplificado de más.** Falta que en la predicción la incertidumbre **crece**. Con las dos fórmulas escritas, repetidas, P solo baja, K tiende a 0 y el filtro deja de mirar el sensor.
Texto propuesto: «En cada predicción la varianza crece, $P^- = P + Q$ (Q: cuánto desconfiás del modelo); al corregir baja, $P = (1-K)\,P^-$. Este cálculo del peso es óptimo si el modelo es lineal y el ruido gaussiano.» y usar $P^-$ en K.

**H3 (medio): el caso calibra solo el diámetro**, pero el recorrido es ida, giro y vuelta: la separación efectiva entre ruedas es la otra fuente sistemática principal (de oficio) y la cuenta del tema ya la usa.
Texto propuesto en la primera opción: «Mido el avance real de cada rueda en una recta y cuánto gira de verdad cuando le pido varias vueltas, y corrijo el diámetro y la separación entre ruedas que usa el programa.»

**H4 (medio): seguridad cerca de personas incompleta.** No dice qué pasa con un robot que **no** es colaborativo ni menciona la parada de emergencia.
Texto propuesto: «Un robot industrial común no comparte espacio con nadie: trabaja cercado, con parada de emergencia, y antes de meter la mano se corta la energía. En el tuyo, chico, también: una forma de cortar la alimentación a mano.»

**H5 (menor):** con $L_1 = L_2$ (como en `e-codo`) el borde interior es el hombro, y ahí hay infinitas soluciones, no una. Propuesta: «una sola en el borde (salvo $L_1=L_2$ con el punto en el hombro, donde sirve cualquier $\theta_1$)».

## Segunda ronda (commit 192a9b2)

**Método.** Diff completo; `tema.mdx` y `practica.yaml` validan contra `esquemas.ts` (con `node`). Jack v5.1: PDF bajado de archive.org, §31.3 y §31.4 leídos. OSHA: citas literales por WebFetch (no leí el final de la página).

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 rumbo y aceleración | cerrado | «Dos límites»; coincide con ee267 (yaw no estimable; el acelerómetro mide gravedad más aceleración lineal) |
| H2 Kalman | cerrado | $P^- = P + Q$ y $P = (1-K)P^-$ coinciden con Welch y Bishop (tablas 1-1 y 1-2, A = 1); ejemplo: 3 + 1 = 4, K = 0,8, 12,4, 0,8; la trivia usa $P^-$ |
| H3 caso del carrito | cerrado | La opción corrige diámetro y separación |
| H4 seguridad | cerrado | OSHA: «Fixed barrier/perimeter guards», «Power and other hazardous energy sources should be controlled in accordance with 29 CFR 1910.147». Jack §31.4: «E-stops should be hard-wired to kill power» y varios botones fáciles de alcanzar |
| H5 borde con L1 = L2 | cerrado | Salvedad agregada |

Nuevos: ninguno.

Estado del tema: APROBADO · 0 abiertos
