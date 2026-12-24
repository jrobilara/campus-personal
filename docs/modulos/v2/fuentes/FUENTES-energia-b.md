# FUENTES · Energía (letra b: temas 4, 5 y 6)
- Escritor: v2-energia-b · Fecha: 2026-12-24

## trifasica-y-factor-de-potencia
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Tres tensiones a 120°; razones de usar trifásica (conductor y potencia constante) | Intuición; Formal "Tres fases"; t-desfase-fases | mit-6061-polifasica | §1 y §3 |
| 2 | Potencia instantánea total constante | Formal; t-potencia-constante | mit-6061-polifasica | §3, ec. 19 |
| 3 | Neutro en cero si las cargas son iguales; con desbalance se corre el punto estrella sin neutro | Formal; t-neutro-equilibrado; q-neutro-cero; e-neutro-desbalanceado | mit-6061-polifasica | §3, ec. 20 y párrafo sobre tierra |
| 4 | Estrella y triángulo | Formal | mit-6061-polifasica | §4 |
| 5 | √3 en línea/fase y corriente en triángulo | Formula; tarjetas; q-tension-linea-380 | fiore-ac | pp. 341-346 |
| 6 | Analogía de la bicicleta | Intuición | fiore-ac | p. 338 |
| 7 | S, P, Q, fp = cos φ, atrasado y adelantado | Formula; t-unidades-potencias; q-var | fiore-ac | pp. 273-274 |
| 8 | Capacitor compensa la reactiva y baja la corriente | Formal "taller"; e-capacitor-banco; q-capacitor-casa; q-fp-bajo-corriente | fiore-ac | pp. 279 y 354-355 |
| 9 | fp = distorsión × desplazamiento; 1/√(1+THD²); el capacitor no corrige distorsión | Formal "armónicos"; t-fp-distorsion; q-armonicos-fp | mit-6334-fp | ecs. 3.8-3.15 y sección de compensación |
| 10 | Referencia 0,85 → 0,95; -10 % corriente, -20 % pérdidas (85/2024, derogada por la 628/2024, que mantiene 0,95) | Formal "norma" | enre-85-2024, enre-628-2024 | considerandos; Anexo I |
| 10b | Resistencias de descarga recomendadas en propiedad horizontal | Formal "taller" | enre-628-2024 | Anexo II, punto c) |
| 10c | Armónicos múltiplos de 3 se suman en el neutro | Formal "armónicos" | schneider-ct202 | §2.1 |
| 11 | 60 días (T1/T2), suspensión < 0,60, T3 tg φ > 0,33 | Formal; t-recargo-tg | enre-628-2024 | Anexo I (texto actualizado) |
| 12 | Excepción T1 residencial monofásico; reactores antirresonantes en edificios con THDV ≥ 7 % | Formal; Ojo | enre-628-2024 | considerandos y art. 4 |
| 13 | 10 % del recargo en la franja 0,85-0,95 | Formal | enre-76-2025 | arts. 2 y 3 |

Números ilustrativos: el taller de Villa Ballester, los 15 kW y 0,75, las corrientes y capacidades (recalculados con script).
Sin verificar y por eso no publicado: porcentaje vigente del recargo a diciembre de 2026 (hubo cambios posteriores a 2025 que no pude leer completos; el texto pide mirar la norma vigente).

## red-electrica-argentina
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Pico de 30 257 MW el 10/02/2025, 14:47, 37,9 °C | Caso real | cammesa-anual-2025 | Demanda, potencia máxima (pág. 20 del PDF) |
| 2 | Alta tensión reduce pérdidas; subida y bajada | Intuición; t-perdidas-corriente; e-orden-viaje; q-tension-alta; e-perdidas-132 | openstax-up2 | §15.6 |
| 3 | La red casi no almacena; picos del Reino Unido a las 18 h | Intuición; Formal | mackay-sustainable | cap. 26, fig. 26.1 (Gran Bretaña) |
| 4 | Agentes, OED, transportistas sin compraventa, distribuidor 75 %, despacho por costo | Formal; tarjetas | ley-24065 (t.o. Dec. 450/2025) | arts. 4, 7, 9, 30, 35, 36 |
| 5 | CAMMESA es el OED | Formal; t-cammesa; q-despacho | se-109-2026 | considerandos |
| 6 | ENReGE asume progresivamente las funciones de ENRE y ENARGAS desde mayo de 2026 | Formal; t-enrege; q-enrege | enre-quienes-somos | aviso inicial |
| 7 | Km de líneas 500 kV y troncal | Formal | cammesa-anual-2025 | Transporte (pág. 78) |
| 8 | Transener 13 245 km directos y 2116 supervisados | Formal | transener-2025 | descripción (agosto 2025) |
| 9 | Criterio de contingencia simple; radial/no radial; 50 ±0,2 Hz | Formal; Profundizar; q-n-1; t-radial | res-137-92 | §1.2 y §2.1(a) |
| 10 | T2 paga capacidad contratada haya o no consumo | Formal; t-capacidad-contratada | enre-contrato (texto original, modificado después) | Tarifa 2, incisos 2 y 4(a) |
| 11 | Oferta por fuente, % y potencia instalada 2025 | Tabla; ejercicios; trivia | cammesa-anual-2025 | Balance (pág. 74), Oferta (págs. 24, 29) |
| 12 | 39,8 % sobre generación local | Formal; e-matriz-hidro | cammesa-anual-2025 | pág. 22 (38,6 % en el Resumen Anual) |
| 13 | Hidro ≤ 50 MW y meta 20 % al 31/12/2025 | Formal; t-hidro-ley; q-renovable-cuenta | ley-27191 | arts. 2, 5, 8 |
| 14 | Pérdidas técnicas y no técnicas | Formal; t-no-tecnicas | antmann-perdidas | §1 |

Sin datos inventados en este tema: la resistencia de 10 Ω y los 100 MW son los valores por defecto del simulador.

## frecuencia-y-apagones

| id | Fuente | Qué respalda |
|---|---|---|
| fiuba-2019 | Informe final FIUBA 2019-DE-FIUBA-IN-001_1 para el ENRE (20/7/2020), en enre.gov.ar | 16/6/2019: prefalla, secuencia, DAG, cortes, recomposición |
| fiuba-2019 §4.10 | Tabla de participación por etapa | reparto atribuido al estudio |
| enre-nota-2021 | Nota ENRE en argentina.gob.ar (14/5/2021) | responsabilidad principal de Transener |
| nerc-balancing | NERC, Balancing and Frequency Control (11/5/2021) | capas de control, inercia, estatismo, inversores, corte por subfrecuencia |
| openstax-up1 | OpenStax University Physics Vol. 1, §10.4 | energía rotacional |
| entsoe-iberia | ENTSO-E Expert Panel, informe final (20/3/2026) | apagón ibérico 2025, §1.1 y §1.4.1 |
| res-137-92 | Res. SE 137/92, Anexo 16 | 50 ±0,2 Hz |

Notas: no hay informe abierto de CAMMESA ni de la Secretaría para 2019 en lo que se encontró; se usó el estudio de la FIUBA pedido por el ENRE. Kundur y el informe EE.UU.-Canadá 2003 no se abrieron (no se citan). La fórmula de la pendiente inicial sale de derivar la energía rotacional (§10.4) con H (NERC).

## Pedidos al director
- `electronica/alterna-y-rlc` es prerrequisito y solo existe en la rama `contenido/electronica`.
- Los prerrequisitos `energia/como-se-genera` y `energia/transformadores-motores-generadores` los escribe otro escritor.
