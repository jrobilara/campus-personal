# Verificación F4: La red y el sistema eléctrico argentino

- **Tema:** `energia/red-electrica-argentina`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Informe Anual 2025 de CAMMESA (texto y la pág. 74 como imagen), Ley 24.065, Ley 27.191, Res. SE 137/92, contrato de EDENOR, Transener, Banco Mundial, MacKay, OpenStax, Dec. 318/2026, Res. SE 109/2026 y página del ENRE. Cuentas rehechas con script.
Marcas de lectura: **P** = pasaje leído en el original; **F** = fragmento buscado; **NV** = no verificado. Los PDF y páginas largas se leyeron como texto extraído (WebFetch rechazó por tamaño el de FIUBA y el anual de CAMMESA). Simuladores en construcción y prerrequisitos ausentes: pendientes, no hallazgos.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Leído | Resultado | Nota |
|---|---|---|---|---|---|---|
| 1 | 30 257 MW, 10/02/2025, 14:47, 37,9 °C | cammesa-anual-2025 | pág. 20 | P | ✅ | |
| 2 | Alta tensión baja pérdidas; subida y bajada | openstax-up2 | §15.6 | P | ✅ | |
| 3 | La red casi no almacena | mackay-sustainable | cap. 26 | P | ✅ | |
| 4 | Agentes, transportista sin compraventa, 75 %, OED | ley-24065 | arts. 4, 9, 30, 35 | P | ✅ | art. 4 bis suma otros participantes |
| 5 | Despacho económico basado en costo del sistema | ley-24065 | art. 36 | P | ✅ | |
| 6 | CAMMESA tiene la función de OED | se-109-2026 | considerandos | P (cita por WebFetch) | ✅ | |
| 7 | Desde mayo de 2026 funciona el ENReGE | decreto-318-2026 | considerandos | P | ⚠️ | H3 |
| 8 | 14 910 km de 500 kV; troncal 22 143 km, mayoría 132 kV | cammesa-anual-2025 | pág. 78 | P | ✅ | 19 174 km en 132 kV |
| 9 | Transener 13 245 km (500 y 220) y 2116 supervisados | transener-2025 | pág. 3 | P | ✅ | |
| 10 | Contingencia simple, radial/no radial, 50 ±0,2 Hz, profundizar | res-137-92 | §1.2 y §2.1(a) | P | ✅ | Vigencia del texto de 1992: NV (H4) |
| 11 | T2 paga capacidad contratada haya o no consumo; T1 cargo fijo y energía | enre-contrato | Tarifa 2, inciso 4(a); Tarifa 1 | P (T2) / F (T1) | ⚠️ | H4 |
| 12 | Picos de enero a las 18 h | mackay-sustainable | fig. 26.1 | P | ⚠️ | H2 |
| 13 | Oferta 147 096 GWh y tabla por fuente con % | cammesa-anual-2025 | pág. 74 | P | ✅ | 51,1 / 20,5 / 18,1 / 7,3 / 2,9 (script) |
| 14 | 18,9 % de la demanda; 38,6 % de la oferta; 39,8 % sobre generación local | cammesa-anual-2025 | págs. 22 y 74 | P | ✅ | 56 807/142 792 = 39,8 |
| 15 | Hidro hasta 50 MW y meta 20 % al 31/12/2025 | ley-27191 | arts. 2, 5, 8 | P | ✅ | |
| 16 | 44 177 MW; 25 105 térmicos (56,8 %); 1755 nucleares (4,0 %) | cammesa-anual-2025 | Oferta, potencia | P | ✅ | |
| 17 | Pérdidas y consumos 4813 GWh (3,3 %); exportación 509 | cammesa-anual-2025 | pág. 74 | P | ✅ | |
| 18 | Importa de Brasil, Uruguay, Paraguay, Bolivia y Chile | cammesa-anual-2025 | Intercambios | P | ✅ | |
| 19 | Técnicas y no técnicas | antmann-perdidas | §1 | P | ✅ | |
| 20 | 437 A y 5,7 MW; 115 A y 0,40 MW; e-perdidas-132 (1,91 y 17,22) | script | — | — | ✅ | 437,39 A, 5,739 MW; 115,47 A, 0,400 MW |
| 21 | e-matriz-hidro 38,6; e-orden, e-parejas, e-potencia-energia; trivia (6); tarjetas | script y fuentes de arriba | — | — | ✅ | Sin opción incorrecta defendible |
| 22 | Consignas de SimRedElectrica contra CONTRATO-V2 §9.8 | contrato | — | P | ⚠️ | H1; la de transporte se contesta (13,2 kV no viable) |
| 23 | Problemas y "lo armo de verdad" | — | — | — | ✅ | Solo planillas; no hay riesgo físico |

**Estado del tema: OBSERVADO** (4 abiertos).

## Hallazgos abiertos
**H1 (medio): la consigna de balance pide algo que el simulador no hace.** "Sumá 1000 MW de generación y después sacalos". El modo `balance` solo tiene `escalonMw`: positivo pierde generación, negativo pierde demanda, sin secuencia. Proponer: "Perdé 1000 MW de generación y después probá con -1000 (se pierde demanda). ¿Qué le pasa a la frecuencia en cada caso?".

**H2 (menor): "Reino Unido".** La figura 26.1 es de Gran Bretaña. Cambiar.

**H3 (menor): "Desde mayo de 2026 funciona" no sale del decreto citado.** El decreto designa el directorio; el ente fue constituido por el Dec. 452/2025. La página oficial https://www.argentina.gob.ar/enre/quienes-somos dice que desde mayo de 2026 asume **progresivamente** las funciones. Proponer esa redacción y esa fuente.

**H4 (menor): contrato citado en su texto original.** El Subanexo 1 que se cita fue modificado (su recargo por cos φ dice 0,85 y 10/20 %, contrario a lo que enseña el tema de trifásica). El cargo por capacidad sigue siendo coherente, pero un lector que abra la fuente verá la norma vieja. Lo mismo falta confirmar para la vigencia del Anexo 16 de 1992. Proponer: aclarar "texto original del contrato" o citar un texto actualizado.

## Cierre de ronda 2 (2026-12-24, `git show c866a26`)
Solo se revisó lo cambiado.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (c866a26) | Contrastado con `SimRedElectrica.tsx` de main: el control "Generación perdida" va de -5000 a 5000 en pasos de 100; negativo es perder demanda. La consigna se puede seguir y contestar |
| H2 | CERRADO (c866a26) | "Gran Bretaña" |
| H3 | CERRADO (c866a26) | "asume progresivamente", citado a argentina.gob.ar/enre/quienes-somos (aviso leído en el original); tarjeta y trivia coinciden |
| H4 | CERRADO (c866a26) | Contrato rotulado "texto original, modificado después" y Anexo 16 "texto de 1992"; la vigencia de este último sigue sin confirmar y queda declarada |

Hallazgo nuevo:

**H5 (menor): la frase insertada dejó otra sin referente.** En "Energía y potencia", "Es lo que cuesta que la red esté dimensionada para vos." quedó después de "mirá el cuadro tarifario vigente". Reemplazar desde "Esto sale del texto original" hasta "dimensionada para vos." por:

> Ese cargo es lo que cuesta que la red esté dimensionada para vos. La cita es del texto original del contrato, que tuvo modificaciones posteriores (por ejemplo en el recargo por factor de potencia): para los valores mirá el cuadro tarifario vigente.

Estado del tema: OBSERVADO · 1 abierto (H5, menor)

## Cierre final (2026-12-24, director)
Aplicadas las correcciones exactas de la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
