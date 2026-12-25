# Verificación F4: Amplificar con transistores

- **Tema:** `electronica/amplificar-con-transistores`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 2)

**Método.** Abiertos en el original Fiore (semiconductores, cap. 4 a 9 y 14, y los problemas de cap. 7 y 8, figuras 7.34 y 7.35 renderizadas), Fiore operacionales §1.6, MIT L9 y L19, onsemi 2N3904, TI LM386 y Åström-Murray §1.4. Polarización, ganancias, impedancias, cortes y simuladores recalculados. Esquema, KaTeX, props e ids por script: sin errores. Las respuestas estaban a la vista: no fue resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | h_FE 100 a 300 a 10 mA | onsemi 2N3904 | ✅ | pasaje leído; ver H3 |
| 2 | La resistencia de emisor se corrige sola | Fiore «cap. 5, divisor de tensión» | ⚠️ | ver H2 |
| 3 | r'e, ganancia (ec. 7.4), Zin (7.5, 7.6), degeneración, seguidor | Fiore cap. 7 | ✅ | pasaje leído |
| 4 | Tabla de ganancias (−145, −98, −0,25; −35, −24, −0,06) | cuenta propia | ⚠️ | los números dan; ver H1 |
| 5 | Clases A, B, AB y D | Fiore cap. 8, 9 y 14 | ✅ | pasaje leído |
| 6 | Saturación de BJT y de MOSFET | Fiore cap. 4; MIT L9 | ✅ | pasaje leído |
| 7 | Efecto de la carga; par diferencial y espejo | MIT L19; Fiore op-amps §1.6 | ✅ | pasaje leído |
| 8 | LM386: 4 a 12 V, 20 a 200, 4 a 32 Ω, 250 µF | TI LM386 §9.2.1 | ✅ | pasaje leído; ver H4 |
| 9 | Respuesta en frecuencia; 6,8 Hz y 683 Hz | Fiore §6.4; cuenta propia | ✅ | pasaje leído y recalculado |
| 10 | Black, 1927 | Åström-Murray §1.4 | ✅ | pasaje leído |
| 11 | Problemas «al final del capítulo» (cap. 7 y 8) | Fiore | ✅ | existen y piden lo que dice la práctica |
| 12 | Simulador MOSFET (≈9,4 V/V) y divisor (1,58; 1,46; 0,87 V) | `src/simuladores/` | ✅ | recalculado |
| 13 | Práctica y trivia (95,4; 7,40; orden; parejas) | cuenta propia | ✅ | tolerancias no aceptan los errores típicos; sin segunda opción defendible |
| 14 | Seguridad | — | ✅ | parlante con capacitor de acople; ningún componente pasado de su máximo |

## Hallazgos abiertos

**H1 (medio): falta decir que la resistencia de emisor se puentea.** `tema.mdx`, «Polarizar sin depender de β» y tabla de ganancias. El circuito descripto tiene 1 kΩ en el emisor y nunca se dice que para la señal va con un capacitor. Armado tal como está descripto, la ganancia sin carga es ≈ −4,5 (4700/1032,5) y con 8 Ω ≈ −0,008, no −145 ni −0,25. Proponer antes de la tabla: «Para la señal, la resistencia de 1 kΩ del emisor se puentea con un capacitor grande (columna «sin $r_E$»); en la columna de 100 Ω se parte en 100 + 900 Ω y se puentea solo la de 900 Ω.»

**H2 (medio): ubicación que no dice eso.** Mismo párrafo, `loc="cap. 5, divisor de tensión"`. §5.4 muestra la estabilidad con R_E grande frente a R_TH/β; la corrección por realimentación está explicada en §5.5, «Emitter Feedback Bias». Proponer `loc="§5.4 y §5.5, Emitter Feedback Bias"`.

**H3 (menor): β a otra corriente.** El rango 100 a 300 es a 10 mA y las cuentas usan cerca de 1 mA, donde la hoja da un mínimo de 70. Proponer: «a 10 mA va de 100 a 300 (a 1 mA la hoja baja el mínimo a 70)».

**H4 (menor): LM386 incompleto para armarlo.** El circuito típico lleva además 10 Ω en serie con 0,05 µF de la salida a masa (figura 9-1). Proponer agregar: «más 10 Ω y 0,05 µF en serie de la salida a masa, y un parlante que aguante la potencia (mirá su hoja)».

**Estado del tema: OBSERVADO · 4 abiertos**


## Respuesta del autor

Aplicados H1 a H4. H1: se agregó además el capacitor de puente calculado (470 µF: 3,4 Ω a 100 Hz y 17 Ω a 20 Hz contra r'e = 32,5 Ω, unos −1 dB a 20 Hz) y la ganancia sin capacitor (−4,5); el ejercicio `e-amp-ganancia` aclara que la resistencia de emisor va puenteada.

## Cierre de ronda 2

Comprobado leyendo el tema y la práctica (no la respuesta del autor). Esquemas, KaTeX, props e ids pasados de nuevo por script, también contra el `props.ts` de `contenido-energia` (0785f83): sin errores. Sin builds.

| Hallazgo | Resultado |
|---|---|
| H1 emisor puenteado | cerrado: 3,4 Ω a 100 Hz, 17 Ω a 20 Hz y −4,5 sin capacitor dan; −1,1 dB a 20 Hz por el capacitor de emisor (recalculado con suma vectorial). Texto, tabla, cuentas y `e-amp-ganancia` coinciden; el tema no tiene dibujo ni programa de este circuito. El arreglo abre N1 |
| H2 ubicación §5.4 y §5.5 | cerrado |
| H3 β a 1 mA | cerrado |
| H4 LM386 | cerrado: 10 Ω y 0,05 µF están en la figura 9-1 |

A ciegas (respuestas quitadas por script; las había visto en la ronda 1): `e-amp-ganancia` 95,4 y `e-amp-punto-q` 7,40 V; coinciden.

Se me pasó en la ronda 1: una opción de trivia sin comillas se cortaba en la coma. Ya está corregida (a3d2227).

**N1 (medio): el corte inferior quedó mal con el capacitor de emisor.** `tema.mdx`, «Respuesta en frecuencia». Con 470 µF contra r'e = 32,5 Ω ese capacitor tiene su propia esquina en 10,7 Hz; junto con los 10 µF de entrada el corte queda en unos 16 Hz (fuente de señal ideal), no en 6,8 Hz.
- Actual: «Abajo la limitan los capacitores de acople; arriba,» → Nuevo: «Abajo la limitan los capacitores de acople y el de emisor; arriba,»
- Actual: «con 100 nF, 683 Hz (chau graves).» → Nuevo: «con 100 nF, 683 Hz (chau graves). Eso cuenta solo el capacitor de entrada: el de emisor también recorta (470 µF contra $r'_e$ tienen su esquina cerca de 11 Hz), y con 10 µF a la entrada el corte de los dos juntos queda cerca de 16 Hz.»

**N2 (menor): polaridad del 470 µF.** «un capacitor grande, por ejemplo **470 µF**» → «un capacitor grande, por ejemplo un electrolítico de **470 µF** con la pata + en el emisor».

**Estado del tema: OBSERVADO · 2 abiertos**

## Cierre final (2026-12-25, director)
N1 y N2, aplicados con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
