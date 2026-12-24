# Verificación: Cómo se genera la electricidad

- **Tema:** `energia/como-se-genera`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** PDF (CAMMESA, SE, NREL, USBR, Fiore AC): guardados por WebFetch y leídos con `pdftotext`. Páginas web: solo citas cortas devueltas por WebFetch ("fragmento"). Números recalculados con script antes de compararlos. Sin build ni pantalla. Texto copiado: no lo comparé de forma sistemática.

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | Flujo que cambia induce; alcanza el movimiento relativo | openstax-up2 §13.1 | fragmento | ✅ | |
| 2 | ε = NBAω sin ωt | §13.6 | fragmento | ✅ | |
| 3 | Carnot 1 − Tc/Th, kelvin; 62,7 % | §4.5 | fragmento; script | ✅ | |
| 4 | Potencia vs energía, factor de planta | eia-capacidad | fragmento | ✅ | 2400 / 1200 MWh ✓ |
| 5 | Rankine | mit §8.5 (node65) | fragmento | ✅ | |
| 6 | Ciclo combinado, 58 % | mit node67 | fragmento | ✅ | |
| 7 | Trifásica a 120° | fiore-ac §9.2 | pasaje leído | ✅ | |
| 8 | Unión p-n separa portadores | pveducation, Structure | fragmento | ✅ | |
| 9 | Fisión, vapor, turbina, generador | openstax-up3 §10.5 | fragmento | ✅ | |
| 10 | U = mgy | openstax-up1 §8.1 | fragmento | ✅ | |
| 11 | Hidro ≈90 %; más caudal o salto, más potencia | usbr-hidro | pasaje leído | ✅ | P = ηρgQH es cálculo; 26,5 MW ✓ |
| 12 | Nube de la torre = condensación | openstax-cp §13.6 | fragmento | ✅ | La fuente da punto de rocío y niebla, no torres. La aplicación es inferencia; físicamente correcta (oficio). |
| 13 | 147 096 − 4 304 = 142 792 GWh; térmica 75 225, nuclear 10 761, hidro 30 144, renovables 26 663 (2025) | cammesa-2025 | pasaje leído | ⚠️ | Cifras ✓ (MEM). Ver H2, H3 |
| 14 | Potencia sep-2025: 1 755 / 4 514 / 25 048 / 2 167 MW | se-trim-3t25 Tabla 10 | pasaje leído; script | ✅ | Térmica = suma de 4 filas ✓ |
| 15 | FP 70 / 47 / 34 / 27 % | cálculo | script | ✅ | Rotulado "aproximado" en texto y tabla ✓. Ver nota FP |
| 16 | Medianas 1001 / 486 / 43 / 21 / 13 / 13 g CO₂e/kWh | nrel-lca Tabla 1 | pasaje leído | ✅ | Están en la ficha del NREL, las seis |
| 17 | Simuladores: balance (1000 MW, inercia 2 s) y trifásica | CONTRATO-V2 §9 | contrato + script | ✅ | H=5: mínima 49,47 Hz; H=2: 49,18 Hz y antes. Pendiente ver en pantalla |
| 18 | Ejercicios (42 %; 16,7 MW; ordenar; emparejar; Carnot) y 7 trivias | — | resueltos, script | ✅ | Ninguna opción incorrecta defendible |

**Nota FP (no es hallazgo).** Con potencias de fin de 2024 y 2025 tomadas de un resumen de búsqueda (secundario, no verificado: solar ≈1 673 → 2 483 MW, eólica ≈4 320 → 4 496), el FP solar sería ≈28–29 % y el eólico ≈48 %. El error es chico y no cambia el orden.

**Pendiente de integrar:** prerrequisito `electronica/ohm-y-kirchhoff`.

## Hallazgos abiertos
**H1 (grave): no todos los generadores de la red giran sincronizados.** `tema.mdx`, analogía de la dinamo: "los generadores conectados giran todos sincronizados con la frecuencia de la red"; y antes, "Casi todas las centrales son… turbina y generador", incluyendo viento. Es cierto para generadores sincrónicos (represa, térmica, nuclear), no para la mayoría de los aerogeneradores modernos, que son de velocidad variable (doble alimentación o con convertidor total: ece333 clase 6, láms. 19-28, leídas); la solar no gira. Corrección: "los generadores sincrónicos de represas, térmicas y nucleares…", y aclarar que eólica y solar entran por electrónica.

**H2 (medio): "renovables de la ley 26 663" se lee como el número de una ley.** `tema.mdx`, párrafo bajo la tabla de FP. Son 26 663 GWh de las renovables de la ley 27.191. Corrección: "renovables de la ley 27.191: 26 663 GWh (…)".

**H3 (medio): "El total del país en 2025".** Mismo párrafo. CAMMESA informa el mercado mayorista (MEM), como dice bien el caso; no es todo el país. Corrección: "En el mercado mayorista…".

**H4 (medio): el problema `p-factor-planta-propio` no se puede hacer con su enlace.** Pide tomar energía y potencia instalada del informe anual, y el Resumen Anual 2025 enlazado no trae potencia instalada (en el texto extraído solo aparece el pico de demanda). Corrección: sumar el informe de la Secretaría de Energía (Tabla 10).

**H5 (menor):** `e-potencia-represa`, error 1,7: "Sin g no estás calculando energía" → "potencia".

**H6 (menor):** el FP nuclear de 2025 (70 %) es de un año con Atucha I parada por extensión de vida (de oficio, sin verificar): conviene no presentarlo como típico.

**Estado del tema: OBSERVADO · 6 abiertos**

## Cierre de ronda 2 (2026-12-24, `git show aa174fe`)

Solo lo cambiado. ARN y OpenStax: citas cortas de WebFetch; ECE 333: láminas leídas con `pdftotext`.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | ABIERTO (parcial), ver H7 | La analogía y la frase de la fórmula ahora dicen "sincrónicos": correctas y se entienden. La frase nueva sobre aerogeneradores quedó imprecisa |
| H2 | CERRADO | "ley 27.191 26 663 GWh" |
| H3 | CERRADO | "En el mercado eléctrico mayorista" |
| H4 | CERRADO | El problema enlaza la Tabla 10, que trae la potencia instalada |
| H5 | CERRADO | "potencia" |
| H6 | CERRADO | ARN: salió de servicio el 29/9/2024, 30 meses estimados. Que seguía parada en 2025 sale de ese plan |

**H7 (medio): "entra a la red a través de electrónica de potencia" no vale para el tipo más difundido.** La propia fuente (ece333 clase 6, lám. 25) dice que en el de doble alimentación los convertidores son del 25 % de la potencia; el resto va del estátor a la red (esto último, de oficio). En `tema.mdx`, reemplazar desde "No todos se conectan igual:" hasta "también entra por electrónica." por:

> No todos se conectan igual: la mayoría de los aerogeneradores modernos gira a velocidad variable gracias a electrónica de potencia, por la que pasa toda la energía o solo una parte (en los de doble alimentación, los convertidores son de alrededor del 25 % de la potencia)<Cita f="ece333" loc="clase 6, láms. 25-28" />. La solar, que ni siquiera gira, entra a la red por un inversor.

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-24, director)
Aplicada la corrección exacta de la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
