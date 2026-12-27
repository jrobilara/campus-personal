# Fuentes · tramo 2 · escritor 3 (leídas el 2026-12-27)

| Id | Usada en | Qué se leyó | Cómo |
|---|---|---|---|
| mit212 | mover-con-precision | MIT OCW 2.12, cap. 2 completo: §2.1 par y velocidad, §2.2 reducción, §2.3 PWM, diodo y puente H, §2.5 encoder, §2.6 sin escobillas. Académica | PDF, pdftotext |
| drv8833 | mover-con-precision | TI SLVSAR1E: rangos, §7.3.2 lógica, §7.3.3 límite de corriente | PDF |
| an907 | mover-con-precision | Microchip AN907: tipos, tamaño del paso, par y deslizamiento (copia del coautor en la Universidad de Iowa) | PDF |
| fs90 | mover, brazo | Pololu 2818 y pestaña Specs: señal 3,3 o 5 V, 900 a 2100 µs, par, corriente de trabado 600 mA a 6 V (medida por Pololu; la hoja dice 800) | web |
| feetech | mover, brazo | Hoja FS90 enlazada desde Pololu: trabado 700 mA a 4,8 V y 800 a 6 V, banda muerta 10 µs, eje 20T, CCW de 1500 a 2100 | PDF, pdftotext |
| parallax | mover, brazo | Guía v3.0 del 900-00005: señal mínima 3,3 V, alimentación aparte, pulsos cada 20 ms | PDF |
| modern | robotica, brazo | Lynch y Park: §6 introducción, §10.2.4, §13.4. Libro | PDF |
| ee267 | robotica | Stanford EE 267, notas de IMU, §3.3. Académica | PDF |
| kalman | robotica | Welch y Bishop, TR 95-041: ciclo de predicción y corrección. Sin marca académica (informe técnico) | PDF |
| osha | robotica | OSHA Technical Manual IV-4: colaborativas y velocidad de enseñanza | web, parcial |
| jack | automatizacion, embotelladora | Hugh Jack, v5.1: §2.1, §3.5, §6.3, cap. 8, §9.2 a §9.4, cap. 12 y 20, §31.3 y §31.4 (también en robótica). Libro | PDF (copia de archive.org) |
| osha147 | automatizacion | OSHA 29 CFR 1910.147 (d), secuencia de bloqueo y etiquetado. https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147 . Doc oficial | Página (resumen de WebFetch) |
| nist | automatizacion | SP 800-82r3: §2.3, §5.2.3, §6.2.10 | PDF |
| arduino-servo | brazo | docs/api.md de la biblioteca Servo y defines de Servo.h | web |
| adafruit | brazo | Capacitor para servos: unos 100 µF por servo | web |
| ganssle, atmega328p | embotelladora | Reutilizadas del proyecto del semáforo, sin releer | — |

## Números propios (con script)
- Motor de 6 V, 4 Ω y Kt 0,005 N·m/A, reducción 48 con 50 % de rendimiento, encoder de 11 ranuras: ilustrativos.
- Brazo de 12 y 9 cm, odometría (23 cm, 1 %), sesgo de 0,5°/s y Kalman de una dimensión: ilustrativos.
- `brazo.py` se ejecutó; la salida del proyecto es la que dio. El sketch del brazo y el programa de la línea no corrieron en placa: se compilaron con g++ contra un reemplazo mínimo de la API de Arduino y se probaron en la PC.

## No abrieron o se descartaron
- engineeronadisk.com (no resuelve), copia de Jack en web.fe.up.pt (403), eva.fing.edu.uy (404): se usó la de archive.org.
- Hoja de datos del Pico (demasiado grande) y la del SG90 (no declara señal de 3,3 V): se eligió el FS90.
- Welch en cs.unc.edu y Colton en web.mit.edu (404).

## Pedidos al director
- Ninguno.


Precio del Uno Rev3: USD 27,60 en https://www.sparkfun.com/arduino-uno-r3.html (2026-12-27); la tienda oficial respondió 429 dos veces.
