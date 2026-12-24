# FUENTES — Electrónica (b): temas 4, 5 y 6
- Escritor: electronica-b · Fecha: 2026-12-24

## diodos-y-fuentes
| # | Afirmación clave (paráfrasis) | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | 50 Hz es la frecuencia nominal de la red | CasoReal | se-frecuencia | Anexo 16, §2.1 a) | Texto de la norma (curl) |
| 2 | Juntura PN: franja sin portadores; directa conduce, inversa no | Intuicion | fiore-semi | §2.2, p. 30-32 | PDF leído |
| 3 | Puente aprovecha los dos semiciclos; capacitor en paralelo; rizado crece con la corriente | Intuicion, t-puente-dos-diodos | fiore-semi | §3.2, p. 63-74 | PDF leído |
| 4 | Sobre unos 50 V de alterna hay riesgo de lesión | Ojo | hse-tension | FAQ de electricidad | Página leída |
| 5 | Shockley, n entre 1 y 2, V_T ≈ 26 mV | Formal, Profundizar | fiore-semi | §2.2, p. 32-33 | PDF leído |
| 6 | Punto de trabajo = curva y recta de carga | Formal, p-recta-de-carga | mit6002-nolineal | Lecture 6, método 2 | PDF de la clase leído |
| 7 | Modelos simplificados del diodo | Formal | fiore-semi | §2.4 | PDF leído |
| 8 | Caídas: Si 0,7; Schottky 0,2-0,3; LED 1,8 a 3-4; Zener en inversa | tabla, t-schottky, q-zener | fiore-semi | §2.5, p. 47-54 | PDF leído |
| 9 | En el puente caen dos diodos | Formal, e-salida-puente | fiore-semi | §3.2, p. 74 | PDF leído |
| 10 | Recarga a 2f; ΔV ≈ I/(f_r C) con rizado chico | Formula, e-capacitor-para-rizado, q-reducir-rizado | uky-rizado | diap. 17 (derivación) y onda completa | PDF leído. La diapositiva lo escribe como Vp/(f R C) con f = frecuencia de pulsos; acá I = Vp/R y f_r = 100 Hz |
| 11 | Dropout 2 V a 1 A | Formal, t-dropout | ti-lm340 | §6.6 | PDF leído |
| 12 | θJA 54 °C/W (nota) y 23,9 (tabla); apagado térmico sobre 150 °C | Formal, caso, p-termica-7805 | ti-lm340 | §6.1 nota 3; §6.4 | PDF leído. La hoja se contradice: está dicho en el texto |
| 13 | Conmutado: realimentación, bobina y capacitor | Formal | fiore-semi | §15.4, p. 397-398 | PDF leído |
| 14 | LM2596 5 V: 80 % típico, 12 V y 3 A | Formal, t-conmutada-frio | ti-lm2596 | §7.6 | PDF leído |
| 15 | Schottky en serie protege contra polaridad invertida | Formal, q-protege-polaridad | ti-polaridad | §2.1 | PDF leído |

Números propios (ejemplos): 12 V eficaces, 1000 µF, 100 mA, 500 mA, el caso de la batería de 12 V y los valores de los ejercicios. Calculados con script.
