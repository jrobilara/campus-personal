# Verificación: proyecto «Brazo de dos servos que dibuja»

- **Proyecto:** `brazo-que-dibuja`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor
- **Veredicto:** APROBADO (cierre)

**Método.** Extraje `brazo.py` del YAML y lo corrí: misma salida que la publicada. Cinemática rehecha aparte (ley del coseno): ida y vuelta, las dos soluciones en toda la zona, pulsos y sensibilidad a errores. El sketch, extraído del YAML, compiló con `g++` contra un reemplazo mío mínimo de `Servo`, `Serial` y `String` y corrió las órdenes (no en placa ni con `arduino-cli`). `Servo` contrastado con `docs/api.md`, `Servo.h` y `avr/Servo.cpp`. FS90: ficha y pestaña Specs de Pololu y hoja de FEETECH enlazada ahí. Precios abiertos: Pololu (USD 8,40), Adafruit 276 (USD 7,95), SparkFun Uno R3 (USD 27,60). El brazo no se armó.

## Lo que da bien
- Zona completa alcanzable con los valores nominales: hombro de 63,0° a 138,6°, codo de −147,5° a −43,4°; la otra solución nunca entra en los topes. (200, 0) se rechaza.
- 1° en cada servo mueve la punta hasta 3,9 mm.
- `attach(pin, 900, 2100)` y `writeMicroseconds` hacen lo que el sketch supone.
- Dos servos trabados: 1,6 A a 6 V con la hoja del fabricante, menos que los 2 A de la fuente. Masa común, fuente aparte, polaridad del capacitor y señal de 3,3 V: bien.

## Hallazgos de la primera ronda (texto original)

**H1 (grave): la calibración no mide el ángulo de referencia y el brazo no puede cumplir el «listo cuando».** `s-calibrar` calcula solo K y supone que a 1500 µs el brazo quedó en 90° y −90°. El eje del FS90 tiene 20 dientes (hoja de FEETECH, «Horn gear spline 20T»): el brazo solo se puede poner cada 18°, con hasta ±9° de error. Con 8,6° en cada servo los cinco puntos fallan entre 18 y 31 mm (criterio: 8). El ajuste a ojo de `s-figuras` no alcanza como procedimiento (ver H3).
Texto propuesto para `s-calibrar`: «Cargá el sketch. Con u1 1500 poné el primer eslabón lo más cerca de 90° que deje el diente, **medí el ángulo real** y escribilo en REF1. Después u1 1200 y u1 1800: K1 = 600 / (ángulo en 1800 − ángulo en 1200). Igual con el codo (REF2 y K2). Volvé a cargar el sketch.»

**H2 (medio): el signo de los ángulos no está definido.** `s-entender` dice «desde la derecha» y no «antihorario»; en el codo, quien mida «60° y 120° de doblez» sin signo obtiene K2 al revés y el codo dibuja espejado.
Texto propuesto en `s-entender` y `s-calibrar`: «Mirando desde arriba, los ángulos son positivos en sentido antihorario. Los del codo se miden desde la prolongación del primer eslabón y, hacia la derecha, se anotan negativos (−60°, −90°, −120°).»

**H3 (medio): el diagnóstico de `s-figuras` es falso.** Simulado sobre el cuadrado de 40 mm: un error de L de 5 mm no curva las rectas (flecha 0,2 mm); corre unos 5 mm y estira dos lados de 40 a 42,5. Un error de 10 % en K deforma lados (hasta 44,6) y curva 0,5 mm. Un error de REF1 no corre «entero» sino que gira alrededor del hombro (de 5,8 a 10,8 mm según la esquina, con 5°).
Texto propuesto: «Si todo sale corrido o girado, revisá REF1 y REF2; si los lados salen de distinto largo, K1 y K2; después, L1 y L2. Cambiá una cosa por vez y volvé a medir.»

**H4 (medio): «menos de 8 mm» no dice que es una estimación sin medir.** Es verosímil pero justo: la hoja da banda muerta de 10 µs (1° por servo, hasta unos 4 mm) sin contar juego ni flexión; con 2° por servo el peor punto da 7,2 mm y con 3°, 10,9.
Texto propuesto en `listoCuando`: «… a menos de 8 mm (objetivo estimado con las cuentas, nadie lo midió; si te da más, anotá cuánto y por qué)».

**H5 (medio): corriente de trabado corta.** La lista `seguridad` dice «unos 600 mA a 6 V» (medición de Pololu); la hoja del fabricante dice 800 mA a 6 V y 700 a 4,8 V.
Texto propuesto: «trabado pide hasta 800 mA a 6 V (hoja del fabricante; el vendedor midió 600) y calienta».

**H6 (medio): el «listo cuando» pide un dato que ningún paso toma:** el error «antes y después de calibrar», y la medición (`s-medir`) viene después de `s-calibrar`.
Texto propuesto: «… y tenés anotado el error de cada uno en la primera ronda y después de ajustar».

**H7 (menor): precio de la placa.** «Uno de USD 9 a 24» no tiene fuente en la ficha y el original está USD 27,60 (SparkFun). Propuesta: «Uno: compatible unos USD 9 a 15 u original USD 27,60; placa y piezas, estimadas» y `usdMax: 65`.

**H8 (menor):** `s-cablear` no nombra el cable de señal ni pide verificar la polaridad del adaptador. Propuesta: «la señal (naranja) del hombro al pin 9…» y «medí que dé entre 4,8 y 5,2 V y cuál borne es el +».

**H9 (menor): sketch.** `u1`/`u2` mueven el servo sin actualizar `px, py`, así que la orden siguiente salta; y si un punto intermedio queda fuera de pulsos, `linea` corta sin avisar. Con REF y K calibrados la esquina (20, 40) queda a 2,5° del tope y puede rechazarse. Propuesta: imprimir «fuera de la zona» en el `return false` del lazo y decir en el paso que después de `u1`/`u2` se reinicie la placa.

## Segunda ronda (commit 192a9b2)

**Método.** Diff y archivo completos. `brazo.py` extraído y corrido: misma salida que la publicada (93,48 / −96,96; 3,8 mm). Sketch nuevo extraído y compilado con `g++` contra mi reemplazo mínimo (también con funciones `float`): figuras y cinco puntos sin rechazos, `200 0` rechazado. Simulación de calibración propia (100.000 montajes: ±9°, K ±10 %, lectura ±1° a 1500, 1100 y 1900, más todos los extremos). El YAML contra `esquemaProyecto` con `node`: **falla** (N1).

| Peor de los cinco puntos | Mediana | 95 % | Máximo al azar | Extremos |
|---|---|---|---|---|
| Sin calibrar | 13,5 | 27,6 | 42,4 | 43,4 |
| Calibrado | 1,7 | 3,3 | 5,4 | 7,1 |
| Calibrado, con banda muerta ±5 µs | 2,1 | 3,8 | 6,8 | — |

Margen a los topes en la zona 50 a 100, calibrado: nunca menos de 74 µs; ningún punto rechazado. Con valores nominales: hombro 72° a 112°, codo −128° a −56°. Dos servos trabados: 1,6 A a 6 V (hoja), menos que 2 A.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 (grave) REF sin medir | cerrado | `s-calibrar` y `s-calibrar2` miden REF1 y REF2; la simulación confirma los números que da el texto |
| H2 signo | cerrado | `s-entender` y `s-calibrar2` definen antihorario y el codo negativo |
| H3 diagnóstico | cerrado | Texto nuevo de `s-figuras` |
| H4 «menos de 8 mm» | cerrado | Dice que es estimado por simulación; `s-calibrar2` aclara «sin juego ni flexión». Sin juego, ni con banda muerta se llega a 8 |
| H5 corriente | cerrado | `seguridad` y `s-cablear` usan 800 mA |
| H6 «antes y después» | cerrado | «en la primera ronda y tras ajustar» |
| H7 precio | cerrado, abre N1 | La nota separa compatible y original |
| H8 cable y polaridad | cerrado | Naranja y borne + en `s-cablear` |
| H9 sketch | cerrado | `suelto` actualiza `px, py`; el corte a mitad de recta avisa |

Números viejos (zona 20 a 110, (30, 50), 3,9 mm, 600 mA como único dato): no quedó ninguno en el proyecto. Una corrección a lo mío: en H4 puse que la banda muerta de 10 µs era «1° por servo, hasta unos 4 mm»; son 10 µs de ancho, ±0,5° alrededor del objetivo (unos 4 mm solo entre llegar de un lado o del otro).

Observación sin abrir hallazgo: si se mandan `u1 900` y `u2 900`, fuera del procedimiento, la punta queda donde ninguna recta arranca y el sketch responde «fuera de la zona» hasta reiniciar la placa.

## Nuevos

**N1 (grave): `costo.nota` tiene 199 caracteres y el esquema admite 160: el build se rompe.** `esquemaProyecto` devuelve «Too big: expected string to have <=160 characters».
Texto propuesto (menos de 160): «Dos FS90 a USD 8,40, fuente USD 7,95, Uno compatible USD 9 a 15 y piezas estimadas; el original (USD 27,60) queda fuera. Sin envío ni impuestos»

## Cierre

**N1: cerrado** (commit 99cba18). `costo.nota` quedó por debajo de 160 caracteres y el YAML pasa `esquemaProyecto`; nombra la placa original (USD 28) como reemplazo de los 9 a 15.

Estado del tema: APROBADO · 0 abiertos
