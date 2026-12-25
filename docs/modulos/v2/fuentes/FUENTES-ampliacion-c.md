# FUENTES — Ampliación de v1 (escritor c)
- Fecha: 2026-12-25 · Temas: matematica-fisica/campos-electromagneticos (9), probabilidad-estadistica/combinatoria (5) y muestreo-anova-y-efecto (6)

## campos-electromagneticos
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Bobina en la base de carga; funciona por inducción. | Caso | openstax-up2 | introducción del cap. 14 | Página leída. |
| 2 | Qi: hasta 5 W entre 110 y 205 kHz; el secundario se sintoniza a la frecuencia de trabajo. | Caso, Intuición | lu-carga | §IV.A.1 y §II.A.1 | PDF pasado a texto y leído. |
| 3 | Coulomb, campo, superposición, líneas de campo. | Intuición, Formal | openstax-up2 | §5.3, §5.4, §5.6 | Páginas leídas. |
| 4 | Flujo, Gauss, tres simetrías, hilo infinito, conductores. | Formal, Profundizar | openstax-up2 | §6.1 a §6.4 | Páginas leídas. |
| 5 | Potencial, E = −dV/dx, capacitor, energía, κ del papel 3,7. | Formal, problemas | openstax-up2 | §7.2, §7.4, §8.1, §8.3, §8.5 (tabla 8.1) | Páginas leídas. |
| 6 | Fuerza magnética, sin trabajo, Biot-Savart, cable, paralelos, Ampère, solenoide, campo terrestre. | Formal | openstax-up2 | §11.2 a §11.4, §12.1 a §12.6 | Páginas leídas. |
| 7 | Faraday, Lenz, campo inducido no conservativo, inductancia, energía, RL. | Formal | openstax-up2 | §13.1, §13.2, §13.4, §14.1 a §14.4 | Páginas leídas. |
| 8 | Maxwell y ondas. | Formal | openstax-up2 | §16.1, §16.2 | Páginas leídas. |

Números: script propio (Python puro). Las líneas del SVG salen de integrar el campo de dos cargas puntuales con un script. Inventados: cargas, bobinas, Φ₀ = 2 µWb y todos los datos de ejercicios. La regla de sentido de la espira se dedujo con la mano derecha. No usé MIT 8.02 ni Purcell y Morin. El simulador de líneas de campo sigue sin existir (pedido ya anotado en el plan).
Prácticas: no se hicieron físicamente; solo se calcularon.

## combinatoria
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Reglas de suma, producto, división, subconjuntos, donas, anagramas, Pascal. | Intuición, Formal | mcs | §14.2, §14.4 a §14.6, §14.10 | PDF pasado a texto (índice y §14.2, §14.5, §14.6 leídos; el resto, ubicados por sección). |
| 2 | Producto aunque las opciones dependan; inclusión-exclusión de dos; permutaciones y combinaciones. | Intuición, Formal | mit1805 | §2.3.1, §2.3.2, §2.4 | PDF pasado a texto y leído entero. |
| 3 | Palomar generalizado; inclusión-exclusión de tres. | Formal, ejercicios | mcs | §14.8, §14.9 | Texto del PDF. |
| 4 | Cumpleaños, supuestos, raíz de d, colisiones de hash. | Caso, Formal | mcs | §16.4 | Texto del PDF. |
| 5 | Contraseñas elegidas por personas, largo y listas de bloqueo. | Formal | nist-63b | Appendix A | Página leída con resumen de la herramienta. |

Números comprobados enumerando con un script (itertools) o con cuenta exacta: 16/12/6/10, 720, 121, 467, 21, 30, 0,507297, 77 164, 65 536→302, 62^8 y 26^12. Simulación del problema 1: 200 semillas × 10 000; entre 49,6 % y 52,2 %, 189 arriba de 0,5. Inventados: la apuesta, los ejercicios. No usé Rosen ni Ross (no los abrí).
