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

## amplificadores-operacionales
| # | Afirmación clave (paráfrasis) | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Ganancia a lazo abierto de decenas de miles (70-140 V/mV típ.) | Intuicion | ds-lm358 | §5.5, AOL | PDF leído |
| 2 | Ideal: sin corriente de entrada, v+=v−, salida sin resistencia; saturación cerca de los rieles | Formal, q-entradas, q-salida | ti-oafe | §3.1 | PDF leído |
| 3 | No inversor, inversor, masa virtual, seguidor, sumador, diferencial | Formal, ejercicios | ti-oafe | §3.2 a §3.5 | PDF leído |
| 4 | Salida: cerca de V+ − 1,4 V (1 mA) | Formal, caso, q-lm358-arriba | ds-lm358 | §5.5, output swing | PDF leído |
| 5 | Offset máximo 3 mV a 25 °C (versiones A/B) | Formal, t-offset | ds-lm358 | portada | PDF leído |
| 6 | GBW 1,2 MHz y SR 0,5 V/µs típicos (LM358B) | Formal | ds-lm358 | §5.5 | PDF leído |
| 7 | GBW constante en realimentación de tensión; definición de slew rate | Formal, t-gbw | ti-oafe | §11.3.15 y §11.3.12 | PDF leído |
| 8 | Fuente simple y referencia intermedia | Formal | ti-oafe | §4.1 | PDF leído |
| 9 | Realimentación positiva, comparador, histéresis, umbrales ±Vs·R1/(R1+R2) | Formal, t-histeresis | mit6002-positiva | clase 21 | PDF leído |
| 10 | Salida de colector abierto con pull-up | Formal, t-colector | ds-lm393 | §6 | PDF leído |
| 11 | Ganancia a lazo cerrado A/(1+Aβ) | Profundizar | ti-oafe | §5.3 | PDF leído (forma canónica) |

Números propios: sensor de 3 mV, 99 kΩ/1 kΩ (99 kΩ no es valor comercial de una sola resistencia: se arma con serie), ±9 V, ±12 V. Calculados con script.

## Pedidos al director
- El worktree tiene todavía el esquema v1: exige ≥1 materia y no conoce `trivia`, `ordenar`, `emparejar`, `academica` ni `SimSemiconductor`. Los tres temas están escritos contra CONTRATO-V2 y no validan hasta que entre ese código. No se corrió ningún build.
- El área `electronica` no está en `areas.yaml` de este worktree.

## Correcciones de la ronda 1 (reemplazan las filas que contradigan)
| Tema | Afirmación | Fuente | Ubicación |
|---|---|---|---|
| diodos | 7,5 V mínimos de entrada del 7805; capacitores 0,22 y 0,1 µF | ti-lm340 | §6.6 y nota 1; §8.2.1 |
| diodos | VF máx a 1 A: 0,6 V (1N5819), 1,1 V (1N4001) | ds-1n5819, ds-1n4001 | características eléctricas |
| diodos | Electrolítico polarizado; no exceder tensión | chemicon | puntos 2 y 3 |
| diodos | La llave abierta o cerrada casi no disipa (t-conmutada-frio) | fiore-semi | §14.2, p. 367 |
| transistores | 1N4001: 1 A, 30 A de pico, 50 V | ds-1n4001 | máximos absolutos |
| transistores | Ejemplo 0,8 A en marcha, 2 A al arrancar | ti-drv8833 | §8.2.1. La cota V/R es ley de Ohm con el rotor quieto |
| transistores | Llave de lado alto a la alimentación, de lado bajo a masa | ti-motor | §2 |
| transistores | Consumo al conmutar y fugas en reposo | mit6004-energia | c8s1 |
| operacionales | LM358 común: offset 7 mV máx, GBW 0,7 MHz, SR 0,3 V/µs, entrada hasta V+ − 1,5 (− 2) | ds-lm358 | §5.7 |
| operacionales | Entrada no menor a −0,3 V | ds-lm358 | §5.1 |
| operacionales | Instrumentación: alta impedancia de entrada | ti-oafe | §12.2 |
| operacionales | INA125: G = 4 + 60 kΩ/RG, fuente simple, referencia 2,5 V | ds-ina125 | ecuación 1 y "single supply operation" |

Cuenta propia: peor caso de modo común del diferencial con 1 % (≈ 4·0,01·100/101 · 2,5 V ≈ 0,1 V).
