# Verificación: Luz para medir y comunicar: LED, láser y fibra

- **Tema:** `electronica/luz-para-medir-y-comunicar`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** PDF guardados por WebFetch y pasados a texto (TSOP382, nota 84154, GL55, BPW34, VL53L0X, Sharp, MIT 3.46, UIT G.652 de 08/2024); figura 6 del TSOP mirada como imagen; OSHA y HPE leídas como texto en el navegador. Cuentas con script. **OpenStax: no abrí ninguna de sus páginas** (piden no usar el libro en IA generativa sin permiso). Sin build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | El receptor descarta lo constante y filtra ópticamente | tsop | descripción, Suitable data format | ⚠️ H4 | pasaje leído en el original |
| 2 | Con 10 W/m² necesita más de diez veces | tsop | fig. 6 | ✅ | figura mirada: unos 1,3 mW/m² contra ~0,1 en la oscuridad (11 a 16 veces según el típico elegido). 10 W/m² = 8,2 klx de día, como dice |
| 3 | 100 ns, 1 kΩ, 10 V | bpw34 | Optical characteristics | ✅ | leído |
| 4 | 45 µs con 50 Ω, 310 µs con 10 kΩ; más lento con poca luz | vishay-als | Rise and fall times | ✅ | leído; la lista de la nota incluye fototransistores como el TEPT5700 |
| 5 | LDR 20 ms y 30 ms | gl55 | tabla p. 2 | ✅ | leído, fila 10-20 kΩ (GL5528) |
| 6 | Circuito: 3 a 5 V, 10 kΩ; más R, más tensión y más lento | vishay-als | Choosing the load resistor | ✅ | leído |
| 7 | Bit ≥ subida + bajada: 20 y 1600 bit/s | criterio del autor | — | ✅ | no sale de la nota ni del manual, y el tema lo llama criterio. Es defendible por prudente (con umbral a la mitad y lectura al 75 % alcanzaría con menos). 50 ms → 20; 620 µs → 1613 |
| 8 | Láser monocromático, coherente, emisión estimulada | os-laser | §8.6 | ❌ H3 | no abierto |
| 9 | El ojo enfoca el haz casi en un punto | osha-laser | III.A | ✅ | leído |
| 10 | Triangulación, Sharp 10 a 80 cm; 2 mm y 0,25 mm | sharp | p. 1 | ✅ | leído; cuentas dan |
| 11 | Tiempo de vuelo; VL53L0X 2 m, 940 nm, clase 1 | vl53 | p. 1 | ✅ | leído; 6,7 ns |
| 12 | Reflexión total y θc | os-reflexion | §1.4 | ❌ H2 | no abierto; 81,8° da |
| 13 | n ≈ 1,46; 8-10 µm, 50, 125; dispersión modal | mit-fibra | p. 1 | ✅ | leído; 205 000 km/s y 4,9 µs/km |
| 14 | 0,4 dB/km a 1310 y 0,35 a 1550; no vale para latiguillos | itu-g652 | §7.1, §8 | ⚠️ H5 | tablas 1 y 2 leídas |
| 15 | Presupuesto −9,5 dBm y 14,5 dB; ejercicio −8,4 dBm | cuenta | — | ✅ | |
| 16 | IR cercano daña la retina; clase 2 hasta 1 mW y parpadeo | osha-laser | tabla III:6-3, IV.B | ✅ | leído |
| 17 | No mirar fibra ni puerto | hpe-fibra | guía | ✅ | leído |
| 18 | Ejercicios, trivia y tarjetas | varias | — | ⚠️ H1 | resueltos; ninguna opción incorrecta me resultó defendible; en `ordenar` ningún par vecino se puede cambiar |

## Hallazgos de la primera vuelta (estado al pie, en "Segunda vuelta")

**H1 (grave): número falso en la explicación de `e-parejas-receptores`.** Dice "Cada escalón está cientos de veces o más por encima del anterior". De 100 ns a 310 µs hay 3100 veces, pero de 310 µs a 20 ms hay **65**. Corrección: "El fototransistor es miles de veces más lento que el fotodiodo, y la LDR, decenas de veces más lenta que el fototransistor".

**H2 (medio): reemplazar la fuente `os-reflexion`** (tema, `t-reflexion-total`, `e-orden-luz-fibra`). Reemplazo que abrí y leí: MIT OCW 6.007 (primavera 2011), clase 34, "Fresnel Equations and Light Guiding", páginas 11 a 15 del PDF: pasado el ángulo crítico no hay refracción, hay reflexión total, θc = sin⁻¹(n menor / n mayor), medido desde la normal. https://ocw.mit.edu/courses/6-007-electromagnetic-energy-from-motors-to-lasers-spring-2011/4c2d4e2527151fd840c3a725bae3d13a_MIT6_007S11_lec34.pdf . Para núcleo y revestimiento alcanza `mit-fibra` p. 1 (ya está; ojo: ahí n2 es el núcleo).

**H3 (medio): reemplazar la fuente `os-laser`.** Alcanza `osha-laser`, ya en la ficha: la introducción (LASER es amplificación de luz por emisión estimulada) y el apéndice Glossary, entradas "Coherence" y "Laser" (ondas en fase, coherencia, colimación, monocromaticidad). Leídas. Sumar "introducción y glosario" a su `ubicacion`.

**H4 (medio): falta que el TSOP no atiende un parpadeo continuo.** El tema dice que el control "lo hace parpadear... unas 38 mil veces por segundo, y el receptor atiende solo lo que parpadea a ese ritmo". La hoja, en "Suitable data format", lista entre lo que **suprime** las señales continuas de cualquier frecuencia. Quien ponga un LED infrarrojo a 38 kHz fijos no va a ver nada. Corrección: "lo hace parpadear en ráfagas cortas a unas 38 mil veces por segundo; el receptor atiende esas ráfagas y descarta la luz fija, y también un parpadeo que no para".

**H5 (medio): los máximos son de una sola variante.** 0,4 / 0,35 dB/km es la tabla de G.652.B. La G.652.D (tabla 2) fija 0,40 de 1310 a 1625 nm y 0,30 entre 1530 y 1565. Además G.652 es un tipo de monomodo, no todos. Corrección: "Para el cable monomodo G.652.B, la UIT fija como máximo 0,4 dB/km a 1310 y 0,35 a 1550 (la variante G.652.D pide 0,30 alrededor de 1550); no vale para...". En `p-presupuesto-real`, decir qué variante se usa.

**H6 (menor): "el Wi-Fi que mirás llega a tu casa por un pelo de vidrio".** El Wi-Fi es radio; por la fibra llega internet. Corrección: "la internet que repartís por Wi-Fi llega a tu casa por un pelo de vidrio".

**H7 (menor): "Un LED común emite luz incoherente en un cono ancho".** Sin cita, y el LED del proyecto de este tema tiene ±4° (TLCR5800). Corrección: "...incoherente y, en general, en un cono mucho más ancho (hay LED de haz angosto)".

## Segunda vuelta (commit `6781739`)

Leído el diff completo y contrastado con el archivo. Sin build. Las filas 8, 12 y 14 y la 18 de arriba quedan resueltas por lo siguiente.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 "cientos de veces" | ✅ cerrado | Ahora "miles" (3100) y "decenas" (65) |
| H2 OpenStax §1.4 | ✅ cerrado | `mit-guiado`, pp. 11 a 15 leídas: reflexión total y ángulo crítico (la p. 17 muestra núcleo y revestimiento) |
| H3 OpenStax §8.6 | ✅ cerrado | `osha-laser`, introducción y glosario, leídos; `ubicacion` actualizada |
| H4 ráfagas | ✅ cerrado | Tema y tarjeta dicen ráfagas y que el parpadeo continuo se descarta, como "Suitable data format" |
| H5 G.652.B / D | ✅ cerrado | Coincide con las tablas 1 y 2 (08/2024); `p-presupuesto-real` dice G.652.B |
| H6 Wi-Fi | ✅ cerrado | Texto nuevo |
| H7 cono del LED | ✅ cerrado | Texto nuevo |

No queda ninguna fuente de OpenStax en el tema. No encontré hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
