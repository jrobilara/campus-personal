# FUENTES — Electrónica (letra a: temas 1-3)
- Escritor: v2-electronica-a · Fecha: 2026-12-24
- Lectura: OpenStax con WebFetch (devuelve un resumen de la página, no el texto literal); Fiore y Ganssle, texto del PDF completo.

## ohm-y-kirchhoff
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Corriente = carga por segundo; 1 A = 1 C/s; sentido convencional | Formal §Magnitudes | openstax-up2 | §9.1 |
| 2 | V=IR es experimental; óhmicos; diodo no lo es; R cambia con T | Formal §Ohm | openstax-up2 | §9.4 |
| 3 | P = VI = I²R = V²/R; doble V, cuádruple P | Formal §Potencia | openstax-up2 | §9.5 |
| 4 | 9 V y 40 Ω: 225 mA y 2,025 W | Formal §Potencia | fiore-dc | Example 3.3, p. 79 |
| 5 | Nodos = carga, mallas = energía | Formal §Kirchhoff | openstax-up2 | §10.3 |
| 6 | Serie y paralelo; en paralelo circula por todas las ramas | Intuición (Ojo) y Formal | openstax-up2 | §10.2 |
| 7 | Regla del divisor | Formal | fiore-dc | §3.6, p. 82 |
| 8 | LED rojo ~1,8 V, azul/UV 3-4 V | Formal §LED | fiore-semi | pp. 49-50 |
| 9 | Datasheet ejemplo: 50 mA máx. rojo, 10-30 mA de trabajo | Formal §LED | fiore-semi | p. 51 |
| 10 | 5 V, 2,1 V, 330 Ω → 8,8 mA | Formal §LED | fiore-semi | Example 2.7, p. 53 |
| 11 | V = ε − Ir; batería gastada, más r | Profundizar | openstax-up2 | §10.1 |
| 12 | La carga que pasa por un punto por segundo, en amperes (1 A = 1 C/s). | t-corriente-definicion | openstax-up2 | §9.1 |
| 13 | No. Es la misma en todo el lazo; lo que la resistencia consume es energía. | t-corriente-no-se-gasta | openstax-up2 | §9.1 y §10.2 (serie: misma corriente) |
| 14 | Su corriente es proporcional a la tensión, así que la gráfica I contra V es una recta por el origen. | t-ohmico | openstax-up2 | §9.4 |
| 15 | La conservación de la carga. | t-nodos-conservacion | openstax-up2 | §10.3 |
| 16 | La conservación de la energía. | t-mallas-conservacion | openstax-up2 | §10.3 |
| 17 | Menor, porque agregás un camino más para la corriente. | t-paralelo-menor | openstax-up2 | §10.2 |
| 18 | Porque la carga queda en paralelo con la resistencia de abajo y baja el valor equivalente. | t-divisor-cargado | openstax-up2 | §10.2 (paralelo; el divisor cargado es deducción) |
| 19 | Porque es un diodo, no es óhmico. Se usa su caída aproximada y Ohm se aplica a la resistencia en serie. | t-led-no-ohmico | openstax-up2 | §9.4 |
| 20 | Se multiplica por cuatro, porque P = V²/R. | t-potencia-cuadrado | openstax-up2 | §9.5 |
| 21 | Porque su resistencia interna se queda con una caída I·r, y en los bornes queda ε − I·r. | t-resistencia-interna | openstax-up2 | §10.1 |
| 22 | Por la ley de mallas, la resistencia se queda con $9 - 2 = 7$ V. Por Ohm, $R = 7 / 0{,}015 = 466{,}7$ Ω. En la práctica usarías el valor com | e-resistencia-led-9v | fiore-semi | p. 53 |
| 23 | La de abajo y la carga en paralelo dan 5 kΩ. Entonces $V = 5 \cdot 5/(10+5) = 1{,}67$ V. Sin carga habrían sido 2,5 V.  | e-divisor-cargado | openstax-up2 | §10.2 |
| 24 | Vas a poner una resistencia de 100 Ω directamente entre 12 V. ¿Cuál es la potencia nominal más chica de esta lista que la aguanta?  | e-potencia-nominal | openstax-up2 | §9.5 |
| 25 | Primero los datos del LED, después la tensión que sobra, Ohm, el valor real y recién ahí el calor, porque la potencia depende del valor que  | e-orden-resistencia-led | fiore-semi | pp. 51 y 53 (procedimiento, criterio propio) |
| 26 | La potencia solo se reparte igual si las resistencias son iguales; lo que define cada conexión es qué magnitud comparten. | e-parejas-kirchhoff | openstax-up2 | §10.2 y §10.3 |
| 27 | La caída sobre la resistencia te dice cuánta corriente hay. Si es cero, el circuito está abierto en algún lado. | c-led-apagado | fiore-semi | pp. 49-53 (caso armado; Ohm con I=0) |
| 28 | Resolvé los ejercicios 35 y 36 (divisor de tensión), calculando cada tensión con la regla del divisor y comprobando con la ley de mallas que | p-divisores-fiore | fiore-dc | cap. 3, ejercicios 35 y 36 |
| 29 | Armá con 5 V de un cargador USB y una protoboard un divisor con dos resistencias de 10 kΩ. Medí la salida sola, después con una tercera de 1 | p-divisor-medido | openstax-up2 | §10.2 |
| 30 | En serie no hay por dónde desviarse, así que la corriente es una sola. Lo que se reparte es la tensión. | q-serie-corriente | openstax-up2 | §10.2 |
| 31 | Con dos iguales en paralelo, el equivalente es la mitad de una. 200 Ω sería en serie. | q-dos-cien-paralelo | openstax-up2 | §10.2 |
| 32 | P = V²/R, así que al duplicar V la potencia se cuadruplica. La corriente también se duplica, y por eso no alcanza con 2 W. | q-potencia-doble-tension | openstax-up2 | §9.5 |
| 33 | La carga queda en paralelo con la resistencia de abajo y la baja, así que cae la parte de tensión que le toca. | q-divisor-carga | openstax-up2 | §10.2 |
| 34 | En los bornes queda la fem menos I·r. La fem es la de la fuente ideal de adentro. | q-pila-bornes | openstax-up2 | §10.1 |
| 35 | El LED es un diodo, con una curva muy lejos de una recta. Los otros tres cumplen Ohm muy bien. | q-led-ohm | openstax-up2 | §9.4 |

## capacitores-rc-y-rl
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Q=CV, faradio, F grande | Formal | openstax-up2 | §8.1 |
| 2 | U=½CV², U=½LI² | Formal | openstax-up2 | §8.3 y §14.3 |
| 3 | Tensión en C no salta (p. 271); C descargado = corto al inicio (p. 272) | Formal | fiore-dc | pp. 271-272 |
| 4 | Corriente en L no salta | Formal | fiore-dc | p. 303 |
| 5 | Curvas RC, τ=RC, 63,2 % y 36,8 % | Formal | openstax-up2 | §10.5 |
| 6 | Regla de 5τ | Formal | fiore-dc | p. 275 |
| 7 | τ=L/R, curva RL | Formal | openstax-up2 | §14.4 |
| 8 | Flyback y diodo en paralelo con la bobina | Formal | fiore-semi | p. 109 |
| 9 | fc=1/(2πRC) y −3 dB (p. 384); −20 dB/década asintótico (p. 388) | Formal | fiore-ac | pp. 384 y 388 |
| 10 | Desacople del orden de 1 µF en amplificadores, pegado | Formal | fiore-semi | p. 174 |
| 11 | 18 interruptores, 2 apartados (157 ms y 11,3 ms); 16: 1,56 ms promedio, máx. 6,2 ms | Formal | ganssle | "Bounce Stats" |
| 12 | Cubrir 20 ms | Formal | ganssle | "Doing The Math" |
| 13 | Schmitt trigger y resistencia en serie | Formal | ganssle | "An RC Debouncer" |
| 14 | $Q = CV$. | t-carga-capacitor-formula | openstax-up2 | §8.1 |
| 15 | $\tau = RC$, con R en ohms y C en faradios; sale en segundos. | t-tau-rc | openstax-up2 | §10.5 |
| 16 | Alrededor del 63 %. | t-porcentaje-tau | openstax-up2 | §10.5 |
| 17 | La tensión entre sus terminales. | t-no-salta-capacitor | fiore-dc | p. 271 |
| 18 | La corriente que la atraviesa. | t-no-salta-bobina | fiore-dc | p. 303 |
| 19 | Para darle camino a la corriente al cortar y que el pico de tensión no rompa el transistor. | t-diodo-volante | fiore-semi | p. 109 |
| 20 | Porque las pistas tienen resistencia e inductancia, y lejos no puede tapar los picos. | t-desacople-cerca | fiore-semi | p. 174 |
| 21 | La salida queda en el 70,7 % de la entrada, unos −3 dB. | t-fc-pasabajos | fiore-ac | p. 388 |
| 22 | Se achica, porque τ = L/R. | t-tau-rl-r | openstax-up2 | §14.4 |
| 23 | El choque repetido de los contactos al cerrar o abrir, que el micro lee como varias pulsaciones. | t-rebote-boton | ganssle | "Bounce Stats" e introducción |
| 24 | $\tau = 47\,000 \cdot 10 \times 10^{-6} = 0{,}47$ s.  | e-tau-rc | openstax-up2 | §10.5 |
| 25 | $9 \cdot e^{-2} = 9 \cdot 0{,}1353 = 1{,}22$ V.  | e-tension-descarga | openstax-up2 | §10.5 |
| 26 | La corriente es cada vez menor porque queda menos diferencia de tensión sobre la resistencia; la curva es exponencial, rápida al principio y | e-carga-lineal | openstax-up2 | §10.5 |
| 27 | El capacitor guarda energía según su tensión y la bobina según su corriente. | e-parejas-elementos | openstax-up2 | §8.3, §10.5, §14.3, §14.4 |
| 28 | La causa es la inercia de la corriente, el efecto es la sobretensión, y el que la sufre es la llave. | e-orden-pico-bobina | fiore-semi | p. 109 |
| 29 | Cuando hay una bobina, el corte es el momento peligroso. El diodo de rueda libre va de serie, no después. | c-reset-al-apagar-rele | fiore-semi | pp. 109 y 174 (caso inventado) |
| 30 | Resolvé problemas de circuitos RC del capítulo 10 (carga y descarga), calculando τ y la tensión a 1, 2 y 5 τ, y dibujá la curva a mano. | p-rc-openstax | openstax-up2 | problemas 49-57 |
| 31 | Armá con tres pilas (4,5 V) un LED con su resistencia y, en paralelo con ese conjunto, un capacitor electrolítico de 1000 µF (respetá la pol | p-led-capacitor | openstax-up2 | §10.5 |
| 32 | Es 1 − 1/e ≈ 63,2 %. El 37 % es lo que queda en la descarga. | q-63-por-ciento | openstax-up2 | §10.5 |
| 33 | τ = RC es proporcional a C. | q-tau-doble-capacidad | openstax-up2 | §10.5 |
| 34 | Su tensión no puede saltar, y vale 0, así que no hay tensión sobre él. Abierto es como queda al final. | q-capacitor-primer-instante | fiore-dc | p. 272 |
| 35 | A 5τ queda menos del 1 % por cargar. A 1τ va por el 63 %. | q-cinco-tau | fiore-dc | p. 275 |
| 36 | El capacitor casi cortocircuita esas frecuencias. Ojo que sale chica, no desaparece por completo. | q-pasabajos-alta | fiore-ac | p. 388 |
| 37 | U = ½CV², con la tensión al cuadrado. | q-energia-doble-tension | openstax-up2 | §8.3 |

## alterna-y-rlc
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | La red alterna a 50 o 60 Hz según el país | Intuición | openstax-up2 | §15.1 |
| 2 | Eficaz = continua equivalente; Vp/√2 para senoide; cada forma su factor | Formal | fiore-ac | pp. 23-24 |
| 3 | Los valores de la red se dan como eficaces | Formal | openstax-up2 | §15.4 |
| 4 | X_C y X_L; C baja y L sube con f | Formal | fiore-ac | pp. 31-32 |
| 5 | Z, φ, I=V/Z, fasores | Formal | openstax-up2 | §15.3 |
| 6 | Resonancia: X_L = X_C | Formal | fiore-ac | p. 296 |
| 7 | Z=R mínima, I máxima en fase; Q alto separa emisoras | Formal | openstax-up2 | §15.5 |
| 8 | BW a media potencia; Q=f0/BW | Formal | fiore-ac | p. 298 |
| 9 | Q=ω0L/R en serie | Formal | openstax-up2 | §15.5 |
| 10 | P=VIcosφ; L y C no consumen en promedio | Formal | openstax-up2 | §15.4 |
| 11 | Factor de potencia; corrección con reactancia opuesta | Formal | fiore-ac | pp. 274 y 286 |
| 12 | Pasabajos (p. 388) y pasaaltos (p. 384) | Formal | fiore-ac | pp. 384-388 |
| 13 | $V_{ef} = V_p / \sqrt{2}$, unos 0,707 veces el pico. | t-eficaz-senoide | fiore-ac | pp. 23-24 |
| 14 | La tensión continua que daría la misma potencia en una resistencia. | t-eficaz-significado | fiore-ac | p. 23 |
| 15 | Baja, porque $X_C = 1/(2\pi f C)$. | t-reactancia-capacitor | fiore-ac | p. 32 |
| 16 | Sube, porque $X_L = 2\pi f L$. | t-reactancia-bobina | fiore-ac | p. 32 |
| 17 | La corriente, un cuarto de ciclo. | t-fase-capacitor | fiore-ac | p. 31 |
| 18 | $Z = \sqrt{R^2 + (X_L - X_C)^2}$. | t-impedancia-rlc | openstax-up2 | §15.3 |
| 19 | Solo R, porque las reactancias se cancelan. | t-resonancia-z | openstax-up2 | §15.5 |
| 20 | $f_0 = 1/(2\pi\sqrt{LC})$. | t-f0 | openstax-up2 | §15.5 |
| 21 | Angosto, porque BW = f₀/Q. | t-q-ancho-banda | fiore-ac | p. 298 |
| 22 | El coseno del desfasaje entre tensión y corriente, o sea P dividido S. | t-cos-phi | fiore-ac | p. 274 |
| 23 | $V_{ef} = 17/\sqrt2 = 12{,}02$ V.  | e-eficaz-pico | fiore-ac | p. 24 |
| 24 | $X_L - X_C = 40$ Ω y $Z = \sqrt{30^2 + 40^2} = 50$ Ω.  | e-impedancia-rlc | openstax-up2 | §15.3 |
| 25 | $LC = 10^{-2} \cdot 10^{-7} = 10^{-9}$, $\sqrt{LC} = 31{,}6$ µs y $f_0 = 1/(2\pi \cdot 31{,}6\times10^{-6}) = 5033$ Hz.  | e-resonancia-lc | openstax-up2 | §15.5 |
| 26 | En un receptor con bobina fija querés pasar de una emisora de frecuencia alta a una más baja. ¿Qué hacés con el capacitor? | e-mas-capacidad-resonancia | openstax-up2 | §15.5 |
| 27 | Sin las reactancias no hay Z y sin Z no hay corriente. | e-orden-f0 | openstax-up2 | §15.3 |
| 28 | Resolvé problemas de RLC serie del capítulo 15, calculando las reactancias, Z, la corriente y el desfasaje, y dibujá el diagrama de fasores  | p-rlc-openstax | openstax-up2 | problemas 24-29 y 36-42 |
| 29 | Armá un filtro pasabajos con 10 kΩ y 100 nF (corte teórico de 159 Hz). Meté senoides de distintas frecuencias con la salida de audio de la P | p-filtro-pc | fiore-ac | p. 388 |
| 30 | Es el eficaz. El pico es unos 311 V, y el promedio de una senoide en un ciclo entero es cero. | q-eficaz-220 | openstax-up2 | §15.4 |
| 31 | X_C = 1/(2πfC), inversamente proporcional a la frecuencia. La que se duplica es la de la bobina. | q-xc-doble-frecuencia | fiore-ac | p. 32 |
| 32 | Queda solo R, que limita la corriente. Se cancelan las reactancias, no la corriente. | q-resonancia-corriente | openstax-up2 | §15.5 |
| 33 | La corriente y la tensión están a 90°, cos φ = 0. Absorbe y devuelve la misma energía. | q-capacitor-potencia | openstax-up2 | §15.4 |
| 34 | Q = f₀/BW = 1000/100. | q-q-banda | fiore-ac | p. 298 |
| 35 | P = V·I·cos φ, así que con cos φ chico hace falta más I. | q-factor-potencia-bajo | fiore-ac | p. 286 |

### Agregado en la ronda 1 de corrección
| Afirmación | Tema | Fuente | Ubicación |
|---|---|---|---|
| Potencia nominal a 70 °C; baja hasta cero a 155 °C | ohm-y-kirchhoff | yageo-cfr | curva de reducción |
| "Elegir al menos el doble" y "puede quemar": criterio propio | ohm-y-kirchhoff | — | — |
| Tensión domiciliaria 220 V | alterna-y-rlc | res-618-99 | considerandos |
| Transporte: 50 Hz ±0,2 Hz | alterna-y-rlc | res-137-92 | Anexo 16, §2.1(a) |
| LC paralelo: pico de Z, fase 0, f0 con Q≥10, tanque pasabanda | alterna-y-rlc | fiore-ac | §8.3, pp. 313-314 |
| Capacitor no polarizado y 10 W en 10 Ω: aviso propio | alterna-y-rlc | — | — |

### Fuentes
- `yageo-cfr`: Yageo, CFR Series, V.2 (2023), PDF en cdn.sparkfun.com.
- `res-618-99` y `res-137-92`: argentina.gob.ar/normativa.
- `openstax-up2`: OpenStax, University Physics Vol. 2, web libre (secciones §8.1, 8.3, 9.1, 9.4, 9.5, 10.1-10.3, 10.5, 14.3, 14.4, 15.3-15.5 abiertas).
- `fiore-dc`: J. M. Fiore, DC Electrical Circuit Analysis, v1.0.14 (2025), PDF de www2.mvcc.edu.
- `fiore-ac`: J. M. Fiore, AC Electrical Circuit Analysis, v1.1.13 (2025), PDF de www2.mvcc.edu (pág. impresa = pág. del PDF).
- `fiore-semi`: J. M. Fiore, Semiconductor Devices, v2.0.10 (2026), PDF de www2.mvcc.edu.
- `ganssle`: J. G. Ganssle, A Guide to Debouncing, rev. 3 (2008), copia en my.eng.utah.edu (ganssle.com redirige al inicio). Artículo de autor: sin marca académica.

### Números y casos inventados o propios
- Casos del LED, del botón que cuenta cuatro y de la radio (bobina de 250 µH; 291 pF y 101 pF): ilustrativos, calculados con script.
- LED con 2 V de caída y 220 Ω (13,6 mA, 41 mW); pila de 9 V con r = 2 Ω; umbral de 0,5 en el rebote (33 kΩ → 22,9 ms; 10 kΩ → 6,9 ms).
- Cuentas de ejemplo (1,25 mJ, 0,72 mJ, 1,59 kHz, Q = 1 y 10, 100 V en resonancia, 159 Ω): propias sobre las fórmulas citadas.
- Ejercicios, trivia, casos de guardia y analogías: redacción propia.

## Pedidos al director
- 220 V y 50 Hz: resoluciones 618/99 y 137/92 leídas; no se comprobó que sigan vigentes.
- El problema `p-filtro-pc` usa la salida de audio de la PC: baja tensión.
