# Verificación F4: Física de semiconductores

- **Tema:** `electronica/fisica-de-semiconductores`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** APROBADO (ronda 2)

**Método.** Fuentes abiertas en el original (MIT 6.012, OpenStax, Fiore cap. 2, PVEducation, Ross, Fonstad, TI SBOA277A, Nobel). Gráfico de movilidad de la clase 3 renderizado y mirado. Cuentas de teoría y práctica rehechas; números del simulador de diodo recalculados. Esquema de tema y práctica, fórmulas KaTeX, props de simuladores y ids de fuentes pasados por script: sin errores. Las respuestas estaban a la vista: no fue resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | 5·10²² átomos/cm³, nᵢ ≈ 10¹⁰, donores, aceptores, neutralidad, n·p = nᵢ² | MIT L2 | ✅ | pasaje leído |
| 2 | Arrastre, difusión, movilidad contra dopaje y temperatura, Einstein | MIT L3 | ⚠️ | pasaje leído; ver H2 y H3 |
| 3 | Barrera, potenciales de contacto, deserción, inversión, ley de la juntura, 60 mV | MIT L4, L5, L7, L14 | ✅ | pasaje leído |
| 4 | Bandas, 1,14 eV, huecos, juntura | OpenStax §9.5 a §9.7 | ✅ | pasaje leído |
| 5 | Shockley (ec. 2.1), n entre 1 y 2, LED, fotodiodo | Fiore cap. 2 | ✅ | pasaje leído |
| 6 | Problemas de Shockley «al final del capítulo» | Fiore cap. 2 | ❌ | ver H1 |
| 7 | nᵢ a 300 K y su fórmula; salto indirecto; B de recombinación | PVEducation; Ross; Fonstad | ✅ | pasaje leído |
| 8 | −2 mV/°C; LED azul y GaN | TI SBOA277A; Nobel 2014 | ✅ | pasaje leído |
| 9 | 608 K | cuenta propia sobre la fórmula | ✅ | da nᵢ ≈ 5·10¹⁵ (335 °C); el texto ya lo rotula como extrapolación |
| 10 | Diodo del simulador: 0,603 V y 13,33 mA; 0,543 V y 1,35 mA | `src/simuladores/semiconductor/calculo.ts` | ✅ | recalculado |
| 11 | Práctica y trivia (1000; 70; V/F; orden; parejas) | cuenta propia | ✅ | orden único; sin segunda opción defendible; fuente de parejas: ver H4 |

## Hallazgos abiertos

**H1 (medio): la cita manda a problemas que no existen.** `practica.yaml`, `p-semi-shockley`. Leí los 16 problemas y las preguntas de repaso de Fiore cap. 2: ninguno usa la ecuación de Shockley (son circuitos con modelos de diodo). Proponer:
- `enunciado: Partiendo de la ecuación de Shockley (2.1), calculá cuánto sube la tensión cuando la corriente se multiplica por diez, con n = 1 y con n = 2.`
- `ubicacion: "cap. 2, ecuación 2.1 (Shockley); los problemas del final del capítulo no la usan"`

**H2 (medio): movilidad mal leída del gráfico.** `tema.mdx`, arrastre. Dice «con $5 \cdot 10^{15}$ de dopantes la de electrones ya bajó a unos 1200». En el gráfico de la clase 3 (diapositiva 6), unos 1200 corresponde a 1·10¹⁶; a 5·10¹⁵ da unos 1270 (lectura a ojo del gráfico). Proponer «unos 1270», y la segunda fila: `$1{,}6 \cdot 10^{-19} \cdot 5 \cdot 10^{15} \cdot 1270$ | 1,0 S/cm`. La razón queda en 3,4·10⁵: «unas 300.000» sigue valiendo.

**H3 (menor): μp para el intrínseco.** Mismo párrafo: «μp ≈ 450 (leído del mismo gráfico)» se usa en la fila intrínseca; a dopaje bajo el gráfico da unos 500 (450 es el valor cerca de 1·10¹⁶). Proponer 500 en la fila intrínseca: `(1400 + 500)`, que sigue dando $3 \cdot 10^{-6}$ S/cm.

**H4 (medio): la fuente de las parejas no cubre dos de las cuatro.** `practica.yaml`, `e-semi-parejas`, `fuente: fiore-semi`. El cap. 2 no trata la inversión de un MOSFET, y en el texto de Fiore no aparece el salto indirecto. Proponer `fuente: ross-luz` y agregar en `explicacion`: «La inversión de la superficie se ve en 6.012, clase 7» (fuente `mit-l7` del tema), o partir el ejercicio para que cada par tenga su fuente.

**H5 (menor): «el doble con n = 2».** `practica.yaml`, `t-semi-sesenta`, `fuente: mit-l14`. La clase 14 da los 60 mV del diodo ideal, no el caso n = 2. Proponer `fuente: fiore-semi` (ec. 2.1).

**Estado del tema: OBSERVADO · 5 abiertos**


## Respuesta del autor

Aplicados H1 a H5 con el texto propuesto (en H4, `fuente: ross-luz` y la nota sobre la clase 7). Ninguno discutido.

## Cierre de ronda 2

Comprobado leyendo el tema y la práctica (no la respuesta del autor). Esquemas, KaTeX, props e ids pasados de nuevo por script, también contra el `props.ts` de `contenido-energia` (0785f83): sin errores. Sin builds.

| Hallazgo | Resultado |
|---|---|
| H1 problema de Shockley | cerrado: enunciado y ubicación nuevos |
| H2 movilidad | cerrado: 1270 y 1,0 S/cm (recalculado: 1,016; razón 3,3·10⁵) |
| H3 μp del intrínseco | cerrado: 500; (1400+500) sigue dando 3·10⁻⁶ S/cm. `p-semi-dopaje` usa 450 a 10¹⁶, correcto |
| H4 fuente de las parejas | cerrado: `ross-luz` más la nota de 6.012 clase 7 |
| H5 fuente de «n = 2» | cerrado: `fiore-semi` |

A ciegas (respuestas quitadas por script; las había visto en la ronda 1): `e-semi-minoritarios` 1000 y `e-semi-termometro` 70 °C; coinciden.

**Estado del tema: APROBADO · 0 abiertos**
