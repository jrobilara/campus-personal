# Verificación F4: Medir y diagnosticar un circuito

- **Tema:** `electronica/medir-y-diagnosticar`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé como texto OpenStax §10.4, el manual de Fluke, el primer de Tektronix y el cap. 12 de SRE; ubiqué por búsqueda los pasajes citados y leí esos fragmentos. Recalculé 4,76 V, 2,86 V, 0,12 V y 4,973-5,027 V. Leí `BuscarFalla`: 8 tramos, 3 pruebas probando en la mitad, la consigna se cumple. `SimCircuito` es `EnConstruccion`; con la fórmula del contrato el divisor da 4,76 V y 3,33 V y la carga es control. No hice comparación sistemática de texto copiado.

## Afirmaciones revisadas
| # | Afirmación | Fuente y ubicación | Resultado |
|---|---|---|---|
| 1 | Serie, paralelo, ~10 MΩ, óhmetro aislado y sin alimentación | openstax §10.4 | ✅ |
| 2 | Cortar y descargar; nunca en paralelo con bornes de A | fluke | ✅ |
| 3 | ±(0,5 % + 2), 6 V, 0,001 V; 1 año, 18-28 °C | fluke tabla 1 | ✅ |
| 4 | Analizador lógico; −3 dB; regla de 5; punta ×10 | tek-xyz | ✅ |
| 5 | Hipótesis, anotar, bisección | sre cap. 12 | ✅ (el orden de 5 pasos no lo vi, H3) |
| 6 | Ejercicios numéricos, pares, cortocircuito y 5 trivias | resueltos aparte | ✅ (orden, H3) |
| 7 | Materia 3628 (Mediciones) | `unlam-planes.md` | ✅ |

El aviso de solo baja tensión está y es claro; nada manda a medir dentro de equipos de 220 V.

## Hallazgos abiertos
- **H1 (grave).** Se presenta el osciloscopio sin advertir sobre la pinza de masa de la punta. En los equipos de banco comunes está unida a la tierra de la red (criterio de oficio): enganchada en un punto que no es masa, con el circuito alimentado por USB desde una PC, hace un cortocircuito y daña placa, puerto o punta. El primer de Tektronix pide el equipo a tierra y la pinza en una masa conocida («Ground the Oscilloscope», «Connecting the Ground Clip»). Agregar la advertencia.
- **H2 (medio).** Al medir corriente no dice cortar la alimentación **antes** de abrir el circuito, ni revisar el fusible (las dos cosas están en el manual de Fluke), ni arrancar por el rango alto. Además, en muchos multímetros baratos el borne de 10 A no tiene fusible (criterio de oficio).
- **H3 (medio).** `e-orden-diagnostico` no tiene un único orden: comprobar masas antes de medir alimentación es igual de defendible (la tensión se mide contra masa). En SRE no vi esa secuencia; aconseja probar primero lo obvio y más probable. Y el paso 3 no dice cómo: con continuidad hay que volver a apagar, y el paso 2 fue con el circuito andando. Juntar «alimentación y masa» en un paso. `q-medir-primero` se sostiene (las otras opciones son peores), pero su cita a sre es floja.
- **H4 (menor).** «Soldadura fría (opaca y agrietada)»: el estaño sin plomo, que recomienda el tema 12, suele quedar opaco aun bien soldado (criterio de oficio). Sumar «en bolita o sin mojar la pata».
- **H5 (menor).** No se nombran las categorías CAT del multímetro: un renglón que diga que existen y que no habilitan a medir 220 V sin formación.

Estado del tema: OBSERVADO · 5 abiertos
