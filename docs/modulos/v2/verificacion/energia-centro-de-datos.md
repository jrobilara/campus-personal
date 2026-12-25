# Verificación: La energía de un centro de datos

- **Tema:** `energia/energia-centro-de-datos`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** Barroso, PNNL, MIT, especificaciones ENERGY STAR (borrador y final), carta de EPA, actualización 2025 de LBNL (eScholarship): PDF leídos con `pdftotext` en los tramos citados. IEA, NIST, NUT, copia UCLA: HTML bajado, pasajes buscados. LBNL (páginas de anuncio) y DOE: fragmento de WebFetch. Cuentas con script; corte seguido paso a paso. Sin build ni pantalla. Texto copiado: no lo comparé de forma sistemática.

**LBNL 2024.** Publicado: lo anuncian DOE (20/12/2024) y la página de Berkeley Lab energyanalysis.lbl.gov. **El texto del informe no lo pude leer** (eta-publications 403, copia de climate.mit.edu 403, eScholarship respondió 202 vacío; no insistí).

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | Camino de la energía y tres funciones de la UPS | barroso §4.2, §4.2.1 | pasaje leído | ✅ | |
| 2 | Corte: sin interrupción en doble conversión; grupo 10-15 s; vuelve a alimentar la entrada | barroso §4.2.1 | pasaje leído | ✅ | Arranque del grupo y vuelta de red: descripción sin cita. Omisión: H6 |
| 3 | Hasta 15 % de pérdida; 96-98 % | barroso §4.2.1 | pasaje leído | ✅ | |
| 4 | N+1, 2N, A/B | barroso §4.2.2 | pasaje leído | ✅ | |
| 5 | Tiers, 99,7 / 99,98 / 99,995 %; >70 % error humano | barroso §4.1.1 | pasaje leído | ✅ | |
| 6 | PUE, 1,12 y 1,06, empeora con poca carga, límites | barroso §5.1.1, §5.1.2 | pasaje leído | ✅ | |
| 7 | PUE EE.UU. 1,6 (2014) → 1,4 (2023) | lbnl-2024 | **no verificado** | ❌ | H2 |
| 8 | Ocioso 36 % convencional / 20 % IA | lbnl-2024 | 20 %: leído en la actualización 2025; 36 %: **no verificado** | ⚠️ | H2 |
| 9 | 10,2 kW H100; 750 W-1 kW; 0,34 kg/kWh | lbnl-2024 | **no verificado** | ❌ | H2 |
| 10 | 485 TWh (2025), 950 (2030), ≈3 % | iea-2026 | pasaje leído | ✅ | |
| 11 | Dos máximos, W y VA | watts-va (copia UCLA) | pasaje leído: "Neither the watt nor the VA rating of a UPS may be exceeded" | ✅ | H8 |
| 12 | 1 500 VA/900 W con 1 000 W, fp 0,95 = 1 053 VA | cálculo | script | ✅ | 111 % de los W |
| 13 | VFD, VI, VFI | energystar | pasaje leído | ⚠️ | Definiciones ✓; marco: H3. Nombres comerciales sin cita |
| 14 | Plomo a flote en UPS ≈5 años a 25 °C | pnnl §4.2.4.1 | pasaje leído | ✅ | |
| 15 | Menos capacidad a más corriente | mit-evt | pasaje leído | ✅ | |
| 16 | NUT: OB LB, secundarias primero | nut | pasaje leído | ✅ | Ensayo: H4 |
| 17 | 1 kW = 3 412 BTU/h | nist B.9 | pasaje leído; script | ✅ | |
| 18 | Calor, pasillos, placas frías, proporcionalidad | barroso §4.5, §5.3 | pasaje leído | ✅ | |
| 19 | 5 × 99,9 % = 99,50 %, 43,7 h; 3 = 99,7 %; paralelo 99,9999 % y con punto común 99,90 % | cuenta propia | script | ⚠️ | Aritmética ✓; modelo: H1, H7 |
| 20 | PUE 1,5; US$ 526; 8 kW: 8 421 VA (fp 0,95), 11 429 VA (0,7); 6 kW = 20 473 BTU/h | — | script | ✅ | SimAlterna: pendiente de ver en pantalla |
| 21 | Ejercicios, 9 tarjetas, 5 trivias, 2 problemas, caso | — | resueltos | ⚠️ | Opciones incorrectas: no pude defender ninguna. H4, H5 |

**Estado del tema: OBSERVADO** (8 abiertos).

## Hallazgos abiertos

**H1 (grave): la red puesta en serie.** La consigna de SimFlujo encadena "red, UPS, tablero, PDU, fuente" y da 44 h caídas por año. La red no está en serie: para eso están la UPS y el grupo, como dice el propio tema.
Consigna: `"Poné 5 eslabones de 99,9 % (tablero de salida, PDU, cableado, enchufe, fuente única) y leé disponibilidad y horas caídas. Bajá a 1. La latencia acá no significa nada."` Agregar debajo: "La red no va en esta cadena: tiene respaldo (UPS y grupo)."

**H2 (medio): LBNL.**
a) La URL del frontmatter (`us_data_center_energy_usage_report_lbnl-2001637.pdf`) no es la que enlazan DOE y Berkeley Lab. Usar `https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report.pdf`. Un resultado de buscador dice que la otra copia lleva "EMBARGOED" (no lo comprobé).
b) Hay una actualización de junio de 2026 (https://escholarship.org/uc/item/33m6w3x0) con otra serie de PUE. Reemplazar la frase del PUE por:
> En Estados Unidos, el PUE promedio estimado (con modelos) bajó de 1,55 en 2018 a 1,45 en 2024<Cita f="lbnl-2025" loc="§3.5 y 3.6" />.

c) Ocioso, verificable en la actualización:
> Un servidor **ocioso** no es gratis: el modelo de ese informe le asigna a los de IA un 20 % de su potencia nominal, y a los convencionales le pone un piso de 30 % de su máximo<Cita f="lbnl-2025" loc="§3.4.2" />.

Ajustar `t-ocioso`: "No. El modelo de LBNL le asigna al menos 30 % del máximo a un convencional." (fuente lbnl-2025).
d) 36 %, 10,2 kW, 750 W-1 kW y 0,34 kg/kWh: quedan abiertos hasta que alguien lea el pasaje en la copia oficial; si no, se sacan (con el párrafo de emisiones y la primera oración de "La IA y la densidad").

**H3 (medio): ENERGY STAR ya no es borrador** y las definiciones no se presentan como "de la norma IEC": la especificación las toma de 10 CFR 430. La versión 2.0 final rige desde el 1/1/2019 (carta de EPA). Texto:
> La especificación ENERGY STAR para UPS (versión 2.0, vigente desde 2019), con definiciones de la regulación del Departamento de Energía de EE.UU., distingue tres comportamientos<Cita f="energystar-ups" loc="definiciones" />:

Frontmatter: título "…, Version 2.0" y URL `https://energystar.gov/sites/default/files/asset/document/ENERGY%20STAR%20Uninterruptible%20Power%20Supplies%20Final%20Version%202.0%20Specification.pdf`.

**H4 (medio): `p-ensayo-nut` no se puede hacer como está.** `upsdrvctl -t shutdown` solo muestra la secuencia, no hay duración que anotar; y sin `-t` corta la salida. Enunciado:
> En un laboratorio con NUT, mirá primero la secuencia con upsdrvctl -t shutdown (no apaga nada). Para medir cuánto tarda, hacé un apagado forzado real con upsmon -c fsd: apaga las máquinas, así que solo en el laboratorio. No corras upsdrvctl shutdown sin -t: puede cortar la salida de la UPS. Compará el tiempo con la autonomía.

**H5 (medio): orden de apagado del caso.** Apaga la base antes que los servidores web que escriben en ella (oficio). Opción: "Apago ordenado primero los servidores web, así nadie sigue escribiendo, y después la base, mientras hay margen." En `esperar`: "…empezando por los web y después la base." El calefactor de fondo no tiene sentido (sin aire, la sala se calienta): "Enchufo un ventilador grande en la UPS porque la sala se está calentando."

**H6 (medio): el corte omite la refrigeración** (oficio). Agregar tras la tabla:
> Ojo con el calor: en muchas instalaciones la UPS alimenta los equipos pero no el aire acondicionado. Hasta que arranca el grupo (o durante todo el corte, si no arranca) la sala se calienta. Averiguá qué cuelga de cada cosa.

**H7 (medio): el "tablero compartido" está mal ubicado.** Un tablero **antes** de dos UPS no tira la carga al fallar: pasan a batería (como dice `e-tablero-compartido`). Texto del `Profundizar`:
> Si A y B pasan por un mismo tablero **de salida** (después de las UPS), ese tablero queda en serie: 0,999999 × 0,999 ≈ 99,9 %. Si lo compartido está antes de las UPS, la falla no apaga nada al instante, pero si no se repone antes de que se agoten las baterías, caen los dos lados.

**H8 (menor): fuente de W/VA y medición.** No encontré un original abierto mejor: las FAQ de se.com (FA157485) dieron 404, blog.se.com y Vertiv 403, y el white paper de Tripp Lite no afirma los dos límites. La copia UCLA sirve si se declara como copia (ya lo hace). En `p-inventario-ups`, cambiar "de placa o medidos" por "de placa o los que informe la UPS o la PDU (no midas en 220 V)".

## Cierre de ronda 2 (2026-12-24, `git diff c190868..928fdd2`)

**Lectura.** Actualización 2025 de LBNL en energy.gov (PDF), ASHRAE TC 9.9 y el caso de estudio alojado por ENERGY STAR (PDF): `pdftotext`. Microsoft Learn y NUT: HTML bajado, pasajes buscados. Sin build ni pantalla.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 red en serie | CERRADO (928fdd2) | Cinco eslabones sin la red: 99,50 %, 43,7 h; el texto aclara que la red tiene respaldo |
| H2 LBNL | CERRADO (928fdd2) | energy.gov: PUE 1,55 (2018) → 1,45 (2024); ocioso 20 % IA y piso 30 %; 8 GPU "surpassing 4 kW" hacia 2026, dicho como proyección. Las cifras no verificadas se sacaron |
| H3 ENERGY STAR | CERRADO (928fdd2) | Versión 2.0 y 10 CFR 430 |
| H4 NUT | CERRADO (928fdd2) | La doc dice que `upsdrvctl shutdown` probablemente apaga lo que cuelga y que `upsmon -c fsd` ejecuta el apagado completo y fuerza el corte; el enunciado avisa ambas y lo limita al laboratorio |
| H5 orden | CERRADO (928fdd2) | Arranque: Microsoft; el inverso, rotulado oficio en texto y lección |
| H6 refrigeración | CERRADO con H10 | Caso de estudio: "UPS backup is provided only to ICT equipment" |
| H7 tablero | CERRADO (928fdd2) | 0,999999 × 0,999 ✓ |
| H8 W/VA y medición | CERRADO (928fdd2) | |

**H9 (menor): "el modelo de ese informe" quedó sin antecedente.** Poner "el modelo de LBNL".

**H10 (menor): los 30 °C pierden la condición.** La fuente es ASHRAE TC 9.9, *Data Center Power Equipment Thermal Guidelines and Best Practices* (rev. junio 2016): ante falla de chiller o aire, una suba de 30 °C **en el aire del pasillo frío** en tan solo 5 minutos no es rara. Texto: "cuando falla la refrigeración de una sala de datos, que el aire del pasillo frío suba 30 °C en apenas 5 minutos no es raro". Además, el documento `energystar-sala` es de The Green Grid: `autor: "The Green Grid, alojado por ENERGY STAR"`.

**Estado del tema: OBSERVADO** (2 abiertos).

## Cierre final (2026-12-24, director)
Los arreglos de este informe se aplicaron en `ccd208e` con el texto exacto, y la validación Opus del área comprobó que están bien (`VALIDACION-energia.md`).

Estado del tema: APROBADO · 0 abiertos
