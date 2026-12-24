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

## transistores-como-llave
| # | Afirmación clave (paráfrasis) | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Máximo absoluto 40 mA por pin | CasoReal, q-pin-maximo | ds-atmega328p | §28.1 | PDF leído |
| 2 | BJT saturado como llave; β forzada ≈ 10; ejemplo 4.3 (915 µA, 9,7 mA) | Formal | fiore-semi | §4.7, p. 106-108 | PDF leído |
| 3 | Compuerta aislada; tensión de umbral | Intuicion | fiore-semi | §12.4, p. 332-333 | PDF leído |
| 4 | Diodo de rueda libre y pico inductivo | Formal, caso, e-orden | fiore-semi | §4.7, p. 109 | PDF leído |
| 5 | VCE(sat) máx 1,0 V a 500 mA con 50 mA de base | Formal | ds-p2n2222a | tabla de características ON | PDF leído |
| 6 | Modelos S y SR; RON | Formal | mit6002-llave | clase 5 | PDF leído |
| 7 | RDS(on) 22/25/35 mΩ a 10/5/4 V; umbral 1-2 V a 250 µA; nivel lógico | Formal, Ojo | ds-irlz44n | características estáticas | PDF leído. No especifica 3,3 V |
| 8 | Resistencia serie de compuerta y velocidad | Formal | ti-compuerta | sección de resistencia serie | PDF leído |
| 9 | Resistencia compuerta-fuente en el arranque | Formal, t-pulldown | ti-compuerta | §3.5 | PDF leído. El texto la justifica por dv/dt al energizar |
| 10 | NMOS en lado alto necesita compuerta sobre la fuente | Formal | ti-loadswitch | §3.1 | PDF leído |
| 11 | CMOS: redes complementarias, sin consumo en reposo ideal | Profundizar | mit6004-cmos | unidad 3 | Página leída |

Números propios: motor de 6 V y 500 mA, relé de 80 mA, tira de 2 A, valores 220 Ω y 100 kΩ. Calculados con script. El P2N2222A es la versión de onsemi del 2N2222: el orden de patas cambia entre fabricantes.
