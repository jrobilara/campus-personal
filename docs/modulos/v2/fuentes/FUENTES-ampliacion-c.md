# FUENTES — Ampliación de v1 (escritor c)
- Fecha: 2026-12-25 · Temas: matematica-fisica/campos-electromagneticos (9), probabilidad-estadistica/combinatoria (5) y muestreo-anova-y-efecto (6)

## campos-electromagneticos
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Bobina en la base de carga; funciona por inducción. | Caso | openstax-up2 | introducción del cap. 14 | Página leída. |
| 2 | Qi: hasta 5 W entre 110 y 205 kHz; el secundario se sintoniza a la frecuencia de trabajo. | Caso, Intuición | lu-carga | §IV.A.1 y §III.A.1 | PDF pasado a texto y leído. |
| 3 | Coulomb, campo, superposición, líneas de campo. | Intuición, Formal | openstax-up2 | §5.3, §5.4, §5.6 | Páginas leídas. |
| 4 | Flujo, Gauss, tres simetrías, hilo infinito, conductores. | Formal, Profundizar | openstax-up2 | §6.1 a §6.4 | Páginas leídas. |
| 5 | Potencial, E = −dV/dx, capacitor, energía, κ del papel 3,7. | Formal, problemas | openstax-up2 | §7.2, §7.4, §8.1, §8.3, §8.5 (tabla 8.1) | Páginas leídas. |
| 6 | Fuerza magnética, sin trabajo, Biot-Savart, cable, paralelos, Ampère, solenoide, campo terrestre. | Formal | openstax-up2 | §11.2 a §11.4, §12.1 a §12.6 | Páginas leídas. |
| 7 | Faraday, Lenz, campo inducido no conservativo, inductancia, energía, RL. | Formal | openstax-up2 | §13.1, §13.2, §13.4, §14.1 a §14.4 | Páginas leídas. |
| 8 | Maxwell y ondas. | Formal | openstax-up2 | §16.1, §16.2 | Páginas leídas. |

Números: script propio (Python puro). Las líneas del SVG salen de integrar el campo de dos cargas puntuales con un script. Inventados: cargas, bobinas, Φ₀ = 2 µWb y todos los datos de ejercicios. La regla de sentido de la espira se dedujo con la mano derecha. Campo terrestre en Buenos Aires (total 22 533 nT, horizontal 16 881 nT): bgs-wmm, WMM2025, lat −34,6, lon −58,38, 2026-12-25, consultado. No usé MIT 8.02 ni Purcell y Morin. El simulador de líneas de campo sigue sin existir (pedido ya anotado en el plan).
Prácticas: no se hicieron físicamente; solo se calcularon.

## combinatoria
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Reglas de suma, producto, división, subconjuntos, donas, anagramas, Pascal. | Intuición, Formal | mcs | §14.2, §14.4, §14.5 (corolario 14.5.3 en §14.5.2), §14.6, §14.10 | PDF pasado a texto (índice y §14.2, §14.5, §14.6 leídos; el resto, ubicados por sección). |
| 2 | Producto aunque las opciones dependan; inclusión-exclusión de dos; permutaciones y combinaciones. | Intuición, Formal | mit1805 | §2.3.1, §2.3.2, §2.4 | PDF pasado a texto y leído entero. |
| 3 | Palomar generalizado; inclusión-exclusión de tres. | Formal, ejercicios | mcs | §14.8, §14.9 | Texto del PDF. |
| 4 | Cumpleaños, supuestos, raíz de d, colisiones de hash. | Caso, Formal | mcs | §16.4 | Texto del PDF. |
| 5 | Contraseñas elegidas por personas, largo y listas de bloqueo. | Formal | nist-63b | Appendix A | Página leída con resumen de la herramienta. |

Números comprobados enumerando con un script (itertools) o con cuenta exacta: 16/12/6/10, 720, 121, 467, 21, 30, 0,507297, 77 164, 65 536→302, 62^8 y 26^12. Simulación del problema 1: 200 semillas × 10 000; entre 49,6 % y 52,2 %, 189 arriba de 0,5. Inventados: la apuesta, los ejercicios. No usé Rosen ni Ross (no los abrí).

## muestreo-anova-y-efecto
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Tipos de muestreo, sesgo, no respuesta, tamaño y error de muestreo. | Intuición, tarjetas | openstax-is | §1.2 | Página leída (resumen de la herramienta). |
| 2 | ANOVA: hipótesis, supuestos, sumas de cuadrados, gl. | Formal | openstax-is | §13.1, §13.2 | Páginas leídas. |
| 3 | Welch, d de Cohen y umbrales; apareados. | Formal | openstax-is | §10.1, §10.4 | Páginas leídas. |
| 4 | F crítico 3,89 (2, 12). | Formal | nist-anova | §1.3.6.7.3 | Tabla leída y recalculada por integración (3,885; 2,6: 5,143; 2,27: 3,354). |
| 5 | Comparaciones múltiples, Tukey, Bonferroni, Kruskal-Wallis. | Formal | nist-anova | §7.4.7, §7.4.7.1, §7.4.7.3, §7.4.1 | Páginas leídas. |
| 6 | Riesgo relativo, odds ratio y cuándo se parecen. | Formal | cdc-epi | lección 3, sección 5 | Página archivada leída. |
| 7 | p-valor (misma definición que pruebas-de-hipotesis-ab); posterior bayesiana. | Formal | mit1805 | Reading 17b §7; Reading 11 §3 | 11: PDF, índice e inicio leídos. 17b §7: tomado del tema publicado. |

Script propio: ANOVA, p por integración, q de Tukey por integración (3,773 con 3 y 12; 3,506 con 3 y 27), t apareada y suelta, OR. Falsos positivos sin corregir: 20 semillas × 5 000 (3 grupos 11,4 a 13,3 %; 6 grupos 35,1 a 38,3 %). Consigna de intervalos: 31 semillas con el código del simulador (n = 5: distancia entre medias 0,72 a 2,79; n = 50: 0,39 a 0,73). A/B: potencia teórica 11 % y 90 %. Inventados: turnos, encuesta, apareados y ejercicios. No usé OpenIntro, Lohr ni la declaración de la ASA (su PDF dio 404); PMC pidió verificación de navegador y las páginas de Boston University redirigen: se dejaron. Marco muestral: onu-muestras, cap. 4, §4.1.1, párr. 3 (PDF pasado a texto y leído).
El problema de los aviones de papel no se probó físicamente.

## Pedidos al director
- Ninguno.
