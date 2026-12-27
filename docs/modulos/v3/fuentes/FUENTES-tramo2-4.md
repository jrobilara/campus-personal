# Fuentes · tramo 2 · escritor 4

Abiertas el 2026-12-27. Los PDF se leyeron con `pdftotext` sobre la copia que guardó WebFetch.

## ruido-e-interferencias

| id | Qué se leyó | Qué respalda |
|---|---|---|
| polimi (académica) | diapositivas completas | acoples, referencia única, área del lazo, blindaje, campo cercano y lejano |
| openstax-mutua (libro) | §14.1, por resumen de WebFetch | inductancia mutua |
| mit-ruido (académica) | diapositivas de la clase 14 | ruido contra interferencia, ruido de Johnson |
| nasa-blindaje | §III a §V | par trenzado, una o dos puntas, λ/20, pigtail |
| ti-masa | Introduction | la masa como referencia y retorno |
| microchip-desacople | §2.2.1 | 100 nF cerámico pegado a las patas |
| atmega328p | DC Characteristics | pull-up de 20 a 50 kΩ |
| arduino-rebote | comentario del .ino en GitHub | tiempo mínimo contra el rebote |

Cuentas propias (con script): λ/20, Johnson (1,29 µV), ganancia del RC (0,954 a 50 Hz; 0,0099 a 16 kHz), caídas y corrientes. Inventados e ilustrativos: el caso del riego, 0,05 Ω, 2 A, 10 pF, 100 nH, 4,7 kΩ. Sin cita: el promedio divide por raíz de N y cancela 50 Hz en 20 ms (matemática; la remite a filtros digitales).

## luz-para-medir-y-comunicar

| id | Qué se leyó | Qué respalda |
|---|---|---|
| os-reflexion, os-laser (libro) | §1.4 y §8.6, por resumen de WebFetch | reflexión total; láser coherente y monocromático |
| mit-fibra (académica) | p. 1 | núcleos 8 a 10 y 50 µm, revestimiento 125, n 1,44 a 1,46, dispersión modal |
| itu-g652 | tabla de §8 | 0,4 y 0,35 dB/km en cable; no vale para latiguillos |
| vishay-als | elección de la carga y tiempos | circuito, 45 a 310 µs |
| gl55 | tabla de la p. 2 | 20 y 30 ms |
| bpw34 | características ópticas | 100 ns |
| tsop | descripción, figuras 6 y 14 (la 6, mirada como imagen) | filtro, supresión de luz continua, umbral con ambiente |
| sharp | p. 1 | triangulación, 10 a 80 cm |
| vl53 | p. 1 | 2 m, 940 nm, clase 1 |
| osha-laser | por WebFetch, hasta el carácter 100.000 | clase 2, haz colimado, infrarrojo A y retina |
| hpe-fibra | indicaciones, por WebFetch | no mirar puertos ni fibras sin terminar |

Ilustrativos: el caso del control, b = 2 cm y f = 1 cm, índices 1,46/1,445, el presupuesto óptico. Criterio propio, marcado como tal: bit ≥ subida + bajada.

## hablar-con-luz

TLCR5800 (50 mA, 5 V inversos, 2,1/2,7 V, ±4°), TEPT5700 (6 V, patas: E es la larga, según el dibujo de la p. 4), referencia de Arduino (`micros`, `analogRead`), ATmega328P (40 mA por pin), RP2040 (IIOVDD_MAX 50 mA). Precios: adafruit.com/product/161 y /2831 (0,95 USD) y /4864 (4 USD); el resto, estimado.

El programa no se probó en placa: se compiló con g++ contra un Arduino simulado (receptor de primer orden) y devolvió el texto entero con receptor rápido y errores con uno lento.

## No abrieron

analog.com (MT-031, MT-095, MT-101, AN-347: sin respuesta); hojas BPW85 y TSAL6200 (404); Corning PI-1424/1463 (no encontrado); apuntes de WPI (muy grandes); ehs.lbl.gov (403).
