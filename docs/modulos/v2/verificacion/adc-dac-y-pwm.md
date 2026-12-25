# Verificación F4: Del mundo real al número y vuelta: ADC, DAC y PWM

- **Tema:** `electronica/adc-dac-y-pwm`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (rondas 1 y 2)

**Método.** Bajé con `curl` la hoja del ATmega328P (7810D, 294 pp.), SLAA116A, ibiblio cap. 13 y dspguide ch3/1 a 3/4, y leí el texto original (`pdftotext`). Recalculé con Python los códigos, escalones, el rizado (solución exponencial exacta: 12,80 mV), el corte y las respuestas. Props contra `props.ts` y `CONTRATO-V2.md` §9.7; el simulador es todavía un `EnConstruccion`, así que su comportamiento real queda sin verificar.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 10 bits, SAR, sample and hold | atmega328p | §23.1-23.2 | ✅ | |
| 2 | Exactitud ±2 LSB | atmega328p | §23.1 | ⚠️ | Lo dice ahí, pero la tabla 28-8 da típico 2,2 y máximo 3,5 LSB. H3 |
| 3 | ADC = Vin·1024/Vref; 0x3FF = Vref − 1 LSB | atmega328p | §23.7 | ✅ | El ⌊⌋ es agregado. H5 |
| 4 | Cuantización ±0,5 LSB; el simulador 0 a 1 LSB | atmega328p | §23.6.3 | ⚠️ | ±0,5 confirmado; ver H5 |
| 5 | 13 ciclos; 50-200 kHz; 9615 lecturas/s | atmega328p | §23.4 | ✅ | |
| 6 | Referencia interna 1,0 a 1,2 V | atmega328p | tablas 28-4 y 28-8 | ✅ | |
| 7 | PWM rápido fclk/(N·256); 976,6 Hz | atmega328p | §14.7.3 | ✅ | |
| 8 | 2^n − 1; SAR de MSB a LSB; R/2R | kuphaldt-conversion | cap. 13 | ✅ | |
| 9 | Teorema de muestreo y antialias | smith-dsp / atmega328p | cap. 3 | ✅ | |
| 10 | Ruido y promedio | smith-dsp | ch3/1, dithering | ✅ | |
| 11 | PWM + filtro; fclk = fPWM·2^n; corte | ti-pwm-dac | §1, §2.2, §2.5 | ✅ | |
| 12 | «esperar unos 5RC» | ti-pwm-dac | §2.5 | ❌ | §2.5 no habla de tiempo de establecimiento. H4 |
| 13 | Rizado 12,8 mV; corte 1,6 Hz | deducción | — | ✅ | La aproximación es correcta |
| 14 | Caso 22,9/23,4; ejercicios (0,81 mV; 307; 1,5 V) y 6 trivias | — | — | ✅ | Recalculados; sin opción incorrecta defendible; orden SAR único |
| 15 | Materia 3631 | plan | solo por nombre | ✅ | |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): ventilador y pin sin advertencia.** `CasoReal` e `Intuicion`: se plantea mover un ventilador a media máquina con el PWM de la placa y en ningún lado se dice que **un motor no se conecta directo al pin** (máximo absoluto 40 mA por pin, §28.1; además el pico inductivo). Se puede quemar el micro. Corrección: en el Ojo, «el pin solo manda la orden: el motor va con transistor o MOSFET, diodo de rueda libre y su alimentación» y enlazar `transistores-como-llave`.

**H2 (medio): tensión máxima de entrada.** En todo el tema falta que la entrada del ADC no puede pasar de VCC + 0,5 V ni bajar de −0,5 V (§28.1). El propio tema invita a medir sensores. Agregar una línea.

**H3 (medio): ±2 LSB no es el máximo garantizado.** La tabla 28-8 de la misma hoja da TUE típico 2,2 y máximo 3,5 LSB (con VCC y Vref de 4 V), o sea hasta unos ±17 mV (±1,7 °C) con 5 V si se extrapola. «Casi ±1 °C» subestima. Corregir texto y `loc`.

**H4 (medio): cita que no respalda el 5RC.** Sacar la `Cita` de §2.5 en esa frase o citar el tema de RC.

**H5 (medio): el centro del escalón en este chip.** §23.6.3 pone la primera transición ideal en 0,5 LSB: en el ATmega328P real, `código × LSB` ya es el centro y el error es ±½ LSB. El texto presenta como fórmula del chip una con ⌊⌋ y el lector concluye que su termómetro tiene error de 0 a 1 LSB. Corrección: decir que el simulador usa un conversor ideal que trunca, y que el ATmega328P transiciona a mitad de escalón. Las cifras 22,9 y 23,4 no cambian.

**H6 (menor):** «Un micro solo guarda enteros» es falso tal como está (guarda también flotantes; lo que entrega el ADC es un entero). El cuerpo dice «redondea» y la fórmula trunca. `p-pwm-rc`: con multímetro en continua el cambio de capacitor no se ve (el promedio es el mismo; el rizado pide osciloscopio) y falta avisar la polaridad del electrolítico. La página de dspguide dice © 1997-2026, no 2011.

## Cierre de ronda 2
Revisado `git show f05cfd0` contra la hoja de datos. SimMuestreo: **pendiente de ver en pantalla**.

| Hallazgo | Estado | Nota |
|---|---|---|
| H1 motor al pin | Cerrado | 40 mA es máximo absoluto (§28.1); transistor, diodo y fuente propia |
| H2 máximo de entrada | Cerrado | −0,5 V a VCC + 0,5 V |
| H3 exactitud | Cerrado | 2,2 típ. y 3,5 máx. a 4 V (tabla 28-8); 17,1 mV a 5 V, rotulado como extrapolación |
| H4 cita del 5RC | Cerrado | Ahora enlaza el tema de RC |
| H5 centro del escalón | Cerrado | Coincide con §23.6.3; el ejercicio aclara «que trunca» y sigue dando 307 |
| H6 menores | Cerrado | |

Estado del tema: APROBADO · 0 abiertos
