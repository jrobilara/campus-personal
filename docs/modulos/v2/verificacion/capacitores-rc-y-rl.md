# Verificación F4: Circuitos RC y RL: el tiempo entra en juego

- **Tema:** `electronica/capacitores-rc-y-rl`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO

**Método.** Texto original: PDF de Fiore (DC, AC, Semiconductor) y Ganssle bajados con WebFetch y pasados a texto con `pdftotext` (página citada = página del PDF); OpenStax por WebFetch pidiendo frases literales de cada sección. Cuentas, ejercicios y trivia recalculados con Python. Los componentes de estos simuladores no están en este worktree: las props y consignas se contrastaron contra `CONTRATO-V2.md` §9 y el esquema de ahí, no en pantalla. Sin build.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Q = CV; 1 F enorme | openstax-up2 | §8.1 | ✅ | |
| 2 | U = ½CV², ½LI²; 1,25 mJ y 0,72 mJ | openstax-up2 | §8.3, §14.3 | ✅ | |
| 3 | La tensión del capacitor no salta | fiore-dc | p. 271 | ✅ | |
| 4 | Capacitor descargado = corto al inicio | fiore-dc | p. 271 | ❌ | está en p. 272. Ver H2 |
| 5 | La corriente de la bobina no salta | fiore-dc | p. 303 | ✅ | |
| 6 | Curvas RC, τ = RC, 63,2 / 36,8 % | openstax-up2 | §10.5 | ✅ | 3,16 V a 1 s |
| 7 | Regla de 5τ, queda < 1 % | fiore-dc | p. 275 | ✅ | 0,67 % |
| 8 | τ = L/R y curva RL; 1 ms, 120 mA, 75,9 mA | openstax-up2 | §14.4 | ✅ | |
| 9 | Pico inductivo y diodo | fiore-semi | p. 109 | ✅ | sobre un motor |
| 10 | fc = 1/(2πRC), 70,7 % (−3 dB) | fiore-ac | p. 388 | ❌ | fórmula y −3 dB están en p. 384. Ver H3 |
| 11 | −20 dB por década; 1,59 kHz | fiore-ac | p. 388 | ⚠️ | asintótico. Ver H4 |
| 12 | Desacople ~1 µF, cerca | fiore-semi | p. 174 | ✅ | ver H6 |
| 13 | 16 de 18: 1,56 ms, máx. 6,2 ms; uno 157 ms | ganssle | Bounce Stats | ⚠️ | ver H6 |
| 14 | Cubrir 20 ms | ganssle | Doing The Math | ✅ | |
| 15 | Schmitt trigger y resistencia en serie | ganssle | An RC Debouncer | ✅ | |
| 16 | t = −τ ln(1−u); 29 ms; 22,9 y 6,9 ms | cálculo | — | ✅ | |
| 17 | e-tau-rc 0,47 s; e-tension-descarga 1,22 V; errores comunes | openstax-up2 | §10.5 | ✅ | |
| 18 | e-carga-lineal, e-parejas-elementos, e-orden-pico-bobina | varias | — | ✅ | un solo orden y pareja |
| 19 | Trivia (6): correctas e incorrectas | varias | — | ⚠️ | ninguna opción defendible; q-capacitor-primer-instante: p. 272 (H2) |
| 20 | Caso c-reset-al-apagar-rele | fiore-semi | pp. 109, 174 | ❌ | la lección se lee al revés. Ver H1 |
| 21 | p-rc-openstax | openstax-up2 | §10.5 | ❌ | esa página no tiene problemas. Ver H5 |
| 22 | p-led-capacitor | openstax-up2 | §10.5 | ⚠️ | ver H6 |
| 23 | Props y consignas (rc, rl, filtro) | CONTRATO-V2 §9 | §9.3 | ⚠️ | en rango y contestables; filtro, ver H4 |
| 24 | Materia 3634 | unlam-planes.md | — | ✅ | |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): la lección del caso manda el diodo en serie.** `practica.yaml` c-reset-al-apagar-rele, `leccion`: "El diodo de rueda libre va de serie, no después." En electrónica "va de serie" se lee "va en serie", justo la opción que el caso marca `mal`; montado así no hay camino para la corriente y el transistor puede romperse. Corrección: "El diodo de rueda libre va en paralelo con la bobina, al revés, y se pone desde el primer armado, no después."

**H2 (medio): página equivocada.** "Capacitor descargado = cortocircuito" no está en la p. 271 (ahí, que la tensión no salta) sino en la p. 272 (§8.3, regla 8.8). Afecta `tema.mdx` §Capacitor y bobina, `q-capacitor-primer-instante` y el frontmatter.

**H3 (medio): la p. 388 no respalda la fórmula.** La p. 388 (Lag Network) da corte donde Xc = R y −20 dB/década; `fc = 1/(2πRC)` y los 3 dB están en la p. 384. Corrección: `loc="§10.3, pp. 384 y 388"` (también frontmatter).

**H4 (medio): la consigna del filtro contradice el texto.** De fc a 10·fc la ganancia pasa de −3,01 a −20,04 dB: se pierden 17 dB, y el texto dice "arriba cae unos 20 dB por cada vez que multiplicás por diez". Corrección: "muy por encima del corte, cae unos 20 dB por década", o pedir en la consigna comparar 10·fc con 100·fc.

**H5 (medio): problema que no se puede hacer desde el enlace.** La página §10.5 no tiene problemas. Están en https://openstax.org/books/university-physics-volume-2/pages/10-problems, sección 10.5, números 49 a 57.

**H6 (menor): precisiones.** (a) Ganssle apartó dos muestras, no una: la de 157 ms y otra de 11,3 ms. (b) 1 µF es el ejemplo de Fiore en amplificadores; en integrados digitales lo habitual es 100 nF cerámico (conocimiento propio, sin fuente abierta). (c) p-led-capacitor no fija la resistencia: con 330 Ω τ ≈ 0,33 s, difícil de contar; sugerir 1 kΩ o más.

## Cierre de ronda 2 (2026-12-24, `git show 7469d3d`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (7469d3d) | La lección dice en paralelo, antiparalelo, nunca en serie |
| H2 | CERRADO (7469d3d) | p. 272 en texto, trivia y frontmatter |
| H3 | CERRADO (7469d3d) | pp. 384 y 388; la p. 384 trae la fórmula de fc y los 3 dB |
| H4 | CERRADO (7469d3d) | 10·fc = −20,04 dB y 100·fc = −40,00 dB: la consigna da 20 dB, dentro del rango del simulador; los 17 dB desde fc están aclarados |
| H5 | CERRADO (7469d3d) | `10-problems`, 49 a 57 |
| H6 | CERRADO (7469d3d) | Dos muestras apartadas como en Ganssle; 1 µF acotado a los amplificadores del libro; 1 kΩ y 1000 µF dan τ = 1 s |

Hallazgos nuevos: ninguno. El YAML parsea.

**Estado del tema: APROBADO** · 0 abiertos
