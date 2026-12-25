# Verificación F4: Fallas famosas de ingeniería

- **Tema:** `cultura-general/fallas-famosas` (commit `5ddbad2`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 1 grave, 4 medios, 5 menores)

**Método.** Fuentes bajadas con curl y leídas como texto; el informe de Ariane está escaneado y se leyó como imagen (pp. 1 a 14 y portada). Cuentas y código del tema corridos con Python 3.12.3 desde una carpeta vacía. Sin build ni navegador: los simuladores se contrastaron leyendo `SimBits.tsx`, `bits/calculo.ts` y `SimLineaTiempo.tsx`. «Leído» es el pasaje citado, no la obra entera.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 4/6/1996, explota a unos 40 s | ariane | Foreword | ✅ | pasaje leído |
| 2 | El cálculo no servía en vuelo; venía de Ariane 4 | ariane | §2.1, §3.1 m | ✅ | pasaje leído; ver m3 |
| 3 | 64 → 16 bits, velocidad horizontal; respaldo y 0,05 s después la activa; diagnóstico leído como vuelo | ariane | §2.1, §3.1 e-h | ✅ | pasaje leído |
| 4 | 7 con riesgo, 4 protegidas; tope de 80 % | ariane | §2.2 | ⚠️ | ver M2 |
| 5 | Trayectoria fuera de requisitos; sin prueba; fallas al azar | ariane | §2.2, §2.3 | ✅ | pasaje leído |
| 6 | R: suponer defectuoso el software (`q-software-sano`) | ariane | §2.2 | ✅ | pasaje leído |
| 7 | 8 segundos; contador de un byte cada 256 pasadas | leveson | partes II y III | ✅ | pasaje leído |
| 8 | Therac-20 con trabas independientes; fusibles; software fuera del análisis; reuso; sin seguimiento de denuncias; «no puede sobredosificar» | leveson | partes I y II | ✅ | pasaje leído |
| 9 | Seis accidentes 1985-87; físico y operadora de Tyler | leveson | partes I y II | ✅ | pasaje leído |
| 10 | 24 bits; >100 h; 28 muertos; datos israelíes dos semanas antes; aviso sin cifra; parche el 26/2; reinicio 60-90 s | gao | Results in Brief, Project Office Response | ✅ | copia NYU leída entera |
| 11 | 0,3433 s y 687 m a las 100 h | gao | Appendix II | ✅ | leído |
| 12 | Recorte a 23 bits | propia | — | ✅ | rehecho: ε = 9,5367e-8; 1 h 0,0034; 8 h 0,0275; 20 h 0,0687; 48 h 0,1648; 72 h 0,2472; 100 h 0,3433. Ver M3 y m1 |
| 13 | Fila de 8 h dice 0,0025 | gao | Appendix II | ✅ | así en NYU y en globalsecurity; las columnas dan 0,0275. PDF original no abierto. Ver m2 |
| 14 | MCO: unidades | mco | §2, §4 | ❌ | ver G1 |
| 15 | MCO: 4,45; 226, 57 y 80 km | mco | §2, §4 | ✅ | pasaje leído |
| 16 | MCO: causas contribuyentes 3, 5, 6 y 8 | mco | §5 | ⚠️ | ver m4 |
| 17 | Tacoma: 42 mph, 1 Hz contra 0,2 Hz; flameo autoexcitado | billah | §III-V | ✅ | páginas leídas como imagen |
| 18 | Tacoma: teoría aceptada, "blind spot", siglo XIX, sin acuerdo total | wsdot | Blind spot, Why did… | ✅ | pasaje leído |
| 19 | Challenger: junta, 36 °F, 15 °F, siete muertos | rogers | cap. IV | ✅ | pasaje leído (siete tripulantes: cap. III) |
| 20 | 53 °F, gerencia revierte, decisores sin el cuadro, restricción eximida | rogers | cap. V | ⚠️ | ver M1 |
| 21 | El patrón, rotulado como síntesis propia | — | — | ⚠️ | ver M5 |
| 22 | `e-patriot-reloj` 0,343 (error 0,034); `e-mco-unidades` 44,5 (errores 10 y 2,25) | — | — | ✅ | recalculado |
| 23 | `p-contador`: saltea 3 veces (256, 512, 768); con `c = 1`, ninguna | leveson | parte III | ✅ | corrido |
| 24 | `e-orden-ariane` | ariane | §2.1 | ✅ | cadena causal: ningún par vecino se puede invertir |
| 25 | `e-parejas-causa`, `e-vf-tacoma`, 5 de trivia, 8 tarjetas | — | — | ✅ | sin segunda respuesta defendible |
| 26 | SimBits `entero` | — | componente | ⚠️ | ver M4 |
| 27 | SimBits `flotante` 0,1 y 0,5; SimLineaTiempo (6 fechas) | — | componente | ✅ | ver m5 |
| 28 | Paráfrasis, `$`, YAML, enlaces | — | — | ✅ | sin frases traducidas de corrido; ningún campo cortado; `$` solo en fórmulas; sin enlaces internos. Prosa: 1045 palabras (tope 1500) |

**Estado del tema: OBSERVADO** (10 abiertos).

## Hallazgos abiertos

### G1 (grave) — MCO: la unidad está mal
`tema.mdx`, Mars Climate Orbiter. El informe dice lb-s y N-s (libra-fuerza **por** segundo en el sentido de producto, no "por segundo"). "Libra-fuerza por segundo" es lbf/s: error de unidades dentro del caso de unidades.
- Actual: «un programa en tierra entregaba impulsos en libra-fuerza por segundo y la navegación los leía en newton por segundo: un factor 4,45.»
- Nuevo: «un programa en tierra entregaba impulsos en libra-fuerza·segundo (lbf·s) y la navegación los leía como newton·segundo (N·s): un factor 4,45.»

### M1 (medio) — Challenger: falta quién empujó la reversión
Cap. V, Findings 4: la gerencia de Thiokol revirtió su postura y recomendó lanzar **a instancias de Marshall (NASA)**, contra sus ingenieros, para complacer a un cliente principal. El tema deja la reversión solo en el contratista.
- Actual: «la gerencia del contratista revirtió esa recomendación y quienes dieron la orden no tenían el cuadro completo.»
- Nuevo: «la gerencia del contratista revirtió esa recomendación ante la insistencia del centro Marshall de la NASA y para conformar a un cliente principal; quienes dieron la orden no tenían el cuadro completo.» (mismo `loc="cap. V"`)

### M2 (medio) — Ariane: el tope de carga no fue el motivo de dejar BH sin proteger
§2.2: el tope de 80 % motivó analizar cuáles proteger; las tres sin proteger (BH incluida) quedaron así porque se razonó que estaban físicamente limitadas o tenían mucho margen, y en BH el razonamiento falló.
- Actual: «de siete conversiones con riesgo se protegieron cuatro, con un tope de carga del procesador como motivo.»
- Nuevo: «con un tope de carga del procesador, de siete conversiones con riesgo se protegieron cuatro; las otras tres se dejaron porque se razonó que no podían pasarse o que sobraba margen, y en la que falló ese razonamiento estaba mal.»

### M3 (medio) — Patriot: con solo "cada décima pierde" el error no explica la falla
El cálculo usa **diferencias** de tiempo entre dos pulsos: si los dos se convirtieran con el mismo recorte, el error casi se cancelaría. Según R. Skeel, *Roundoff Error and the Patriot Missile*, SIAM News, julio de 1992, una rutina de conversión mejorada se puso en algunas partes del programa y no en todas, y por eso dejó de cancelarse. Lo leí en una copia secundaria (https://w3.ual.es/~plopez/docencia/itis/patriot.htm), no en el original; el informe GAO no lo dice. El autor tiene que abrirlo antes de citarlo.
- Actual: «El informe no escribe $\varepsilon$: la reconstrucción es mía, recortando 0,1 a 23 bits detrás de la coma (Python 3.12.3).»
- Nuevo: «El informe no escribe $\varepsilon$: la cuenta que sigue la hice acá (Python 3.12.3), suponiendo que 0,1 se recorta a 23 bits detrás de la coma (24 bits con el de la parte entera). Es el atraso del reloj. Según Robert Skeel (SIAM News, 1992), lo que movió la ventana fue mezclar dos conversiones: una mejorada en algunas partes del programa y la vieja en otras, así que al restar tiempos el error no se cancelaba.» (sumar la fuente al frontmatter)

### M4 (medio) — SimBits: la segunda consigna no muestra ninguna vuelta
Con 8 bits el componente opera **con signo**: -1 + 1 da 0, «¿Desbordó? no». El «255» solo aparece en «Leído sin signo» del número, no del resultado. El lector ve -1 + 1 = 0 y no aprende nada.
- Actual: «Mirá qué da 32767 + 1. Después elegí 8 bits, poné el número -1 (sin signo se lee 255) y sumale 1: ¿qué queda?»
- Nuevo: «Mirá qué da 32767 + 1. Después elegí 8 bits, poné el número 127 y sumale 1: ¿qué queda?» (da -128, desbordó: sí)

### M5 (medio) — El patrón simplifica de más
El punto 1 («un supuesto que cambió sin avisar») no describe a Challenger (el defecto de la junta se conocía y se había aceptado como riesgo: cap. VI) ni a MCO (no cambió un supuesto: no se cumplió la especificación).
- Actual: «Esta síntesis es mía, a partir de los informes:»
- Nuevo: «Esta síntesis es mía, a partir de los informes, y no calza igual en los seis: en Challenger el problema del sello ya se conocía y se había aceptado, y en Mars Climate Orbiter no cambió ningún supuesto, no se cumplió una especificación.»
- Actual: «1. **Un supuesto que cambió sin avisar:**»
- Nuevo: «1. **Algo que se daba por cierto y no lo era:**»

### m1 (menor) — «La reconstrucción es mía»
La cuenta del recorte es la habitual en la literatura; decir que se hizo acá es exacto, presentarla como reconstrucción propia no tanto. Se cierra con el texto de M3.

### m2 (menor) — `p-tabla-gao`
Usarla como problema es justo: el enunciado avisa que es «la copia citada» y hay tres chequeos (resta, fórmula y metros proporcionales: 55 m corresponde a 0,0275). Lo que no se puede contestar es el «por qué» del error, y el código del tema ya imprime 0,0275.
- Actual: «¿Qué número creés que está mal y por qué?»
- Nuevo: «¿Qué número no cierra y con qué lo comprobás? Probá también con los metros de la tabla. (No se cotejó con el PDF original: no se sabe si el error es del informe o de la copia.)»

### m3 (menor) — `t-ariane-herencia`
El informe lo dice como presunción («presumably»).
- Actual: «Venía del Ariane 4 y se dejó para no cambiar software que había andado bien.»
- Nuevo: «Venía del Ariane 4 y se mantuvo por comunidad entre modelos; la comisión presume que no quisieron tocar software que había andado bien.»

### m4 (menor) — MCO: dos frases más firmes que el informe
La causa 8 dice que la prueba de punta a punta «no parece» haberse hecho; la 3, que el equipo no estaba preparado para la maniobra.
- Actual: «la especificación de la interfaz no se cumplió ni se probó de punta a punta.» → Nuevo: «la especificación de la interfaz no se cumplió, y no hay constancia de que se probara de punta a punta.»
- Actual: «y no se hizo una última corrección posible» → Nuevo: «y la corrección de último momento que se discutió no estaba preparada»

### m5 (menor) — Consigna de la línea de tiempo
«¿Qué se daba por sentado?» no se puede contestar con los `detalle` del simulador (se contesta recién en lo formal).
- Actual: «En cada uno preguntate: ¿qué se daba por sentado?»
- Nuevo: «En cada uno anotá qué creés que se daba por sentado y comparalo después con lo que sigue.»

## Sin comprobar
- PDF original del GAO (no se intentó: el autor informó 403) y artículo original de Skeel.
- Que los simuladores se dibujen (sin build ni navegador).

## Respuesta del autor (2026-12-25)
- G1: lbf·s y N·s en el tema, la línea de tiempo, la tarjeta y la pareja (el ejercicio ya los usaba; no hay trivia de MCO).
- M1: Thiokol cambió su recomendación después de los reparos de Marshall, a instancias de Marshall (cap. V, Findings 4).
- M2: la carga del procesador y el razonamiento del margen, separados.
- M3 y m1: abrí la reproducción de Skeel en la Universidad de Almería (no el facsímil de SIAM News); sumada como fuente `skeel`. Él atribuye el recorte a 23 bits y las dos conversiones mezcladas, así que la cuenta ya no se presenta como reconstrucción propia.
- M4: 127 + 1 en 8 bits.
- M5: el patrón dice qué casos cubre cada punto y cuáles no.
- m2: texto aplicado, más la comparación con Skeel, que da 0,0275 para 8 horas.
- m3, m4, m5: textos aplicados.

## Cierre de ronda 2 (2026-12-25, `git diff 61f319e..ff1e927`)

Releí solo lo cambiado. Abrí en esta ronda la reproducción de Skeel en la Universidad de Almería (no el facsímil de SIAM News), volví sobre el testimonio de la teleconferencia en el cap. V del informe Rogers y sobre el §III de Billah y Scanlan. El informe de Ariane no lo releí: la fila que depende de él se apoya en la lectura de la ronda 1. Busqué unidades en todo el tema. `chk.py`: 1244 palabras, sin campos YAML cortados; `practica.yaml` se lee sin error.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| G1 unidades de MCO | cerrado | Tema, línea de tiempo, tarjeta, pareja y ejercicio dicen lbf·s y N·s. No quedan «por segundo» ni «unidades inglesas»; no hay trivia de MCO. |
| M1 Challenger | cerrado | Orden del cap. V: Thiokol recomienda no lanzar por debajo de 53 °F; Marshall objeta; se pide un receso; la gerencia de Thiokol cambia la recomendación a instancias de Marshall, contra sus ingenieros y para conformar a un cliente principal (conclusión 4). El texto coincide. |
| M2 conversiones de Ariane | cerrado | Separa la carga del procesador del razonamiento sobre el margen. |
| M3 y m1 Patriot | cerrado | Skeel sostiene los 23 bits, la subrutina que no se llamó en todos lados y el error que dejó de cancelarse. |
| M4 consigna de 8 bits | cerrado | 127 + 1 desborda a -128. |
| M5 patrón | cerrado | Punto 1, los seis casos. Punto 2, cinco: denuncias (Therac-25), datos israelíes (Patriot), discrepancias (MCO), el puente que ondulaba casi desde que abrió (Billah §III, lo sostiene), ingenieros (Challenger); Ariane queda afuera. Punto 3, cinco, con Tacoma afuera. |
| m2 `p-tabla-gao` | cerrado | Pregunta qué no cierra; Skeel da 0,0275 para 8 horas. |
| m3, m4, m5 | cerrado | Textos aplicados. |

### Hallazgos nuevos

**N1 (menor), fuente `skeel` marcada como académica.** `tema.mdx`, frontmatter. El contrato (CONTRATO-V2, «academica») reserva la marca de un `articulo` a los que tuvieron referato. El texto es una nota en *SIAM News*, el boletín de noticias de la sociedad; que no tiene referato lo sé de oficio, y la copia abierta no lo dice en ningún sentido.
- Actual: `    url: https://w3.ual.es/~plopez/docencia/itis/patriot.htm` seguido de `    academica: true`
- Nuevo: `    url: https://w3.ual.es/~plopez/docencia/itis/patriot.htm` (borrar la línea `    academica: true` de esa fuente; `leveson` y `billah` conservan la marca)

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-25, director)
N1: aplicado.

Estado del tema: APROBADO · 0 abiertos
