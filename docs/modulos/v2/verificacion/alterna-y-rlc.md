# Verificación F4: Corriente alterna, impedancia y resonancia

- **Tema:** `electronica/alterna-y-rlc`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO

**Método.** Texto original: PDF de Fiore (DC, AC, Semiconductor) y Ganssle bajados con WebFetch y pasados a texto con `pdftotext` (página citada = página del PDF); OpenStax por WebFetch pidiendo frases literales de cada sección. Cuentas, ejercicios y trivia recalculados con Python. Los componentes de estos simuladores no están en este worktree: las props y consignas se contrastaron contra `CONTRATO-V2.md` §9 y el esquema de ahí, no en pantalla. Sin build.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Senoide; red a 50 o 60 Hz | openstax-up2 | §15.1 | ✅ | |
| 2 | Eficaz = continua equivalente; Vp/√2 | fiore-ac | pp. 23-24 | ✅ | |
| 3 | La red se da en eficaces; 311 V; 8,49 V | openstax-up2 | §15.4 | ✅ | dice "110 V ... rms" |
| 4 | X_C, X_L; 159 Ω | fiore-ac | pp. 31-32 | ✅ | |
| 5 | Z, φ, I = V/Z, fasores; 50 V | openstax-up2 | §15.3 | ✅ | |
| 6 | XL 31,4; XC 318,3; Z 303,8; 32,9 mA; −70,8° | cálculo | — | ✅ | |
| 7 | Resonancia serie X_L = X_C | fiore-ac | p. 296 | ✅ | |
| 8 | f0, Z = R mínima, I máxima en fase | openstax-up2 | §15.5 | ⚠️ | solo serie. Ver H1 |
| 9 | BW a media potencia, Q = f0/BW | fiore-ac | p. 298 | ✅ | |
| 10 | Q = ω0L/R; 159,2 Hz; Q 1 y 10 | openstax-up2 | §15.5 | ✅ | |
| 11 | 100 V en L y C con 10 V | cálculo | — | ⚠️ | cuenta bien; ver H2 |
| 12 | P = VI cos φ; L y C no consumen | openstax-up2 | §15.4 | ✅ | |
| 13 | Factor de potencia y corrección | fiore-ac | pp. 274, 286 | ✅ | |
| 14 | Pasabajos | fiore-ac | p. 388 | ✅ | |
| 15 | Pasaaltos | fiore-ac | p. 388 | ❌ | está en pp. 384-386. Ver H3 |
| 16 | CasoReal: 291 pF y 101 pF con 250 µH | cálculo | — | ✅ | ver H1 |
| 17 | e-eficaz-pico, e-impedancia-rlc, e-resonancia-lc y errores comunes | varias | — | ✅ | 12,02 V; 50 Ω; 5033 Hz |
| 18 | e-mas-capacidad-resonancia, e-orden-f0 | openstax-up2 | §15.3, 15.5 | ✅ | única correcta y orden |
| 19 | Trivia (6): correctas e incorrectas | varias | — | ⚠️ | ninguna defendible; fuente de q-eficaz-220, ver H5 |
| 20 | Tarjetas (10) | varias | — | ✅ | |
| 21 | p-rlc-openstax | openstax-up2 | cap. 15 | ❌ | el enlace no tiene problemas. Ver H4 |
| 22 | p-filtro-pc (159 Hz) | fiore-ac | p. 388 | ✅ | baja tensión |
| 23 | Props y consignas (rlc, pasa-altos) | CONTRATO-V2 §9 | §9.3, 9.4 | ✅ | en rango; con 10 Ω, I = 1 A |
| 24 | Materia 3634 | unlam-planes.md | — | ✅ | |

**Estado del tema: OBSERVADO** (5 abiertos).

## Hallazgos abiertos
**H1 (medio): falta la resonancia en paralelo, que es la de la radio del caso.** El caso es una radio sintonizada (el tanque de antena típico es LC en paralelo) y el tema afirma sin calificar, en la tarjeta `t-f0` y la intuición, el comportamiento del serie: Z mínima e I máxima. En paralelo es al revés (Z máxima, corriente de fuente mínima). Corrección: una frase que lo diga y aclare que la fórmula de f0 ideal coincide; fuente fiore-ac §8.3, desde p. 310.

**H2 (medio): aviso de armado incompleto.** §Profundizar: "Si armás un RLC, elegí componentes que aguanten esa tensión". Con 10 µF lo que hay a mano suele ser un electrolítico, que en alterna puede calentarse y reventar; y con 1 A la resistencia de 10 Ω disipa 10 W. Corrección: pedir capacitor no polarizado y potencia suficiente, o armarlo con mucha menos corriente (conocimiento propio, sin fuente abierta).

**H3 (medio): cita del pasaaltos.** La p. 388 es la red pasabajos (solo menciona que es la otra "invertida"). El pasaaltos (Lead Network) está en pp. 384-386. Corrección: `loc="§10.3, p. 384"` en la segunda cita y en el frontmatter.

**H4 (medio): problema que no se puede hacer desde el enlace.** Los problemas están en https://openstax.org/books/university-physics-volume-2/pages/15-problems: §15.3 números 24-29, §15.5 números 36-42.

**H5 (menor): fuente de q-eficaz-220.** Fiore pp. 23-24 no habla del enchufe; OpenStax §15.4 sí dice que la tensión domiciliaria es eficaz.

## Propuesta (no es hallazgo): fuente oficial para 220 V / 50 Hz
- 220 V: Resolución 618/99, Secretaría de Industria, Comercio y Minería (considerando: la tensión de distribución domiciliaria es de 220 volt). https://www.argentina.gob.ar/normativa/nacional/norma-59641/texto
- 50 Hz: Resolución 137/92, Anexo 16, §2.1(a): frecuencia nominal 50 Hz ±0,2 Hz, referida al sistema de transporte. https://www.argentina.gob.ar/normativa/recurso/74669/res137-92ANEXO16-g/htm
- No comprobé la vigencia de ninguna de las dos.

## Cierre de ronda 2 (2026-12-24, `git show 7469d3d`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (7469d3d) | Fiore AC pp. 313-314: pico de impedancia, fase 0, f0 igual con Q ≥ 10 y algo menor con Q bajo, tanque como pasabanda. Tarjeta `t-resonancia-paralelo` correcta. Queda H6 |
| H2 | CERRADO (7469d3d) | Pide no polarizado, menos tensión y avisa los 10 W |
| H3 | CERRADO (7469d3d) | §10.3, p. 384 |
| H4 | CERRADO (7469d3d) | `15-problems`: 24-29 (§15.3) y 36-42 (§15.5). Bajo §15.5 llega al 43, que es un dispositivo de circuito desconocido, no un RLC dado: bien excluido |
| H5 | CERRADO (7469d3d) | q-eficaz-220 cita openstax §15.4 |

Las resoluciones 618/99 (220 V, considerandos) y 137/92 SE, Anexo 16 §2.1(a) (50 Hz ±0,2 Hz, transporte) se citan como lo que son, sin afirmar vigencia (volví a abrir la 137/92: Secretaría de Energía, 30-11-1992).

## Hallazgos abiertos
**H6 (menor, nuevo): dos cosas sin respaldo en el texto agregado.** (a) `tema.mdx` §En paralelo es al revés: "La sintonía de una radio sencilla como la del caso suele armarse así" no lleva cita, y las pp. 313-314 no hablan de radios (la sugerencia fue mía, sin fuente). Corrección: borrar la oración o citar una fuente que lo diga. (b) `practica.yaml` `t-f0` ahora dice "en serie o en paralelo" y sigue citando openstax §15.5, que trata el serie. Corrección: `fuente: fiore-ac`.

**Estado del tema: OBSERVADO** · 1 abierto

## Cierre final (2026-12-24, director)
Aplicado H6 tal como lo pidió la ronda 2: se borró la oración sin fuente y `t-f0` cita `fiore-ac`. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
